from django.views.decorators.http import require_POST
from django.shortcuts import get_object_or_404, redirect, render
from .cart import Cart
from .forms import AddProductToCartForm
from products.models import Product
from django.contrib import messages
from django.core.exceptions import ValidationError
from django.http import Http404, JsonResponse
from django.utils.translation import get_language
from decimal import Decimal
from orders.shipping import shipping_quote


def _cart_response(cart, ok, message, status=200, detailed=False):
    items = list(cart)
    subtotal = sum((item['total_price'] for item in items), Decimal('0'))
    snapshot = {
        'quantity': sum(item['quantity'] for item in items),
        'subtotal': format(subtotal, '.2f'),
        'currency': 'USD',
    }
    if detailed:
        fee_toman, shipping_cost = shipping_quote() if items else (0, Decimal('0'))
        snapshot.update({
            'shipping_fee_toman': fee_toman,
            'total': format(subtotal + shipping_cost, '.2f'),
            'items': [{
                'id': item['product'].pk,
                'quantity': item['quantity'],
                'price': format(item['price'], '.2f'),
                'original_price': format(item['original_price'], '.2f') if item['original_price'] is not None else None,
                'total': format(item['total_price'], '.2f'),
                'limit': item['product'].cart_limit,
                'available': item['product'].can_purchase,
            } for item in items],
        })
    return JsonResponse({'ok': ok, 'message': message, 'cart': snapshot}, status=status)


@require_POST
def add_to_cart(request, slug):
    cart = Cart(request)
    wants_json = 'application/json' in request.headers.get('Accept', '')
    persian = (get_language() or '').startswith('fa')

    def respond(ok, message, status=200):
        return _cart_response(cart, ok, message, status)

    try:
        product = get_object_or_404(Product, slug=slug)
    except Http404:
        if wants_json:
            return respond(False, 'این محصول دیگر در دسترس نیست.' if persian else 'This product is no longer available.', 404)
        raise

    form = AddProductToCartForm(request.POST)
    if not form.is_valid():
        message = 'تعداد معتبر بین ۱ تا ۲۰ انتخاب کنید.' if persian else 'Choose a valid quantity between 1 and 20.'
        if wants_json:
            return respond(False, message, 400)
        messages.error(request, message)
        return redirect(product.get_absolute_url())

    try:
        cart.add(product=product, quantity=form.cleaned_data['quantity'])
    except ValidationError as exc:
        message = ('تعداد درخواستی برای این محصول موجود نیست.' if persian else '; '.join(exc.messages))
        if wants_json:
            return respond(False, message, 409)
        messages.error(request, message)
        return redirect(product.get_absolute_url())

    message = (f'«{product.name}» به سبد خرید اضافه شد.' if persian else f'"{product.name}" has been added to your cart.')
    if wants_json:
        return respond(True, message)
    messages.success(request, message)
    return redirect(product.get_absolute_url())


def cart_detail(request):
    cart = Cart(request)
    items = list(cart)
    fee_toman, shipping_cost = shipping_quote()
    return render(request, "cart/cart_detail.html", {
        "cart": cart,
        "cart_items": items,
        "cart_total": sum(item["total_price"] for item in items),
        "cart_quantity": sum(item["quantity"] for item in items),
        "shipping_fee_toman": fee_toman,
        "cart_total_with_shipping": sum(item['total_price'] for item in items) + shipping_cost,
    })


@require_POST
def remove_from_cart(request, slug):
    return _change_cart(request, slug, 'remove')

@require_POST
def increase_quantity(request, slug):
    return _change_cart(request, slug, 'increase')

@require_POST
def decrease_quantity(request, slug):
    return _change_cart(request, slug, 'decrease')


def _change_cart(request, slug, operation):
    cart = Cart(request)
    wants_json = 'application/json' in request.headers.get('Accept', '')
    persian = (get_language() or '').startswith('fa')
    try:
        product = get_object_or_404(Product, slug=slug)
    except Http404:
        if wants_json:
            return _cart_response(cart, False, 'این محصول دیگر در دسترس نیست.' if persian else 'This product is no longer available.', 404, detailed=True)
        raise
    try:
        if operation != 'remove' and str(product.pk) not in cart.cart:
            raise ValidationError('This product is no longer in your cart.')
        getattr(cart, {'increase':'increase', 'decrease':'decrease', 'remove':'remove'}[operation])(product)
    except ValidationError as exc:
        message = 'تعداد درخواستی موجود نیست یا محصول از سبد حذف شده است.' if persian else '; '.join(exc.messages)
        if wants_json:
            return _cart_response(cart, False, message, 409, detailed=True)
        messages.error(request, message)
        return redirect('cart:cart_detail')
    if operation == 'remove':
        message = f'«{product.name}» از سبد حذف شد.' if persian else f'"{product.name}" has been removed from cart.'
    else:
        message = 'تعداد محصول در سبد به‌روز شد.' if persian else 'Cart quantity updated.'
    if wants_json:
        return _cart_response(cart, True, message, detailed=True)
    if operation == 'remove':
        messages.success(request, message)
    return redirect('cart:cart_detail')
