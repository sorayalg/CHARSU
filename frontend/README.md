# Interactive storefront

`/` is the dark, pointer-driven shopping journey. `/shop/` is the separate React
catalog with search (`q`), descendant category filters (`category`), sorting
(`latest`, `price`, `-price`) and pagination (`page`, twelve items per page).
Catalog data is serialized by Django's `json_script`. Add-to-bag uses the existing
CSRF-protected cart endpoint and follows its redirect to the product page.
English is the default; explicit Persian selection persists and enables RTL.
Product names remain as entered in the catalog. Prices use the existing cart's
USD denomination. No demo products or unsupported promotions are shipped.

Run `npm.cmd install`, `npm.cmd run build`, then Django's `runserver` using the
project's configured database. `npm.cmd run dev` rebuilds on source changes.
