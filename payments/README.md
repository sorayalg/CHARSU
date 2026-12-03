# Payment flow

CHARSU supports Zarinpal test/live payments.
Both modes implement the same `amount`, `create`, and `verify` interface in
`services.py`; order settlement is shared in `flow.py`.

## Local setup

1. Copy `.env.example` to `.env` if you do not already have one. Keep your existing
   environment and credentials when upgrading an existing checkout.
2. Run `python manage.py migrate` against your local PostgreSQL database.
3. Configure the gateway credentials below and restart Django.

### Zarinpal

Configure `ZARINPAL_TEST_MERCHANT_ID` for the sandbox. Checkout labels it **Test mode**.
For real Iranian payments configure `ZARINPAL_LIVE_ENABLED=True` and
`ZARINPAL_LIVE_MERCHANT_ID`. The live option is labelled **Iranian payment gateway ?
Real transactions**. It appears when configured.
Enabling live payments disables the sandbox, including for existing test orders.

Callbacks are `/payments/callback/` for test and `/payments/callback/live/` for live.
Live payments require an HTTPS website; localhost HTTP is for test mode.
The old `ZARINPAL_MERCHANT_ID` / `ZARINPAL_SANDBOX` variables are read only as
credential fallbacks for existing setups. The selected provider now records
its environment permanently and does not switch when that old flag changes.
A data migration preserves the mode of existing payment attempts using their
checkout URLs and the legacy setting.

Catalog and order totals are USD. Zarinpal receives integer IRR using
`USD_TO_TOMAN_RATE * 10`. This is an explicit demo conversion setting, not a
live rate service. Each payment attempt snapshots its amount. Verification
and retries use that same amount even when the configured rate changes.

## Checkout flow

Cart ? shipping/contact details ? Zarinpal ? verified receipt.
The checkout POST saves the order and opens Zarinpal directly. No extra
confirmation page is required. Gateway failures preserve the order and show
retry/status actions. GET requests never initiate a payment.

Only server-side verification marks an order paid. Cancellation, duplicate
callbacks, ownership, CSRF protection and the original amount snapshot are
covered by tests. No card details are collected by this application.

Run offline tests with:

```text
python manage.py test --settings=config.test_settings
```
