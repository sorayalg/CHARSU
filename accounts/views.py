from django.shortcuts import redirect, render
from django.contrib.auth.decorators import login_required
from django.urls import reverse
from django.contrib import messages
from django.db import transaction
from django.utils.translation import get_language
from django.views.decorators.http import require_http_methods

from .models import CustomUser
from .profile_forms import ProfileForm


@login_required
@require_http_methods(['GET', 'POST'])
def profile(request):
    user = CustomUser.objects.get(pk=request.user.pk)
    old_photo = user.avatar.name
    storage = user.avatar.storage
    avatar_url = user.avatar.url if user.avatar else ''
    form = ProfileForm(
        request.POST if request.method == 'POST' else None,
        request.FILES if request.method == 'POST' else None,
        instance=user,
    )
    if request.method == 'POST' and form.is_valid():
        with transaction.atomic():
            user = form.save()
            if old_photo and old_photo != user.avatar.name:
                transaction.on_commit(lambda: storage.delete(old_photo))
        messages.success(request, 'اطلاعات پروفایل ذخیره شد.' if
                         (get_language() or '').startswith('fa') else
                         'Your profile has been saved.')
        return redirect('account_profile')
    return render(request, 'account/profile.html', {'form': form, 'avatar_url': avatar_url})


def legacy_signin(request):
    destination = reverse('account_login')
    if request.META.get('QUERY_STRING'):
        destination += '?' + request.META['QUERY_STRING']
    return redirect(destination, preserve_request=True)


def legacy_signout(request):
    destination = reverse('account_logout')
    if request.META.get('QUERY_STRING'):
        destination += '?' + request.META['QUERY_STRING']
    return redirect(destination, preserve_request=True)
