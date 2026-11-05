from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from products.models import Attribute, AttributeValue, Category, Comment, Product, ProductType


class CatalogFilterTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.parent = Category.objects.create(name='Electronics')
        cls.child = Category.objects.create(name='Headphones', parent=cls.parent)
        cls.other = Category.objects.create(name='Books')
        cls.red = Product.objects.create(name='Red headphones', category=cls.child, price=50, stock=10)
        cls.black = Product.objects.create(name='Black headphones', category=cls.child, price=100, stock=10)
        cls.book = Product.objects.create(name='Book', category=cls.other, price=25, stock=10)
        product_type = ProductType.objects.create(name='Accessory')
        color = Attribute.objects.create(name='Color', product_type=product_type)
        AttributeValue.objects.create(product=cls.red, attribute=color, value='RED')
        AttributeValue.objects.create(product=cls.black, attribute=color, value='مشکی')
        # Repeated attribute rows must never duplicate cards or inflate pagination.
        AttributeValue.objects.create(product=cls.black, attribute=color, value='Black')
        user = get_user_model().objects.create_user(username='reviewer')
        for product, stars, active in [
            (cls.red, '5', True), (cls.red, '3', True), (cls.red, '1', False),
            (cls.black, '3', True), (cls.black, '5', False),
        ]:
            Comment.objects.create(product=product, author=user, text='Review', stars=stars, active=active)

    def browse(self, params):
        response = self.client.get(reverse('storefront'), params)
        self.assertEqual(response.status_code, 200)
        return response, response.context['landing_data']

    def test_multiple_categories_include_descendants(self):
        _, data = self.browse({'category': [self.parent.pk, self.other.pk]})
        self.assertEqual({item['id'] for item in data['products']}, {self.red.pk, self.black.pk, self.book.pk})
        self.assertEqual(len(data['filters']['category']), 2)

    def test_price_bands_are_combined_and_custom_bounds_intersect(self):
        _, data = self.browse({'price': ['0-50', '75-150']})
        self.assertEqual({item['id'] for item in data['products']}, {self.black.pk, self.book.pk})
        _, data = self.browse({'price': ['50-75', '75-150'], 'min_price': '75', 'max_price': '100'})
        self.assertEqual([item['id'] for item in data['products']], [self.black.pk])

    def test_color_accepts_attribute_values_in_both_languages_without_duplicates(self):
        _, data = self.browse({'color': ['red', 'black'], 'sort': 'price'})
        self.assertEqual([item['id'] for item in data['products']], [self.red.pk, self.black.pk])
        self.assertEqual(data['totalProducts'], 2)

    def test_rating_uses_average_of_published_reviews(self):
        _, data = self.browse({'rating': '4'})
        self.assertEqual([item['id'] for item in data['products']], [self.red.pk])
        _, data = self.browse({'rating': '5'})
        self.assertEqual(data['products'], [])

    def test_sort_by_rating_uses_published_averages_and_puts_unrated_products_last(self):
        _, data = self.browse({'sort': 'rating'})
        self.assertEqual([item['id'] for item in data['products']], [self.red.pk, self.black.pk, self.book.pk])
        self.assertEqual(data['sort'], 'rating')
        _, data = self.browse({'sort': 'rating', 'rating': '4', 'color': ['red', 'black']})
        self.assertEqual([item['id'] for item in data['products']], [self.red.pk])

    def test_unknown_sort_falls_back_to_newest(self):
        _, data = self.browse({'sort': 'invalid'})
        self.assertEqual(data['sort'], 'latest')
        self.assertEqual([item['id'] for item in data['products']], [self.book.pk, self.black.pk, self.red.pk])

    def test_filters_compose_with_search_and_sort_and_survive_search_submission(self):
        response, data = self.browse({
            'q': 'headphones', 'category': self.parent.pk, 'color': ['red', 'black'],
            'rating': '3', 'min_price': '40', 'sort': '-price', 'shipping': 'regular',
        })
        self.assertEqual([item['id'] for item in data['products']], [self.black.pk, self.red.pk])
        for key, value in data['filterParams']:
            self.assertContains(response, f'name="{key}" value="{value}"')

    def test_invalid_filters_are_ignored_and_reversed_bounds_return_empty_results(self):
        _, data = self.browse({
            'category': ['invalid', '99999999999999999999999999'],
            'min_price': 'NaN', 'max_price': 'Infinity', 'price': 'unknown',
            'color': 'unknown', 'rating': 'NaN', 'shipping': 'instant',
        })
        self.assertEqual(data['totalProducts'], 3)
        self.assertEqual(data['filterParams'], [])
        _, data = self.browse({'min_price': '100', 'max_price': '20'})
        self.assertEqual(data['products'], [])

    def test_filtered_results_are_paginated_after_filtering(self):
        for index in range(13):
            Product.objects.create(name=f'Extra {index}', category=self.other, price=20, stock=2)
        _, data = self.browse({'category': self.other.pk, 'price': '0-50', 'page': 2})
        self.assertEqual(data['totalProducts'], 14)
        self.assertEqual(len(data['products']), 2)
        self.assertEqual(data['pagination']['current'], 2)
