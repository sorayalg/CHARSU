from decimal import Decimal

from django.contrib.admin.models import LogEntry, CHANGE
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.core.exceptions import ValidationError
from django.test import Client, TestCase
from django.urls import reverse

from .models import Category, Product
from .pricing import apply_percentage_discount


class BulkDiscountTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.staff = get_user_model().objects.create_superuser('discount-admin', 'admin@example.com', 'test-password')
        cls.category = Category.objects.create(name='Sale collection')
        cls.other_category = Category.objects.create(name='Other collection')
        cls.first = Product.objects.create(name='First product', category=cls.category, price='100', discount_price='50', stock=10)
        cls.second = Product.objects.create(name='Second product', category=cls.category, price='19.99', stock=10)
        cls.other = Product.objects.create(name='Other product', category=cls.other_category, price='200', stock=10)

    def setUp(self):
        self.client.force_login(self.staff)
        self.url = reverse('admin:products_product_changelist')

    def action(self, *, ids=None, percent=None, across=False, url=None):
        data = {'action': 'percentage_discount', '_selected_action': ids or [self.first.pk],
                'select_across': '1' if across else '0'}
        if percent is not None:
            data.update(percentage=percent, apply_discount='Apply discount')
        return self.client.post(url or self.url, data)

    def test_action_opens_percentage_form_without_changing_prices(self):
        response = self.action(ids=[self.first.pk, self.second.pk])
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'admin/products/percentage_discount.html')
        self.assertEqual(response.context['selected_count'], 2)
        self.assertEqual(response.context['form'].fields['percentage'].initial, 10)
        self.first.refresh_from_db()
        self.assertEqual(self.first.discount_price, Decimal('50'))
        self.assertFalse(LogEntry.objects.exists())

    def test_percentage_uses_regular_price_and_only_selected_products(self):
        response = self.action(ids=[self.first.pk, self.second.pk], percent='10')
        self.assertEqual(response.status_code, 302)
        self.first.refresh_from_db()
        self.second.refresh_from_db()
        self.other.refresh_from_db()
        self.assertEqual(self.first.price, Decimal('100'))
        self.assertEqual(self.first.discount_price, Decimal('90'))
        self.assertEqual(self.second.discount_price, Decimal('17.99'))
        self.assertIsNone(self.other.discount_price)
        self.assertEqual(LogEntry.objects.filter(action_flag=CHANGE).count(), 2)
        self.action(ids=[self.first.pk, self.second.pk], percent='10')
        self.first.refresh_from_db()
        self.assertEqual(self.first.discount_price, Decimal('90'))
        self.assertEqual(LogEntry.objects.count(), 2)

    def test_select_across_applies_to_all_matching_products(self):
        self.action(percent='10', across=True)
        self.assertEqual(list(Product.objects.order_by('pk').values_list('discount_price', flat=True)),
                         [Decimal('90'), Decimal('17.99'), Decimal('180')])

    def test_select_across_respects_current_admin_category_filter(self):
        url = f'{self.url}?category__id__exact={self.category.pk}'
        response = self.action(percent='10', across=True, url=url)
        self.assertEqual(response.status_code, 302)
        self.first.refresh_from_db()
        self.second.refresh_from_db()
        self.other.refresh_from_db()
        self.assertEqual(self.first.discount_price, Decimal('90'))
        self.assertEqual(self.second.discount_price, Decimal('17.99'))
        self.assertIsNone(self.other.discount_price)

    def test_zero_removes_existing_discounts(self):
        self.action(percent='0', across=True)
        self.assertFalse(Product.objects.exclude(discount_price=None).exists())
        self.assertEqual(Product.objects.get(pk=self.first.pk).effective_price, Decimal('100'))

    def test_invalid_percentage_does_not_change_any_product(self):
        for percent in ('100', '-1', 'not-a-number', 'NaN', '10.001'):
            with self.subTest(percent=percent):
                response = self.action(percent=percent, across=True)
                self.assertEqual(response.status_code, 200)
                self.assertTrue(response.context['form'].errors)
                self.first.refresh_from_db()
                self.second.refresh_from_db()
                self.assertEqual(self.first.discount_price, Decimal('50'))
                self.assertIsNone(self.second.discount_price)
        self.assertFalse(LogEntry.objects.exists())

    def test_unrepresentable_discounts_are_skipped_and_decimal_percentages_work(self):
        tiny = Product.objects.create(name='Tiny price', category=self.category, price='.01', stock=10)
        updated, skipped = apply_percentage_discount(Product.objects.all(), Decimal('12.50'))
        self.assertEqual(len(updated), 3)
        self.assertEqual(skipped, 1)
        self.first.refresh_from_db()
        self.assertEqual(self.first.discount_price, Decimal('87.50'))
        tiny.refresh_from_db()
        self.assertIsNone(tiny.discount_price)

    def test_service_rejects_invalid_percentages_before_writing(self):
        for percent in ('bad', '-10', '100', 'Infinity', '10.001'):
            with self.subTest(percent=percent), self.assertRaises(ValidationError):
                apply_percentage_discount(Product.objects.all(), percent)
        self.first.refresh_from_db()
        self.assertEqual(self.first.discount_price, Decimal('50'))

    def test_view_only_staff_cannot_apply_discounts(self):
        staff = get_user_model().objects.create_user('view-only-admin', is_staff=True)
        staff.user_permissions.add(Permission.objects.get(codename='view_product'))
        self.client.force_login(staff)
        self.action(percent='10', across=True)
        self.first.refresh_from_db()
        self.assertEqual(self.first.discount_price, Decimal('50'))
        self.assertFalse(LogEntry.objects.exists())

    def test_csrf_is_required(self):
        client = Client(enforce_csrf_checks=True)
        client.force_login(self.staff)
        response = client.post(self.url, {'action': 'percentage_discount', '_selected_action': self.first.pk,
                                         'percentage': '10', 'apply_discount': 'Apply discount'})
        self.assertEqual(response.status_code, 403)

    def test_changelist_has_global_percentage_field_without_product_selection(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'admin/products/product/change_list.html')
        self.assertContains(response, 'name="_apply_global_discount"')
        self.assertEqual(response.context['global_discount_product_count'], 3)
        self.first.refresh_from_db()
        self.assertEqual(self.first.discount_price, Decimal('50'))

    def test_global_field_applies_to_every_product_despite_filters_and_pagination(self):
        from unittest.mock import patch
        from django.contrib import admin

        with patch.object(admin.site._registry[Product], 'list_per_page', 1):
            url = f'{self.url}?category__id__exact={self.category.pk}'
            response = self.client.post(url, {'_apply_global_discount': '1', 'percentage': '10'})
        self.assertEqual(response.status_code, 302)
        self.assertEqual(list(Product.objects.order_by('pk').values_list('discount_price', flat=True)),
                         [Decimal('90'), Decimal('17.99'), Decimal('180')])
        self.assertEqual(LogEntry.objects.count(), 3)
        self.client.post(self.url, {'_apply_global_discount': '1', 'percentage': '10'})
        self.assertEqual(LogEntry.objects.count(), 3)

    def test_global_field_zero_removes_all_discounts(self):
        self.client.post(self.url, {'_apply_global_discount': '1', 'percentage': '0'})
        self.assertFalse(Product.objects.exclude(discount_price=None).exists())

    def test_global_field_invalid_percentage_preserves_prices(self):
        response = self.client.post(self.url, {'_apply_global_discount': '1', 'percentage': '100'})
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.context['global_discount_form'].errors)
        self.first.refresh_from_db()
        self.assertEqual(self.first.discount_price, Decimal('50'))
        self.assertFalse(LogEntry.objects.exists())

    def test_global_field_requires_change_permission_and_csrf(self):
        staff = get_user_model().objects.create_user('view-global-prices', is_staff=True)
        staff.user_permissions.add(Permission.objects.get(codename='view_product'))
        self.client.force_login(staff)
        response = self.client.get(self.url)
        self.assertNotContains(response, 'name="_apply_global_discount"')
        self.assertEqual(self.client.post(self.url, {'_apply_global_discount': '1', 'percentage': '10'}).status_code, 403)
        client = Client(enforce_csrf_checks=True)
        client.force_login(self.staff)
        self.assertEqual(client.post(self.url, {'_apply_global_discount': '1', 'percentage': '10'}).status_code, 403)
