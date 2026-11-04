from django.test import TestCase
from django.urls import reverse
from products.models import Category, Product


class LandingTests(TestCase):
    def test_english_is_default_even_with_persian_browser_preference(self):
        response = self.client.get(reverse('home'), HTTP_ACCEPT_LANGUAGE='fa')
        self.assertEqual(response.context['landing_data']['language'], 'en')
        self.assertContains(response, '<html lang="en" dir="ltr">')

    def test_language_switch_persists_and_updates_document_direction(self):
        response = self.client.post(reverse('set_language'), {'language': 'fa', 'next': reverse('home')}, follow=True)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.context['landing_data']['language'], 'fa')
        self.assertContains(response, '<html lang="fa" dir="rtl">')
        response = self.client.post(reverse('set_language'), {'language': 'en', 'next': reverse('home')}, follow=True)
        self.assertEqual(response.context['landing_data']['language'], 'en')
        self.assertContains(response, '<html lang="en" dir="ltr">')

    def test_empty_store_renders_react_mount(self):
        response = self.client.get(reverse('home'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'id="landing-root"')
        self.assertEqual(response.context['landing_data']['products'], [])
