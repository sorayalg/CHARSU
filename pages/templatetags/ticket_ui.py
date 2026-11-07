from django import template
from django.utils import timezone
from django.utils.translation import get_language

register = template.Library()


@register.filter
def ticket_age(value):
    seconds = max(0, int((timezone.now() - value).total_seconds()))
    fa = get_language() == 'fa'
    if seconds < 60:
        return 'همین حالا' if fa else 'Just now'
    for size, persian, english in [(31536000, 'سال', 'year'), (2592000, 'ماه', 'month'),
                                    (604800, 'هفته', 'week'), (86400, 'روز', 'day'),
                                    (3600, 'ساعت', 'hour'), (60, 'دقیقه', 'minute')]:
        if seconds >= size:
            amount = seconds // size
            if fa:
                number = str(amount).translate(str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'))
                return f'{number} {persian} پیش'
            return f'{amount} {english}{"s" if amount != 1 else ""} ago'
