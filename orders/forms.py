from django import forms
from .models import Order
from payments.services import available_providers, provider_options


class OrderForm(forms.ModelForm):
    payment_provider = forms.ChoiceField(initial='zarinpal', widget=forms.RadioSelect)

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['payment_provider'].choices = available_providers()
        self.payment_options = provider_options()
        self.fields['payment_provider'].initial = next(iter(dict(self.fields['payment_provider'].choices)), None)
        if not self.is_bound and self.initial.get('payment_provider') not in dict(self.fields['payment_provider'].choices):
            self.initial['payment_provider'] = self.fields['payment_provider'].initial
        autocomplete = {
            'first_name': 'given-name', 'last_name': 'family-name',
            'email': 'email', 'phone': 'tel', 'country': 'country-name',
            'city': 'address-level2', 'address': 'street-address',
            'postal_code': 'postal-code',
        }
        for name, value in autocomplete.items():
            self.fields[name].widget.attrs['autocomplete'] = value
        self.fields['phone'].widget.input_type = 'tel'
        self.fields['postal_code'].widget.attrs['inputmode'] = 'text'

    class Meta:
        model = Order
        fields = [
            "first_name",
            "last_name",
            "address",
            "phone",
            "email",
            "country",
            "city",
            "postal_code",
            "payment_provider",

       ]


        widgets = {
            "first_name": forms.TextInput(attrs={
                "class": "form__input form__input--2",
            }),
            "last_name": forms.TextInput(attrs={
                "class": "form__input form__input--2",
            }),
            "address": forms.TextInput(attrs={
                "class": "form__input form__input--2",
            }),
            "phone": forms.TextInput(attrs={
                "class": "form__input form__input--2",
            }),
            "email": forms.EmailInput(attrs={
                "class": "form__input form__input--2",
            }),

            "country": forms.TextInput(attrs={
                "class": "form__input form__input--2",
            }),
            "city": forms.TextInput (attrs={
                "class": "form__input form__input--2",
            }),
            "postal_code": forms.TextInput(attrs={
                "class": "form__input form__input--2",
            }),
        }
