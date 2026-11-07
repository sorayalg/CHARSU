from django.test import TestCase
from django.urls import reverse
from products.models import Category, Product


class LandingTests(TestCase):
    def test_pages_inherit_one_header_and_footer_with_identical_icons(self):
        import re

        icons = None
        for name in ('home', 'storefront', 'contactus', 'account_login', 'cart:cart_detail'):
            with self.subTest(page=name):
                response = self.client.get(reverse(name))
                self.assertTemplateUsed(response, '_base.html')
                self.assertTemplateUsed(response, 'includes/site_header.html')
                self.assertTemplateUsed(response, 'includes/site_footer.html')
                body = response.content.decode()
                self.assertEqual(body.count('<header class="shared-site-header'), 1)
                self.assertContains(response, 'class="charsu-footer"', count=1)
                header = body.split('<header class="shared-site-header', 1)[1].split('</header>', 1)[0]
                page_icons = re.findall(r'<path d="([^"]+)"', header)
                self.assertEqual(len(page_icons), 4)
                if icons is None:
                    icons = page_icons
                self.assertEqual(page_icons, icons)
                self.assertNotIn('class="fa ', header)

    def test_shared_header_preserves_language_return_url_and_landing_theme(self):
        response = self.client.get(reverse('storefront'), {'q': 'notebook', 'page': 2})
        self.assertContains(response, 'name="next" value="/shop/?q=notebook&amp;page=2"')
        response = self.client.get(reverse('home'))
        self.assertContains(response, 'shared-site-header shared-dark')
        self.assertContains(response, 'charsu-logo-dark.svg')
        response = self.client.post(reverse('set_language'), {
            'language': 'fa', 'next': reverse('contactus'),
        }, follow=True)
        self.assertContains(response, '<html lang="fa" dir="rtl">')
        self.assertContains(response, 'name="language" value="en"')

    def test_shared_charsu_identity_on_react_and_legacy_pages(self):
        category = Category.objects.create(name='Books')
        product = Product.objects.create(stock=20, name='Notebook', category=category, price='12.50')
        urls = [reverse(name) for name in (
            'home', 'storefront', 'contactus',
            'account_login', 'account_signup', 'account_reset_password', 'cart:cart_detail',
        )] + [product.get_absolute_url()]
        for url in urls:
            with self.subTest(url=url):
                response = self.client.get(url)
                self.assertEqual(response.status_code, 200)
                self.assertContains(response, 'class="charsu-footer"', count=1)
                self.assertContains(response, 'charsu-logo-dark.svg')
                self.assertContains(response, 'CHARSU')
                self.assertNotContains(response, 'sola_shop_logo.png')

    def test_landing_opens_a_separate_storefront(self):
        response = self.client.get(reverse('home'))
        self.assertEqual(response.context['landing_data']['page'], 'landing')
        self.assertEqual(response.context['landing_data']['shopUrl'], reverse('storefront'))
        response = self.client.get(reverse('storefront'))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.context['landing_data']['page'], 'shop')

    def test_storefront_search_category_and_sort(self):
        parent = Category.objects.create(name='Accessories')
        child = Category.objects.create(name='Headphones', parent=parent)
        other = Category.objects.create(name='Books')
        Product.objects.create(stock=20, name='Studio headphones', category=child, price='90')
        Product.objects.create(stock=20, name='Travel headphones', category=child, price='50')
        Product.objects.create(stock=20, name='Other headphones', category=other, price='10')
        response = self.client.get(reverse('storefront'), {'category': parent.pk, 'q': 'headphones', 'sort': 'price'})
        products = response.context['landing_data']['products']
        self.assertEqual([p['name'] for p in products], ['Travel headphones', 'Studio headphones'])

    def test_storefront_paginates_and_preserves_real_cart_routes(self):
        category = Category.objects.create(name='Books')
        for index in range(13):
            Product.objects.create(stock=20, name=f'Book {index}', category=category, price='12')
        response = self.client.get(reverse('storefront'), {'page': 2})
        data = response.context['landing_data']
        self.assertEqual(len(data['products']), 1)
        self.assertEqual(data['totalProducts'], 13)
        self.assertTrue(data['pagination']['hasPrevious'])
        self.assertFalse(data['pagination']['hasNext'])
        product = Product.objects.get(pk=data['products'][0]['id'])
        response = self.client.post(data['products'][0]['addUrl'], {'quantity': 1})
        self.assertRedirects(response, product.get_absolute_url(), fetch_redirect_response=False)
        self.assertEqual(self.client.session['cart'][str(product.pk)]['quantity'], 1)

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

    def test_only_available_products_and_cart_quantity_are_exposed(self):
        category = Category.objects.create(name='Books')
        product = Product.objects.create(stock=20, name='Notebook', category=category, price='12.50')
        Product.objects.create(stock=20, name='Hidden', category=category, price='20', is_available=False)
        session = self.client.session
        session['cart'] = {str(product.pk): {'quantity': 3}}
        session.save()
        response = self.client.get(reverse('home'))
        data = response.context['landing_data']
        self.assertEqual(len(data['products']), 1)
        self.assertEqual(data['products'][0]['url'], product.get_absolute_url())
        self.assertEqual(data['products'][0]['price'], '12.50')
        self.assertTrue(data['products'][0]['image'].endswith('img/product/default.jpg'))
        self.assertEqual(data['cartCount'], 3)

    def test_product_text_cannot_break_out_of_json_script(self):
        category = Category.objects.create(name='Books')
        Product.objects.create(stock=20, name='</script><script>alert(1)</script>', slug='safe-product', category=category, price='10')
        response = self.client.get(reverse('home'))
        self.assertNotContains(response, '</script><script>alert(1)</script>')
        self.assertContains(response, r'\u003C/script\u003E')
