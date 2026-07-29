from django.views.decorators.http import require_POST
from django.shortcuts import get_object_or_404, redirect, render
from .cart import Cart
from .forms import AddProductToCartForm
from products.models import Product
from django.contrib import messages

@require_POST
def add_to_cart(request, slug):
    cart = Cart(request)
    product = get_object_or_404(Product, slug=slug)

    if request.method == "POST":
        form = AddProductToCartForm(request.POST)

        if form.is_valid():
            quantity = form.cleaned_data["quantity"]
            cart.add(product=product, quantity=quantity)
            messages.success(
                 request,
                f'"{product.name}" has been added to your cart.'
            )
    return redirect(product.get_absolute_url())


def cart_detail(request):
    cart = Cart(request)
    return render(request, "cart/cart_detail.html", {
        "cart": cart
    })


def remove_from_cart(request, slug):
    cart = Cart(request)
    product = get_object_or_404(Product, slug=slug)
    cart.remove(product)
    messages.success(
        request,
        f'"{product.name}" has been removed from cart.'
    )
    return redirect("cart:cart_detail")

@require_POST
def increase_quantity(request, slug):
    cart = Cart(request)
    product = get_object_or_404(Product, slug=slug)

    cart.increase(product)

    return redirect("cart:cart_detail")

@require_POST
def decrease_quantity(request, slug):
    cart = Cart(request)
    product = get_object_or_404(Product, slug=slug)

    cart.decrease(product)

    return redirect("cart:cart_detail")