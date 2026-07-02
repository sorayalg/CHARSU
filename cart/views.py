from django.shortcuts import get_object_or_404, redirect,render
from .cart import Cart
from .forms import AddProductToCartForm
from products.models import Product


def add_to_cart(request, slug):
    cart = Cart(request)
    product = get_object_or_404(Product, slug=slug)

    form = AddProductToCartForm(request.POST)

    if form.is_valid():
        cleaned_data = form.cleaned_data
        quantity = cleaned_data["quantity"]

        cart.add(product=product, quantity=quantity)

    return redirect("cart_detail")



def cart_detail(request):
    cart = Cart(request)
    return render(request, "cart/cart_detail.html", {
        "cart": cart
    })
