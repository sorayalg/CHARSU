from decimal import Decimal

from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.test import TestCase
from django.urls import reverse

from .admin_forms import ProductPricingAdminForm
from .models import Category, Product


class AdminProductPricingTests(TestCase):
    def setUp(self):
        staff = get_user_model().objects.create_superuser('price-editor', 'editor@example.com', 'test-password')
        self.client.force_login(staff)
        self.category = Category.objects.create(name='Admin pricing')
        self.product = Product.objects.create(name='Editable sale', category=self.category, description='Test product',
                                              price='100', discount_price='80', stock=10)
        self.list_url = reverse('admin:products_product_changelist')
        self.change_url = reverse('admin:products_product_change', args=[self.product.pk])

    def list_data(self):
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, 200)
        formset = response.context['cl'].formset
        data = {'form-TOTAL_FORMS': formset.total_form_count(),
                'form-INITIAL_FORMS': formset.initial_form_count(),
                'form-MIN_NUM_FORMS': 0, 'form-MAX_NUM_FORMS': 1000, '_save': 'Save'}
        for form in formset.forms:
            for name in form.fields:
                value = form[name].value()
                if value is True:
                    value = 'on'
                if value is not False:
                    data[form.add_prefix(name)] = '' if value is None else value
        return response, data

    def test_list_has_editable_prices_and_percentage(self):
        response, _ = self.list_data()
        for field in ('price', 'discount_price', 'discount_percentage'):
            self.assertContains(response, f'name="form-0-{field}"')

    def test_percentage_is_editable_and_saves_derived_sale_price_from_list(self):
        _, data = self.list_data()
        data['form-0-discount_percentage'] = '10'
        response = self.client.post(self.list_url, data)
        self.assertEqual(response.status_code, 302)
        self.product.refresh_from_db()
        self.assertEqual(self.product.discount_price, Decimal('90'))

    def test_discount_amount_is_editable_without_reapplying_unchanged_percentage(self):
        _, data = self.list_data()
        data['form-0-discount_price'] = '75'
        self.assertEqual(self.client.post(self.list_url, data).status_code, 302)
        self.product.refresh_from_db()
        self.assertEqual(self.product.discount_price, Decimal('75'))
        response = self.client.get(self.list_url)
        self.assertEqual(response.context['cl'].formset.forms[0].initial['discount_percentage'], Decimal('25'))

    def test_zero_percentage_and_blank_sale_price_each_remove_discount(self):
        for changes in ({'form-0-discount_percentage': '0'}, {'form-0-discount_price': ''}):
            Product.objects.filter(pk=self.product.pk).update(discount_price='80')
            _, data = self.list_data()
            data.update(changes)
            self.assertEqual(self.client.post(self.list_url, data).status_code, 302)
            self.assertIsNone(Product.objects.get(pk=self.product.pk).discount_price)

    def test_conflicting_edits_are_rejected_instead_of_silently_overwritten(self):
        _, data = self.list_data()
        data.update({'form-0-discount_price': '70', 'form-0-discount_percentage': '10'})
        response = self.client.post(self.list_url, data)
        self.assertEqual(response.status_code, 200)
        self.assertIn('discount_price', response.context['cl'].formset.errors[0])
        self.product.refresh_from_db()
        self.assertEqual(self.product.discount_price, Decimal('80'))

    def test_matching_percentage_and_price_changes_are_accepted(self):
        _, data = self.list_data()
        data.update({'form-0-discount_price': '90', 'form-0-discount_percentage': '10'})
        self.assertEqual(self.client.post(self.list_url, data).status_code, 302)
        self.assertEqual(Product.objects.get(pk=self.product.pk).discount_price, Decimal('90'))

    def test_regular_price_can_be_changed_without_compounding_discount(self):
        _, data = self.list_data()
        data['form-0-price'] = '200'
        self.assertEqual(self.client.post(self.list_url, data).status_code, 302)
        self.product.refresh_from_db()
        self.assertEqual(self.product.price, Decimal('200'))
        self.assertEqual(self.product.discount_price, Decimal('80'))

    def test_change_form_contains_percentage_and_can_save_it(self):
        response = self.client.get(self.change_url)
        self.assertContains(response, 'name="discount_percentage"')
        form = response.context['adminform'].form
        data = {name: form[name].value() if form[name].value() is not None else '' for name in form.fields}
        data.update(discount_percentage='15', is_available='on', _save='Save')
        for inline in response.context['inline_admin_formsets']:
            prefix = inline.formset.prefix
            data.update({f'{prefix}-TOTAL_FORMS': 0, f'{prefix}-INITIAL_FORMS': 0,
                         f'{prefix}-MIN_NUM_FORMS': 0, f'{prefix}-MAX_NUM_FORMS': 1000})
        response = self.client.post(self.change_url, data)
        self.assertEqual(response.status_code, 302, response.context['adminform'].form.errors if response.status_code == 200 else '')
        self.assertEqual(Product.objects.get(pk=self.product.pk).discount_price, Decimal('85'))

    def test_new_product_can_be_priced_from_percentage(self):
        response = self.client.get(reverse('admin:products_product_add'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'name="discount_percentage"')
        form = ProductPricingAdminForm({'name': 'New sale', 'category': self.category.pk, 'description': 'New product',
                                        'price': '19.99', 'discount_price': '', 'discount_percentage': '10',
                                        'stock': 5, 'is_available': True})
        self.assertTrue(form.is_valid(), form.errors)
        self.assertEqual(form.save().discount_price, Decimal('17.99'))

    def test_percentage_that_rounds_to_invalid_price_is_rejected(self):
        Product.objects.filter(pk=self.product.pk).update(price='.01', discount_price=None)
        _, data = self.list_data()
        data['form-0-discount_percentage'] = '10'
        response = self.client.post(self.list_url, data)
        self.assertEqual(response.status_code, 200)
        self.assertIn('discount_percentage', response.context['cl'].formset.errors[0])

    def test_view_only_staff_cannot_edit_inline_prices(self):
        staff = get_user_model().objects.create_user('view-prices', is_staff=True)
        staff.user_permissions.add(Permission.objects.get(codename='view_product'))
        _, data = self.list_data()
        self.client.force_login(staff)
        response = self.client.get(self.list_url)
        self.assertNotContains(response, 'name="form-0-discount_percentage"')
        self.assertEqual(self.client.post(self.list_url, data).status_code, 403)
