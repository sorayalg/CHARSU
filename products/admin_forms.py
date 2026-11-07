from decimal import Decimal

from django import forms
from django.core.exceptions import ValidationError

from .models import Product
from .pricing import calculate_discount_price


def current_discount_percentage(product):
    if not product.price or not product.has_discount:
        return None
    percentage = ((Decimal(str(product.price)) - product.effective_price) * 100 / Decimal(str(product.price))).quantize(Decimal('.01'))
    return min(percentage, Decimal('99.99'))


class ProductPricingAdminForm(forms.ModelForm):
    discount_percentage = forms.DecimalField(
        label='Discount % / درصد تخفیف', required=False,
        min_value=Decimal('0'), max_value=Decimal('99.99'), max_digits=4, decimal_places=2,
        widget=forms.NumberInput(attrs={'step': '0.01', 'style': 'width:85px'}),
        help_text='Change either the sale price or the percentage; 0 clears the discount. The displayed percentage is rounded. / مبلغ یا درصد تخفیف را تغییر دهید؛ صفر تخفیف را حذف می‌کند. درصد نمایشی گرد شده است.',
    )

    class Meta:
        model = Product
        fields = '__all__'
        labels = {'price': 'Regular price / قیمت اصلی', 'discount_price': 'Sale price / قیمت پس از تخفیف'}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.initial.setdefault('discount_percentage', current_discount_percentage(self.instance))

    def clean(self):
        data = super().clean()
        percentage_key = self.add_prefix('discount_percentage')
        if percentage_key not in self.data or 'discount_percentage' not in self.changed_data or 'discount_percentage' in self.errors:
            return data
        price = data.get('price', self.instance.price)
        if price is None or 'price' in self.errors:
            return data
        try:
            calculated = calculate_discount_price(price, data.get('discount_percentage') or Decimal('0'))
        except ValidationError as exc:
            self.add_error('discount_percentage', exc)
            return data
        if ('discount_price' in self.changed_data and data.get('discount_price') is not None
                and data['discount_price'] != calculated):
            self.add_error('discount_price', 'Change only one value, or enter matching sale price and percentage. / مبلغ و درصد باید با هم سازگار باشند؛ فقط یکی را تغییر دهید.')
        else:
            data['discount_price'] = calculated
        return data


class PercentageDiscountForm(forms.Form):
    percentage = forms.DecimalField(
        label='Discount percentage / درصد تخفیف', initial=10,
        min_value=Decimal('0'), max_value=Decimal('99.99'), max_digits=4, decimal_places=2,
        widget=forms.NumberInput(attrs={'step': '0.01', 'autofocus': True}),
        help_text='Calculated from the regular price. Enter 0 to remove discounts. / مبنا قیمت اصلی است؛ برای حذف تخفیف عدد صفر وارد کنید.',
    )
