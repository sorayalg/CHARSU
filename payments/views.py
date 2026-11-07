from django.contrib.auth.decorators import login_required
from django.http import HttpResponseBadRequest
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse
from django.views.decorators.http import require_GET, require_POST, require_http_methods

from orders.models import Order
from .flow import settle_attempt, start_payment
from .models import PaymentAttempt
from .services import PaymentError, PaymentDeclined, get_gateway


def payment_page(request, order, *, error='', error_stage='', cancelled=False):
    attempt = order.payment_attempts.first()
    gateway = get_gateway(order.payment_provider)
    gateway_amount = attempt.display_amount if attempt else gateway.amount(order)
    return render(request, 'payments/payment_status.html', {
        'order': order, 'attempt': attempt, 'payment_error': error,
        'payment_error_stage': error_stage,
        'cancelled': cancelled, 'payment_test': gateway.test_mode,
        'gateway_amount': gateway_amount, 'gateway_currency': gateway.currency,
    })


@login_required
@require_http_methods(['GET', 'POST'])
def payment_request(request, order_id):
    order = get_object_or_404(Order, pk=order_id, user=request.user)
    if order.is_paid:
        return redirect('payments:payment_success', order.pk)
    if request.method == 'POST':
        try:
            result = start_payment(order.pk, request.user, request)
            if isinstance(result, PaymentError):
                raise result
            return redirect(result)
        except PaymentError as exc:
            return payment_page(request, order, error=str(exc), error_stage='start')
    return payment_page(request, order, cancelled=request.GET.get('cancelled') == '1')


def callback_result(request, attempt):
    try:
        result = settle_attempt(attempt.pk)
        if isinstance(result, PaymentError):
            raise result
    except PaymentError as exc:
        return payment_page(request, attempt.order, error=str(exc), error_stage='verify')
    return redirect('payments:payment_success', attempt.order_id)


@login_required
@require_GET
def payment_callback(request, live=False):
    authority = request.GET.get('Authority', '')
    if not authority:
        return HttpResponseBadRequest('Missing payment reference.')
    attempt = get_object_or_404(PaymentAttempt, provider='zarinpal_live' if live else 'zarinpal', external_id=authority, order__user=request.user)
    if attempt.order.is_paid:
        return redirect('payments:payment_success', attempt.order_id)
    if request.GET.get('Status') != 'OK':
        # Confirm cancellation with the provider too; the query string is not proof.
        try:
            result = settle_attempt(attempt.pk)
            if isinstance(result, PaymentDeclined):
                return payment_page(request, attempt.order, cancelled=True)
            if isinstance(result, PaymentError):
                raise result
        except PaymentError as exc:
            return payment_page(request, attempt.order, error=str(exc), error_stage='verify')
        return redirect('payments:payment_success', attempt.order_id)
    return callback_result(request, attempt)



@login_required
@require_POST
def payment_check(request, order_id):
    order = get_object_or_404(Order, pk=order_id, user=request.user)
    if order.is_paid:
        return redirect('payments:payment_success', order.pk)
    attempt = order.payment_attempts.filter(external_id__isnull=False).first()
    if not attempt:
        return redirect('payments:payment_request', order.pk)
    return callback_result(request, attempt)


@login_required
def payment_success(request, pk):
    order = get_object_or_404(Order.objects.prefetch_related('items__product__images'), pk=pk, user=request.user, is_paid=True)
    items = list(order.items.all())
    return render(request, 'payments/payment_success.html', {
        'order': order, 'payment_test': get_gateway(order.payment_provider).test_mode,
        'order_items': items, 'item_count': sum(item.quantity for item in items),
        'paid_attempt': order.payment_attempts.filter(status=PaymentAttempt.Status.SUCCEEDED, reference=order.ref_id).first(),
    })

