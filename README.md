# CHARSU - Bilingual Django Storefront

A portfolio e-commerce application by **Soraya Lajmiri**, combining a Django backend
with a React storefront. CHARSU supports English and Persian, right-to-left layouts,
a session-based shopping cart, inventory reservations and verified payment callbacks.

![CHARSU desktop preview](layout-desktop.png)

[Landing page](layout-landing.png) | [Mobile preview](layout-mobile.png) | [Checkout](layout-checkout.png)

## Features

- Interactive Three.js/GSAP shopping story with playback controls and a static
  fallback for reduced motion or unavailable WebGL.
- Product catalog with search, category trees, sorting, pagination and discounts.
- Session cart with queued JavaScript updates and regular form fallbacks.
- Account registration, login, profile editing and order history.
- Authenticated checkout, stock reservations, cancellation and reservation expiry.
- Zarinpal sandbox integration, server-side verification and retryable payment attempts.
- Customer support tickets and Django administration.
- English/Persian translation and RTL layouts.

## Architecture

Django owns authentication, sessions, pricing, inventory and payment state. React
renders the landing page and catalog using data embedded by Django; it does not
run as a separate backend or require a separate frontend server.

| Directory | Responsibility |
| --- | --- |
| `accounts/` | Custom user, profiles and authentication integration |
| `products/` | Catalog, category hierarchy, pricing and admin discounts |
| `cart/` | Session cart and cart update endpoints |
| `orders/` | Checkout, shipping, inventory reservations and order lifecycle |
| `payments/` | Gateway requests, amount snapshots and payment verification |
| `pages/` | Landing/catalog views and support tickets |
| `frontend/src/` | React components, Three.js scenes and Tailwind styles |
| `templates/`, `static/` | Django UI, shared styles and bundled frontend assets |

**Stack:** Python, Django, PostgreSQL, django-allauth, django-mptt, React,
Vite, Tailwind CSS, Three.js and GSAP. Python dependencies are pinned in
`requirements.txt`; JavaScript dependencies use `package-lock.json`.

## Run locally

Requirements: Python 3.12+, Node.js 22.18+ and PostgreSQL. The commands below use
PowerShell on Windows; on macOS/Linux use `python3`, `venv/bin/python`, `cp` and `npm`.

```powershell
python -m venv venv
.\venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
npm.cmd ci
npm.cmd run build
```

If you already have `.env`, keep it rather than overwriting it. Set database
credentials for a local PostgreSQL database you have created. The example uses
`POSTGRES_DB=charsu`, `POSTGRES_HOST=127.0.0.1` and `POSTGRES_PORT=5432`.
Generate a local Django secret and paste the result into `SECRET_KEY` in `.env`:

```powershell
.\venv\Scripts\python.exe -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py seed_demo
.\venv\Scripts\python.exe manage.py createsuperuser
.\venv\Scripts\python.exe manage.py runserver
```

Open <http://127.0.0.1:8000/>. Browse `/shop/`, or use `/admin/` to manage products.
`seed_demo` adds four fictional products without replacing existing products or
creating user accounts. Product images are optional; add your own through admin.
Use `npm.cmd run dev` to rebuild assets while editing frontend source.

## Run with Docker Compose

Requires Docker with Compose and Node.js for the frontend build. After copying
`.env.example` to `.env`, choose your own `SECRET_KEY` and `POSTGRES_PASSWORD`.
Build frontend assets locally because Compose mounts the working directory over
the container's application files:

```powershell
npm.cmd ci
npm.cmd run build
docker compose up --build -d
docker compose exec web python manage.py migrate
docker compose exec web python manage.py seed_demo
docker compose exec web python manage.py createsuperuser
```

Open <http://127.0.0.1:8000/>. Compose waits for PostgreSQL readiness and overrides
the web container's database host/port to `db:5432`. PostgreSQL is available to
host tools at `127.0.0.1:5433`; use that port if running Django on the host against
the Compose database. Existing database volumes retain their original credentials.
`docker compose down` stops the services without deleting the database volume.

## Payment configuration

The default example leaves payment credentials empty and live payments disabled.
Browsing and cart operations work without gateway credentials; completing a gateway
payment requires your own sandbox credentials and provider connectivity.

- Set `ZARINPAL_TEST_MERCHANT_ID` for sandbox checkout.
- Keep `ZARINPAL_LIVE_ENABLED=False` for this portfolio demonstration.
- Catalog prices are USD; `USD_TO_TOMAN_RATE` is a fixed demo conversion, not a
  live exchange rate. The gateway amount is converted to integer IRR.
- `SHIPPING_FEE_TOMAN` configures a flat shipping fee.

Only server-side verification settles an order; a browser redirect alone is not
proof of payment. See [payment flow](payments/README.md),
[inventory lifecycle](orders/README.md) and [pricing rules](products/PRICING.md).

## Verification

Run backend tests without PostgreSQL or gateway credentials. SQLite is used only
for isolated tests, not as the recommended shop database:

```powershell
.\venv\Scripts\python.exe manage.py check --settings=config.test_settings
.\venv\Scripts\python.exe manage.py test --settings=config.test_settings --noinput
node --test frontend/tests/cart-live.test.mjs
npm.cmd run build
```

Database locking tests require PostgreSQL and are skipped under SQLite. To include
them, configure a dedicated local PostgreSQL test environment whose user may create
test databases, then run:

```powershell
$env:TEST_POSTGRES = '1'
.\venv\Scripts\python.exe manage.py test --settings=config.test_settings --noinput
Remove-Item Env:TEST_POSTGRES
```

An optional browser integration test covers the hero, WebGL fallback, RTL and
responsive layout. It requires local Microsoft Edge and a frontend build:

```powershell
node frontend/tests/hero-browser.test.mjs
```

See [frontend documentation](frontend/README.md) for browser configuration.

## Scope and limitations

This is a portfolio demonstration, not a production deployment. Compose runs
Django's development server. Real deployments need a production application server,
HTTPS, static/media hosting, backups and environment-specific security configuration.
`STATIC_ROOT` is `staticfiles/`; `python manage.py collectstatic` collects assets
but does not configure hosting. Payment tests mock provider responses and do not
prove successful live transactions. Reservation expiry needs a scheduled invocation
of `python manage.py expire_reservations` (see the orders guide).

## Repository and asset notes

- `.env`, uploaded media, local databases, virtual environments and dependency
  directories are excluded from Git. Publish `.env.example` with placeholders only.
- Manrope is bundled under its [SIL Open Font License](static/fonts/manrope/OFL.txt).
  Persian text uses system Tahoma/sans-serif; no IRANSansX font is bundled in the
  current tree.
- The optional shoe model has [CC BY 4.0 attribution](static/cinematic/ATTRIBUTION.md).
- Existing vendor files retain their included license notices. No blanket license
  is granted here for third-party assets; check their terms before reuse.
- Preview images illustrate the interface; seeded products are fictional and do
  not reproduce the screenshots' catalog.

## Author

**Soraya Lajmiri**

## Copyright and usage

Copyright © 2026 Soraya Lajmiri. All rights reserved.

Published for portfolio presentation and academic review.
Reuse requires prior written permission. See [LICENSE](LICENSE).
Third-party components retain their respective licenses.
