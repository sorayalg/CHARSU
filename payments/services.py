import requests
from django.conf import settings
from decimal import Decimal


if settings.ZARINPAL_SANDBOX:
    REQUEST_URL = "https://sandbox.zarinpal.com/pg/v4/payment/request.json"
    VERIFY_URL = "https://sandbox.zarinpal.com/pg/v4/payment/verify.json"
    START_PAY_URL = "https://sandbox.zarinpal.com/pg/StartPay/{}"
else:
    REQUEST_URL = "https://api.zarinpal.com/pg/v4/payment/request.json"
    VERIFY_URL = "https://api.zarinpal.com/pg/v4/payment/verify.json"
    START_PAY_URL = "https://www.zarinpal.com/pg/StartPay/{}"





def convert_to_zarinpal_amount(amount_usd):
    exchange_rate = Decimal(settings.USD_TO_TOMAN_RATE)
    toman = amount_usd * exchange_rate
    rial = toman * 10
    return int(rial)


def create_payment(order, callback_url):

    data = {
        "merchant_id": settings.ZARINPAL_MERCHANT_ID,
        "amount": convert_to_zarinpal_amount(order.total_price),
        "callback_url": callback_url,
        "description": f"Payment for Order #{order.id}",
    }

    response = requests.post(
        REQUEST_URL,
        json=data,
        timeout=10
    )

    return response.json()


def verify_payment(order, authority):

    data = {
        "merchant_id": settings.ZARINPAL_MERCHANT_ID,
        "amount": int(order.total_price),
        "authority": authority,
    }

    response = requests.post(
        VERIFY_URL,
        json=data,
        timeout=10
    )

    return response.json()


