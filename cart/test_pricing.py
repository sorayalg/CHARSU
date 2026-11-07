from decimal import Decimal

from django.test import TestCase, RequestFactory
from django.urls import reverse

from products.models import Category, Product
from .cart import Cart


class DiscountedCartTests(TestCase):
    def setUp(self):
        category = Category.objects.create(name='Cart pricing')
        self.sale = Product.objects.create(name='Discounted notebook', category=category, price='12.50', discount_price='9.99', stock=20)
        self.regular = Product.objects.create(name='Regular notebook', category=category, price='5.25', stock=20)
        session = self.client.session
        session['cart'] = {str(self.sale.pk): {'quantity': 2}, str(self.regular.pk): {'quantity': 1}}
        session.save()

    def test_cart_totals_and_sidebar_use_discounted_unit_prices(self):
        request = RequestFactory().get('/')
        request.session = self.client.session
        cart = Cart(request)
        items = {item['product'].pk: item for item in cart}
        self.assertEqual(items[self.sale.pk]['price'], Decimal('9.99'))
        self.assertEqual(items[self.sale.pk]['original_price'], Decimal('12.50'))
        self.assertEqual(items[self.sale.pk]['total_price'], Decimal('19.98'))
        self.assertEqual(cart.get_total_price(), Decimal('25.23'))
        response = self.client.get(reverse('cart:cart_detail'))
        self.assertContains(response, '$ 9.99')
        self.assertContains(response, '$ 12.50')
        self.assertEqual(response.context['cart_total'], Decimal('25.23'))
        from django.template.loader import render_to_string
        sidebar = render_to_string('cart/cart_sidebar.html', {'cart': cart}, request=request)
        self.assertIn('9.99', sidebar)
        self.assertNotIn('12.50', sidebar)

    def test_live_quantity_updates_use_current_discount_and_remove_stale_original_price(self):
        url = reverse('cart:increase_quantity', args=[self.sale.slug])
        response = self.client.post(url, HTTP_ACCEPT='application/json')
        snapshot = response.json()['cart']
        item = next(row for row in snapshot['items'] if row['id'] == self.sale.pk)
        self.assertEqual(item['price'], '9.99')
        self.assertEqual(item['original_price'], '12.50')
        self.assertEqual(item['total'], '29.97')
        self.assertEqual(snapshot['subtotal'], '35.22')
        Product.objects.filter(pk=self.sale.pk).update(discount_price=None)
        snapshot = self.client.post(url, HTTP_ACCEPT='application/json').json()['cart']
        item = next(row for row in snapshot['items'] if row['id'] == self.sale.pk)
        self.assertEqual(item['price'], '12.50')
        self.assertIsNone(item['original_price'])
        self.assertEqual(snapshot['subtotal'], '55.25')

    def test_submitted_price_cannot_override_server_discount(self):
        response = self.client.post(reverse('cart:add_to_cart', args=[self.sale.slug]), {
            'quantity': 1, 'price': '0.01', 'discount_price': '0.01',
        }, HTTP_ACCEPT='application/json')
        self.assertEqual(response.json()['cart']['subtotal'], '35.22')
