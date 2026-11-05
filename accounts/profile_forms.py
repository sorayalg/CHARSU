import re
from io import BytesIO
from unicodedata import decimal

from django import forms
from django.core.files.base import ContentFile
from django.utils.translation import get_language
from PIL import Image, ImageOps

from .models import CustomUser


def normalized_digits(value):
    return ''.join(str(decimal(char)) if char.isdecimal() else char for char in value)


class ProfileForm(forms.ModelForm):
    avatar = forms.ImageField(required=False, widget=forms.FileInput(attrs={
        'accept': 'image/jpeg,image/png,image/webp',
        'aria-describedby': 'avatar-help',
    }))
    remove_avatar = forms.BooleanField(required=False)

    class Meta:
        model = CustomUser
        fields = ('first_name', 'last_name', 'phone', 'country', 'city',
                  'address', 'postal_code', 'avatar')
        widgets = {
            'phone': forms.TextInput(attrs={'type': 'tel', 'dir': 'ltr'}),
            'address': forms.Textarea(attrs={'rows': 3}),
            'postal_code': forms.TextInput(attrs={'dir': 'ltr'}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.persian = (get_language() or '').startswith('fa')
        labels = {
            'first_name': ('First name', 'نام'),
            'last_name': ('Last name', 'نام خانوادگی'),
            'phone': ('Phone number', 'شماره تلفن'),
            'country': ('Country', 'کشور'),
            'city': ('City', 'شهر'),
            'address': ('Street address', 'آدرس کامل'),
            'postal_code': ('Postal code', 'کد پستی'),
            'avatar': ('Choose a photo', 'انتخاب عکس'),
            'remove_avatar': ('Remove current photo', 'حذف عکس فعلی'),
        }
        autocomplete = {
            'first_name': 'given-name', 'last_name': 'family-name',
            'phone': 'tel', 'country': 'country-name', 'city': 'address-level2',
            'address': 'street-address', 'postal_code': 'postal-code',
        }
        for name, field in self.fields.items():
            field.label = labels[name][int(self.persian)]
            if name in autocomplete:
                field.widget.attrs['autocomplete'] = autocomplete[name]
            if name != 'remove_avatar':
                field.widget.attrs['class'] = 'profile-input'
        self.personal_fields = [self[name] for name in ('first_name', 'last_name', 'phone')]
        self.address_fields = [self[name] for name in ('country', 'city', 'address', 'postal_code')]

    def message(self, english, persian):
        return persian if self.persian else english

    def clean_phone(self):
        phone = normalized_digits(self.cleaned_data['phone'])
        phone = re.sub(r'[\s()\-]', '', phone)
        if phone and not re.fullmatch(r'\+?[0-9]{7,15}', phone):
            raise forms.ValidationError(self.message(
                'Enter a valid phone number (7–15 digits, optionally starting with +).',
                'شماره تلفن معتبر وارد کنید؛ ۷ تا ۱۵ رقم با امکان استفاده از + در ابتدا.',
            ))
        return phone

    def clean_postal_code(self):
        return normalized_digits(self.cleaned_data['postal_code'])

    def clean_avatar(self):
        photo = self.cleaned_data.get('avatar')
        # An unchanged FieldFile must be preserved when no new upload is selected.
        if not photo or 'avatar' not in self.files:
            return photo
        if photo.size > 5 * 1024 * 1024:
            raise forms.ValidationError(self.message(
                'Choose an image smaller than 5 MB.', 'حجم عکس باید کمتر از ۵ مگابایت باشد.',
            ))
        image = photo.image
        if image.format not in ('JPEG', 'PNG', 'WEBP'):
            raise forms.ValidationError(self.message(
                'Use a JPG, PNG or WebP image.', 'عکس را با فرمت JPG، PNG یا WebP انتخاب کنید.',
            ))
        if image.width * image.height > 16_000_000:
            raise forms.ValidationError(self.message(
                'Choose an image up to 16 megapixels.', 'عکس باید حداکثر ۱۶ مگاپیکسل باشد.',
            ))
        # Re-encode actual pixels: discard metadata, original filenames and extra content.
        try:
            photo.seek(0)
            with Image.open(photo) as source:
                image = ImageOps.exif_transpose(source)
                image.thumbnail((800, 800))
                rgba = image.convert('RGBA')
                background = Image.new('RGB', rgba.size, 'white')
                background.paste(rgba, mask=rgba.getchannel('A'))
                output = BytesIO()
                background.save(output, format='JPEG', quality=88)
        except (OSError, ValueError):
            raise forms.ValidationError(self.message(
                'This image could not be read. Choose another photo.',
                'این عکس قابل خواندن نیست؛ عکس دیگری انتخاب کنید.',
            ))
        return ContentFile(output.getvalue(), name='avatar.jpg')

    def clean(self):
        cleaned = super().clean()
        if cleaned.get('remove_avatar') and 'avatar' in self.files:
            self.add_error('avatar', self.message(
                'Choose a new photo or remove the current one, not both.',
                'برای تعویض عکس، تیک حذف عکس فعلی را بردارید.',
            ))
        return cleaned

    def save(self, commit=True):
        user = super().save(commit=False)
        if self.cleaned_data.get('remove_avatar'):
            user.avatar = ''
        if commit:
            user.save()
        return user
