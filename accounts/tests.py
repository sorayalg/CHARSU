from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse


class HeaderProfileTests(TestCase):
    def test_signed_in_header_shows_only_first_name_and_signout(self):
        user = get_user_model().objects.create_user(
            username='sara_shop', first_name='Sara', last_name='Ahmadi',
        )
        self.client.force_login(user)
        response = self.client.get(reverse('contactus'))
        self.assertContains(response, 'shared-account-signed-in')
        self.assertContains(response, 'class="shared-profile-name" dir="auto">Sara</span>')
        self.assertNotContains(response, 'Sara Ahmadi')
        self.assertNotContains(response, '@sara_shop')
        self.assertContains(response, 'href="/accounts/signout/"')
        self.assertContains(response, 'class="shared-profile-avatar"')

    def test_missing_full_name_falls_back_to_username(self):
        user = get_user_model().objects.create_user(username='shopper')
        self.client.force_login(user)
        response = self.client.get(reverse('contactus'))
        self.assertContains(response, 'class="shared-profile-name" dir="auto">shopper</span>')

    def test_anonymous_header_keeps_signin_and_signup(self):
        response = self.client.get(reverse('contactus'))
        self.assertNotContains(response, 'shared-profile-copy')
        self.assertContains(response, 'href="/accounts/signin/"')
        self.assertContains(response, 'href="/accounts/signup/"')


class AccountNotificationTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            username='notification-user', first_name='Sara', password='toast-password-482',
        )

    def test_signin_notification_is_personalized_and_shown_once(self):
        response = self.client.post(reverse('account_login'), {
            'login': self.user.username, 'password': 'toast-password-482',
        }, follow=True)
        self.assertContains(response, 'data-toast data-level="success"', count=1)
        self.assertContains(response, 'Welcome back, Sara.')
        self.assertContains(response, 'data-toast-close')
        self.assertNotContains(self.client.get(reverse('storefront')), 'data-toast data-level=')

    def test_signout_notification_uses_updated_copy(self):
        self.client.force_login(self.user)
        response = self.client.post(reverse('account_logout'), follow=True)
        self.assertContains(response, 'data-toast data-level="success"', count=1)
        self.assertContains(response, 'See you next time!')
        self.assertNotContains(response, 'You have signed out.')


class LoginPageTests(TestCase):
    def test_signin_url_and_legacy_redirect_preserve_destination(self):
        self.assertEqual(reverse('account_login'), '/accounts/signin/')
        response = self.client.get('/accounts/login/?next=/cart/')
        self.assertEqual(response.status_code, 307)
        self.assertEqual(response.url, '/accounts/signin/?next=/cart/')

    def test_legacy_login_post_preserves_credentials_and_destination(self):
        response = self.client.post('/accounts/login/', {
            'login': 'shopper', 'password': 'test-login-pass-482', 'next': '/cart/',
        }, follow=True)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.client.session['_auth_user_id'], str(self.user.pk))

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


class SignupPageTests(TestCase):
    def test_signup_uses_shared_layout_and_keeps_destination(self):
        response = self.client.get(reverse('account_signup'), {'next': '/cart/'})
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, '_base.html')
        self.assertContains(response, 'name="next" value="/cart/"')
        self.assertContains(response, 'autocomplete="new-password"', count=2)
        self.assertContains(response, 'csrfmiddlewaretoken')
        self.assertContains(response, 'class="charsu-footer"', count=1)

    def test_mismatched_passwords_keep_contact_fields_and_show_errors(self):
        response = self.client.post(reverse('account_signup'), {
            'username': 'newshopper', 'email': 'newshopper@example.com',
            'password1': 'A-long-passphrase-752!', 'password2': 'different-password',
        })
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.context['form'].errors)
        self.assertContains(response, 'value="newshopper"')
        self.assertContains(response, 'value="newshopper@example.com"')
        self.assertContains(response, 'role="alert"')
        self.assertNotContains(response, 'value="A-long-passphrase-752!"')
        self.assertFalse(get_user_model().objects.filter(username='newshopper').exists())

    def test_valid_signup_creates_account_and_preserves_destination(self):
        response = self.client.post(reverse('account_signup'), {
            'username': 'newshopper', 'email': 'newshopper@example.com',
            'password1': 'A-long-passphrase-752!', 'password2': 'A-long-passphrase-752!',
            'next': '/cart/',
        })
        self.assertRedirects(response, '/cart/', fetch_redirect_response=False)
        user = get_user_model().objects.get(username='newshopper')
        self.assertTrue(user.check_password('A-long-passphrase-752!'))


class SignoutPageTests(TestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(username='signout-shopper')
        self.client.force_login(self.user)

    def test_signout_uses_new_url_and_get_keeps_session(self):
        self.assertEqual(reverse('account_logout'), '/accounts/signout/')
        response = self.client.get(reverse('account_logout'))
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, '_base.html')
        self.assertContains(response, 'Sign out')
        self.assertNotContains(response, 'Log out')
        self.assertContains(response, 'action="/accounts/signout/"')
        self.assertIn('_auth_user_id', self.client.session)

    def test_signout_requires_csrf_and_post_ends_session(self):
        from django.test import Client
        client = Client(enforce_csrf_checks=True)
        client.force_login(self.user)
        self.assertEqual(client.post(reverse('account_logout')).status_code, 403)
        response = self.client.post(reverse('account_logout'))
        self.assertRedirects(response, reverse('storefront'), fetch_redirect_response=False)
        self.assertNotIn('_auth_user_id', self.client.session)

    def test_old_url_preserves_method_and_destination(self):
        response = self.client.get('/accounts/logout/?next=/shop/')
        self.assertEqual(response.status_code, 307)
        self.assertEqual(response.url, '/accounts/signout/?next=/shop/')
        response = self.client.post('/accounts/logout/', follow=True)
        self.assertEqual(response.status_code, 200)
        self.assertNotIn('_auth_user_id', self.client.session)
