from cart.cart import Cart
from .forms import OrderForm
from .models import Order, OrderItem
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator
from payments.flow import start_payment
from payments.services import PaymentError
from payments.views import payment_page
from django.utils.translation import gettext as _
from django.contrib import messages
from django.shortcuts import redirect, render
from django.urls import reverse
from django.db import transaction
from django.core.exceptions import ValidationError
from django.views.decorators.http import require_POST
from products.models import Product
from .inventory import reserve_order, cancel_order
from .shipping import shipping_quote


@login_required
def my_orders(request):
    orders = Order.objects.filter(user=request.user).order_by('-created_at', '-pk').prefetch_related('items__product')
    return render(request, 'orders/my_orders.html', {
        'page_obj': Paginator(orders, 10).get_page(request.GET.get('page')),
    })

def checkout(request):
    if not request.user.is_authenticated:
        messages.warning(
            request, _("You need to be logged in to checkout your order.")
        )

        return redirect(reverse("account_login") + "?next=" + reverse("orders:checkout"))

    cart = Cart(request)
    items = list(cart)
    if not items:
        return redirect("cart:cart_detail")
    shipping_fee_toman, shipping_cost = shipping_quote()

    if request.method == "POST":
        form = OrderForm(request.POST)

        if form.is_valid():
            order = form.save(commit=False)
            order.user = request.user
            order.shipping_fee_toman = shipping_fee_toman
            order.shipping_cost = shipping_cost

            try:
                with transaction.atomic():
                    products = {product.pk: product for product in Product.objects.select_for_update().filter(
                        pk__in=[item['product'].pk for item in items]).order_by('pk')}
                    if len(products) != len(cart.cart):
                        raise ValidationError('Some cart products are no longer available. Please review your cart.')
                    for item in items:
                        product = products[item['product'].pk]
                        if not isinstance(item['quantity'], int) or not 1 <= item['quantity'] <= 20:
                            raise ValidationError('Invalid item quantity. Please review your cart.')
                        item.update(product=product, price=product.effective_price,
                                    original_price=product.price if product.has_discount else None,
                                    original_total=product.price * item['quantity'] if product.has_discount else None,
                                    total_price=product.effective_price * item['quantity'])
                    order.subtotal = sum(item['total_price'] for item in items)
                    order.total_price = order.subtotal + order.shipping_cost - order.discount
                    order.save()
                    for item in items:
                        OrderItem.objects.create(order=order, product=item['product'],
                            unit_price=item['price'], quantity=item['quantity'])
                    reserve_order(order)
            except ValidationError as exc:
                form.add_error(None, exc)
            else:
                cart.clear()
                try:
                    result = start_payment(order.pk, request.user, request)
                    if isinstance(result, PaymentError):
                        raise result
                    return redirect(result)
                except PaymentError as exc:
                    return payment_page(request, order, error=str(exc), error_stage='start')
    else:
        form = OrderForm(initial={
            "first_name": request.user.first_name,
            "last_name": request.user.last_name,
            "email": request.user.email,
        })

    return render(request, "orders/checkout.html", {
        "form": form,
        "cart": cart,
        "cart_items": items,
        "cart_total": sum(item["total_price"] for item in items),
        "shipping_fee_toman": shipping_fee_toman,
        "shipping_cost": shipping_cost,
        "checkout_total": sum(item['total_price'] for item in items) + shipping_cost,
        "cart_quantity": sum(item["quantity"] for item in items),
        "contact_fields": [form[name] for name in ("first_name", "last_name", "email", "phone")],
        "address_fields": [form[name] for name in ("country", "city", "address", "postal_code")],
    })




@login_required
@require_POST
def cancel_my_order(request, pk):
    from django.shortcuts import get_object_or_404
    get_object_or_404(Order, pk=pk, user=request.user)
    try:
        order = cancel_order(pk, request.user)
        if order.is_paid:
            messages.info(request, _('This order is already paid and cannot be cancelled here.'))
        else:
            messages.success(request, _('Order cancelled. Reserved stock has been released.'))
    except (ValidationError, PaymentError) as exc:
        messages.error(request, '; '.join(exc.messages) if isinstance(exc, ValidationError) else str(exc))
    return redirect('orders:my_orders')
