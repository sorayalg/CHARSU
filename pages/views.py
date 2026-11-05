from django.shortcuts import render
from django.templatetags.static import static
from django.urls import reverse
from django.conf import settings
from django.middleware.csrf import get_token
from django.core.paginator import Paginator
from django.db.models import F, Q

from products.models import Category, Product
from cart.cart import Cart
from .catalog_filters import apply_catalog_filters, with_catalog_rating


def home(request):
    return _storefront_page(request, 'landing')


def storefront(request):
    return _storefront_page(request, 'shop')


def _storefront_page(request, page):
    # Start in English unless the visitor explicitly selected Persian.
    language = 'fa' if request.COOKIES.get(settings.LANGUAGE_COOKIE_NAME) == 'fa' else 'en'
    queryset = (
        Product.objects.filter(is_available=True, stock__gt=0)
        .select_related('category')
        .prefetch_related('images')
        .order_by('-created_at', '-pk')
    )
    query = request.GET.get('q', '').strip()[:200] if page == 'shop' else ''
    filters, filter_params = {}, []
    sort = request.GET.get('sort', 'latest') if page == 'shop' else 'latest'
    if sort not in ('latest', 'rating', 'price', '-price'):
        sort = 'latest'
    if query:
        queryset = queryset.filter(name__icontains=query)
    if page == 'shop':
        queryset, filters, filter_params = apply_catalog_filters(queryset, request.GET)
    if sort in ('price', '-price'):
        queryset = queryset.order_by(sort, 'pk')
    elif sort == 'rating':
        queryset = with_catalog_rating(queryset).order_by(F('catalog_rating').desc(nulls_last=True), '-pk')
    pagination = Paginator(queryset, 12).get_page(request.GET.get('page', 1))
    products = pagination.object_list
    items = []
    for product in products:
        image = next(iter(product.images.all()), None)
        items.append({
            'id': product.pk,
            'name': product.name,
            'price': str(product.price),
            'categoryId': product.category_id,
            'category': product.category.name,
            'image': image.image.url if image and image.image else static('img/product/default.jpg'),
            'url': product.get_absolute_url(),
            'addUrl': reverse('cart:add_to_cart', kwargs={'slug': product.slug}),
        })
    data = {
        'page': page,
        'language': language,
        'homeUrl': reverse('home'),
        'logoUrl': static('img/logo/charsu-logo.svg'),
        'logoDarkUrl': static('img/logo/charsu-logo-dark.svg'),
        'signupUrl': reverse('account_signup'),
        'languageUrl': reverse('set_language'),
        'csrfToken': get_token(request),
        'products': items,
        'categories': list(Category.objects.filter(
                               Q(products__is_available=True, products__stock__gt=0)
                               | Q(pk__in=filters.get('category', [])))
                           .order_by('name').values('id', 'name').distinct()),
        'shopUrl': reverse('storefront'),
        'catalogUrl': reverse('storefront'),
        'query': query,
        'selectedCategory': next(iter(filters.get('category', [])), ''),
        'filters': filters,
        'filterParams': filter_params,
        'sort': sort,
        'totalProducts': pagination.paginator.count,
        'pagination': {
            'current': pagination.number,
            'pages': pagination.paginator.num_pages,
            'hasNext': pagination.has_next(),
            'hasPrevious': pagination.has_previous(),
        },
        'contactUrl': reverse('contactus'),
        'cartUrl': reverse('cart:cart_detail'),
        'accountUrl': reverse('account_logout' if request.user.is_authenticated else 'account_login'),
        'username': request.user.username if request.user.is_authenticated else '',
        'cartCount': len(Cart(request)),
        'fallbackImage': static('img/product/default.jpg'),
    }
    return render(request, 'pages/home.html', {
        'landing_data': data, 'landing_language': language, 'storefront_page': page,
    })

def contactus(request):
    return render(request,'pages/contact.html')
