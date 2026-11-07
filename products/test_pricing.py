from decimal import Decimal

from django.core.exceptions import ValidationError
from django.forms import modelform_factory
from django.test import TestCase
from django.urls import reverse

from .models import Category, Product


class ProductPricingTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.category = Category.objects.create(name='Pricing collection')
        cls.sale = Product.objects.create(name='Sale product', category=cls.category, price='120.00', discount_price='40.00', stock=20)
        cls.regular = Product.objects.create(name='Regular product', category=cls.category, price='80.00', stock=20)

    def test_model_and_catalog_agree_on_discount_and_legacy_invalid_values(self):
        for discount, expected in [(None, '120'), ('40.00', '40'), ('0', '120'), ('-5', '120'), ('120', '120'), ('150', '120')]:
            with self.subTest(discount=discount):
                Product.objects.filter(pk=self.sale.pk).update(discount_price=discount)
                product = Product.objects.with_prices().get(pk=self.sale.pk)
                self.assertEqual(product.effective_price, Decimal(expected))
                self.assertEqual(product.catalog_price, Decimal(expected))
                self.assertEqual(product.has_discount, discount == '40.00')

    def test_invalid_discounts_are_rejected_when_validating_products(self):
        for discount in ('0', '-1', '120', '150'):
            with self.subTest(discount=discount):
                self.sale.discount_price = Decimal(discount)
                with self.assertRaises(ValidationError) as error:
                    self.sale.full_clean()
                self.assertIn('discount_price', error.exception.message_dict)

    def test_product_admin_form_handles_bad_prices_and_can_remove_discount(self):
        form_class = modelform_factory(Product, fields=['name', 'category', 'price', 'discount_price'])
        for price, discount in [('wrong', '10'), ('0', ''), ('100', 'wrong'), ('100', '100')]:
            with self.subTest(price=price, discount=discount):
                form = form_class({'name': self.sale.name, 'category': self.category.pk, 'price': price, 'discount_price': discount}, instance=self.sale)
                self.assertFalse(form.is_valid())
        form = form_class({'name': self.sale.name, 'category': self.category.pk, 'price': '120', 'discount_price': ''}, instance=self.sale)
        self.assertTrue(form.is_valid(), form.errors)
        product = form.save()
        self.assertEqual(product.effective_price, Decimal('120'))
        self.assertFalse(product.has_discount)

    def test_catalog_and_landing_expose_purchase_and_original_price(self):
        for name in ('home', 'storefront'):
            response = self.client.get(reverse(name))
            items = {item['id']: item for item in response.context['landing_data']['products']}
            self.assertEqual(items[self.sale.pk]['price'], '40.00')
            self.assertEqual(items[self.sale.pk]['originalPrice'], '120.00')
            self.assertEqual(items[self.regular.pk]['price'], '80.00')
            self.assertIsNone(items[self.regular.pk]['originalPrice'])

    def test_price_sort_and_all_price_filters_use_discounted_amount(self):
        for params, expected in [
            ({'sort': 'price'}, [self.sale.pk, self.regular.pk]),
            ({'sort': '-price'}, [self.regular.pk, self.sale.pk]),
            ({'price': '0-50'}, [self.sale.pk]),
            ({'min_price': '39.99', 'max_price': '40'}, [self.sale.pk]),
            ({'min_price': '100'}, []),
        ]:
            with self.subTest(params=params):
                response = self.client.get(reverse('storefront'), params)
                self.assertEqual([p['id'] for p in response.context['landing_data']['products']], expected)

    def test_detail_and_related_products_show_both_prices_only_for_sales(self):
        response = self.client.get(self.regular.get_absolute_url())
        self.assertContains(response, '$ 40.00')
        self.assertContains(response, '$ 120.00')
        self.assertContains(response, '$ 80.00')
        response = self.client.get(self.sale.get_absolute_url())
        self.assertContains(response, 'class="pd-price price-current"')
        self.assertContains(response, '$ 40.00')
        self.assertContains(response, '<del class="pricing-original"')
