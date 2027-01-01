# Stripe Checkout Server

## 1) Configure environment

Create a local `.env` file in `checkout-server` and set the required values:

- `STRIPE_SECRET_KEY=sk_test_...`
- `STRIPE_WEBHOOK_SECRET=whsec_...`
- `SITE_BASE_URL=http://127.0.0.1:5500` (or your real domain)
- `PORT=4242`
- `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET` and
  `GOOGLE_OAUTH_REFRESH_TOKEN` for the authorised Gmail account

## 2) Install dependencies

Run this in `checkout-server`:

```bash
npm install
```

## 3) Start server

```bash
npm start
```

Server endpoint:

- `POST /api/create-checkout-session-v2`
- `POST /api/stripe-webhook`
- `GET /health`
- `GET /api/orders`
- `GET /api/prices`

## Product prices

`../products/prices.json` is the sole source of current product prices, in EUR.
To change a price, edit its numeric value in that file without changing the product
name, then publish the change to the repository and deploy the checkout server on
Render. Confirm that Render includes `products/prices.json` at the path above and
that `GET /api/prices` returns all 24 products with the intended values.

The frontend reads the Render API without caching; it refreshes on page load,
focus, periodically while visible and before checkout. A cart's stored price is
only a previous quote: it is refreshed and the customer is asked to review changes.
The server independently reads the file and rejects checkout requests with an
outdated catalog version before contacting Stripe. Existing Stripe sessions and
historical orders retain their original amounts.

For the first deployment of this change, coordinate the Render and GitHub Pages
releases: old frontend code cannot submit the required catalog version, and new
frontend code needs the new API. A brief checkout interruption may occur until both
releases and cached pages are updated. Verify the Render repository, branch, root
directory and deployment configuration before publishing.

## Partner discounts

The cart reads `products/partners.json` from the checkout server on Render, including
when the page is opened locally. Publish the file to the repository and deploy the
checkout server before using a new or changed code. The file is publicly accessible:
do not include bank details or other information that must remain private.

The cart sends the selected code and displayed percentage to the checkout server.
The server validates them against its own partner catalog and calculates the
discounted unit prices sent to Stripe; it never trusts browser-supplied prices.
The discount is rounded to cents per unit, multiplied by quantity, and does not
apply to shipping. If the code or percentage has changed, checkout stops and the
customer must review the cart. The shipping country is fixed to the one selected
in the cart so the charged shipping rate remains correct.
When a discount is applied, the server also includes the validated code as
`discountCode` in Stripe Checkout Session metadata. Stripe does not use this
metadata to calculate the price. With no discount, the field is omitted.

Deploy the server and frontend together. The new cart uses a versioned checkout
endpoint, and the server rejects the old endpoint: during deployment, outdated
cart pages must be reloaded and checkout may temporarily be unavailable. Until
both updates are deployed, the previously published checkout still does not apply
the displayed discount.

## Notes

- Prices are validated server-side from `../products/prices.json`.
- Success URL: `/cart/success.html`
- Cancel URL: `/cart/cancel.html`
- Confirmed Stripe checkouts are stored in `checkout-server/data/orders.json`.
- Each stored order includes products, quantities, totals, shipping cost, billing address, shipping address, customer details, and Stripe metadata.
- Customer details are collected in the frontend checkout form and passed to the backend before Stripe Checkout opens. Stripe collects the card details on its hosted payment page.
- The webhook handles both `checkout.session.completed` and delayed successful payments.
- Existing customer and order-agent notifications are unchanged.

## Order and affiliate notifications

For every confirmed paid checkout, the webhook sends an email from and to
`edulcowater.mailer@gmail.com` with subject `StripeNewOrder` and the customer,
order, shipping and payment details. When a discount code is applied, this
message also includes the code. No order email is sent before payment succeeds.

For a confirmed paid checkout with a discount code, the webhook also sends an email
from and to `edulcowater.mailer@gmail.com`, with subject `StripeAffilaiteOrder`,
order details and the complete matching partner object. No affiliate email is
sent without a code or before payment succeeds. The partner data is read from
the current catalog at notification time. If the code has since been removed,
the webhook fails rather than silently sending incomplete data.

The site uses Gmail API over HTTPS, not SMTP. Configure the OAuth variables
above privately on the checkout service in Render; the authorised account must
be `edulcowater.mailer@gmail.com` and the token must allow Gmail message search
and sending (the existing `gmail.modify` scope supports both). Never commit or
share the credentials. A Gmail OAuth app in Testing may require renewing its
refresh token after seven days.

The two notifications are attempted independently, and the webhook returns an
error when either required email fails so Stripe can retry. Each sent message ID
is recorded and Gmail Sent is checked using a stable message ID to reduce
duplicate notifications on retries. Retrying an older checkout event after this
feature is deployed may send its previously absent `StripeNewOrder` email.
This is not an exactly-once
guarantee: Gmail acceptance and search can be delayed, and Render Free loses
local order records on restart or deployment. Monitor Stripe webhook failures
and Gmail delivery; manual review may be needed after ambiguous send failures.
Gmail accepting a message is not proof of final delivery.

## Webhook local testing (Stripe CLI)

1) Start your server (`npm start`).
2) In a second terminal, run:

```bash
stripe listen --forward-to localhost:4242/api/stripe-webhook
```

3) Copy the shown `whsec_...` value into `STRIPE_WEBHOOK_SECRET`.
4) Complete a test payment in checkout and verify new records in `data/orders.json`.
