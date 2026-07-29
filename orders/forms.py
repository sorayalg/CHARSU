from django import forms
from .models import Order


class OrderForm(forms.ModelForm):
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