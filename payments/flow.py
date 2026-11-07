"""Serialize attempts per order and settle orders exactly once."""
from django.db import transaction
from django.urls import reverse

from orders.models import Order
from orders.inventory import reserve_order
from django.core.exceptions import ValidationError
from .models import PaymentAttempt
from .services import PaymentError, PaymentDeclined, get_gateway


def start_payment(order_id, user, request):
    with transaction.atomic():
        order = Order.objects.select_for_update().get(pk=order_id, user=user)
        if order.is_paid:
            return reverse('payments:payment_success', args=[order.pk])
        if order.status != Order.Status.PENDING or order.total_price <= 0:
            raise PaymentError('This order cannot be paid.')
        try:
            reserve_order(order)
        except ValidationError as exc:
            raise PaymentError('; '.join(exc.messages)) from exc
        gateway = get_gateway(order.payment_provider)
        attempt = order.payment_attempts.filter(status=PaymentAttempt.Status.PENDING).first()
        if attempt is not None and attempt.provider != order.payment_provider:
            raise PaymentError('Resolve the existing payment attempt before changing providers.')
        if attempt is None:
            previous = order.payment_attempts.filter(provider=order.payment_provider).first()
            amount = previous.amount if previous else gateway.amount(order)
            if amount <= 0:
                raise PaymentError('The payment amount must be positive.')
            attempt = PaymentAttempt.objects.create(
                order=order, provider=order.payment_provider, amount=amount, currency=gateway.currency,
            )
        if attempt.checkout_url:
            return attempt.checkout_url
        callback_name = 'payment_callback'
        if attempt.provider.endswith('_live'):
            callback_name += '_live'
        callback = request.build_absolute_uri(reverse('payments:' + callback_name))
        cancel = request.build_absolute_uri(reverse('payments:payment_request', args=[order.pk])) + '?cancelled=1'
        # Preserve the amount snapshot when a provider request fails.
        try:
            external_id, checkout_url = gateway.create(attempt, callback, cancel)
        except PaymentError as exc:
            return exc
        attempt.external_id = external_id
        attempt.checkout_url = checkout_url
        attempt.save(update_fields=['external_id', 'checkout_url', 'updated_at'])
        order.authority = external_id
        order.save(update_fields=['authority', 'updated_at'])
        return checkout_url


def settle_attempt(attempt_id):
    order_id = PaymentAttempt.objects.values_list('order_id', flat=True).get(pk=attempt_id)
    with transaction.atomic():
        order = Order.objects.select_for_update().get(pk=order_id)
        attempt = PaymentAttempt.objects.select_for_update().get(pk=attempt_id)
        if attempt.status == PaymentAttempt.Status.SUCCEEDED:
            return order
        gateway = get_gateway(attempt.provider)
        try:
            reference = gateway.verify(attempt)
        except PaymentDeclined as exc:
            attempt.status = PaymentAttempt.Status.FAILED
            attempt.save(update_fields=['status', 'updated_at'])
            return exc
        attempt.status = PaymentAttempt.Status.SUCCEEDED
        attempt.reference = reference
        attempt.save(update_fields=['status', 'reference', 'updated_at'])
        if not order.is_paid:
            order.is_paid = True
            order.status = Order.Status.PAID
            order.ref_id = reference
            order.save(update_fields=['is_paid', 'status', 'ref_id', 'updated_at'])
        return order
