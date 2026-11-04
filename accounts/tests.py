from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse


class LoginPageTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.user = get_user_model().objects.create_user(
            username='shopper', email='shopper@example.com', password='test-login-pass-482',
        )

    def test_login_inherits_shared_layout_and_preserves_destination(self):
        response = self.client.get(reverse('account_login'), {'next': '/cart/'})
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, '_base.html')
        self.assertTemplateUsed(response, 'includes/site_header.html')
        self.assertContains(response, 'name="next" value="/cart/"')
        self.assertContains(response, 'autocomplete="current-password"')
        self.assertContains(response, 'class="charsu-footer"', count=1)
        self.assertContains(response, 'csrfmiddlewaretoken')

    def test_invalid_password_shows_error_and_keeps_username(self):
        response = self.client.post(reverse('account_login'), {
            'login': 'shopper', 'password': 'wrong-password', 'next': '/cart/',
        })
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'class="login-errors" role="alert"')
        self.assertContains(response, 'value="shopper"')
        self.assertContains(response, 'name="next" value="/cart/"')
        self.assertNotContains(response, 'value="wrong-password"')

    def test_valid_login_redirects_to_requested_destination(self):
        response = self.client.post(reverse('account_login'), {
            'login': 'shopper', 'password': 'test-login-pass-482', 'next': '/cart/',
        })
        self.assertRedirects(response, '/cart/', fetch_redirect_response=False)
        self.assertEqual(self.client.session['_auth_user_id'], str(self.user.pk))
