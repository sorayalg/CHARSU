# CHARSU React storefront

Run from the repository root with Node.js 22.18+ and the existing Django environment:

```powershell
npm.cmd install
npm.cmd run build
.\venv\Scripts\python.exe manage.py runserver
```

Ensure `DEBUG` contains a valid boolean and the project's PostgreSQL database is
available. Existing migrations must be valid before migrating a fresh database.

## Pages

- `/`: a dark SVG shopping story: product selection, packing, delivery and a happy
  recipient. GSAP ScrollTrigger pins the illustration over 3000px of scrolling,
  with one-second scrub smoothing. A forward-only playhead preserves the furthest
  point reached, so scrolling up never reverses the story. Returning above the
  section resets playback for another forward pass. Each scene has its own
  fade, slide or zoom transition. Reduced-motion mode uses fades without smoothing.
  Stage indicators follow the actual timeline. No Play button or slider is shown.
  The illustration is explanatory, not live delivery tracking.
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

- `frontend/src/Journey.jsx`: original SVG illustrations and timeline interaction.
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
so the rail and the GSAP landing pin keep their document-relative boundaries.
