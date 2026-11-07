"""Validated storefront filters shared by browsing, search, and pagination."""
from decimal import Decimal, InvalidOperation

from django.db.models import Avg, Case, FloatField, Q, When
from django.db.models.functions import Cast

from products.models import AttributeValue, Category


PRICE_RANGES = {
    '0-50': (0, 50), '50-75': (50, 75),
    '75-150': (75, 150), '150-plus': (150, None),
}
COLORS = {
    'red': ('red', 'قرمز'), 'blue': ('blue', 'آبی'),
    'orange': ('orange', 'نارنجی'), 'black': ('black', 'مشکی', 'سیاه'),
}


def _price(value):
    try:
        amount = Decimal(value)
        if amount.is_finite() and 0 <= amount <= Decimal('99999999.99'):
            return str(amount.quantize(Decimal('.01')))
    except (InvalidOperation, TypeError, ValueError):
        pass
    return ''


def with_catalog_rating(queryset):
    # Only published reviews with valid stars contribute to the average.
    return queryset.annotate(catalog_rating=Avg(Case(
        When(comments__active=True, comments__stars__in=['1', '2', '3', '4', '5'],
             then=Cast('comments__stars', FloatField())),
        output_field=FloatField(),
    )))


def apply_catalog_filters(queryset, params):
    queryset = queryset.with_prices()
    category_ids = list(dict.fromkeys(
        int(value) for value in params.getlist('category')
        if value.isascii() and value.isdigit() and len(value) <= 9
    ))[:100]
    categories = list(Category.objects.filter(pk__in=category_ids))
    selected = {
        'category': [str(category.pk) for category in categories],
        'price': list(dict.fromkeys(v for v in params.getlist('price') if v in PRICE_RANGES)),
        'min_price': _price(params.get('min_price', '')),
        'max_price': _price(params.get('max_price', '')),
        'color': list(dict.fromkeys(v for v in params.getlist('color') if v in COLORS)),
        'rating': params.get('rating', '') if params.get('rating') in ('1', '2', '3', '4', '5') else '',
        'shipping': ['regular'] if 'regular' in params.getlist('shipping') else [],
    }
    if categories:
        condition = Q()
        for category in categories:
            condition |= Q(category__tree_id=category.tree_id,
                           category__lft__gte=category.lft, category__rght__lte=category.rght)
        queryset = queryset.filter(condition)
    if selected['price']:
        condition = Q()
        for key in selected['price']:
            minimum, maximum = PRICE_RANGES[key]
            band = Q(catalog_price__gte=minimum)
            if maximum is not None:
                band &= Q(catalog_price__lt=maximum)
            condition |= band
        queryset = queryset.filter(condition)
    if selected['min_price']:
        queryset = queryset.filter(catalog_price__gte=selected['min_price'])
    if selected['max_price']:
        queryset = queryset.filter(catalog_price__lte=selected['max_price'])
    if selected['color']:
        names = Q(attribute__name__iexact='color') | Q(attribute__name__iexact='colour') | Q(attribute__name='رنگ')
        values = Q()
        for color in selected['color']:
            for value in COLORS[color]:
                values |= Q(value__iexact=value)
        matches = AttributeValue.objects.filter(names & values).values('product_id')
        queryset = queryset.filter(pk__in=matches)
    if selected['rating']:
        queryset = with_catalog_rating(queryset).filter(catalog_rating__gte=int(selected['rating']))
    pairs = []
    for key, value in selected.items():
        for item in value if isinstance(value, list) else [value]:
            if item:
                pairs.append([key, item])
    return queryset, selected, pairs
