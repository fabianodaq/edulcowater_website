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
    const partnerPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'products', 'partners.json');
    const catalogOverride = {
        partners: [{
            company: 'Test',
            discount: [
                { code: 'test-partner', discount_percent: 10 },
                { code: 'rounding-test', discount_percent: 12.5 }
            ]
        }]
    };
    let sentSessions = [];
    let server;

    t.after(async () => {
        if (server) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
        fs.readFileSync = originalReadFileSync;
        Stripe.prototype._prepResources = originalPrepResources;
        if (originalPort === undefined) delete process.env.PORT;
        else process.env.PORT = originalPort;
        if (originalSecret === undefined) delete process.env.STRIPE_SECRET_KEY;
        else process.env.STRIPE_SECRET_KEY = originalSecret;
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
    };
    process.chdir(tempDirectory);
    process.env.PORT = '0';
    process.env.STRIPE_SECRET_KEY = 'sk_test_mock';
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

    response = await post({ ...body, discount: null });
    assert.equal(response.status, 200);
    assert.deepEqual(sentSessions[1].line_items.map((item) => item.price_data.unit_amount), [5500, 8000, 690]);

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
});
