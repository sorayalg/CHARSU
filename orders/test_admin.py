from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from .models import Order


class ShippingAdminTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_superuser(username='shipping-admin', password='test-password')
        self.client.force_login(self.user)
        self.order = Order.objects.create(user=self.user, subtotal=10, total_price=10)

    def test_shipping_fields_are_visible_in_order_form(self):
        response = self.client.get(reverse('admin:orders_order_change', args=[self.order.pk]))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'ارسال و رهگیری سفارش')
        self.assertContains(response, 'name="tracking_code"')
        self.assertContains(response, 'کد رهگیری مرسوله')
        self.assertContains(response, 'name="shipping_method"')

    def test_shipping_actions_are_visible_in_order_list(self):
        response = self.client.get(reverse('admin:orders_order_changelist'))
        self.assertEqual(response.status_code, 200)
        for action in ['mark_processing', 'mark_shipped', 'mark_delivered']:
            self.assertContains(response, f'value="{action}"')
