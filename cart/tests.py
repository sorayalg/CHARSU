from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import Client, TestCase, override_settings
from django.urls import reverse

from products.models import Category, Product


class CartPageTests(TestCase):
    def setUp(self):
        category = Category.objects.create(name='Accessories')
        self.product = Product.objects.create(stock=20, name='Notebook', category=category, price='12.50')

    def fill_cart(self, quantity=2):
        session = self.client.session
        session['cart'] = {str(self.product.pk): {'quantity': quantity}}
        session.save()

    def test_empty_cart_has_store_link_and_no_checkout(self):
        response = self.client.get(reverse('cart:cart_detail'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'cart-empty')
        self.assertNotContains(response, 'class="cart-summary"')
        self.assertContains(response, 'href="/shop/"')
        self.assertContains(response, 'class="charsu-footer"', count=1)

    def test_cart_renders_correct_totals_and_signin_destination(self):
        self.fill_cart()
        response = self.client.get(reverse('cart:cart_detail'))
        self.assertEqual(response.context['cart_total'], Decimal('25.00'))
        self.assertEqual(response.context['cart_quantity'], 2)
        self.assertContains(response, 'Notebook')
        self.assertContains(response, 'href="/accounts/signin/?next=/orders/checkout/"')
        self.assertContains(response, 'action="/cart/remove/notebook/"')

    def test_signed_in_cart_links_to_checkout(self):
        self.fill_cart()
        self.client.force_login(get_user_model().objects.create_user(username='buyer'))
        response = self.client.get(reverse('cart:cart_detail'))
        self.assertContains(response, 'href="/orders/checkout/"')
        self.assertNotContains(response, 'Sign in to checkout')

    def test_quantity_changes_and_remove(self):
        self.fill_cart()
        self.client.post(reverse('cart:increase_quantity', args=[self.product.slug]))
        self.assertEqual(self.client.session['cart'][str(self.product.pk)]['quantity'], 3)
        self.client.post(reverse('cart:decrease_quantity', args=[self.product.slug]))
        self.assertEqual(self.client.session['cart'][str(self.product.pk)]['quantity'], 2)
        response = self.client.post(reverse('cart:remove_cart', args=[self.product.slug]))
        self.assertRedirects(response, reverse('cart:cart_detail'))
        self.assertNotIn(str(self.product.pk), self.client.session['cart'])

    def test_remove_requires_post_and_csrf(self):
        self.fill_cart()
        url = reverse('cart:remove_cart', args=[self.product.slug])
        self.assertEqual(self.client.get(url).status_code, 405)
        self.assertEqual(Client(enforce_csrf_checks=True).post(url).status_code, 403)


class LiveCartTests(TestCase):
    def setUp(self):
        category = Category.objects.create(name='Accessories')
        self.product = Product.objects.create(stock=4, name='Notebook', category=category, price='12.50')
        self.url = reverse('cart:add_to_cart', args=[self.product.slug])

    def add(self, quantity=1, **extra):
        return self.client.post(self.url, {'quantity':quantity, **extra}, HTTP_ACCEPT='application/json')

    def test_add_returns_persisted_quantity_and_exact_subtotal_without_redirect(self):
        response = self.add(2)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['cart'], {'quantity':2, 'subtotal':'25.00', 'currency':'USD'})
        self.assertTrue(response.json()['ok'])
        response = self.add(1, price='0.01', subtotal='0.01')
        self.assertEqual(response.json()['cart'], {'quantity':3, 'subtotal':'37.50', 'currency':'USD'})
        self.assertEqual(self.client.session['cart'][str(self.product.pk)]['quantity'], 3)
        page = self.client.get(reverse('cart:cart_detail'))
        self.assertEqual(page.context['cart_quantity'], 3)
        self.assertEqual(page.context['cart_total'], Decimal('37.50'))

    def test_total_includes_all_cart_products(self):
        other = Product.objects.create(stock=5, name='Pen', category=self.product.category, price='0.10')
        self.client.post(reverse('cart:add_to_cart', args=[other.slug]), {'quantity':3})
        response = self.add()
        self.assertEqual(response.json()['cart']['quantity'], 4)
        self.assertEqual(response.json()['cart']['subtotal'], '12.80')

    def test_invalid_quantities_do_not_change_cart(self):
        self.add()
        for value in [0, -1, 21, 'abc', '1.5', '']:
            with self.subTest(quantity=value):
                response = self.add(value)
                self.assertEqual(response.status_code, 400)
                self.assertFalse(response.json()['ok'])
                self.assertEqual(response.json()['cart']['quantity'], 1)
                self.assertEqual(response.json()['cart']['subtotal'], '12.50')

    def test_insufficient_stock_preserves_existing_cart(self):
        self.add(3)
        response = self.add(2)
        self.assertEqual(response.status_code, 409)
        self.assertFalse(response.json()['ok'])
        self.assertEqual(response.json()['cart']['quantity'], 3)
        self.assertEqual(self.client.session['cart'][str(self.product.pk)]['quantity'], 3)

    def test_unavailable_product_and_missing_product_return_json_errors(self):
        for changes in [{'stock':0}, {'stock':4, 'is_available':False}]:
            Product.objects.filter(pk=self.product.pk).update(**changes)
            response = self.add()
            self.assertEqual(response.status_code, 409)
            self.assertEqual(response.json()['cart']['subtotal'], '0.00')
            self.assertNotIn(str(self.product.pk), self.client.session['cart'])
        response = self.client.post(reverse('cart:add_to_cart', args=['missing-product']), {'quantity':1}, HTTP_ACCEPT='application/json')
        self.assertEqual(response.status_code, 404)
        self.assertFalse(response.json()['ok'])

    def test_live_cart_preserves_csrf_and_post_requirements(self):
        self.assertEqual(self.client.get(self.url, HTTP_ACCEPT='application/json').status_code, 405)
        client = Client(enforce_csrf_checks=True)
        self.assertEqual(client.post(self.url, {'quantity':1}, HTTP_ACCEPT='application/json').status_code, 403)
        response = client.get(self.product.get_absolute_url())
        self.assertContains(response, 'data-cart-add')
        token = client.cookies['csrftoken'].value
        response = client.post(self.url, {'quantity':1, 'csrfmiddlewaretoken':token}, HTTP_ACCEPT='application/json')
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()['ok'])

    def test_ajax_success_does_not_leave_duplicate_notifications_after_navigation(self):
        self.add()
        response = self.client.get(reverse('storefront'))
        self.assertNotContains(response, 'data-toast data-level="success"')
        self.assertContains(response, 'data-cart-count')
        self.assertContains(response, 'data-cart-subtotal')

    def test_regular_post_still_redirects_with_success_message(self):
        response = self.client.post(self.url, {'quantity':1})
        self.assertRedirects(response, self.product.get_absolute_url(), fetch_redirect_response=False)
        response = self.client.get(self.product.get_absolute_url())
        self.assertContains(response, 'data-toast data-level="success"', count=1)

    @override_settings(SHIPPING_FEE_TOMAN=100000, USD_TO_TOMAN_RATE=Decimal('100000'))
    def test_live_quantity_changes_update_line_totals_and_shipping_total(self):
        self.add(1)
        response = self.client.post(reverse('cart:increase_quantity', args=[self.product.slug]), HTTP_ACCEPT='application/json')
        self.assertEqual(response.status_code, 200)
        cart = response.json()['cart']
        self.assertEqual(cart['quantity'], 2)
        self.assertEqual(cart['subtotal'], '25.00')
        self.assertEqual(cart['total'], '26.00')
        self.assertEqual(cart['shipping_fee_toman'], 100000)
        self.assertEqual(cart['items'], [{
            'id': self.product.pk, 'quantity': 2, 'price': '12.50', 'total': '25.00',
            'limit': 4, 'available': True,
        }])
        response = self.client.post(reverse('cart:decrease_quantity', args=[self.product.slug]), HTTP_ACCEPT='application/json')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['cart']['quantity'], 1)
        self.assertEqual(response.json()['cart']['total'], '13.50')

    def test_live_increase_at_stock_limit_returns_current_cart_without_changing_it(self):
        self.add(4)
        response = self.client.post(reverse('cart:increase_quantity', args=[self.product.slug]), HTTP_ACCEPT='application/json')
        self.assertEqual(response.status_code, 409)
        self.assertFalse(response.json()['ok'])
        self.assertEqual(response.json()['cart']['items'][0]['quantity'], 4)
        self.assertEqual(response.json()['cart']['total'], '50.00')
        self.assertEqual(self.client.session['cart'][str(self.product.pk)]['quantity'], 4)

    @override_settings(SHIPPING_FEE_TOMAN=100000, USD_TO_TOMAN_RATE=Decimal('100000'))
    def test_removing_last_product_returns_an_empty_cart_without_shipping(self):
        self.add(2)
        response = self.client.post(reverse('cart:remove_cart', args=[self.product.slug]), HTTP_ACCEPT='application/json')
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()['ok'])
        self.assertEqual(response.json()['cart'], {
            'quantity':0, 'subtotal':'0.00', 'currency':'USD', 'items':[],
            'shipping_fee_toman':0, 'total':'0.00',
        })
        self.assertNotIn(str(self.product.pk), self.client.session['cart'])
        self.assertNotContains(self.client.get(reverse('cart:cart_detail')), 'data-toast data-level="success"')

    def test_removing_one_product_keeps_the_other_cart_row_and_its_total(self):
        self.add(2)
        other = Product.objects.create(stock=5, name='Pen', category=self.product.category, price='0.10')
        self.client.post(reverse('cart:add_to_cart', args=[other.slug]), {'quantity':3})
        response = self.client.post(reverse('cart:remove_cart', args=[self.product.slug]), HTTP_ACCEPT='application/json')
        cart = response.json()['cart']
        self.assertEqual(cart['quantity'], 3)
        self.assertEqual(cart['subtotal'], '0.30')
        self.assertEqual([item['id'] for item in cart['items']], [other.pk])

    def test_mutations_require_post_and_csrf_and_cannot_recreate_a_removed_product(self):
        for name in ('increase_quantity', 'decrease_quantity', 'remove_cart'):
            url = reverse(f'cart:{name}', args=[self.product.slug])
            self.assertEqual(self.client.get(url, HTTP_ACCEPT='application/json').status_code, 405)
            self.assertEqual(Client(enforce_csrf_checks=True).post(url, HTTP_ACCEPT='application/json').status_code, 403)
        response = self.client.post(reverse('cart:increase_quantity', args=[self.product.slug]), HTTP_ACCEPT='application/json')
        self.assertEqual(response.status_code, 409)
        self.assertEqual(response.json()['cart']['items'], [])
        self.assertNotIn(str(self.product.pk), self.client.session['cart'])
