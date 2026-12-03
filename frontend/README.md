# CHARSU React storefront

Run from the repository root with Node.js 22.18+ and the existing Django environment:

```powershell
npm.cmd install
npm.cmd run build
$env:DEBUG = 'True'
.\venv\Scripts\python.exe manage.py runserver
```

Ensure `DEBUG` contains a valid boolean and the project's PostgreSQL database is
available. Existing migrations must be valid before migrating a fresh database.

## Pages

- `/`: a colorful Three.js shopping story with procedural sneakers, perfume,
  headphones, a watch, a gift, a shopping bag and a delivery van. A GSAP timeline
  packs the products, loads the van, drives away and reveals the CHARSU identity.
  Pointer movement starts the story; idle visitors start automatically after
  2.6 seconds. Play, Pause, Resume and Replay work with keyboard and touch.
  Reduced motion and unavailable/lost WebGL use a static CSS shopping illustration.
  The story does not pin scrolling or mutate the real cart. Product links remain
  below the hero. Three.js loads only on the homepage and only when motion is allowed.
- `/shop/`: a separate light catalog inspired by the supplied reference, with a
  category sidebar, real search, sorting, pagination, product cards and account/cart
  shortcuts. Search uses `q`; category uses `category`; sort uses `latest`, `price`
  or `-price`. Each page contains at most twelve available products. Descendant
  categories are included when a parent is selected. Add-to-bag uses the existing
  Django cart endpoint with CSRF protection and a JSON response. The shared cart
  client updates the header quantity and subtotal without navigation and queues
  mutations to preserve session updates. Native forms retain their redirect
  fallback when JavaScript is unavailable.
- `/cart/`: quantity increases, decreases, and removals use the same queued cart
  client. JSON snapshots update line amounts, item counts, shipping, and the
  grand total in place. Removing the last item displays the empty state without
  navigating or reloading the document.
- Product detail, authentication and checkout pages retain
  their existing templates and behavior.

Django embeds catalog data using `json_script`. The landing starts in English;
Django's language endpoint persists explicit Persian selection and updates RTL,
interface labels, metadata and number formatting. Catalog names remain as entered
in the database. No AI assistant, app download or unsupported promotional claims
are shown. Prices follow the existing cart's USD denomination.

## Source

- `frontend/src/Journey.jsx`: homepage composition and real product section.
- `frontend/src/hero/ShoppingHero.jsx`: hero lifecycle, fallback and controls.
- `frontend/src/hero/models.js`: original procedural geometry and materials.
- `frontend/src/hero/scene.js`: lighting, GSAP timeline, interaction and cleanup.
- `frontend/src/hero/hero.css`: responsive hero and static fallback illustration.
- `frontend/src/Shop.jsx`: catalog and search interface.
- `frontend/src/shared.jsx`: bilingual labels, logo, icons, header and cards.
- `frontend/src/style.css`: Tailwind theme, shared components and scene animations.
- `pages/views.py`: page data, catalog filters and pagination.

CHARSU uses original SVG wordmarks in `static/img/logo/charsu-logo.svg` (light surfaces)
and `charsu-logo-dark.svg` (dark surfaces), plus `charsu-mark.svg` as the favicon.
A single server-rendered `templates/includes/site_footer.html` is used by the React
pages and the legacy Django base template; its namespaced styles live in
`static/css/charsu-brand.css`. Local fonts are
Manrope (license at `static/fonts/manrope/OFL.txt`) and the project's IRANSansX.
Tailwind scans only frontend source files. No images, fonts or JS require a CDN.

Use `npm.cmd run dev` to rebuild on source changes, then refresh Django. Generated
assets are included in `static/landing/`. Build before deployment and run Django's
`collectstatic` as usual. No separate frontend server is needed.

## Shared page layout

`templates/_base.html` places every page inside a shared workspace. The navigation
rail lives in its own column; its sticky parent ends before the footer. On mobile
it becomes a horizontal navigation bar. Account controls remain inside this rail.
The shop does not render a second navigation. `static/css/site-layout.css` owns
shared widths, gutters, cards, responsive page layouts and account settings styles.
Keep the workspace and content ancestors free of overflow scrolling and transforms
so the rail keeps its document-relative boundaries. The hero does not pin scrolling.

## Hero verification and deployment

```powershell
npm.cmd run build
node --test frontend/tests/cart-live.test.mjs
node frontend/tests/hero-browser.test.mjs
.\venv\Scripts\python.exe manage.py check --settings=config.test_settings
.\venv\Scripts\python.exe manage.py test pages.tests cart.tests --settings=config.test_settings --noinput
```

The browser test starts a temporary Django server on port 8766 with a shared
in-memory database and headless Edge on debugging port 9242. Set `CHARSU_BROWSER`
to override the browser executable. Screenshots go into ignored `.npm-cache/`.
It checks real WebGL rendering, pointer and idle playback, controls, reduced-motion
changes, context loss, product preservation, static HTTP responses, RTL, overflow,
and that `/shop/` never requests the Three.js scene chunk.

Docker builds the frontend in a Node 24 stage before copying assets into Python.
The development Compose bind mount overrides image files: run `npm.cmd ci` and
`npm.cmd run build` locally before `docker compose up --build`. Keep every generated
`static/landing/*.js` chunk alongside `app.js`; deploy them together and retain old
hashed chunks during rolling releases. No CDN, model downloads or decoder packages
are required. The Three.js scene chunk is approximately 222 KB gzipped.

Production static hosting remains an environment task: this repository currently
has no `STATIC_ROOT` and Compose uses Django's development server. Configure a
separate collection directory and a production static server before deployment.
This hero does not introduce backend migrations or change commerce endpoints.
Procedural geometry favors fast loading over detailed sculpted product models;
the fallback uses CSS artwork, and hardware-specific performance still needs
testing on physical phones and Safari.
