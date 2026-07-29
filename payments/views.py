from django.shortcuts import get_object_or_404, redirect, render
from django.http import HttpResponse
from orders.models import Order
from .services import (
    create_payment,
    verify_payment,
    START_PAY_URL,
)


def payment_request(request, order_id):
    order = get_object_or_404(Order, id=order_id)

    callback_url = request.build_absolute_uri(
        "/payments/callback/"
    )

    result = create_payment(order, callback_url)

    if result.get("data") and result["data"].get("authority"):

        authority = result["data"]["authority"]

        order.authority = authority
        order.save()

        return redirect(
            START_PAY_URL.format(authority)
        )

    return HttpResponse("Payment request failed")


def payment_callback(request):

    authority = request.GET.get("Authority")
    status = request.GET.get("Status")

    if status != "OK":
        return HttpResponse("Payment failed")

    order = get_object_or_404(
        Order,
        authority=authority
    )

    result = verify_payment(order, authority)

    print("VERIFY RESULT:", result)

    if result.get("data") and result["data"].get("code") in [100, 101]:
        order.is_paid = True
        order.status = Order.Status.PAID
        order.ref_id = result["data"]["ref_id"]

        order.save()

        return redirect(
            "payments:payment_success",
            order.id
        )
    return HttpResponse("Payment verification failed")

def payment_success(request, pk):

    order = get_object_or_404(
        Order,
        pk=pk,
        user=request.user,
        is_paid=True,
    )

    return render(
        request,
        "payments/payment_success.html",
        {"order": order}
    )