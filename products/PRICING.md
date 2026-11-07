# Product discounts

In the product admin, `price` is the regular USD price. Set `discount_price` to
a positive amount below `price` to run a sale. Clear it to remove the sale.
Product validation rejects zero/negative prices and discounts equal to or above
the regular price. For legacy records written without validation, invalid
discounts are ignored and the regular price is used.

The product list and individual product form both allow editing the regular
price, sale price and **Discount % / درصد تخفیف**. On the product list, click
**Save** after editing a row. Changing the percentage calculates the sale price
from the regular price. Changing only the sale price preserves the entered
amount and updates the displayed percentage on reload. The percentage is derived
from stored prices and rounded to two decimal places, not stored separately.
Enter `0` in the percentage field or clear the sale price to remove a discount.
If both values are edited, they must agree; conflicting edits show a form error.

## Percentage discounts in the admin

For the whole catalog, use the **Catalog-wide discount / تخفیف برای همهٔ محصولات**
box above the product list. Enter `10` and click **Apply to all / اعمال روی همه**.
No checkbox selection is required. This box applies to all existing products,
including products outside the current page or active search/category filters.
Enter `0` to remove all discounts. The field uses regular prices, replaces
existing discounts and records each change in the product's admin history.

To target selected products instead, use the existing action:

1. Open Products in `/admin/`. Select products with the checkboxes.
2. To discount the whole catalog, clear filters/search, select the top checkbox,
   then click **Select all ... products** in Django's selection banner. The top
   checkbox alone selects only the current page.
3. Choose **Apply percentage discount / اعمال تخفیف درصدی** in Actions and Go.
4. Enter a percentage (for example `10`), review the selection and Apply discount.

The action replaces existing discounts, always using the regular price. Running
10% twice keeps a $100 product at $90. Enter `0` in the same action to remove
discounts. Category/search filters limit **Select all** to matching products.
Amounts round to two decimals with ROUND_HALF_UP. Products whose price is too
small to support the chosen discount are skipped and reported. Only staff with
product change permission can run the action; each actual change is logged in
the product's admin history. It updates existing products, not future products.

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
