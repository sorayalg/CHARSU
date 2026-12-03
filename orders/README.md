# Inventory and delivery

`Product.stock` is the number of units available for new orders. Zero or null
stock cannot be purchased. Manage stock and availability in the product admin.
The cart limits each product to 20 units and checks current availability.

Checkout locks products, snapshots current prices and reserves stock in one
transaction. Failed validation leaves the cart unchanged and creates no order.
An unpaid order retains its reservation for payment retries. Schedule
`python manage.py expire_reservations` regularly to cancel reservations older
than 24 hours that have no external payment attempt (`--hours` changes the age).
Reservations with an external attempt are reported for manual reconciliation;
they are never released automatically because a payment might still settle.
The owner can cancel from My orders, or staff can
use the cancellation action in the admin. External pending payment attempts
are verified before cancellation; ambiguous gateway failures retain stock.
Repeated callbacks, retries and cancellations do not deduct or restore twice.

`SHIPPING_FEE_TOMAN` defaults to 100000 per order. The exact fee is saved on
the order and added to the Zarinpal amount in IRR. USD shipping display prices
are rounded to two decimals using `USD_TO_TOMAN_RATE`; the gateway fee remains
exact. Existing orders keep their original fee and existing gateway attempts
keep their original amount. Delivery is standard; no carrier API is connected.

Staff can move paid orders to Processing, enter a carrier tracking code, then
mark them Shipped and Delivered using admin actions. Shipping requires a
tracking code. Customers see delivery address, fee and tracking information
in My orders and on their receipt. Paid cancellations and refunds are handled
outside the unpaid-order cancellation action.

Run `python manage.py migrate` after upgrading. Verify concurrency against
PostgreSQL with `TEST_POSTGRES=1` and `--settings=config.test_settings`.
