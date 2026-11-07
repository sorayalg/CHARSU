from products.models import Product
from django.core.exceptions import ValidationError


class Cart:
    def __init__(self, request):
        self.session = request.session
        cart = self.session.get("cart")

        if not cart:
            cart = self.session["cart"] = {}

        self.cart = cart

    def add(self, product, quantity=1):
        product_id = str(product.id)

        current = self.cart.get(product_id, {}).get('quantity', 0)
        requested = current + quantity
        if not isinstance(quantity, int) or quantity < 1 or not product.can_purchase or requested > product.cart_limit:
            raise ValidationError('Requested quantity is not available for %(product)s.', params={'product': product.name})
        self.cart[product_id] = {'quantity': requested}

        self.save()

    def save(self):
        self.session["cart"] = self.cart
        self.session.modified = True

    def remove(self, product):
        product_id = str(product.id)

        if product_id in self.cart:
            del self.cart[product_id]
            self.save()

    def clear(self):
        self.session["cart"] = {}
        self.session.modified = True

    def __iter__(self):
        product_ids = self.cart.keys()
        products = Product.objects.filter(id__in=product_ids).select_related('category').prefetch_related('images')

        for product in products:
            product_id = str(product.id)
            item = self.cart[product_id]

            yield {
                "product": product,
                "quantity": item["quantity"],
                "price": product.effective_price,
                "original_price": product.price if product.has_discount else None,
                "original_total": product.price * item["quantity"] if product.has_discount else None,
                "total_price": product.effective_price * item["quantity"],
            }
    def __len__(self):
        return sum(item["quantity"] for item in self.cart.values())

    def get_total_price(self):
        product_ids = self.cart.keys()
        products = Product.objects.filter(id__in=product_ids)

        return sum(
            product.effective_price * self.cart[str(product.id)]["quantity"]
            for product in products
        )

    def increase(self, product):
        product_id = str(product.id)

        if product_id in self.cart:
            self.add(product, 1)

    def decrease(self, product):
        product_id = str(product.id)

        if product_id in self.cart:
            if self.cart[product_id]["quantity"] > 1:
                self.cart[product_id]["quantity"] -= 1
            else:
                del self.cart[product_id]

            self.save()
