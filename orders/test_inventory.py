from decimal import Decimal
from unittest.mock import patch
from datetime import timedelta
from io import StringIO

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase, TransactionTestCase, override_settings, skipUnlessDBFeature
from django.urls import reverse
from django.core.management import call_command
from django.utils import timezone

from cart.cart import Cart
from payments.models import PaymentAttempt
from payments.services import PaymentError, ZarinpalGateway
from products.models import Category, Product
from .inventory import reserve_order, cancel_order
from .models import Order, OrderItem
from .shipping import shipping_quote


class InventoryTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(username='inventory-buyer')
        self.product = Product.objects.create(name='Last item', category=Category.objects.create(name='Stock'), price='10', stock=1)
        self.order = self.make_order()

    def make_order(self):
        order = Order.objects.create(user=self.user, subtotal=10, total_price=10)
        OrderItem.objects.create(order=order, product=self.product, quantity=1, unit_price=10)
        return order

    def test_last_item_cannot_be_reserved_twice(self):
        reserve_order(self.order)
        reserve_order(self.order)
        other_order = self.make_order()
        with self.assertRaises(ValidationError):
            reserve_order(other_order)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 0)
        other_order.refresh_from_db()
        self.assertFalse(other_order.stock_reserved)

    def test_cancellation_restocks_only_once(self):
        reserve_order(self.order)
        cancel_order(self.order.pk, self.user)
        cancel_order(self.order.pk, self.user)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 1)

    def test_expiry_only_releases_old_orders_without_external_attempts(self):
        reserve_order(self.order)
        Order.objects.filter(pk=self.order.pk).update(created_at=timezone.now() - timedelta(hours=25))
        out = StringIO()
        call_command('expire_reservations', stdout=out)
        self.order.refresh_from_db()
        self.product.refresh_from_db()
        self.assertEqual(self.order.status, Order.Status.CANCELED)
        self.assertEqual(self.product.stock, 1)
        self.assertIn('Cancelled 1', out.getvalue())

    def test_expiry_retains_orders_with_external_attempts(self):
        reserve_order(self.order)
        Order.objects.filter(pk=self.order.pk).update(created_at=timezone.now() - timedelta(hours=25))
        PaymentAttempt.objects.create(order=self.order, provider='zarinpal', amount=1000,
                                      currency='IRR', external_id='unresolved')
        out = StringIO()
        call_command('expire_reservations', stdout=out)
        self.order.refresh_from_db()
        self.product.refresh_from_db()
        self.assertEqual(self.order.status, Order.Status.PENDING)
        self.assertEqual(self.product.stock, 0)
        self.assertIn('1 require payment reconciliation', out.getvalue())

    def test_unresolved_gateway_payment_keeps_stock_reserved(self):
        reserve_order(self.order)
        PaymentAttempt.objects.create(order=self.order, provider='zarinpal', amount=1000, currency='IRR', external_id='unknown-status')
        with patch('payments.services.gateway_json', side_effect=PaymentError('Unavailable')):
            with self.assertRaises(PaymentError):
                cancel_order(self.order.pk, self.user)
        self.order.refresh_from_db()
        self.product.refresh_from_db()
        self.assertEqual(self.order.status, Order.Status.PENDING)
        self.assertTrue(self.order.stock_reserved)
        self.assertEqual(self.product.stock, 0)

    def test_cancellation_detects_paid_gateway_attempt_and_preserves_settlement(self):
        reserve_order(self.order)
        PaymentAttempt.objects.create(order=self.order, provider='zarinpal', amount=1000, currency='IRR', external_id='paid-status')
        with patch('payments.services.gateway_json', return_value={'data': {'code': 100, 'ref_id': 123}}):
            result = cancel_order(self.order.pk, self.user)
        self.assertTrue(result.is_paid)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 0)

    def test_checkout_insufficient_stock_keeps_cart_and_creates_no_new_order(self):
        self.client.force_login(self.user)
        session = self.client.session
        session['cart'] = {str(self.product.pk): {'quantity': 2}}
        session.save()
        response = self.client.post(reverse('orders:checkout'), {
            'first_name': 'Sara', 'last_name': 'Buyer', 'email': 'sara@example.com',
            'phone': '09121234567', 'country': 'Iran', 'city': 'Tehran',
            'address': 'Example', 'postal_code': '1234567890', 'payment_provider': 'zarinpal',
        })
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Insufficient stock')
        self.assertEqual(Order.objects.count(), 1)
        self.assertIn(str(self.product.pk), self.client.session['cart'])
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 1)

    def test_cart_rejects_unavailable_and_excess_quantity(self):
        from django.test import RequestFactory
        request = RequestFactory().get('/')
        request.session = self.client.session
        cart = Cart(request)
        cart.add(self.product)
        with self.assertRaises(ValidationError):
            cart.add(self.product)
        self.product.is_available = False
        with self.assertRaises(ValidationError):
            cart.add(self.product)

    @override_settings(SHIPPING_FEE_TOMAN=100000, USD_TO_TOMAN_RATE=Decimal('170000'))
    def test_shipping_is_exact_in_gateway_currency(self):
        fee, usd = shipping_quote()
        self.assertEqual(fee, 100000)
        self.assertEqual(usd, Decimal('0.59'))
        self.order.shipping_cost = usd
        self.order.shipping_fee_toman = fee
        self.order.total_price = Decimal('10') + usd
        self.assertEqual(ZarinpalGateway().amount(self.order), 18000000)

    def test_cancellation_rejects_another_user(self):
        other = get_user_model().objects.create_user(username='not-owner')
        self.client.force_login(other)
        self.assertEqual(self.client.post(reverse('orders:cancel_my_order', args=[self.order.pk])).status_code, 404)
        self.client.force_login(self.user)
        self.assertEqual(self.client.get(reverse('orders:cancel_my_order', args=[self.order.pk])).status_code, 405)

    @override_settings(SHIPPING_FEE_TOMAN=100000, USD_TO_TOMAN_RATE=Decimal('170000'))
    @patch('payments.services.gateway_json', return_value={'data': {'code': 100, 'authority': 'shipping-test'}})
    def test_checkout_snapshots_shipping_reserves_stock_and_sends_exact_amount(self, gateway):
        self.client.force_login(self.user)
        session = self.client.session
        session['cart'] = {str(self.product.pk): {'quantity': 1}}
        session.save()
        response = self.client.post(reverse('orders:checkout'), {
            'first_name': 'Sara', 'last_name': 'Buyer', 'email': 'sara@example.com',
            'phone': '09121234567', 'country': 'Iran', 'city': 'Tehran',
            'address': 'Example', 'postal_code': '1234567890', 'payment_provider': 'zarinpal',
        })
        self.assertEqual(response.status_code, 302)
        order = Order.objects.exclude(pk=self.order.pk).get()
        self.assertTrue(order.stock_reserved)
        self.assertEqual(order.shipping_fee_toman, 100000)
        self.assertEqual(order.total_price, Decimal('10.59'))
        self.assertEqual(gateway.call_args.kwargs['json']['amount'], 18000000)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 0)


@skipUnlessDBFeature('has_select_for_update')
class InventoryConcurrencyTests(TransactionTestCase):
    def test_two_orders_cannot_reserve_the_last_item(self):
        from concurrent.futures import ThreadPoolExecutor
        from threading import Barrier
        from django.db import connections
        user = get_user_model().objects.create_user(username='concurrent-stock-buyer')
        product = Product.objects.create(name='Single item', category=Category.objects.create(name='Single'), price=10, stock=1)
        orders = []
        for _ in range(2):
            order = Order.objects.create(user=user, subtotal=10, total_price=10)
            OrderItem.objects.create(order=order, product=product, quantity=1, unit_price=10)
            orders.append(order.pk)
        barrier = Barrier(2)

        def worker(pk):
            try:
                order = Order.objects.get(pk=pk)
                barrier.wait(timeout=10)
                try:
                    reserve_order(order)
                    return True
                except ValidationError:
                    return False
            finally:
                connections.close_all()

        with ThreadPoolExecutor(max_workers=2) as executor:
            results = list(executor.map(worker, orders))
        self.assertEqual(sorted(results), [False, True])
        product.refresh_from_db()
        self.assertEqual(product.stock, 0)
        self.assertEqual(Order.objects.filter(stock_reserved=True).count(), 1)
