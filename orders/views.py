from cart.cart import Cart
from .forms import OrderForm
from .models import OrderItem
from django.utils.translation import gettext as _
from django.contrib import messages
from django.shortcuts import redirect, render

def checkout(request):
    if not request.user.is_authenticated:
        messages.warning(
            request, _("You need to be logged in to checkout your order.")
        )

        return redirect("cart:cart_detail")

    cart = Cart(request)

    if request.method == "POST":
        form = OrderForm(request.POST)

        if form.is_valid():
            order = form.save(commit=False)
            order.user = request.user

            subtotal = cart.get_total_price()
            order.subtotal = subtotal
            order.total_price = subtotal

            order.save()

            for item in cart:
                OrderItem.objects.create(
                    order=order,
                    product=item["product"],
                    unit_price=item["price"],
                    quantity=item["quantity"],
                )

            cart.clear()

            return redirect("payments:payment_request", order.id)
    else:
        form = OrderForm()

    return render(request, "orders/checkout.html", {
        "form": form,
        "cart": cart,
    })


