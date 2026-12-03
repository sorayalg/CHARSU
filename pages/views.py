from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth.views import redirect_to_login
from django.templatetags.static import static
from django.urls import reverse
from django.conf import settings
from django.middleware.csrf import get_token
from django.core.paginator import Paginator
from django.db.models import F, Q

from products.models import Category, Product
from cart.cart import Cart
from .catalog_filters import apply_catalog_filters, with_catalog_rating
from django.utils.translation import get_language
from django.views.decorators.http import require_http_methods
from .ticket_forms import TicketForm
from .ticket_services import create_ticket
from .ticket_queries import customer_ticket_context


def home(request):
    return _storefront_page(request, 'landing')


def storefront(request):
    return _storefront_page(request, 'shop')


def _storefront_page(request, page):
    # Start in English unless the visitor explicitly selected Persian.
    language = 'fa' if request.COOKIES.get(settings.LANGUAGE_COOKIE_NAME) == 'fa' else 'en'
    queryset = (
        Product.objects.with_prices().filter(is_available=True, stock__gt=0)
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
        queryset = queryset.order_by('catalog_price' if sort == 'price' else '-catalog_price', 'pk')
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
            'price': str(product.effective_price),
            'originalPrice': str(product.price) if product.has_discount else None,
            'discountPercent': int((product.price - product.effective_price) * 100 / product.price) if product.has_discount else None,
            'savings': str(product.price - product.effective_price) if product.has_discount else None,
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

@require_http_methods(['GET', 'POST'])
def contactus(request):
    form = TicketForm(request.POST if request.method == 'POST' else None)
    if request.method == 'POST':
        if not request.user.is_authenticated:
            return redirect_to_login(request.path)
        if form.is_valid():
            ticket = create_ticket(request.user, **form.cleaned_data)
            messages.success(request, 'تیکت شما ثبت شد.' if get_language() == 'fa' else 'Your ticket has been created.')
            return redirect(ticket)
    context = {'ticket_form': form}
    if request.user.is_authenticated:
        context.update(customer_ticket_context(request, page_size=5))
        context['recent_tickets'] = context['page_obj']
    return render(request, 'pages/contact.html', context)
