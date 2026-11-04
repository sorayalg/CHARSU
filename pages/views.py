from django.conf import settings
from django.middleware.csrf import get_token
from django.shortcuts import render
from django.templatetags.static import static
from django.urls import reverse
from cart.cart import Cart


def home(request):
    language = 'fa' if request.COOKIES.get(settings.LANGUAGE_COOKIE_NAME) == 'fa' else 'en'
    data = {
        'page': 'landing', 'language': language,
        'homeUrl': reverse('home'), 'shopUrl': reverse('products_list'),
        'languageUrl': reverse('set_language'), 'csrfToken': get_token(request),
        'signupUrl': reverse('account_signup'), 'contactUrl': reverse('contactus'),
        'cartUrl': reverse('cart:cart_detail'), 'cartCount': len(Cart(request)),
        'accountUrl': reverse('account_logout' if request.user.is_authenticated else 'account_login'),
        'username': request.user.username if request.user.is_authenticated else '',
        'products': [], 'categories': [],
        'fallbackImage': static('img/product/default.jpg'),
    }
    return render(request, 'pages/home.html', {
        'landing_data': data, 'landing_language': language, 'storefront_page': 'landing',
    })


def contactus(request):
    return render(request, 'pages/contact.html')
