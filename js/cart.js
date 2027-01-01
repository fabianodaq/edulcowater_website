const CART_STORAGE_KEY = 'edulco_cart_v1';
const DISCOUNT_STORAGE_KEY = 'edulco_discount_preview';
const CART_PAGE_TEXT = window.CART_PAGE_TEXT || {
    remove: 'Remove',
    decreaseQuantity: 'Decrease quantity',
    increaseQuantity: 'Increase quantity',
    addressRequired: 'Please complete the shipping address before continuing.',
    initializingPayment: 'Payment system initializing...',
    openingCheckout: 'Opening checkout...',
    paymentDelayed: 'Payment system is taking longer than expected. Please try again.'
};
const CHECKOUT_API_BASE = window.EDULCO_CHECKOUT_API_BASE || 'https://edulco-checkout.onrender.com';
let healthRequested = false;
let healthPromise = null;

const wait = (milliseconds) => new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
});

const ensureCheckoutServerReady = () => {
    if (healthPromise) return healthPromise;

    healthPromise = (async () => {
        let lastError;
        for (let attempt = 0; attempt < 6; attempt += 1) {
            try {
                const response = await fetch(`${CHECKOUT_API_BASE}/health`, { method: 'GET' });
                const payload = await response.json().catch(() => ({}));
                if (response.ok && payload.ok === true) return;
                lastError = new Error('Payment system is not ready yet.');
            } catch (error) {
                lastError = error;
            }

            if (attempt < 5) await wait(2000);
        }

        throw lastError || new Error('Payment system is not ready yet.');
    })().catch((error) => {
        healthPromise = null;
        throw error;
    });

    return healthPromise;
};
const SHIPPING_RATES = {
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

const formatCurrency = (value) => new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
}).format(value);

const normalizeCartImage = (image) => typeof image === 'string'
    ? image.replace(/(^|\/)(assets\/products\/[^/?#]+)\.(?:png|jpe?g)(?=[?#]|$)/i, '$1$2.webp')
    : image || '';

const readCart = () => {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(parsed)) return [];
        return parsed.filter((item) => item && item.id && item.name).map((item) => ({
            id: String(item.id),
            name: String(item.name),
            price: Number(item.price) || 0,
            qty: Math.max(0, Number(item.qty) || 0),
            selected: item.selected !== false,
            image: normalizeCartImage(item.image)
        })).filter((item) => item.qty > 0);
    } catch (error) {
        return [];
    }
};

const writeCart = (items) => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
};

const makeProductId = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const getCartItem = (items, id) => items.find((item) => item.id === id);

const getTotalUnits = (items) => items.reduce((sum, item) => sum + item.qty, 0);

const getSelectedTotal = (items) => items
    .filter((item) => item.selected)
    .reduce((sum, item) => sum + (item.price * item.qty), 0);

const getUnitDiscountCents = (price, percent) => Math.round(Math.round(price * 100) * percent / 100);

const getSelectedUnits = (items) => items
    .filter((item) => item.selected)
    .reduce((sum, item) => sum + item.qty, 0);

const updateHeaderBadges = (items) => {
    const count = String(getTotalUnits(items));
    document.querySelectorAll('.cart-count').forEach((badge) => {
        badge.textContent = count;
    });
};

const updateItemQuantity = (productMeta, nextQty) => {
    const items = readCart();
    const existing = getCartItem(items, productMeta.id);

    if (nextQty <= 0) {
        const filtered = items.filter((item) => item.id !== productMeta.id);
        writeCart(filtered);
        updateHeaderBadges(filtered);
        return;
    }

    if (existing) {
        existing.qty = nextQty;
        existing.image = productMeta.image;
        existing.name = productMeta.name;
    } else {
        items.push({
            id: productMeta.id,
            name: productMeta.name,
            price: productMeta.price,
            qty: nextQty,
            selected: true,
            image: productMeta.image
        });
    }

    writeCart(items);
    updateHeaderBadges(items);
};

const getProductMetaFromButton = (addButton) => {
    const card = addButton.closest('.product-card');
    const name = addButton.dataset.product || '';
    const imageNode = card ? card.querySelector('.product-visual img') : null;
    const price = window.EDULCO_PRICES.get(name);
    return {
        id: makeProductId(name),
        name,
        price,
        image: imageNode ? imageNode.src : (addButton.dataset.image || '')
    };
};

const syncProductCardState = (addButton, qty) => {
    const quantityControl = addButton.nextElementSibling;
    const quantityValue = quantityControl ? quantityControl.querySelector('.quantity-value') : null;
    if (!quantityControl || !quantityValue) return;
    quantityValue.textContent = String(qty);
    const hasItems = qty > 0;
    addButton.hidden = hasItems;
    quantityControl.classList.toggle('is-visible', hasItems);
};

let checkoutPending = false;
let discountPending = false;
let appliedDiscount = null;

const initSharedCartControls = () => {
    const addButtons = Array.from(document.querySelectorAll('.add-to-cart'));
    if (addButtons.length === 0) return;

    addButtons.forEach((addButton) => {
        const productId = makeProductId(addButton.dataset.product || '');
        const quantityControl = document.createElement('div');
        const decreaseButton = document.createElement('button');
        const quantityValue = document.createElement('span');
        const increaseButton = document.createElement('button');

        quantityControl.className = 'quantity-control';
        decreaseButton.className = 'quantity-button';
        decreaseButton.type = 'button';
        decreaseButton.setAttribute('aria-label', `Remove one ${addButton.dataset.product}`);
        decreaseButton.textContent = '-';
        quantityValue.className = 'quantity-value';
        increaseButton.className = 'quantity-button';
        increaseButton.type = 'button';
        increaseButton.setAttribute('aria-label', `Add one ${addButton.dataset.product}`);
        increaseButton.textContent = '+';
        quantityControl.append(decreaseButton, quantityValue, increaseButton);
        addButton.textContent = 'Add';
        addButton.setAttribute('aria-label', `Add ${addButton.dataset.product} to cart`);
        addButton.after(quantityControl);

        const existing = getCartItem(readCart(), productId);
        syncProductCardState(addButton, existing ? existing.qty : 0);

        const applyChange = (delta) => {
            const currentMeta = getProductMetaFromButton(addButton);
            if (currentMeta.price === null) return;
            const current = getCartItem(readCart(), productId);
            const currentQty = current ? current.qty : 0;
            const nextQty = Math.max(0, currentQty + delta);
            updateItemQuantity(currentMeta, nextQty);
            syncProductCardState(addButton, nextQty);
        };

        addButton.addEventListener('click', () => applyChange(1));
        decreaseButton.addEventListener('click', () => applyChange(-1));
        increaseButton.addEventListener('click', () => applyChange(1));
    });

    document.querySelectorAll('.quantity-control').forEach((quantityControl) => {
        quantityControl.addEventListener('click', (event) => {
            event.stopPropagation();
        });
    });
};

const renderCartPage = () => {
    const cartRoot = document.querySelector('[data-cart-page]');
    if (!cartRoot) return;

    const itemsWrap = cartRoot.querySelector('[data-cart-items]');
    const emptyState = cartRoot.querySelector('[data-cart-empty]');
    const totalNode = cartRoot.querySelector('[data-cart-total]');
    const itemsNode = cartRoot.querySelector('[data-cart-items-count]');
    const checkoutNode = cartRoot.querySelector('[data-cart-checkout-count]');
    const allCheckbox = cartRoot.querySelector('[data-cart-select-all]');
    const checkoutButton = cartRoot.querySelector('.cart-checkout-button');
    const shippingCountryNode = cartRoot.querySelector('[data-shipping-country]');
    const subtotalNode = cartRoot.querySelector('[data-cart-subtotal]');
    const shippingNode = cartRoot.querySelector('[data-cart-shipping]');

    const items = readCart();
    const hasItems = items.length > 0;
    const invalidCart = Boolean(window.EDULCO_PRICES.state.prices)
        && items.some((item) => item.id !== makeProductId(item.name)
            || window.EDULCO_PRICES.get(item.name) === null);
    const pricesReady = Boolean(window.EDULCO_PRICES.state.prices) && !invalidCart;
    const priceStatus = document.querySelector('[data-price-status]');
    if (priceStatus && window.EDULCO_PRICES.state.prices) {
        priceStatus.hidden = !invalidCart;
        if (invalidCart) {
            priceStatus.querySelector('span').textContent = window.EDULCO_PRICES.messages().unavailable;
            priceStatus.querySelector('button').hidden = true;
        }
    }
    const selectedTotal = getSelectedTotal(items);
    const selectedUnits = getSelectedUnits(items);
    const selectedCount = items.filter((item) => item.selected).length;
    const shippingCountry = shippingCountryNode ? shippingCountryNode.value : 'DE';
    const shippingTotal = SHIPPING_RATES[shippingCountry] || 0;
    const originalTotal = selectedTotal + (hasItems ? shippingTotal : 0);
    const discountAmount = appliedDiscount
        ? items.filter((item) => item.selected)
            .reduce((sum, item) => sum + getUnitDiscountCents(item.price, appliedDiscount.percent) * item.qty, 0) / 100
        : 0;
    const renderItemPrice = (price) => {
        if (!pricesReady) return '—';
        if (!appliedDiscount) return formatCurrency(price);
        const priceCents = Math.round(price * 100);
        const discountedPrice = (priceCents - getUnitDiscountCents(price, appliedDiscount.percent)) / 100;
        return `<del class="cart-item-original-price">${formatCurrency(price)}</del><span class="cart-item-discounted-price">${formatCurrency(discountedPrice)}</span>`;
    };

    itemsWrap.innerHTML = items.map((item) => `
        <article class="cart-item" data-cart-id="${item.id}">
            <label class="cart-item-check">
                <input type="checkbox" data-cart-action="toggle" ${item.selected ? 'checked' : ''} ${checkoutPending ? 'disabled' : ''}>
            </label>
            <div class="cart-item-image-wrap">
                <img class="cart-item-image" src="${item.image || '../assets/logoedulcowater.svg'}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>${renderItemPrice(item.price)}</p>
            </div>
            <div class="cart-item-controls">
                <button type="button" data-cart-action="decrease" aria-label="${CART_PAGE_TEXT.decreaseQuantity}" ${checkoutPending ? 'disabled' : ''}>-</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-action="increase" aria-label="${CART_PAGE_TEXT.increaseQuantity}" ${pricesReady && !checkoutPending ? '' : 'disabled'}>+</button>
            </div>
            <button type="button" class="cart-item-remove" data-cart-action="remove" ${checkoutPending ? 'disabled' : ''}>${CART_PAGE_TEXT.remove}</button>
        </article>
    `).join('');

    emptyState.hidden = hasItems;
    if (subtotalNode) subtotalNode.textContent = pricesReady ? formatCurrency(selectedTotal) : '—';
    if (shippingNode) shippingNode.textContent = formatCurrency(hasItems ? shippingTotal : 0);
    const discountEntry = cartRoot.querySelector('[data-discount-entry]');
    const discountApplied = cartRoot.querySelector('[data-discount-applied]');
    const discountRow = cartRoot.querySelector('[data-discount-row]');
    const originalTotalNode = cartRoot.querySelector('[data-cart-original-total]');
    discountEntry.hidden = Boolean(appliedDiscount);
    discountApplied.hidden = !appliedDiscount;
    discountRow.hidden = !appliedDiscount;
    originalTotalNode.hidden = !appliedDiscount;
    cartRoot.querySelector('[data-discount-code]').textContent = appliedDiscount ? appliedDiscount.code : '';
    cartRoot.querySelector('[data-discount-amount]').textContent = pricesReady ? `−${formatCurrency(discountAmount)}` : '—';
    cartRoot.querySelector('[data-discount-status]').classList.toggle('is-success', Boolean(appliedDiscount));
    originalTotalNode.textContent = pricesReady ? formatCurrency(originalTotal) : '—';
    cartRoot.querySelectorAll('[data-discount-entry] input, [data-discount-apply], [data-discount-remove]').forEach((field) => {
        field.disabled = checkoutPending || discountPending;
    });
    totalNode.textContent = pricesReady ? formatCurrency(originalTotal - discountAmount) : '—';
    itemsNode.textContent = String(selectedUnits);
    checkoutNode.textContent = String(selectedUnits);
    allCheckbox.checked = hasItems && selectedCount === items.length;
    allCheckbox.indeterminate = selectedCount > 0 && selectedCount < items.length;
    allCheckbox.disabled = checkoutPending;
    cartRoot.querySelectorAll('.cart-customer input, .cart-customer select').forEach((field) => {
        field.disabled = checkoutPending;
    });
    if (checkoutButton) checkoutButton.disabled = checkoutPending || discountPending || selectedUnits === 0 || !pricesReady
        || Boolean(sessionStorage.getItem(DISCOUNT_STORAGE_KEY) && !appliedDiscount);
};

const bindDiscountControls = () => {
    const cartRoot = document.querySelector('[data-cart-page]');
    if (!cartRoot) return;

    const input = cartRoot.querySelector('#discount-code');
    const applyButton = cartRoot.querySelector('[data-discount-apply]');
    const removeButton = cartRoot.querySelector('[data-discount-remove]');
    const status = cartRoot.querySelector('[data-discount-status]');

    const applyDiscount = async (restore = false) => {
        if (discountPending || checkoutPending) return;
        const code = input.value.trim();
        if (!code) {
            status.textContent = CART_PAGE_TEXT.discountInvalid;
            return;
        }

        discountPending = true;
        status.textContent = '';
        renderCartPage();
        try {
            const response = await fetch(`${CHECKOUT_API_BASE}/products/partners.json`, { cache: 'no-store' });
            if (!response.ok) throw new Error(`Partner catalog returned ${response.status}`);
            const catalog = await response.json();
            if (!Array.isArray(catalog.partners)) throw new Error('Invalid partner catalog');

            const discounts = catalog.partners.flatMap((partner) => {
                if (!partner || !Array.isArray(partner.discount)) throw new Error('Invalid partner discounts');
                return partner.discount.map((discount) => ({ discount, company: partner.company }));
            });
            const matches = discounts.filter(({ discount }) => {
                if (!discount || typeof discount.code !== 'string' || !discount.code.trim()
                    || typeof discount.discount_percent !== 'number'
                    || !Number.isFinite(discount.discount_percent)
                    || discount.discount_percent < 0 || discount.discount_percent > 100) {
                    throw new Error('Invalid discount entry');
                }
                return discount.code.trim().toLowerCase() === code.toLowerCase();
            });
            if (matches.length > 1) throw new Error('Duplicate discount code');
            if (matches.length === 0) {
                sessionStorage.removeItem(DISCOUNT_STORAGE_KEY);
                status.textContent = CART_PAGE_TEXT.discountInvalid;
                return;
            }

            const { discount, company } = matches[0];
            if (typeof company !== 'string' || !company.trim()) throw new Error('Missing partner company');
            sessionStorage.setItem(DISCOUNT_STORAGE_KEY, discount.code);
            appliedDiscount = { code: discount.code, percent: discount.discount_percent };
            status.textContent = `${CART_PAGE_TEXT.discountOfferedBy} ${company.trim()}`;
        } catch (error) {
            console.error('Unable to verify discount code:', error);
            status.textContent = CART_PAGE_TEXT.discountUnavailable;
        } finally {
            discountPending = false;
            renderCartPage();
            if (appliedDiscount && !restore) removeButton.focus();
        }
    };

    applyButton.addEventListener('click', () => { void applyDiscount(); });
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            void applyDiscount();
        }
    });
    input.addEventListener('input', () => {
        if (!input.value.trim() && !appliedDiscount) {
            sessionStorage.removeItem(DISCOUNT_STORAGE_KEY);
            status.textContent = '';
            renderCartPage();
        }
    });
    removeButton.addEventListener('click', () => {
        sessionStorage.removeItem(DISCOUNT_STORAGE_KEY);
        appliedDiscount = null;
        input.value = '';
        status.textContent = '';
        renderCartPage();
        input.focus();
    });

    const savedCode = sessionStorage.getItem(DISCOUNT_STORAGE_KEY);
    if (savedCode) {
        input.value = savedCode;
        void applyDiscount(true);
    }
};

let cartPriceChangeCount = 0;
const updatePricesInCart = () => {
    const state = window.EDULCO_PRICES.state;
    document.querySelectorAll('.add-to-cart').forEach((button) => {
        const available = window.EDULCO_PRICES.get(button.dataset.product) !== null;
        button.disabled = !available;
        const controls = button.nextElementSibling;
        if (controls?.classList.contains('quantity-control')) {
            controls.querySelectorAll('button').forEach((control) => { control.disabled = !available; });
        }
    });

    if (document.querySelector('[data-cart-page]') && state.prices) {
        const items = readCart();
        let changed = false;
        let missing = false;
        items.forEach((item) => {
            const price = window.EDULCO_PRICES.get(item.name);
            if (price === null || item.id !== makeProductId(item.name)) {
                missing = true;
            } else if (item.price !== price) {
                item.price = price;
                changed = true;
            }
        });
        if (missing) console.error('Cart contains a product missing from the price catalog.');
        if (changed) {
            writeCart(items);
            cartPriceChangeCount += 1;
            alert(window.EDULCO_PRICES.messages().changed);
        }
    }
    renderCartPage();
};

const bindCartPageEvents = () => {
    const cartRoot = document.querySelector('[data-cart-page]');
    if (!cartRoot) return;

    const allCheckbox = cartRoot.querySelector('[data-cart-select-all]');
    const itemsWrap = cartRoot.querySelector('[data-cart-items]');
    const shippingCountryNode = cartRoot.querySelector('[data-shipping-country]');
    const customerFormFields = cartRoot.querySelectorAll('.cart-customer input, .cart-customer select');

    const wakeCheckoutServer = () => {
        if (healthRequested) return;
        healthRequested = true;
        ensureCheckoutServerReady().catch(() => {});
    };

    customerFormFields.forEach((field) => {
        field.addEventListener('focus', wakeCheckoutServer, { once: true });
        field.addEventListener('click', wakeCheckoutServer, { once: true });
    });

    shippingCountryNode.addEventListener('change', () => {
        renderCartPage();
    });

    allCheckbox.addEventListener('change', () => {
        const items = readCart().map((item) => ({ ...item, selected: allCheckbox.checked }));
        writeCart(items);
        updateHeaderBadges(items);
        renderCartPage();
    });

    itemsWrap.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        const action = target.dataset.cartAction;
        if (!action || action === 'toggle') return;

        const itemNode = target.closest('[data-cart-id]');
        if (!itemNode) return;
        const itemId = itemNode.getAttribute('data-cart-id');
        if (!itemId) return;

        const items = readCart();
        const item = getCartItem(items, itemId);
        if (!item) return;

        if (action === 'increase') item.qty += 1;
        if (action === 'decrease') item.qty = Math.max(0, item.qty - 1);
        if (action === 'remove') item.qty = 0;

        const next = items.filter((entry) => entry.qty > 0);
        writeCart(next);
        updateHeaderBadges(next);
        renderCartPage();
    });

    itemsWrap.addEventListener('change', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement)) return;
        if (target.dataset.cartAction !== 'toggle') return;

        const itemNode = target.closest('[data-cart-id]');
        if (!itemNode) return;
        const itemId = itemNode.getAttribute('data-cart-id');
        if (!itemId) return;

        const items = readCart();
        const item = getCartItem(items, itemId);
        if (!item) return;
        item.selected = target.checked;
        writeCart(items);
        updateHeaderBadges(items);
        renderCartPage();
    });
};

const bindCheckoutButton = () => {
    const checkoutButton = document.querySelector('.cart-checkout-button');
    const cartRoot = document.querySelector('[data-cart-page]');
    if (!checkoutButton || !cartRoot) return;
    const shippingCountryNode = cartRoot.querySelector('[data-shipping-country]');
    const customerFields = ['firstName', 'lastName', 'email', 'address', 'houseNumber', 'city', 'postalCode', 'country'];
    const optionalCustomerFields = ['phone'];

    checkoutButton.addEventListener('click', async () => {
        if (checkoutPending || discountPending || (sessionStorage.getItem(DISCOUNT_STORAGE_KEY) && !appliedDiscount)
            || getSelectedUnits(readCart()) === 0) return;

        const customer = Object.fromEntries([...customerFields, ...optionalCustomerFields].map((fieldName) => {
            const field = cartRoot.querySelector(`[name="${fieldName}"]`);
            return [fieldName, field ? field.value.trim() : ''];
        }));
        const hasMissingField = customerFields.some((fieldName) => !customer[fieldName]);
        if (hasMissingField || customer.country !== shippingCountryNode.value) {
            alert(CART_PAGE_TEXT.addressRequired);
            return;
        }

        checkoutPending = true;
        checkoutButton.disabled = true;
        const checkoutLabel = checkoutButton.querySelector('[data-i18n="checkout"]');
        const originalText = checkoutLabel.textContent;
        checkoutLabel.textContent = CART_PAGE_TEXT.initializingPayment;
        renderCartPage();

        try {
            await ensureCheckoutServerReady();
            const previousChanges = cartPriceChangeCount;
            const priceState = await window.EDULCO_PRICES.refresh();
            if (cartPriceChangeCount !== previousChanges) return;
            const cart = readCart();
            if (cart.some((item) => item.id !== makeProductId(item.name)
                || window.EDULCO_PRICES.get(item.name) === null)) {
                throw new Error('Cart contains an invalid product');
            }
            const items = cart.filter((item) => item.selected && item.qty > 0)
                .map((item) => ({ id: item.id, qty: item.qty }));
            if (items.length === 0) return;
            checkoutLabel.textContent = CART_PAGE_TEXT.openingCheckout;
            const response = await fetch(`${CHECKOUT_API_BASE}/api/create-checkout-session-v2`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items,
                    shippingCountry: shippingCountryNode.value,
                    customer,
                    priceVersion: priceState.version,
                    discount: appliedDiscount ? { code: appliedDiscount.code, percent: appliedDiscount.percent } : null
                })
            });

            const payload = await response.json().catch(() => ({}));
            if (response.status === 409 && payload.code === 'PRICES_CHANGED') {
                const changesBeforeRefresh = cartPriceChangeCount;
                await window.EDULCO_PRICES.refresh();
                if (cartPriceChangeCount === changesBeforeRefresh) alert(window.EDULCO_PRICES.messages().changed);
                return;
            }
            if (response.status === 409 && payload.code === 'DISCOUNT_CHANGED') {
                sessionStorage.removeItem(DISCOUNT_STORAGE_KEY);
                appliedDiscount = null;
                cartRoot.querySelector('#discount-code').value = '';
                cartRoot.querySelector('[data-discount-status]').textContent = CART_PAGE_TEXT.discountChanged;
                alert(CART_PAGE_TEXT.discountChanged);
                return;
            }
            if (!response.ok || !payload.url) {
                throw new Error(payload.error || 'Checkout session failed');
            }

            window.location.href = payload.url;
        } catch (error) {
            console.error('Unable to start checkout:', error);
            alert(CART_PAGE_TEXT.paymentDelayed);
        } finally {
            checkoutPending = false;
            checkoutLabel.textContent = originalText;
            renderCartPage();
        }
    });
};

const initCart = () => {
    const items = readCart();
    updateHeaderBadges(items);
    initSharedCartControls();
    bindCartPageEvents();
    bindDiscountControls();
    bindCheckoutButton();
    window.EDULCO_PRICES.subscribe(updatePricesInCart);
    updatePricesInCart();
};

initCart();
