from decimal import Decimal, InvalidOperation, ROUND_HALF_UP

from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone

from .models import Product


@transaction.atomic
def apply_percentage_discount(queryset, percentage):
    try:
        percentage = Decimal(str(percentage))
    except (InvalidOperation, ValueError):
        raise ValidationError('Enter a valid percentage.')
    if not percentage.is_finite() or not 0 <= percentage <= Decimal('99.99'):
        raise ValidationError('Percentage must be between 0 and 99.99.')
    if percentage.as_tuple().exponent < -2:
        raise ValidationError('Use at most two decimal places.')

    updated, skipped = [], 0
    now = timezone.now()
    for product in queryset.select_for_update().order_by('pk'):
        if percentage == 0:
            discount_price = None
        else:
            discount_price = (product.price * (100 - percentage) / 100).quantize(Decimal('.01'), rounding=ROUND_HALF_UP)
            if not 0 < discount_price < product.price:
                skipped += 1
                continue
        if product.discount_price != discount_price:
            product.discount_price = discount_price
            product.updated_at = now
            updated.append(product)
    if updated:
        Product.objects.bulk_update(updated, ['discount_price', 'updated_at'], batch_size=500)
    return updated, skipped
