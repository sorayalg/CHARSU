"""Create a small fictional catalog without changing existing products."""
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.db import transaction

from products.models import Category, Product


class Command(BaseCommand):
    help = "Create fictional demo products; safe to run more than once."

    @transaction.atomic
    def handle(self, *args, **options):
        category, _ = Category.objects.get_or_create(
            slug="charsu-demo", defaults={"name": "Demo essentials"}
        )
        created = 0
        for slug, name, price in [
            ("demo-headphones", "Studio Headphones", "49.00"),
            ("demo-tote", "Everyday Tote", "19.00"),
            ("demo-mug", "Travel Mug", "15.00"),
            ("demo-notebook", "Desk Notebook", "9.00"),
        ]:
            _, added = Product.objects.get_or_create(
                slug=slug,
                defaults={
                    "category": category,
                    "name": name,
                    "description": "Fictional sample product for the CHARSU portfolio demo.",
                    "price": Decimal(price),
                    "stock": 20,
                    "is_available": True,
                },
            )
            created += added
        self.stdout.write(self.style.SUCCESS(f"Created {created} demo products."))
