from decimal import Decimal, ROUND_HALF_UP
from django.conf import settings
from django.core.exceptions import ValidationError


def shipping_quote():
    fee = settings.SHIPPING_FEE_TOMAN
    rate = Decimal(str(settings.USD_TO_TOMAN_RATE))
    if fee < 0 or rate <= 0:
        raise ValidationError('Shipping fee and conversion rate are not configured correctly.')
    return fee, (Decimal(fee) / rate).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
