import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import Stripe from 'stripe';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { sendAffiliateEmail, sendOrderEmail } from './affiliate-email.js';

dotenv.config();

const app = express();
const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const siteRootDirectory = path.resolve(serverDirectory, '..');
const port = Number.parseInt(process.env.PORT || '4242', 10);
const siteBaseUrl = process.env.SITE_BASE_URL || 'http://127.0.0.1:5500';
const stripeSecret = process.env.STRIPE_SECRET_KEY || '';
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';
const activeNotificationJobs = new Map();

if (!stripeSecret) {
    console.error('Missing STRIPE_SECRET_KEY in environment.');
    process.exit(1);
}

const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' });

const dataDirPath = path.resolve(process.cwd(), 'data');
const ordersFilePath = path.join(dataDirPath, 'orders.json');
const shippingRates = {
    DE: 6.90,
    AT: 9.90,
    BE: 12.90,
    BG: 19.90,
    HR: 19.90,
    CY: 24.90,
    CZ: 12.90,
    DK: 14.90,
    EE: 19.90,
    ES: 19.90,
    FI: 19.90,
    FR: 12.90,
    GR: 24.90,
    HU: 14.90,
    IE: 19.90,
    IT: 14.90,
    LT: 19.90,
    LU: 12.90,
    LV: 19.90,
    MT: 24.90,
    NL: 12.90,
    PL: 14.90,
    PT: 19.90,
    RO: 19.90,
    SE: 19.90,
    SI: 14.90,
    SK: 14.90
};

const readPriceCatalog = () => {
    const dataFilePath = path.resolve(serverDirectory, '..', 'products', 'prices.json');
    const raw = fs.readFileSync(dataFilePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || Object.keys(parsed).length !== 24) {
        throw new Error('Price catalog must contain exactly 24 products');
    }
    const catalogById = {};
    Object.entries(parsed).forEach(([name, price]) => {
        const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const cents = price * 100;
        if (!id || name !== name.trim() || typeof price !== 'number' || !Number.isFinite(price)
            || price <= 0 || !Number.isSafeInteger(Math.round(cents))
            || Math.abs(cents - Math.round(cents)) > 1e-7 || Object.prototype.hasOwnProperty.call(catalogById, id)) {
            throw new Error(`Invalid product price or identifier: ${name}`);
        }
        catalogById[id] = {
            id,
            name,
            price
        };
    });
    const canonicalPrices = Object.entries(parsed).sort(([a], [b]) => a.localeCompare(b));
    const version = createHash('sha256').update(JSON.stringify(canonicalPrices)).digest('hex');
    return { prices: parsed, catalogById, version };
};

const readPartnerDiscount = (code) => {
    const dataFilePath = path.resolve(siteRootDirectory, 'products', 'partners.json');
    const catalog = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
    if (!catalog || !Array.isArray(catalog.partners)) throw new Error('Invalid partner catalog');

    const discounts = catalog.partners.flatMap((partner) => {
        if (!partner || !Array.isArray(partner.discount)) throw new Error('Invalid partner discounts');
        return partner.discount.map((discount) => ({ discount, partner }));
    });
    const matches = discounts.filter(({ discount }) => {
        if (!discount || typeof discount.code !== 'string' || !discount.code.trim()
            || typeof discount.discount_percent !== 'number' || !Number.isFinite(discount.discount_percent)
            || discount.discount_percent < 0 || discount.discount_percent > 100) {
            throw new Error('Invalid discount entry');
        }
        return discount.code.trim().toLowerCase() === code.trim().toLowerCase();
    });
    if (matches.length > 1) throw new Error('Duplicate discount code');
    if (matches.length === 0) return null;
    if (typeof matches[0].partner.company !== 'string' || !matches[0].partner.company.trim()) {
        throw new Error('Missing partner company');
    }
    return matches[0];
};

const ensureOrdersStorage = () => {
    if (!fs.existsSync(dataDirPath)) {
        fs.mkdirSync(dataDirPath, { recursive: true });
    }

    if (!fs.existsSync(ordersFilePath)) {
        fs.writeFileSync(ordersFilePath, '[]', 'utf8');
    }
};

const readOrders = () => {
    ensureOrdersStorage();
    const parsed = JSON.parse(fs.readFileSync(ordersFilePath, 'utf8'));
    if (!Array.isArray(parsed)) throw new Error('Invalid order storage');
    return parsed;
};

const appendOrderRecord = (record) => {
    const parsed = readOrders();
    parsed.push(record);
    fs.writeFileSync(ordersFilePath, JSON.stringify(parsed, null, 2), 'utf8');
};

const updateOrderRecord = (orderId, changes) => {
    const orders = readOrders();
    const order = orders.find((entry) => entry?.id === orderId);
    if (!order) throw new Error('Order not found');

    Object.assign(order, changes, { updatedAt: new Date().toISOString() });
    fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), 'utf8');
    return order;
};

const createOrderRecordFromSession = (session, webhookEventId) => {
    const customerEmail = session.customer_details?.email || session.customer_email || null;
    const customerName = session.customer_details?.name || null;
    const amountTotalCents = Number(session.amount_total || 0);
    const lineItems = session.line_items?.data || [];
    const shippingLineItem = lineItems.find((item) => item.description?.startsWith('Shipping to '));
    const billingAddress = session.customer_details?.address || null;
    const shippingDetails = session.shipping_details || null;

    return {
        id: session.id,
        status: session.payment_status === 'paid' ? 'paid' : session.payment_status || 'unknown',
        paymentStatus: session.payment_status || 'unknown',
        fulfillmentStatus: 'pending',
        currency: session.currency || 'eur',
        amountTotal: amountTotalCents / 100,
        amountTotalCents,
        customerEmail,
        customerName,
        billingAddress,
        shippingAddress: shippingDetails?.address || null,
        shippingName: shippingDetails?.name || null,
        shippingPhone: shippingDetails?.phone || null,
        shippingAmount: Number(shippingLineItem?.amount_total || 0) / 100,
        shippingAmountCents: Number(shippingLineItem?.amount_total || 0),
        items: lineItems
            .filter((item) => item !== shippingLineItem)
            .map((item) => ({
                name: item.description || 'Product',
                quantity: item.quantity || 0,
                amountTotal: Number(item.amount_total || 0) / 100,
                amountTotalCents: Number(item.amount_total || 0)
            })),
        purchasedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        webhookEventId,
        customerNotificationStatus: 'pending',
        paymentIntentId: typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id || null,
        orderEmailStatus: 'pending',
        affiliateEmailStatus: session.metadata?.discountCode ? 'pending' : null,
        metadata: session.metadata || {}
    };
};

const processCheckoutCompleted = async (session, eventId) => {
    const fullSession = await stripe.checkout.sessions.retrieve(session.id);
    if (fullSession.payment_status !== 'paid') return;

    const discountCode = fullSession.metadata?.discountCode;
    const existing = readOrders().find((entry) => entry?.id === session.id);
    const needsOrderEmail = !existing || existing.orderEmailStatus !== 'sent';
    const needsAffiliateEmail = !!discountCode && (!existing || existing.affiliateEmailStatus !== 'sent');
    if (!needsOrderEmail && !needsAffiliateEmail) return;

    const lineItems = [];
    let startingAfter;
    do {
        const page = await stripe.checkout.sessions.listLineItems(session.id, {
            limit: 100,
            ...(startingAfter ? { starting_after: startingAfter } : {})
        });
        lineItems.push(...page.data);
        if (page.has_more && (!page.data.length || !page.data[page.data.length - 1].id)) {
            throw new Error('Invalid Stripe line item pagination');
        }
        startingAfter = page.has_more ? page.data[page.data.length - 1].id : null;
    } while (startingAfter);
    fullSession.line_items = { data: lineItems };
    const order = createOrderRecordFromSession(fullSession, eventId);
    if (!existing) appendOrderRecord(order);

    if (!order.customerEmail || !order.paymentIntentId || !order.shippingAddress) {
        throw new Error('Paid order is missing required customer or payment details');
    }
    const errors = [];
    if (needsOrderEmail) {
        try {
            const messageId = await sendOrderEmail(order);
            updateOrderRecord(order.id, { orderEmailStatus: 'sent', orderEmailMessageId: messageId });
        } catch (error) {
            errors.push(error);
        }
    }
    if (needsAffiliateEmail) {
        try {
            const match = readPartnerDiscount(discountCode);
            if (!match) throw new Error('Affiliate code not found in partner catalog');
            const messageId = await sendAffiliateEmail(order, match.partner);
            updateOrderRecord(order.id, { affiliateEmailStatus: 'sent', affiliateEmailMessageId: messageId });
        } catch (error) {
            errors.push(error);
        }
    }
    if (errors.length) throw new AggregateError(errors, 'Order notification failed');
};

const handleCheckoutCompleted = (session, eventId) => {
    if (activeNotificationJobs.has(session.id)) return activeNotificationJobs.get(session.id);
    const job = processCheckoutCompleted(session, eventId).finally(() => activeNotificationJobs.delete(session.id));
    activeNotificationJobs.set(session.id, job);
    return job;
};

ensureOrdersStorage();

app.use(cors({ origin: true }));
app.use(express.static(siteRootDirectory));

app.get('/', (_req, res) => {
    res.sendFile(path.join(siteRootDirectory, 'index.html'));
});

app.post('/api/stripe-webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    if (!stripeWebhookSecret) {
        return res.status(500).send('Missing STRIPE_WEBHOOK_SECRET.');
    }

    const signature = req.headers['stripe-signature'];
    if (!signature) {
        return res.status(400).send('Missing Stripe signature.');
    }

    let event;
    try {
        event = stripe.webhooks.constructEvent(req.body, signature, stripeWebhookSecret);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Invalid webhook signature.';
        console.error('Webhook signature verification failed:', message);
        return res.status(400).send(`Webhook error: ${message}`);
    }

    try {
        if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
            const session = event.data.object;
            if (event.type === 'checkout.session.completed' && session.payment_status === 'unpaid') {
                return res.json({ received: true });
            }
            await handleCheckoutCompleted(session, event.id);
        }

        return res.json({ received: true });
    } catch (error) {
        console.error('Webhook handling error:', error);
        return res.status(500).send('Webhook handling failed.');
    }
});

app.use(express.json());

app.get('/health', (_req, res) => {
    res.json({ ok: true });
});

app.get('/api/prices', (_req, res) => {
    res.set('Cache-Control', 'no-store');
    try {
        const { prices, version } = readPriceCatalog();
        return res.json({ prices, version });
    } catch (error) {
        console.error('Price catalog error:', error);
        return res.status(503).json({ error: 'Price catalog unavailable' });
    }
});

app.get('/api/orders', (_req, res) => {
    try {
        ensureOrdersStorage();
        return res.json(readOrders());
    } catch (error) {
        console.error('Read orders error:', error);
        return res.status(500).json({ error: 'Failed to read orders.' });
    }
});

app.post('/api/create-checkout-session', (_req, res) => {
    return res.status(409).json({ error: 'Please reload the cart before checkout.', code: 'CHECKOUT_UPDATED' });
});

app.post('/api/create-checkout-session-v2', async (req, res) => {
    try {
        const bodyItems = Array.isArray(req.body?.items) ? req.body.items : [];
        const shippingCountry = String(req.body?.shippingCountry || '').toUpperCase();
        const customer = req.body?.customer || {};
        const requiredCustomerFields = ['firstName', 'lastName', 'email', 'address', 'houseNumber', 'city', 'postalCode', 'country'];
        const hasMissingCustomerField = requiredCustomerFields.some((field) => !String(customer[field] || '').trim());
        if (hasMissingCustomerField || String(customer.country).toUpperCase() !== shippingCountry) {
            return res.status(400).json({ error: 'Complete the shipping address.' });
        }
        if (bodyItems.length === 0) {
            return res.status(400).json({ error: 'No items selected for checkout.' });
        }

        if (!shippingRates[shippingCountry]) {
            return res.status(400).json({ error: 'Select a valid shipping country.' });
        }

        const { catalogById: catalog, version } = readPriceCatalog();
        if (typeof req.body?.priceVersion !== 'string' || req.body.priceVersion !== version) {
            return res.status(409).json({ error: 'Prices changed', code: 'PRICES_CHANGED' });
        }
        let discountPercent = 0;
        let discountCode = null;
        if (req.body?.discount !== null) {
            const requestedDiscount = req.body?.discount;
            if (!requestedDiscount || typeof requestedDiscount.code !== 'string' || !requestedDiscount.code.trim()
                || typeof requestedDiscount.percent !== 'number' || !Number.isFinite(requestedDiscount.percent)) {
                return res.status(400).json({ error: 'Invalid discount request.' });
            }
            const match = readPartnerDiscount(requestedDiscount.code);
            if (!match || match.discount.discount_percent !== requestedDiscount.percent) {
                return res.status(409).json({ error: 'Discount changed', code: 'DISCOUNT_CHANGED' });
            }
            discountPercent = match.discount.discount_percent;
            discountCode = match.discount.code.trim();
        }
        const lineItems = [];

        bodyItems.forEach((item) => {
            const id = String(item?.id || '');
            const qty = Math.max(0, Number.parseInt(String(item?.qty || '0'), 10));
            if (!id || qty <= 0) throw new Error('Invalid checkout item');

            const product = catalog[id];
            if (!product) throw new Error('Unknown checkout product');

            const priceCents = Math.round(product.price * 100);
            lineItems.push({
                quantity: qty,
                price_data: {
                    currency: 'eur',
                    product_data: {
                        name: product.name
                    },
                    unit_amount: priceCents - Math.round(priceCents * discountPercent / 100)
                }
            });
        });

        if (lineItems.length === 0) {
            return res.status(400).json({ error: 'No valid items found in catalog.' });
        }

        lineItems.push({
            quantity: 1,
            price_data: {
                currency: 'eur',
                product_data: {
                    name: `Shipping to ${shippingCountry}`
                },
                unit_amount: Math.round(shippingRates[shippingCountry] * 100)
            }
        });

        const customerName = `${String(customer.firstName).trim()} ${String(customer.lastName).trim()}`;
        const customerAddress = {
            line1: `${String(customer.address).trim()} ${String(customer.houseNumber).trim()}`,
            city: String(customer.city).trim(),
            postal_code: String(customer.postalCode).trim(),
            country: String(customer.country).toUpperCase()
        };
        const stripeCustomerData = {
            name: customerName,
            email: String(customer.email).trim(),
            address: customerAddress,
            shipping: {
                name: customerName,
                address: customerAddress
            }
        };
        const customerPhone = String(customer.phone || '').trim();
        if (customerPhone) {
            stripeCustomerData.phone = customerPhone;
            stripeCustomerData.shipping.phone = customerPhone;
        }
        const stripeCustomer = await stripe.customers.create(stripeCustomerData);

        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            line_items: lineItems,
            customer: stripeCustomer.id,
            payment_intent_data: {
                receipt_email: String(customer.email).trim()
            },
            billing_address_collection: 'required',
            shipping_address_collection: {
                allowed_countries: [shippingCountry]
            },
            metadata: {
                shippingCountry,
                firstName: String(customer.firstName).trim(),
                lastName: String(customer.lastName).trim(),
                email: String(customer.email).trim(),
                phone: String(customer.phone).trim(),
                address: String(customer.address).trim(),
                city: String(customer.city).trim(),
                postalCode: String(customer.postalCode).trim(),
                country: String(customer.country).toUpperCase(),
                ...(discountCode ? { discountCode } : {})
            },
            success_url: `${siteBaseUrl}/cart/success.html?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${siteBaseUrl}/cart/cancel.html`
        });

        return res.json({ url: session.url });
    } catch (error) {
        console.error('Checkout session error:', error);
        return res.status(500).json({ error: 'Failed to create checkout session.' });
    }
});

export const server = app.listen(port, () => {
    console.log(`Checkout server listening on http://localhost:${port}`);
});
