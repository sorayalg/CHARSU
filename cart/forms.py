from django import forms
class AddProductToCartForm(forms.Form):
    PRODUCT_QUANTITY_CHOICES = [(i,str(i)) for i in range(1, 21)]
    quantity = forms.TypedChoiceField(choices=PRODUCT_QUANTITY_CHOICES, coerce=int)


