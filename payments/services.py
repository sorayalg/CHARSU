"""Gateway adapters; catalog prices are USD, gateway amounts are snapshotted."""
from decimal import Decimal, ROUND_HALF_UP
from urllib.parse import quote, urlparse

import requests
from django.conf import settings


class PaymentError(Exception):
    """Provider unavailable, misconfigured, or response cannot be trusted."""


class PaymentDeclined(PaymentError):
    """Provider explicitly rejected or expired an attempt."""


class PaymentPending(PaymentError):
    """Provider has not confirmed settlement yet."""


def gateway_json(method, url, **kwargs):
    try:
        response = requests.request(method, url, timeout=settings.PAYMENT_TIMEOUT, **kwargs)
        response.raise_for_status()
        data = response.json()
        if not isinstance(data, dict):
            raise ValueError('Expected an object')
        return data
    except (requests.RequestException, ValueError) as exc:
        raise PaymentError('The payment provider is unavailable. Please try again.') from exc


def require_live_https(test_mode, callback_url, cancel_url):
    if not test_mode and any(urlparse(url).scheme != 'https' for url in (callback_url, cancel_url)):
        raise PaymentError('Live payments require HTTPS callback URLs.')


def convert_to_zarinpal_amount(amount_usd):
    rate = Decimal(str(settings.USD_TO_TOMAN_RATE))
    if rate <= 0:
        raise PaymentError('The conversion rate must be positive.')
    return int((amount_usd * rate * 10).quantize(Decimal('1'), rounding=ROUND_HALF_UP))


class ZarinpalGateway:
    currency = 'IRR'

    def __init__(self, test_mode=True):
        self.test_mode = test_mode

    def merchant_id(self):
        if self.test_mode:
            if settings.ZARINPAL_LIVE_ENABLED:
                raise PaymentError('Test payments are disabled when live payments are enabled.')
            merchant = settings.ZARINPAL_TEST_MERCHANT_ID
        else:
            merchant = settings.ZARINPAL_LIVE_MERCHANT_ID if settings.ZARINPAL_LIVE_ENABLED else ''
        if not merchant:
            raise PaymentError('This Zarinpal environment has not been configured.')
        return merchant

    def amount(self, order):
        # Keep the shipping fee exact in toman despite rounded USD display prices.
        if order.shipping_fee_toman:
            return convert_to_zarinpal_amount(order.total_price - order.shipping_cost) + order.shipping_fee_toman * 10
        return convert_to_zarinpal_amount(order.total_price)

    def endpoint(self, action):
        host = 'sandbox.zarinpal.com' if self.test_mode else 'api.zarinpal.com'
        return f'https://{host}/pg/v4/payment/{action}.json'

    def create(self, attempt, callback_url, cancel_url):
        require_live_https(self.test_mode, callback_url, cancel_url)
        result = gateway_json('POST', self.endpoint('request'), json={
            'merchant_id': self.merchant_id(),
            'amount': attempt.amount, 'currency': 'IRR',
            'callback_url': callback_url,
            'description': f'CHARSU order #{attempt.order_id}',
        })
        data = result.get('data') or {}
        if not isinstance(data, dict) or data.get('code') != 100 or not data.get('authority'):
            raise PaymentError('Zarinpal could not start this payment.')
        authority = str(data['authority'])
        host = 'sandbox.zarinpal.com' if self.test_mode else 'www.zarinpal.com'
        return authority, f'https://{host}/pg/StartPay/{quote(authority, safe="")}'

    def verify(self, attempt):
        result = gateway_json('POST', self.endpoint('verify'), json={
            'merchant_id': self.merchant_id(),
            'amount': attempt.amount, 'authority': attempt.external_id,
        })
        data = result.get('data') or {}
        if isinstance(data, dict) and data.get('code') in (100, 101) and data.get('ref_id'):
            return str(data['ref_id'])
        if result.get('errors') or (isinstance(data, dict) and isinstance(data.get('code'), int) and data['code'] < 0):
            raise PaymentDeclined('Payment was not confirmed by Zarinpal.')
        raise PaymentError('Zarinpal returned an incomplete verification response.')


GATEWAYS = {
    'zarinpal': ZarinpalGateway(test_mode=True),
    'zarinpal_live': ZarinpalGateway(test_mode=False),
}


def provider_options():
    options = [
        {'id': 'zarinpal', 'label': 'Zarinpal (test)', 'enabled': bool(settings.ZARINPAL_TEST_MERCHANT_ID and not settings.ZARINPAL_LIVE_ENABLED)},
        {'id': 'zarinpal_live', 'label': 'Zarinpal (live)', 'enabled': bool(settings.ZARINPAL_LIVE_ENABLED and settings.ZARINPAL_LIVE_MERCHANT_ID)},
    ]
    return [option for option in options if not option['id'].endswith('_live') or option['enabled']]


def available_providers():
    return [(option['id'], option['label']) for option in provider_options() if option['enabled']]


def get_gateway(provider):
    try:
        return GATEWAYS[provider]
    except KeyError as exc:
        raise PaymentError('Unsupported payment provider.') from exc
