from decimal import Decimal
from unittest.mock import patch

from payments.services import PaymentError

from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from products.models import Category, Product
from .models import Order


class MyOrdersTests(TestCase):
    def test_guests_must_sign_in(self):
        response = self.client.get(reverse('orders:my_orders'))
        self.assertEqual(response.status_code, 302)
        self.assertIn('next=/orders/my-orders/', response.url)

    def test_only_current_users_orders_are_listed(self):
        user = get_user_model().objects.create_user(username='order-owner')
        other = get_user_model().objects.create_user(username='other-owner')
        own = Order.objects.create(user=user, subtotal='12.50', total_price='12.50')
        Order.objects.create(user=other, subtotal='99.00', total_price='99.00')
        self.client.force_login(user)
        response = self.client.get(reverse('orders:my_orders'))
        self.assertEqual(list(response.context['page_obj']), [own])
        self.assertContains(response, reverse('payments:payment_request', args=[own.pk]))
        self.assertNotContains(response, '$ 99.00')
        self.assertContains(response, 'My orders')

    def test_empty_orders_show_store_link(self):
        self.client.force_login(get_user_model().objects.create_user(username='new-buyer'))
        response = self.client.get(reverse('orders:my_orders'))
        self.assertContains(response, "You haven't placed any orders yet.")
        self.assertContains(response, reverse('storefront'))


class CheckoutTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            username='buyer', first_name='Sara', last_name='Ahmadi', email='sara@example.com',
        )
        category = Category.objects.create(name='Books')
        self.product = Product.objects.create(stock=20, name='Notebook', price='12.50', category=category)
        session = self.client.session
        session['cart'] = {str(self.product.pk): {'quantity': 2}}
        session.save()

    def test_guest_is_sent_to_signin_with_checkout_destination(self):
        response = self.client.get(reverse('orders:checkout'))
        self.assertRedirects(response, '/accounts/signin/?next=/orders/checkout/', fetch_redirect_response=False)

    def test_empty_cart_redirects_without_creating_order(self):
        self.client.force_login(self.user)
        session = self.client.session
        session['cart'] = {}
        session.save()
        response = self.client.post(reverse('orders:checkout'), {})
        self.assertRedirects(response, reverse('cart:cart_detail'))
        self.assertFalse(Order.objects.exists())

    def test_checkout_prefills_identity_and_uses_shared_layout(self):
        self.client.force_login(self.user)
        response = self.client.get(reverse('orders:checkout'))
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, '_base.html')
        self.assertContains(response, 'value="Sara"')
        self.assertContains(response, 'value="sara@example.com"')
        self.assertContains(response, 'autocomplete="street-address"')
        self.assertContains(response, 'form="checkout-form"')
        self.assertEqual(response.context['cart_total'], Decimal('25.00'))

    def test_invalid_form_preserves_input_and_cart(self):
        self.client.force_login(self.user)
        response = self.client.post(reverse('orders:checkout'), {'first_name': 'Updated'})
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'value="Updated"')
        self.assertTrue(response.context['form'].errors)
        self.assertFalse(Order.objects.exists())
        self.assertIn(str(self.product.pk), self.client.session['cart'])

    @patch('payments.services.gateway_json')
    def test_valid_order_uses_cart_prices_and_redirects_to_payment(self, gateway):
        gateway.return_value = {'data': {'code': 100, 'authority': 'checkout-authority'}}
        self.client.force_login(self.user)
        response = self.client.post(reverse('orders:checkout'), {
            'first_name': 'Sara', 'last_name': 'Ahmadi', 'email': 'sara@example.com',
            'phone': '+989121234567', 'country': 'Iran', 'city': 'Tehran',
            'address': 'Example street 12', 'postal_code': '1234567890', 'payment_provider': 'zarinpal',
        })
        order = Order.objects.get()
        self.assertEqual(order.user, self.user)
        self.assertEqual(order.total_price, Decimal('25.00'))
        self.assertEqual(order.items.get().quantity, 2)
        self.assertRedirects(response, 'https://sandbox.zarinpal.com/pg/StartPay/checkout-authority', fetch_redirect_response=False)
        self.assertEqual(order.payment_attempts.get().external_id, 'checkout-authority')
        self.assertEqual(self.client.session['cart'], {})

    @patch('payments.services.gateway_json', side_effect=PaymentError('Unavailable'))
    def test_gateway_failure_preserves_order_and_allows_retry(self, gateway):
        self.client.force_login(self.user)
        response = self.client.post(reverse('orders:checkout'), {
            'first_name': 'Sara', 'last_name': 'Ahmadi', 'email': 'sara@example.com',
            'phone': '+989121234567', 'country': 'Iran', 'city': 'Tehran',
            'address': 'Example street 12', 'postal_code': '1234567890', 'payment_provider': 'zarinpal',
        })
        order = Order.objects.get()
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Continue payment')
        self.assertFalse(order.is_paid)
        self.assertEqual(order.items.count(), 1)
        self.assertEqual(self.client.session['cart'], {})
        with patch('payments.services.gateway_json', return_value={'data': {'code': 100, 'authority': 'retry-authority'}}):
            response = self.client.post(reverse('payments:payment_request', args=[order.pk]))
        self.assertRedirects(response, 'https://sandbox.zarinpal.com/pg/StartPay/retry-authority', fetch_redirect_response=False)
        self.assertEqual(Order.objects.count(), 1)
        self.assertEqual(order.payment_attempts.count(), 1)
