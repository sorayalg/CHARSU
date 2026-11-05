from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .forms import CustomUserCreationForm , CustomUserChangeForm
from .models import CustomUser


class CustomUserAdmin(UserAdmin):
    add_form = CustomUserCreationForm
    form = CustomUserChangeForm
    model = CustomUser
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'email','age', 'password1','password2'),
        }),
    )
    fieldsets = UserAdmin.fieldsets + (
        (None, {'fields': ('age', 'phone', 'country', 'city', 'address', 'postal_code', 'avatar')}),
    )

    list_display = ('username', 'email', 'age','is_staff')


admin.site.register(CustomUser,CustomUserAdmin)
