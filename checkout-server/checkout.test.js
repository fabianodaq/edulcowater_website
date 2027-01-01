import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import Stripe from 'stripe';

test('checkout validates discounts and sends matching unit prices and shipping to Stripe', async (t) => {
    const originalDirectory = process.cwd();
    const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'edulco-checkout-test-'));
    const originalReadFileSync = fs.readFileSync;
    const originalPrepResources = Stripe.prototype._prepResources;
    const originalPort = process.env.PORT;
    const originalSecret = process.env.STRIPE_SECRET_KEY;
    const originalWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const originalFetch = globalThis.fetch;
    const oauthKeys = ['GOOGLE_OAUTH_CLIENT_ID', 'GOOGLE_OAUTH_CLIENT_SECRET', 'GOOGLE_OAUTH_REFRESH_TOKEN'];
    const originalOauth = Object.fromEntries(oauthKeys.map((key) => [key, process.env[key]]));
    const partnerPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'products', 'partners.json');
    const catalogOverride = {
        partners: [{
            partner_id: 'P-TEST',
            company: 'Test',
            future_field: 'future-value',
            discount: [
                { code: 'test-partner', discount_percent: 10 },
                { code: 'rounding-test', discount_percent: 12.5 }
            ]
        }]
    };
    let sentSessions = [];
    const sentEmails = [];
    const gmailIds = new Map();
    const paymentStatuses = new Map();
    let rejectSubject = null;
    let server;

    t.after(async () => {
        if (server) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
        fs.readFileSync = originalReadFileSync;
        Stripe.prototype._prepResources = originalPrepResources;
        globalThis.fetch = originalFetch;
        if (originalPort === undefined) delete process.env.PORT;
        else process.env.PORT = originalPort;
        if (originalSecret === undefined) delete process.env.STRIPE_SECRET_KEY;
        else process.env.STRIPE_SECRET_KEY = originalSecret;
        if (originalWebhookSecret === undefined) delete process.env.STRIPE_WEBHOOK_SECRET;
        else process.env.STRIPE_WEBHOOK_SECRET = originalWebhookSecret;
        for (const key of oauthKeys) {
            if (originalOauth[key] === undefined) delete process.env[key];
            else process.env[key] = originalOauth[key];
        }
        process.chdir(originalDirectory);
        fs.rmSync(tempDirectory, { recursive: true, force: true });
    });

    fs.readFileSync = function (file, ...args) {
        if (catalogOverride && typeof file === 'string' && path.resolve(file) === partnerPath) {
            return JSON.stringify(catalogOverride);
        }
        return originalReadFileSync.call(this, file, ...args);
    };
    Stripe.prototype._prepResources = function () {
        originalPrepResources.call(this);
        this.customers.create = async () => ({ id: 'cus_test' });
        this.checkout.sessions.create = async (data) => {
            sentSessions.push(data);
            return { url: 'https://example.test/checkout' };
        };
        this.checkout.sessions.retrieve = async (id) => {
            const index = Number(id.replace('cs_mock_', ''));
            return {
                id,
                payment_status: paymentStatuses.get(id) || 'paid',
                payment_intent: `pi_mock_${index}`,
                customer_details: { email: 'test@example.test', name: 'Test Customer' },
                shipping_details: { name: 'Test Customer', address: { line1: 'Street 1', country: 'DE' } },
                currency: 'eur',
                amount_total: sentSessions[index].line_items.reduce(
                    (sum, item) => sum + item.price_data.unit_amount * item.quantity, 0
                ),
                metadata: sentSessions[index].metadata,
            };
        };
        this.checkout.sessions.listLineItems = async (id, options) => {
            const index = Number(id.replace('cs_mock_', ''));
            const items = sentSessions[index].line_items.map((item, itemIndex) => ({
                id: `li_mock_${itemIndex}`,
                description: item.price_data.product_data.name,
                quantity: item.quantity,
                amount_total: item.price_data.unit_amount * item.quantity
            }));
            const start = options.starting_after
                ? items.findIndex((item) => item.id === options.starting_after) + 1
                : 0;
            const data = items.slice(start, start + 2);
            return {
                has_more: start + data.length < items.length,
                data
            };
        };
    };
    globalThis.fetch = async (url, options = {}) => {
        const address = String(url);
        if (address === 'https://oauth2.googleapis.com/token') {
            return Response.json({ access_token: 'mock_access_token' });
        }
        if (address === 'https://gmail.googleapis.com/gmail/v1/users/me/profile') {
            return Response.json({ emailAddress: 'edulcowater.mailer@gmail.com' });
        }
        if (address.startsWith('https://gmail.googleapis.com/gmail/v1/users/me/messages?')) {
            const query = new URL(address).searchParams.get('q');
            const id = gmailIds.get(query);
            return Response.json(id ? { messages: [{ id }] } : {});
        }
        if (address === 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send') {
            const message = Buffer.from(JSON.parse(options.body).raw, 'base64url').toString('utf8');
            if (rejectSubject && message.includes(`Subject: ${rejectSubject}`)) {
                rejectSubject = null;
                return new Response('', { status: 503 });
            }
            const messageId = message.match(/^Message-ID:\s*(.+)$/im)?.[1].trim();
            assert.ok(messageId);
            const id = `gmail_mock_${sentEmails.length}`;
            gmailIds.set(`rfc822msgid:${messageId}`, id);
            sentEmails.push(message);
            return Response.json({ id });
        }
        return originalFetch(url, options);
    };
    process.chdir(tempDirectory);
    process.env.PORT = '0';
    process.env.STRIPE_SECRET_KEY = 'sk_test_mock';
    process.env.STRIPE_WEBHOOK_SECRET = 'whsec_mock';
    for (const key of oauthKeys) process.env[key] = 'test-only';
    ({ server } = await import('./server.js'));
    if (!server.listening) await once(server, 'listening');
    const base = `http://127.0.0.1:${server.address().port}`;
    const { version } = await (await fetch(`${base}/api/prices`)).json();
    const customer = {
        firstName: 'Test', lastName: 'Customer', email: 'test@example.test',
        address: 'Street', houseNumber: '1', city: 'City', postalCode: '12345', country: 'DE'
    };
    const body = {
        items: [{ id: 'industrial', qty: 2 }, { id: 'premium', qty: 1 }],
        shippingCountry: 'DE', customer, priceVersion: version,
        discount: { code: ' TEST-PARTNER ', percent: 10 }
    };
    const post = (payload, endpoint = 'create-checkout-session-v2') => fetch(`${base}/api/${endpoint}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    });

    let response = await post(body);
    assert.equal(response.status, 200);
    assert.deepEqual(sentSessions[0].line_items.map((item) => [item.quantity, item.price_data.unit_amount]), [
        [2, 4950], [1, 7200], [1, 690]
    ]);
    assert.deepEqual(sentSessions[0].shipping_address_collection.allowed_countries, ['DE']);
    assert.equal(sentSessions[0].metadata.discountCode, 'test-partner');

    response = await post({ ...body, discount: null });
    assert.equal(response.status, 200);
    assert.deepEqual(sentSessions[1].line_items.map((item) => item.price_data.unit_amount), [5500, 8000, 690]);
    assert.equal(Object.hasOwn(sentSessions[1].metadata, 'discountCode'), false);

    response = await post({ ...body, discount: { code: 'rounding-test', percent: 12.5 } });
    assert.equal(response.status, 200);
    assert.deepEqual(sentSessions[2].line_items.map((item) => [item.quantity, item.price_data.unit_amount]), [
        [2, 4812], [1, 7000], [1, 690]
    ]);

    for (const discount of [
        { code: 'test-partner', percent: 90 },
        { code: 'not-found', percent: 10 }
    ]) {
        response = await post({ ...body, discount });
        assert.equal(response.status, 409);
        assert.equal((await response.json()).code, 'DISCOUNT_CHANGED');
    }
    response = await post({ ...body, priceVersion: 'outdated' });
    assert.equal(response.status, 409);
    assert.equal((await response.json()).code, 'PRICES_CHANGED');
    response = await post(body, 'create-checkout-session');
    assert.equal(response.status, 409);
    assert.equal((await response.json()).code, 'CHECKOUT_UPDATED');
    assert.equal(sentSessions.length, 3);

    const stripe = new Stripe('sk_test_mock');
    const webhook = async (index, type = 'checkout.session.completed') => {
        const id = `cs_mock_${index}`;
        const event = JSON.stringify({
            id: `evt_mock_${index}`, type,
            data: { object: { id, payment_status: paymentStatuses.get(id) || 'paid' } }
        });
        const signature = stripe.webhooks.generateTestHeaderString({ payload: event, secret: 'whsec_mock' });
        return fetch(`${base}/api/stripe-webhook`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Stripe-Signature': signature },
            body: event
        });
    };
    for (const index of [0, 1]) {
        response = await webhook(index);
        assert.equal(response.status, 200);
        const orders = await (await fetch(`${base}/api/orders`)).json();
        const order = orders.find((entry) => entry.id === `cs_mock_${index}`);
        assert.ok(order, 'Simulated webhook should save the order');
        if (index === 0) assert.equal(order.metadata.discountCode, 'test-partner');
        else assert.equal(Object.hasOwn(order.metadata, 'discountCode'), false);
    }
    assert.equal(sentEmails.length, 3);
    assert.match(sentEmails[0], /Subject: StripeNewOrder/);
    assert.match(sentEmails[0], /To: edulcowater\.mailer@gmail\.com/);
    assert.match(sentEmails[0], /test@example\.test/);
    assert.match(sentEmails[0], /Industrial x 2: EUR 99\.00/);
    assert.match(sentEmails[0], /Shipping: EUR 6\.90/);
    assert.match(sentEmails[0], /Total paid: EUR 177\.90/);
    assert.match(sentEmails[0], /Applied discount code: test-partner/);
    assert.match(sentEmails[1], /Subject: StripeAffilaiteOrder/);
    assert.match(sentEmails[1], /"future_field": "future-value"/);
    assert.match(sentEmails[1], /"code": "test-partner"/);
    assert.match(sentEmails[2], /Subject: StripeNewOrder/);
    assert.doesNotMatch(sentEmails[2], /Applied discount code:/);

    response = await webhook(0);
    assert.equal(response.status, 200);
    assert.equal(sentEmails.length, 3);

    paymentStatuses.set('cs_mock_2', 'unpaid');
    response = await webhook(2);
    assert.equal(response.status, 200);
    assert.equal(sentEmails.length, 3);
    paymentStatuses.set('cs_mock_2', 'paid');
    rejectSubject = 'StripeAffilaiteOrder';
    response = await webhook(2, 'checkout.session.async_payment_succeeded');
    assert.equal(response.status, 500);
    assert.equal(sentEmails.length, 4);
    let orderAfterFailure = (await (await fetch(`${base}/api/orders`)).json())
        .find((entry) => entry.id === 'cs_mock_2');
    assert.equal(orderAfterFailure.orderEmailStatus, 'sent');
    assert.equal(orderAfterFailure.affiliateEmailStatus, 'pending');
    response = await webhook(2, 'checkout.session.async_payment_succeeded');
    assert.equal(response.status, 200);
    assert.equal(sentEmails.length, 5);
    orderAfterFailure = (await (await fetch(`${base}/api/orders`)).json())
        .find((entry) => entry.id === 'cs_mock_2');
    assert.equal(orderAfterFailure.affiliateEmailStatus, 'sent');

    fs.unlinkSync(path.join(tempDirectory, 'data', 'orders.json'));
    response = await webhook(0);
    assert.equal(response.status, 200);
    assert.equal(sentEmails.length, 5, 'Previously sent Gmail messages prevent duplicates after storage loss');

    response = await post({ ...body, items: [{ id: 'hum-tb', qty: 1 }, { id: 'hum-dcjack', qty: 1 }] });
    assert.equal(response.status, 200);
    assert.deepEqual(sentSessions[3].line_items.map((item) => item.price_data.unit_amount), [900, 900, 690]);
    rejectSubject = 'StripeNewOrder';
    response = await webhook(3);
    assert.equal(response.status, 500);
    assert.equal(sentEmails.length, 6);
    assert.match(sentEmails[5], /Subject: StripeAffilaiteOrder/);
    orderAfterFailure = (await (await fetch(`${base}/api/orders`)).json())
        .find((entry) => entry.id === 'cs_mock_3');
    assert.equal(orderAfterFailure.orderEmailStatus, 'pending');
    assert.equal(orderAfterFailure.affiliateEmailStatus, 'sent');
    response = await webhook(3);
    assert.equal(response.status, 200);
    assert.equal(sentEmails.length, 7);
    assert.match(sentEmails[6], /Subject: StripeNewOrder/);
    response = await webhook(3);
    assert.equal(response.status, 200);
    assert.equal(sentEmails.length, 7);

});
