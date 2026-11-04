from django.shortcuts import render
from django.templatetags.static import static
from django.urls import reverse
from django.conf import settings
from django.middleware.csrf import get_token
from django.core.paginator import Paginator

from products.models import Category, Product
from cart.cart import Cart


def home(request):
    return _storefront_page(request, 'landing')


def storefront(request):
    return _storefront_page(request, 'shop')


def _storefront_page(request, page):
    # Start in English unless the visitor explicitly selected Persian.
    language = 'fa' if request.COOKIES.get(settings.LANGUAGE_COOKIE_NAME) == 'fa' else 'en'
    queryset = (
        Product.objects.filter(is_available=True)
        .select_related('category')
        .prefetch_related('images')
        .order_by('-created_at', '-pk')
    )
    query = request.GET.get('q', '').strip()[:200] if page == 'shop' else ''
    category = request.GET.get('category', '') if page == 'shop' else ''
    sort = request.GET.get('sort', 'latest') if page == 'shop' else 'latest'
    if query:
        queryset = queryset.filter(name__icontains=query)
    if category.isdigit():
        selected = Category.objects.filter(pk=category).first()
        if selected:
            queryset = queryset.filter(category__in=selected.get_descendants(include_self=True))
    if sort in ('price', '-price'):
        queryset = queryset.order_by(sort, 'pk')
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
        'logoUrl': static('img/logo/sola_shop_logo.png'),
        'logoDarkUrl': static('img/logo/sola_shop_logo.png'),
        'signupUrl': reverse('account_signup'),
        'languageUrl': reverse('set_language'),
        'csrfToken': get_token(request),
        'products': items,
        'categories': list(Category.objects.filter(products__is_available=True)
                           .order_by('name').values('id', 'name').distinct()),
        'shopUrl': reverse('storefront'),
        'catalogUrl': reverse('products_list'),
        'query': query,
        'selectedCategory': category,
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
