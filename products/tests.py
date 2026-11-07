from django.test import TestCase
from django.urls import reverse

from products.models import Product, Category, Attribute, AttributeValue, ProductType, Comment
from django.contrib.auth import get_user_model


class ProductViewsTest(TestCase):

    def setUp(self):
        self.category = Category.objects.create(
            name="Electronics"
        )
        self.product = Product.objects.create(stock=20, 
            name="Laptop",
            description="Gaming Laptop",
            price=1500,
            category=self.category,
            slug="laptop"
        )

    def test_old_catalog_redirects_to_shop_and_preserves_filters(self):
        response = self.client.get('/products/', {'q': 'Laptop', 'sort': 'price'})
        self.assertRedirects(response, '/shop/?q=Laptop&sort=price', fetch_redirect_response=False)

    def test_shop_displays_products(self):
        response = self.client.get(reverse('storefront'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Laptop')

    def test_product_detail_view(self):
        response = self.client.get(
            reverse(
                "product_detail",
                kwargs={"slug": self.product.slug}
            )
        )

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Laptop")

    def test_product_detail_view_404(self):
        response = self.client.get(
            reverse(
                "product_detail",
                kwargs={"slug": "does-not-exist"}
            )
        )

        self.assertEqual(response.status_code, 404)

    def test_detail_uses_real_attributes_and_shared_layout(self):
        product_type = ProductType.objects.create(name='Computer')
        attribute = Attribute.objects.create(name='Memory', product_type=product_type)
        AttributeValue.objects.create(product=self.product, attribute=attribute, value='16 GB')
        response = self.client.get(self.product.get_absolute_url())
        self.assertTemplateUsed(response, '_base.html')
        self.assertContains(response, 'Memory')
        self.assertContains(response, '16 GB')
        self.assertNotContains(response, '430g')
        self.assertContains(response, 'Product image coming soon')
        self.assertContains(response, 'class="charsu-footer"', count=1)
        self.assertContains(response, '/accounts/signin/?next=')

    def test_related_products_exclude_other_categories_and_unavailable_items(self):
        related = Product.objects.create(stock=20, name='Mouse', price='20', category=self.category)
        Product.objects.create(stock=20, name='Hidden', price='20', category=self.category, is_available=False)
        other = Category.objects.create(name='Books')
        Product.objects.create(stock=20, name='Book', price='10', category=other)
        response = self.client.get(self.product.get_absolute_url())
        self.assertEqual(list(response.context['related_products']), [related])

    def test_reviews_show_active_comments_and_correct_average(self):
        user = get_user_model().objects.create_user(username='reviewer')
        for stars in ('4', '5'):
            Comment.objects.create(product=self.product, author=user, text='Helpful review', stars=stars)
        Comment.objects.create(product=self.product, author=user, text='Hidden review', stars='1', active=False)
        response = self.client.get(self.product.get_absolute_url())
        self.assertEqual(response.context['rating_average'], 4.5)
        self.assertEqual(len(response.context['reviews']), 2)
        self.assertNotContains(response, 'Hidden review')

    def test_authenticated_review_submission_and_errors(self):
        user = get_user_model().objects.create_user(username='reviewer')
        self.client.force_login(user)
        response = self.client.post(self.product.get_absolute_url(), {'text': 'Great laptop', 'stars': '5'})
        self.assertRedirects(response, self.product.get_absolute_url())
        self.assertTrue(Comment.objects.filter(product=self.product, author=user, text='Great laptop').exists())
        response = self.client.post(self.product.get_absolute_url(), {'text': '', 'stars': '5'})
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.context['comment_form'].errors)

    def test_purchase_form_adds_selected_quantity(self):
        response = self.client.post(reverse('cart:add_to_cart', kwargs={'slug': self.product.slug}), {'quantity': 2})
        self.assertRedirects(response, self.product.get_absolute_url(), fetch_redirect_response=False)
        self.assertEqual(self.client.session['cart'][str(self.product.pk)]['quantity'], 2)

    def test_unavailable_product_disables_purchase(self):
        self.product.is_available = False
        self.product.save()
        response = self.client.get(self.product.get_absolute_url())
        self.assertContains(response, 'Currently unavailable')
        self.assertContains(response, 'type="submit" disabled')
