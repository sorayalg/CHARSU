from decimal import Decimal

from django import forms


class PercentageDiscountForm(forms.Form):
    percentage = forms.DecimalField(
        label='Discount percentage / درصد تخفیف', initial=10,
        min_value=Decimal('0'), max_value=Decimal('99.99'), max_digits=4, decimal_places=2,
        widget=forms.NumberInput(attrs={'step': '0.01', 'autofocus': True}),
        help_text='Calculated from the regular price. Enter 0 to remove discounts. / مبنا قیمت اصلی است؛ برای حذف تخفیف عدد صفر وارد کنید.',
    )
