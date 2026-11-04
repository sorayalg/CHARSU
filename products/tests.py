from django.test import TestCase
from django.urls import reverse

from products.models import Product, Category


class ProductViewsTest(TestCase):

    def setUp(self):
        self.category = Category.objects.create(
            name="Electronics"
        )
        self.product = Product.objects.create(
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