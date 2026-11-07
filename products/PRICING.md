# Product discounts

In the product admin, `price` is the regular USD price. Set `discount_price` to
a positive amount below `price` to run a sale. Clear it to remove the sale.
Product validation rejects zero/negative prices and discounts equal to or above
the regular price. For legacy records written without validation, invalid
discounts are ignored and the regular price is used.

`Product.effective_price` supplies the purchase price to the cart and checkout.
`Product.objects.with_prices()` exposes the same calculation as `catalog_price`
for database filtering and ordering. Catalog cards, the landing page, product
details and related products display both prices for valid sales.

The cart reads current product prices on each request. Live quantity updates
refresh both the purchase price and the struck-through original price. Checkout
re-reads products under row locks and records the current purchase price in
`OrderItem.unit_price`. Existing orders and payment attempts keep their recorded
amounts after a sale changes or ends.

Order subtotals already include product discounts. The separate `Order.discount`
field is not used for these discounts, so the reduction is not subtracted twice.
Shipping calculation and gateway currency conversion run on the resulting total.

```text
python manage.py test products.test_pricing cart.test_pricing orders.test_pricing --settings=config.test_settings
npm run build
```
