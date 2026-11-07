from decimal import Decimal
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase, override_settings
from django.urls import reverse

from products.models import Category, Product
from payments.services import ZarinpalGateway
from .models import Order


@override_settings(SHIPPING_FEE_TOMAN=100000, USD_TO_TOMAN_RATE=Decimal('100000'))
class DiscountedCheckoutTests(TestCase):
    def setUp(self):
        user = get_user_model().objects.create_user('discount-buyer')
        self.client.force_login(user)
        category = Category.objects.create(name='Checkout pricing')
        self.product = Product.objects.create(name='Sale headphones', category=category, price='100', discount_price='75', stock=20)
        session = self.client.session
        session['cart'] = {str(self.product.pk): {'quantity': 2}}
        session.save()
        self.data = {'first_name': 'Sara', 'last_name': 'Buyer', 'email': 'buyer@example.com',
                     'phone': '09121234567', 'country': 'Iran', 'city': 'Tehran',
                     'address': 'Example Street', 'postal_code': '1234567890', 'payment_provider': 'zarinpal',
                     'price': '0.01', 'discount': '9999', 'total_price': '0.01'}

    def test_checkout_preview_uses_discount_and_shows_original_line_total(self):
        response = self.client.get(reverse('orders:checkout'))
        self.assertEqual(response.context['cart_total'], Decimal('150'))
        self.assertEqual(response.context['checkout_total'], Decimal('151'))
        self.assertContains(response, '$ 200.00')
        self.assertContains(response, '$ 150.00')

    @patch('orders.views.start_payment', return_value='/payments/test-redirect/')
    def test_order_and_gateway_snapshot_discounted_total_without_double_discount(self, start_payment):
        response = self.client.post(reverse('orders:checkout'), self.data)
        self.assertEqual(response.status_code, 302)
        order = Order.objects.get()
        self.assertEqual(order.items.get().unit_price, Decimal('75'))
        self.assertEqual(order.subtotal, Decimal('150'))
        self.assertEqual(order.discount, Decimal('0'))
        self.assertEqual(order.total_price, Decimal('151'))
        self.assertEqual(ZarinpalGateway().amount(order), 151000000)
        Product.objects.filter(pk=self.product.pk).update(discount_price='50', price='110')
        order.refresh_from_db()
        self.assertEqual(order.items.get().unit_price, Decimal('75'))
        self.assertEqual(order.total_price, Decimal('151'))
        self.assertEqual(ZarinpalGateway().amount(order), 151000000)

    @patch('orders.views.start_payment', return_value='/payments/test-redirect/')
    def test_checkout_uses_current_discount_if_it_changes_after_cart_preview(self, start_payment):
        self.client.get(reverse('orders:checkout'))
        Product.objects.filter(pk=self.product.pk).update(discount_price='60')
        self.client.post(reverse('orders:checkout'), self.data)
        order = Order.objects.get()
        self.assertEqual(order.items.get().unit_price, Decimal('60'))
        self.assertEqual(order.total_price, Decimal('121'))
