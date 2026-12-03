from decimal import Decimal
from unittest.mock import patch, Mock

import requests
from django.contrib.auth import get_user_model
from django.test import Client, TestCase, TransactionTestCase, override_settings, skipUnlessDBFeature
from django.urls import reverse

from orders.models import Order
from .models import PaymentAttempt
from .services import PaymentError, gateway_json


@override_settings(ZARINPAL_MERCHANT_ID='test-merchant', ZARINPAL_SANDBOX=True, USD_TO_TOMAN_RATE=Decimal('100'))
class PaymentCase(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(username='payer')
        self.other = get_user_model().objects.create_user(username='other')
        self.client.force_login(self.user)
        self.order = Order.objects.create(
            user=self.user, first_name='Sara', last_name='Ahmadi', email='sara@example.com',
            phone='09121234567', country='Iran', city='Tehran', postal_code='1234567890',
            address='Example street', subtotal='12.50', total_price='12.50',
        )
        self.url = reverse('payments:payment_request', args=[self.order.pk])
        # An accidental network call should fail the test instead of reaching a real provider.
        self.network = patch('payments.services.requests.request', side_effect=AssertionError('Unexpected network call'))
        self.network.start()
        self.addCleanup(self.network.stop)

    def attempt(self, provider='zarinpal', external_id='authority-1', **kwargs):
        return PaymentAttempt.objects.create(
            order=self.order, provider=provider,
            amount=12500,
            currency='IRR',
            external_id=external_id, **kwargs,
        )


class PaymentTests(PaymentCase):
    def test_payment_page_get_does_not_call_provider(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, '12500 IRR')
        self.assertFalse(PaymentAttempt.objects.exists())

    def test_paid_order_cannot_start_another_attempt(self):
        self.order.is_paid = True
        self.order.status = Order.Status.PAID
        self.order.save()
        response = self.client.post(self.url)
        self.assertRedirects(response, reverse('payments:payment_success', args=[self.order.pk]), fetch_redirect_response=False)
        self.assertFalse(PaymentAttempt.objects.exists())

    def test_provider_selector_rejects_unsupported_provider(self):
        from orders.forms import OrderForm
        with override_settings(ZARINPAL_LIVE_ENABLED=False):
            self.assertEqual(list(OrderForm().fields['payment_provider'].choices), [('zarinpal', 'Zarinpal (test)')])
            form = OrderForm({'payment_provider': 'unsupported'})
            self.assertFalse(form.is_valid())
            self.assertIn('payment_provider', form.errors)

    def test_ownership_and_post_csrf_are_required(self):
        self.client.force_login(self.other)
        self.assertEqual(self.client.get(self.url).status_code, 404)
        self.assertEqual(self.client.post(self.url).status_code, 404)
        secure = Client(enforce_csrf_checks=True)
        secure.force_login(self.user)
        self.assertEqual(secure.post(self.url).status_code, 403)

    @patch('payments.services.gateway_json')
    def test_zarinpal_start_reuses_pending_attempt(self, gateway):
        gateway.return_value = {'data': {'code': 100, 'authority': 'authority-1'}}
        response = self.client.post(self.url)
        self.assertRedirects(response, 'https://sandbox.zarinpal.com/pg/StartPay/authority-1', fetch_redirect_response=False)
        self.assertEqual(gateway.call_args.kwargs['json']['amount'], 12500)
        self.client.post(self.url)
        self.assertEqual(gateway.call_count, 1)
        self.assertEqual(PaymentAttempt.objects.count(), 1)

    @patch('payments.services.gateway_json')
    def test_zarinpal_verifies_original_amount_even_if_rate_changes(self, gateway):
        attempt = self.attempt()
        gateway.return_value = {'data': {'code': 100, 'ref_id': 98765}}
        with override_settings(USD_TO_TOMAN_RATE=Decimal('999')):
            response = self.client.get(reverse('payments:payment_callback'), {'Authority': attempt.external_id, 'Status': 'OK'})
        self.assertEqual(gateway.call_args.kwargs['json']['amount'], attempt.amount)
        self.assertRedirects(response, reverse('payments:payment_success', args=[self.order.pk]), fetch_redirect_response=False)
        self.order.refresh_from_db()
        self.assertTrue(self.order.is_paid)
        self.assertEqual(self.order.ref_id, '98765')

    @patch('payments.services.gateway_json')
    def test_repeated_callback_does_not_verify_or_fulfil_twice(self, gateway):
        attempt = self.attempt()
        gateway.return_value = {'data': {'code': 101, 'ref_id': 123}}
        for _ in range(2):
            self.client.get(reverse('payments:payment_callback'), {'Authority': attempt.external_id, 'Status': 'OK'})
        self.assertEqual(gateway.call_count, 1)
        self.assertEqual(PaymentAttempt.objects.filter(status='succeeded').count(), 1)

    @patch('payments.services.gateway_json')
    def test_cancel_does_not_trust_browser_as_payment_proof(self, gateway):
        attempt = self.attempt()
        gateway.return_value = {'errors': {'code': -21}}
        response = self.client.get(reverse('payments:payment_callback'), {'Authority': attempt.external_id, 'Status': 'NOK'})
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'wasn')
        self.order.refresh_from_db()
        self.assertFalse(self.order.is_paid)
        attempt.refresh_from_db()
        self.assertEqual(attempt.status, 'failed')

    def test_unknown_callback_cannot_select_an_order(self):
        self.assertEqual(self.client.get(reverse('payments:payment_callback'), {'Status': 'OK'}).status_code, 400)
        self.assertEqual(self.client.get(reverse('payments:payment_callback'), {'Authority': 'unknown', 'Status': 'OK'}).status_code, 404)

    @patch('payments.services.gateway_json')
    def test_failed_attempt_can_be_retried_without_losing_order(self, gateway):
        attempt = self.attempt()
        gateway.return_value = {'errors': {'code': -21}}
        self.client.get(reverse('payments:payment_callback'), {'Authority': attempt.external_id, 'Status': 'OK'})
        attempt.refresh_from_db()
        self.assertEqual(attempt.status, 'failed')
        gateway.return_value = {'data': {'code': 100, 'authority': 'authority-2'}}
        response = self.client.post(self.url)
        self.assertEqual(response.status_code, 302)
        self.assertEqual(self.order.payment_attempts.count(), 2)
        self.order.refresh_from_db()
        self.assertFalse(self.order.is_paid)

    @patch('payments.services.gateway_json', side_effect=PaymentError('Unavailable'))
    def test_network_error_keeps_order_pending_and_shows_retry(self, gateway):
        response = self.client.post(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Continue payment')
        self.assertContains(response, 'We couldn')
        self.assertNotContains(response, 'If you were charged')
        self.order.refresh_from_db()
        self.assertFalse(self.order.is_paid)
        self.assertEqual(self.order.payment_attempts.count(), 1)

    def test_success_page_rejects_unpaid_and_other_users(self):
        url = reverse('payments:payment_success', args=[self.order.pk])
        self.assertEqual(self.client.get(url).status_code, 404)
        self.order.is_paid = True
        self.order.save()
        self.client.force_login(self.other)
        self.assertEqual(self.client.get(url).status_code, 404)

    def test_success_receipt_shows_test_mode_and_snapshotted_prices(self):
        from products.models import Product, Category
        from orders.models import OrderItem
        product = Product.objects.create(stock=20, name='Notebook', category=Category.objects.create(name='Books'), price='99.00')
        OrderItem.objects.create(order=self.order, product=product, quantity=2, unit_price='6.25')
        self.order.is_paid = True
        self.order.status = Order.Status.PAID
        self.order.ref_id = 'receipt-test-reference'
        self.order.save()
        self.attempt(status='succeeded', reference=self.order.ref_id)
        response = self.client.get(reverse('payments:payment_success', args=[self.order.pk]))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Test payment complete.')
        self.assertContains(response, 'No real money was charged.')
        self.assertContains(response, 'receipt-test-reference')
        self.assertContains(response, '$ 6.25')
        self.assertNotContains(response, '$ 99.00')
        self.assertContains(response, '12500 IRR')
        self.assertContains(response, 'data-receipt-print')
        self.assertContains(response, 'class="charsu-footer"', count=1)
        self.assertEqual(response.context['item_count'], 2)

    @patch('payments.services.requests.request')
    def test_transport_handles_timeout_http_error_and_invalid_json(self, request):
        request.side_effect = requests.Timeout()
        with self.assertRaises(PaymentError):
            gateway_json('POST', 'https://example.com')
        request.side_effect = None
        request.return_value = Mock()
        request.return_value.raise_for_status.side_effect = requests.HTTPError()
        with self.assertRaises(PaymentError):
            gateway_json('POST', 'https://example.com')
        request.return_value.raise_for_status.side_effect = None
        request.return_value.json.side_effect = ValueError()
        with self.assertRaises(PaymentError):
            gateway_json('POST', 'https://example.com')


@override_settings(
    ZARINPAL_LIVE_ENABLED=True, ZARINPAL_LIVE_MERCHANT_ID='live-merchant-fixture',
)
class LivePaymentTests(PaymentCase):
    def use_provider(self, provider):
        self.order.payment_provider = provider
        self.order.save()

    def test_checkout_excludes_test_mode_when_live_enabled(self):
        from orders.forms import OrderForm
        form = OrderForm()
        choices = dict(form.fields['payment_provider'].choices)
        self.assertNotIn('zarinpal', choices)
        self.assertIn('zarinpal_live', choices)
        from django.template.loader import render_to_string
        html = render_to_string('orders/includes/payment_methods.html', {'form': form, 'LANGUAGE_CODE': 'en'})
        self.assertIn('Iranian payment gateway', html)
        self.assertIn('Real transactions', html)
        self.assertIn('Currently unavailable', html)

    def test_test_gateway_cannot_start_when_live_enabled(self):
        from .services import get_gateway
        with self.assertRaises(PaymentError):
            get_gateway('zarinpal').merchant_id()

    def test_live_modes_are_disabled_without_configuration(self):
        from orders.forms import OrderForm
        with override_settings(ZARINPAL_LIVE_ENABLED=False):
            form = OrderForm({'payment_provider': 'zarinpal_live'})
            self.assertFalse(form.is_valid())
            self.assertIn('payment_provider', form.errors)
            self.assertNotIn('zarinpal_live', dict(form.fields['payment_provider'].choices))
            self.assertNotIn('zarinpal_live', [option['id'] for option in form.payment_options])

    def test_live_payment_cannot_start_with_http_callback(self):
        self.use_provider('zarinpal_live')
        response = self.client.post(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertFalse(self.order.is_paid)

    @patch('payments.services.gateway_json')
    def test_live_zarinpal_uses_live_host_and_merchant_for_create_and_verify(self, gateway):
        self.use_provider('zarinpal_live')
        gateway.return_value = {'data': {'code': 100, 'authority': 'live-authority'}}
        response = self.client.post(self.url, secure=True)
        self.assertRedirects(response, 'https://www.zarinpal.com/pg/StartPay/live-authority', fetch_redirect_response=False)
        self.assertIn('https://api.zarinpal.com/', gateway.call_args.args[1])
        self.assertEqual(gateway.call_args.kwargs['json']['merchant_id'], 'live-merchant-fixture')
        self.assertIn('/payments/callback/live/', gateway.call_args.kwargs['json']['callback_url'])
        self.assertEqual(self.order.payment_attempts.get().provider, 'zarinpal_live')
        gateway.return_value = {'data': {'code': 100, 'ref_id': 456789}}
        self.client.get(reverse('payments:payment_callback_live'), {'Authority': 'live-authority', 'Status': 'OK'})
        self.assertIn('https://api.zarinpal.com/', gateway.call_args.args[1])
        self.assertEqual(gateway.call_args.kwargs['json']['merchant_id'], 'live-merchant-fixture')
        self.order.refresh_from_db()
        self.assertTrue(self.order.is_paid)

    def test_test_zarinpal_does_not_switch_to_live_when_legacy_flag_changes(self):
        from .services import get_gateway
        with override_settings(ZARINPAL_SANDBOX=False):
            self.assertIn('sandbox.zarinpal.com', get_gateway('zarinpal').endpoint('verify'))

    def test_live_receipt_uses_live_label_and_real_payment_heading(self):
        self.use_provider('zarinpal_live')
        self.order.is_paid = True
        self.order.status = Order.Status.PAID
        self.order.save()
        response = self.client.get(reverse('payments:payment_success', args=[self.order.pk]))
        self.assertContains(response, 'Payment successful.')
        self.assertContains(response, 'receipt-mode-live')
        self.assertNotContains(response, 'No real money was charged.')

@skipUnlessDBFeature('has_select_for_update')
@override_settings(ZARINPAL_MERCHANT_ID='test-merchant', ZARINPAL_SANDBOX=True, USD_TO_TOMAN_RATE=Decimal('100'))
class PaymentConcurrencyTests(TransactionTestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(username='concurrent-payer')
        self.order = Order.objects.create(user=self.user, subtotal='12.50', total_price='12.50')

    def run_concurrently(self, operation):
        from concurrent.futures import ThreadPoolExecutor
        from threading import Barrier
        from django.db import connections
        barrier = Barrier(2)

        def worker():
            try:
                barrier.wait(timeout=10)
                return operation()
            finally:
                connections.close_all()

        with ThreadPoolExecutor(max_workers=2) as executor:
            tasks = [executor.submit(worker) for _ in range(2)]
            return [task.result(timeout=15) for task in tasks]

    @patch('payments.services.gateway_json')
    def test_concurrent_starts_only_create_one_gateway_payment(self, gateway):
        from django.test import RequestFactory
        from .flow import start_payment
        gateway.return_value = {'data': {'code': 100, 'authority': 'concurrent-authority'}}
        request = RequestFactory().post('/')
        results = self.run_concurrently(lambda: start_payment(self.order.pk, self.user, request))
        self.assertEqual(results[0], results[1])
        self.assertEqual(gateway.call_count, 1)
        self.assertEqual(self.order.payment_attempts.count(), 1)

    @patch('payments.services.gateway_json')
    def test_concurrent_callbacks_only_settle_once(self, gateway):
        from .flow import settle_attempt
        attempt = PaymentAttempt.objects.create(order=self.order, provider='zarinpal',
            amount=12500, currency='IRR', external_id='concurrent-authority')
        gateway.return_value = {'data': {'code': 100, 'ref_id': 12345}}
        self.run_concurrently(lambda: settle_attempt(attempt.pk))
        self.assertEqual(gateway.call_count, 1)
        self.order.refresh_from_db()
        self.assertTrue(self.order.is_paid)
