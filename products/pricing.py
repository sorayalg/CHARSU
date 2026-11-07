from decimal import Decimal, InvalidOperation, ROUND_HALF_UP

from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone

from .models import Product


def validate_percentage(percentage):
    try:
        percentage = Decimal(str(percentage))
    except (InvalidOperation, ValueError):
        raise ValidationError('Enter a valid percentage.')
    if not percentage.is_finite() or not 0 <= percentage <= Decimal('99.99'):
        raise ValidationError('Percentage must be between 0 and 99.99.')
    if percentage.as_tuple().exponent < -2:
        raise ValidationError('Use at most two decimal places.')
    return percentage


def calculate_discount_price(price, percentage):
    percentage = validate_percentage(percentage)
    if percentage == 0:
        return None
    price = Decimal(str(price))
    discounted = (price * (100 - percentage) / 100).quantize(Decimal('.01'), rounding=ROUND_HALF_UP)
    if not 0 < discounted < price:
        raise ValidationError('This percentage cannot produce a valid discount at this price. / این درصد با گردکردن مبلغ، تخفیف معتبری ایجاد نمی‌کند.')
    return discounted


@transaction.atomic
def apply_percentage_discount(queryset, percentage):
    percentage = validate_percentage(percentage)

    updated, skipped = [], 0
    now = timezone.now()
    for product in queryset.select_for_update().order_by('pk'):
        try:
            discount_price = calculate_discount_price(product.price, percentage)
        except ValidationError:
            skipped += 1
            continue
        if product.discount_price != discount_price:
            product.discount_price = discount_price
            product.updated_at = now
            updated.append(product)
    if updated:
        Product.objects.bulk_update(updated, ['discount_price', 'updated_at'], batch_size=500)
    return updated, skipped
