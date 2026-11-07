from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse


class SharedNavigationTests(TestCase):
    def assert_shared_navigation(self, response):
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'includes/site_rail.html')
        self.assertContains(response, 'class="site-rail-nav"', count=1)
        self.assertContains(response, 'class="shared-account-dock"', count=1)
        self.assertContains(response, 'class="charsu-footer"', count=1)
        self.assertNotContains(response, 'class="shop-icon-rail"')

    def test_public_pages_share_navigation_and_footer(self):
        for name in ('home', 'storefront', 'contactus', 'cart:cart_detail',
                     'account_login', 'account_signup', 'account_reset_password'):
            with self.subTest(page=name):
                self.assert_shared_navigation(self.client.get(reverse(name)))

    def test_signed_in_account_pages_and_landing_share_navigation(self):
        user = get_user_model().objects.create_user(
            username='navigation-shopper', password='Navigation-password-42',
        )
        self.client.force_login(user)
        for name in ('home', 'storefront', 'account_profile', 'orders:my_orders',
                     'account_email', 'account_change_password'):
            with self.subTest(page=name):
                response = self.client.get(reverse(name))
                self.assert_shared_navigation(response)
                self.assertContains(response, 'shared-account-signed-in')

    def test_current_page_is_announced_in_shared_rail(self):
        response = self.client.get(reverse('home'))
        self.assertContains(response, 'title="Home" aria-current="page"')

    def test_password_reset_form_and_confirmation_keep_shared_layout(self):
        response = self.client.post(reverse('account_reset_password'), {'email': 'invalid'})
        self.assert_shared_navigation(response)
        self.assertContains(response, 'errorlist')
        response = self.client.post(reverse('account_reset_password'),
                                    {'email': 'unknown@example.com'}, follow=True)
        self.assert_shared_navigation(response)
        self.assertContains(response, 'Check your email.')

    def test_expired_password_link_keeps_navigation_and_offers_retry(self):
        response = self.client.get(reverse('account_reset_password_from_key',
                                           kwargs={'uidb36': 'a', 'key': 'invalid'}), follow=True)
        self.assert_shared_navigation(response)
        self.assertContains(response, 'Request a new link')
