ï»¿# CHARSU

A bilingual Django storefront with a React and Tailwind frontend.

This repository is a portfolio demonstration, not a production-ready shop.
Use test credentials only. Do not expose the development server or database
to the public; real payments and deployment require a security review.

## Experience

- Dark interactive landing: selection, packing, delivery and receipt.
- Separate `/shop/` catalog with category filtering, search, sorting and pagination.
- English by default, with Persian translation and RTL layouts.
- Shared CHARSU identity and footer across storefront and Django account/cart pages.
- Existing session cart, authenticated checkout and payment integration.

## Stack

Django, PostgreSQL, React, Vite and Tailwind CSS. Local Manrope and IRANSansX fonts.

## Development

Use the project's Python environment and PostgreSQL configuration in `.env`.
Copy `.env.example` for a new local setup, then run `python manage.py migrate`.
`DEBUG` must be a valid boolean. Requires Node.js 22.18+.

```powershell
npm.cmd install
npm.cmd run build
.\venv\Scripts\python.exe manage.py runserver
```

Open `http://127.0.0.1:8000/`. Frontend setup, routes and implementation notes are
in [frontend/README.md](frontend/README.md). Build assets before deployment and
run Django's `collectstatic` as usual.

## Payment demo and tests

Checkout uses Zarinpal with separate test/live credentials, verified callbacks
and retryable payment attempts. Placing an order opens the gateway directly.
See the [payment setup and test guide](payments/README.md).

Run the test suite without PostgreSQL or provider credentials:

```text
python manage.py test --settings=config.test_settings
```

## Author

Soraya Lajmiri
