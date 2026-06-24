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

    def test_product_list_view(self):
        response = self.client.get(reverse("products_list"))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Laptop")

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