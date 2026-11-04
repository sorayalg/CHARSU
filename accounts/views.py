from django.shortcuts import redirect
from django.urls import reverse


def legacy_signout(request):
    destination = reverse('account_logout')
    if request.META.get('QUERY_STRING'):
        destination += '?' + request.META['QUERY_STRING']
    return redirect(destination, preserve_request=True)
