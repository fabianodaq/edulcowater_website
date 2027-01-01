import MailComposer from 'nodemailer/lib/mail-composer/index.js';

const mailbox = 'edulcowater.mailer@gmail.com';

const googleRequest = async (url, options, label) => {
    const response = await fetch(url, { ...options, signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`${label} failed: HTTP ${response.status}`);
    return response.json();
};

const currency = (cents, code) => `${code.toUpperCase()} ${(cents / 100).toFixed(2)}`;

const sendEmail = async (order, subject, kind, lines) => {
    const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;
    const refreshToken = process.env.GOOGLE_OAUTH_REFRESH_TOKEN;
    if (!clientId || !clientSecret || !refreshToken) {
        throw new Error('Missing Gmail OAuth configuration');
    }

    const token = await googleRequest('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            client_id: clientId,
            client_secret: clientSecret,
            refresh_token: refreshToken,
            grant_type: 'refresh_token'
        })
    }, 'Google OAuth');
    if (!token.access_token) throw new Error('Google OAuth returned no access token');
    const headers = { Authorization: `Bearer ${token.access_token}` };
    const profile = await googleRequest('https://gmail.googleapis.com/gmail/v1/users/me/profile', {
        headers
    }, 'Gmail profile');
    if (typeof profile.emailAddress !== 'string' || profile.emailAddress.toLowerCase() !== mailbox) {
        throw new Error('Gmail OAuth account does not match the configured mailbox');
    }

    const messageId = `<${kind}.${order.id}@edulcowater.com>`;
    const search = new URLSearchParams({ q: `rfc822msgid:${messageId}`, labelIds: 'SENT', maxResults: '1' });
    const existing = await googleRequest(`https://gmail.googleapis.com/gmail/v1/users/me/messages?${search}`, {
        headers
    }, 'Gmail search');
    if (existing.messages !== undefined && !Array.isArray(existing.messages)) {
        throw new Error('Invalid Gmail search response');
    }
    if (existing.messages?.length) {
        if (!existing.messages[0].id) throw new Error('Invalid existing Gmail message');
        return existing.messages[0].id;
    }

    const message = await new MailComposer({
        from: mailbox,
        to: mailbox,
        subject,
        messageId,
        text: lines.join('\n')
    }).compile().build();

    const result = await googleRequest('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw: message.toString('base64url') })
    }, 'Gmail send');
    if (!result.id) throw new Error('Gmail did not confirm acceptance of the email');
    return result.id;
};

const orderDetails = (order) => {
    const address = order.shippingAddress || {};
    const shippingAddress = [address.line1, address.line2, address.postal_code, address.city, address.state, address.country]
        .filter(Boolean).join(', ');
    return [
        '',
        'Customer:',
        `Name: ${order.shippingName || order.customerName || ''}`,
        `Email: ${order.customerEmail}`,
        `Shipping address: ${shippingAddress}`,
        '',
        'Order:',
        ...order.items.map((item) => `${item.name} x ${item.quantity}: ${currency(item.amountTotalCents, order.currency)}`),
        `Shipping: ${currency(order.shippingAmountCents, order.currency)}`,
        `Total paid: ${currency(order.amountTotalCents, order.currency)}`,
        `Stripe payment ID: ${order.paymentIntentId}`,
        `Stripe checkout session ID: ${order.id}`
    ];
};

export const sendOrderEmail = (order) => sendEmail(order, 'StripeNewOrder', 'order', [
    'NEW ORDER',
    ...orderDetails(order),
    ...(order.metadata.discountCode ? [`Applied discount code: ${order.metadata.discountCode}`] : [])
]);

export const sendAffiliateEmail = (order, partner) => sendEmail(order, 'StripeAffilaiteOrder', 'affiliate', [
    'NEW AFFILIATE ORDER',
    ...orderDetails(order),
    `Applied discount code: ${order.metadata.discountCode}`,
    '',
    'Partner data:',
    JSON.stringify(partner, null, 2)
]);
