# Stripe Checkout Server

## 1) Configure environment

Create a local `.env` file in `checkout-server` and set the required values:

- `STRIPE_SECRET_KEY=sk_test_...`
- `STRIPE_WEBHOOK_SECRET=whsec_...`
- `SITE_BASE_URL=http://127.0.0.1:5500` (or your real domain)
- `PORT=4242`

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

- `POST /api/create-checkout-session`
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

The discount currently displayed in the cart is a preview only. It is not applied
to the checkout amount.

## Notes

- Prices are validated server-side from `../products/prices.json`.
- Success URL: `/cart/success.html`
- Cancel URL: `/cart/cancel.html`
- Confirmed Stripe checkouts are stored in `checkout-server/data/orders.json`.
- Each stored order includes products, quantities, totals, shipping cost, billing address, shipping address, customer details, and Stripe metadata.
- Customer details are collected in the frontend checkout form and passed to the backend before Stripe Checkout opens. Stripe collects the card details on its hosted payment page.
- The webhook handles both `checkout.session.completed` and delayed successful payments.
- Render only stores paid orders with `customerNotificationStatus` set to `pending`. Email delivery will be handled later by a protected local order agent.

## Email notifications

Render does not send email. A future protected local order agent will read pending orders from Render, send the confirmation through the local Gmail SMTP configuration, and mark each order as processed.

## Webhook local testing (Stripe CLI)

1) Start your server (`npm start`).
2) In a second terminal, run:

```bash
stripe listen --forward-to localhost:4242/api/stripe-webhook
```

3) Copy the shown `whsec_...` value into `STRIPE_WEBHOOK_SECRET`.
4) Complete a test payment in checkout and verify new records in `data/orders.json`.
