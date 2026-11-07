"""Reserve inventory under product locks; never release an unresolved payment."""
from django.core.exceptions import ValidationError
from django.db import transaction
from django.db.models import F
from products.models import Product
from .models import Order


@transaction.atomic
def reserve_order(order):
    locked = Order.objects.select_for_update().get(pk=order.pk)
    order.stock_reserved = locked.stock_reserved
    if locked.stock_reserved or locked.is_paid:
        return
    items = list(order.items.order_by('product_id'))
    products = {p.pk: p for p in Product.objects.select_for_update().filter(
        pk__in=[item.product_id for item in items]).order_by('pk')}
    quantities = {}
    for item in items:
        quantities[item.product_id] = quantities.get(item.product_id, 0) + item.quantity
    for pk, quantity in quantities.items():
        product = products[pk]
        if quantity < 1 or not product.can_purchase or product.stock < quantity:
            raise ValidationError('Insufficient stock for %(product)s.', params={'product': product.name})
    for pk, quantity in quantities.items():
        Product.objects.filter(pk=pk).update(stock=F('stock') - quantity)
    order.stock_reserved = True
    order.save(update_fields=['stock_reserved', 'updated_at'])


@transaction.atomic
def cancel_order(order_id, user):
    from payments.flow import settle_attempt
    from payments.models import PaymentAttempt
    from payments.services import PaymentError, PaymentDeclined
    order = Order.objects.select_for_update().get(pk=order_id, user=user)
    if order.status == Order.Status.CANCELED:
        return order
    if order.is_paid or order.status != Order.Status.PENDING:
        raise ValidationError('Only unpaid pending orders can be cancelled.')
    for attempt in order.payment_attempts.filter(status=PaymentAttempt.Status.PENDING):
        if attempt.external_id:
            result = settle_attempt(attempt.pk)
            if isinstance(result, PaymentError) and not isinstance(result, PaymentDeclined):
                raise ValidationError('Payment status could not be confirmed. Please check again later.')
            order.refresh_from_db()
            if order.is_paid:
                # Keep verified settlement committed instead of rolling it back.
                return order
        else:
            attempt.status = PaymentAttempt.Status.CANCELLED
            attempt.save(update_fields=['status', 'updated_at'])
    if order.stock_reserved:
        items = list(order.items.order_by('product_id'))
        list(Product.objects.select_for_update().filter(pk__in=[i.product_id for i in items]).order_by('pk'))
        for item in items:
            Product.objects.filter(pk=item.product_id).update(stock=F('stock') + item.quantity)
        order.stock_reserved = False
    order.status = Order.Status.CANCELED
    order.save(update_fields=['stock_reserved', 'status', 'updated_at'])
    return order
