// Google Analytics 4: load the Google tag once on every page using common.js.
const GOOGLE_ANALYTICS_MEASUREMENT_ID = 'G-XK6NW0LHGH';

const initializeGoogleAnalytics = () => {
    if (window.__edulcoGoogleAnalyticsInitialized) return;

    window.__edulcoGoogleAnalyticsInitialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };

    window.gtag('js', new Date());
    window.gtag('config', GOOGLE_ANALYTICS_MEASUREMENT_ID);

    const googleTagScript = document.createElement('script');
    googleTagScript.async = true;
    googleTagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_MEASUREMENT_ID}`;
    document.head.append(googleTagScript);
};

initializeGoogleAnalytics();

const PRICE_MESSAGES = {
    EN: { loading: 'Loading prices...', unavailable: 'Prices are temporarily unavailable.', retry: 'Retry', changed: 'Prices have changed. Please review your cart before continuing.', price: 'Price' },
    IT: { loading: 'Caricamento prezzi...', unavailable: 'Prezzi temporaneamente non disponibili.', retry: 'Riprova', changed: 'I prezzi sono cambiati. Controlla il carrello prima di continuare.', price: 'Prezzo' },
    ESP: { loading: 'Cargando precios...', unavailable: 'Los precios no están disponibles temporalmente.', retry: 'Reintentar', changed: 'Los precios han cambiado. Revisa tu carrito antes de continuar.', price: 'Precio' },
    DE: { loading: 'Preise werden geladen...', unavailable: 'Preise sind vorübergehend nicht verfügbar.', retry: 'Erneut versuchen', changed: 'Die Preise haben sich geändert. Bitte prüfe deinen Warenkorb, bevor du fortfährst.', price: 'Preis' },
    FR: { loading: 'Chargement des prix...', unavailable: 'Les prix sont temporairement indisponibles.', retry: 'Réessayer', changed: 'Les prix ont changé. Vérifiez votre panier avant de continuer.', price: 'Prix' },
    PT: { loading: 'A carregar preços...', unavailable: 'Os preços estão temporariamente indisponíveis.', retry: 'Tentar novamente', changed: 'Os preços foram alterados. Reveja o carrinho antes de continuar.', price: 'Preço' },
    ZH: { loading: '正在加载价格...', unavailable: '价格暂时无法获取。', retry: '重试', changed: '价格已更改。请在继续之前检查购物车。', price: '价格' }
};

const priceMessages = () => PRICE_MESSAGES[localStorage.getItem('edulco_language') || 'EN'] || PRICE_MESSAGES.EN;
const pricePages = ['products', 'bypool', 'byhydro', 'byaquarium', 'bysolar', 'byhabitat', 'cart'];
const priceState = { prices: null, version: null, error: false };
let priceRequest = null;
const priceListeners = new Set();
const notifyPriceListeners = () => priceListeners.forEach((listener) => listener(priceState));
const refreshPrices = () => {
    if (priceRequest) return priceRequest;
    priceRequest = (async () => {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 70000);
        try {
            const base = window.EDULCO_CHECKOUT_API_BASE || 'https://edulco-checkout.onrender.com';
            const response = await fetch(`${base}/api/prices`, { cache: 'no-store', signal: controller.signal });
            if (!response.ok) throw new Error(`Price API returned ${response.status}`);
            const payload = await response.json();
            if (!payload.prices || typeof payload.prices !== 'object' || Array.isArray(payload.prices)
                || Object.keys(payload.prices).length !== 24 || typeof payload.version !== 'string'
                || !payload.version || Object.values(payload.prices).some((price) => typeof price !== 'number'
                    || !Number.isFinite(price) || price <= 0)) {
                throw new Error('Invalid price API response');
            }
            if (window.productCatalog && Object.keys(window.productCatalog).some((name) => !Object.prototype.hasOwnProperty.call(payload.prices, name))) {
                throw new Error('Price API is missing catalog products');
            }
            priceState.prices = payload.prices;
            priceState.version = payload.version;
            priceState.error = false;
            notifyPriceListeners();
            return priceState;
        } catch (error) {
            console.error('Unable to load prices:', error);
            priceState.prices = null;
            priceState.version = null;
            priceState.error = true;
            notifyPriceListeners();
            throw error;
        } finally {
            window.clearTimeout(timeout);
        }
    })().finally(() => { priceRequest = null; });
    return priceRequest;
};
window.EDULCO_PRICES = {
    state: priceState,
    messages: priceMessages,
    refresh: refreshPrices,
    subscribe: (listener) => priceListeners.add(listener),
    get: (name) => priceState.prices && Object.prototype.hasOwnProperty.call(priceState.prices, name) ? priceState.prices[name] : null
};

if (pricePages.includes(document.body.dataset.page)
    && (document.body.dataset.page !== 'cart' || document.querySelector('[data-cart-page]'))) {
    const status = document.createElement('div');
    status.dataset.priceStatus = '';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    const message = document.createElement('span');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.addEventListener('click', () => { refreshPrices().catch(() => {}); });
    status.append(message, ' ', retry);
    document.querySelector('main').prepend(status);
    window.EDULCO_PRICES.subscribe((state) => {
        status.hidden = Boolean(state.prices);
        message.textContent = state.error ? priceMessages().unavailable : priceMessages().loading;
        retry.textContent = priceMessages().retry;
        retry.hidden = !state.error;
    });
    notifyPriceListeners();
    document.addEventListener('DOMContentLoaded', () => { refreshPrices().catch(() => {}); });
    window.addEventListener('focus', () => { refreshPrices().catch(() => {}); });
    window.setInterval(() => {
        if (!document.hidden) refreshPrices().catch(() => {});
    }, 60000);
}

// MANU HANDLING 
// 
// Template used to generate the navigation menu
const MENU_TEMPLATE = `
<a href="{HOME_HREF}" class="{HOME_ACTIVE}" {HOME_CURRENT}><span class="nav-icon" aria-hidden="true">🏠</span>{HOME_LABEL}</a>
<a href="{PRODUCTS_HREF}" class="{PRODUCTS_ACTIVE}" {PRODUCTS_CURRENT}><span class="nav-icon" aria-hidden="true">📦</span>{PRODUCTS_LABEL}</a>
<a href="{BYPOOL_HREF}" class="{BYPOOL_ACTIVE}" {BYPOOL_CURRENT}><span class="nav-icon" aria-hidden="true">🏊</span>{BYPOOL_LABEL}</a>
<a href="{AQUARIUM_HREF}" class="{AQUARIUM_ACTIVE}" {AQUARIUM_CURRENT}><span class="nav-icon" aria-hidden="true">🐠</span>{AQUARIUM_LABEL}</a>
<a href="{HYDRO_HREF}" class="{HYDRO_ACTIVE}" {HYDRO_CURRENT}><span class="nav-icon" aria-hidden="true">🌱</span>{HYDRO_LABEL}</a>
<a href="{SOLAR_HREF}" class="{SOLAR_ACTIVE}" {SOLAR_CURRENT}><span class="nav-icon" aria-hidden="true">☀️</span>{SOLAR_LABEL}</a>
<a href="{HABITAT_HREF}" class="{HABITAT_ACTIVE}" {HABITAT_CURRENT}><span class="nav-icon" aria-hidden="true">🐣</span>BYHabitat</a>
<a href="{ABOUT_HREF}" class="{ABOUT_ACTIVE}" {ABOUT_CURRENT}><span class="nav-icon" aria-hidden="true">ℹ️</span>{ABOUT_LABEL}</a>
`;

const MENU_TRANSLATIONS = {
    EN: { home: 'Home', products: 'Products', pool: 'BYPool', aquarium: 'BYAquarium', hydro: 'BYHydro', solar: 'BYSolar', about: 'About' },
    IT: { home: 'Home', products: 'Prodotti', pool: 'BYPool', aquarium: 'BYAquarium', hydro: 'BYHydro', solar: 'BYSolar', about: 'Chi siamo' },
    ESP: { home: 'Home', products: 'Productos', pool: 'BYPool', aquarium: 'BYAquarium', hydro: 'BYHydro', solar: 'BYSolar', about: 'Quiénes somos' },
    DE: { home: 'Home', products: 'Produkte', pool: 'BYPool', aquarium: 'BYAquarium', hydro: 'BYHydro', solar: 'BYSolar', about: 'Über uns' },
    FR: { home: 'Home', products: 'Produits', pool: 'BYPool', aquarium: 'BYAquarium', hydro: 'BYHydro', solar: 'BYSolar', about: 'À propos' },
    PT: { home: 'Home', products: 'Produtos', pool: 'BYPool', aquarium: 'BYAquarium', hydro: 'BYHydro', solar: 'BYSolar', about: 'Sobre nós' },
    ZH: { home: '首页', products: '产品', pool: 'BYPool', aquarium: 'BYAquarium', hydro: 'BYHydro', solar: 'BYSolar', about: '关于我们' }
};

// Generates the navigation menu according to the current page and folder level
const generateMenuPanel = (activePage, basePath) => {
    const isRootPage = basePath === '.'; // Checks whether the current page is in the website root folder
    const href = (rootHref, childHref) => (isRootPage ? rootHref : childHref);
    const isActive = (page) => activePage === page;
    const language = localStorage.getItem('edulco_language') || 'EN';
    const labels = MENU_TRANSLATIONS[language] || MENU_TRANSLATIONS.EN;

    let menuHtml = MENU_TEMPLATE; // Sets the correct URL for each menu item
    menuHtml = menuHtml.replace('{HOME_LABEL}', labels.home);
    menuHtml = menuHtml.replace('{PRODUCTS_LABEL}', labels.products);
    menuHtml = menuHtml.replace('{BYPOOL_LABEL}', labels.pool);
    menuHtml = menuHtml.replace('{AQUARIUM_LABEL}', labels.aquarium);
    menuHtml = menuHtml.replace('{HYDRO_LABEL}', labels.hydro);
    menuHtml = menuHtml.replace('{SOLAR_LABEL}', labels.solar);
    menuHtml = menuHtml.replace('{ABOUT_LABEL}', labels.about);
    menuHtml = menuHtml.replace('{HOME_HREF}', href('index.html', '../index.html'));
    menuHtml = menuHtml.replace('{PRODUCTS_HREF}', href('products/index.html', '../products/index.html'));
    menuHtml = menuHtml.replace('{BYPOOL_HREF}', href('bypool/index.html', '../bypool/index.html'));
    menuHtml = menuHtml.replace('{AQUARIUM_HREF}', href('byaquarium/index.html', '../byaquarium/index.html'));
    menuHtml = menuHtml.replace('{HYDRO_HREF}', href('byhydro/index.html', '../byhydro/index.html'));
    menuHtml = menuHtml.replace('{SOLAR_HREF}', href('bysolar/index.html', '../bysolar/index.html'));
    menuHtml = menuHtml.replace('{HABITAT_HREF}', href('byhabitat/index.html', '../byhabitat/index.html'));
    menuHtml = menuHtml.replace('{ABOUT_HREF}', href('about/index.html', '../about/index.html'));

    menuHtml = menuHtml.replace('{HOME_ACTIVE}', isActive('home') ? 'active' : '');
    menuHtml = menuHtml.replace('{PRODUCTS_ACTIVE}', isActive('products') ? 'active' : '');
    menuHtml = menuHtml.replace('{BYPOOL_ACTIVE}', isActive('bypool') ? 'active' : '');
    menuHtml = menuHtml.replace('{AQUARIUM_ACTIVE}', isActive('byaquarium') ? 'active' : '');
    menuHtml = menuHtml.replace('{HYDRO_ACTIVE}', isActive('byhydro') ? 'active' : '');
    menuHtml = menuHtml.replace('{SOLAR_ACTIVE}', isActive('bysolar') ? 'active' : '');
    menuHtml = menuHtml.replace('{HABITAT_ACTIVE}', isActive('byhabitat') ? 'active' : '');
    menuHtml = menuHtml.replace('{ABOUT_ACTIVE}', isActive('about') ? 'active' : '');

    menuHtml = menuHtml.replace('{HOME_CURRENT}', isActive('home') ? 'aria-current="page"' : '');
    menuHtml = menuHtml.replace('{PRODUCTS_CURRENT}', isActive('products') ? 'aria-current="page"' : '');
    menuHtml = menuHtml.replace('{BYPOOL_CURRENT}', isActive('bypool') ? 'aria-current="page"' : '');
    menuHtml = menuHtml.replace('{AQUARIUM_CURRENT}', isActive('byaquarium') ? 'aria-current="page"' : '');
    menuHtml = menuHtml.replace('{HYDRO_CURRENT}', isActive('byhydro') ? 'aria-current="page"' : '');
    menuHtml = menuHtml.replace('{SOLAR_CURRENT}', isActive('bysolar') ? 'aria-current="page"' : '');
    menuHtml = menuHtml.replace('{HABITAT_CURRENT}', isActive('byhabitat') ? 'aria-current="page"' : '');
    menuHtml = menuHtml.replace('{ABOUT_CURRENT}', isActive('about') ? 'aria-current="page"' : '');

    return menuHtml;
};

const setNavigationMenuOpen = (isOpen) => {
    const menuPanel = document.querySelector('.menu-panel');
    const menuToggle = document.querySelector('.menu-toggle');
    if (!menuPanel || !menuToggle) return;

    menuPanel.classList.toggle('menu-open', isOpen);
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
};

const closeLanguageMenus = () => {
    document.querySelectorAll('.language-button').forEach((button) => {
        const menu = document.getElementById(button.getAttribute('aria-controls'));
        if (menu) menu.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
    });
};

// Loads the shared navigation menu into the current page
const renderSharedMenuFromConstant = () => {
    const menuContainer = document.querySelector('[data-menu-panel]');
    if (!menuContainer) return;

    const menuPanel = menuContainer.closest('.menu-panel');
    const mainNav = document.querySelector('.main-nav');
    if (menuPanel && mainNav && !mainNav.querySelector('.menu-toggle')) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.type = 'button';
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-controls', 'site-menu-links');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        menuToggle.innerHTML = '<span></span><span></span><span></span>';
        menuContainer.id = 'site-menu-links';
        mainNav.insertBefore(menuToggle, mainNav.querySelector('.brand'));

        menuToggle.addEventListener('click', () => {
            const isOpen = !menuPanel.classList.contains('menu-open');
            if (isOpen) closeLanguageMenus();
            setNavigationMenuOpen(isOpen);
        });

        menuContainer.addEventListener('click', (event) => {
            if (!event.target.closest('a')) return;
            setNavigationMenuOpen(false);
        });
    }

    const basePath = document.body.dataset.basePath || '.';
    const currentPage = document.body.dataset.page || '';
    menuContainer.innerHTML = generateMenuPanel(currentPage, basePath);
};

renderSharedMenuFromConstant();

const initConfiguratorInfoPopup = () => {
    const diagrams = document.querySelectorAll('object.bypool-svg');
    if (!diagrams.length) return;

    const popup = document.createElement('div');
    popup.className = 'configurator-popup';
    popup.hidden = true;
    popup.innerHTML = `
        <div class="configurator-popup-dialog" role="dialog" aria-modal="true" aria-labelledby="configurator-popup-title">
            <button class="configurator-popup-close" type="button" aria-label="Close">x</button>
            <h2 id="configurator-popup-title" data-configurator-title>Component information</h2>
            <p class="configurator-popup-description" data-configurator-description></p>
            <div class="configurator-popup-options" data-configurator-options></div>
        </div>`;
    document.body.append(popup);

    const closeButton = popup.querySelector('.configurator-popup-close');
    const titleOutput = popup.querySelector('[data-configurator-title]');
    const descriptionOutput = popup.querySelector('[data-configurator-description]');
    const optionsOutput = popup.querySelector('[data-configurator-options]');
    const configuratorData = window.configuratorComponents || {};
    let activeSelection = null;
    let activeConfiguration = null;
    const defaultConfiguration = configuratorData.default || {
        title: 'Configuration component',
        description: 'Choose a product option for this component.',
        options: ['Industrial', 'Premium']
    };
    const optionNames = [...new Set(Object.values(configuratorData)
        .flatMap((configuration) => configuration.options || []))];
    const availableOptionNames = optionNames.length ? optionNames : defaultConfiguration.options;
    const getConfiguratorLanguage = () => (localStorage.getItem('edulco_language') || 'EN').toLowerCase();
    const getLocalizedConfiguratorText = (item, field, fallback) => item[`${field}_${getConfiguratorLanguage()}`] || item[`${field}_en`] || item[field] || fallback;
    const configuratorLabels = {
        price: { pt: 'Preço' },
        add: { pt: 'Adicionar' },
        details: { pt: 'Detalhes' }
    };
    const getConfiguratorLabel = (label) => configuratorLabels[label]?.[getConfiguratorLanguage()] || label[0].toUpperCase() + label.slice(1);
    const renderOption = (productName) => {
        const product = window.productCatalog?.[productName];
        if (!product) return '';
        const imageSource = product.cardImage ? `../assets/products/${product.cardImage}` : '';
        const productPrice = window.EDULCO_PRICES.get(productName);
        const price = productPrice === null ? '—' : `€ ${productPrice.toFixed(2).replace('.', ',')}`;
        return `
            <article class="configurator-option" data-configurator-option="${productName}">
                <h3>${getLocalizedConfiguratorText(product, 'title', productName)}</h3>
                <img data-src="${imageSource}" alt="${productName}" class="is-zoomable" ${imageSource ? '' : 'hidden'}>
                <dl class="configurator-popup-details">
                    <div><dt>${getConfiguratorLabel('price')}</dt><dd data-configurator-price>${price}</dd></div>
                </dl>
                <div class="configurator-popup-actions">
                    <button class="add-to-cart configurator-popup-add" type="button" data-product="${productName}" data-image="${product.cardImage ? `../assets/products/${product.cardImage}` : ''}" ${productPrice === null ? 'disabled' : ''}>${getConfiguratorLabel('add')}</button>
                    <button class="configurator-popup-details-link" type="button" data-configurator-details="${productName}">${getConfiguratorLabel('details')} ↗</button>
                </div>
            </article>`;
    };
    optionsOutput.innerHTML = availableOptionNames.map(renderOption).join('');
    window.EDULCO_PRICES.subscribe(() => {
        optionsOutput.querySelectorAll('[data-configurator-option]').forEach((option) => {
            const price = window.EDULCO_PRICES.get(option.dataset.configuratorOption);
            option.querySelector('[data-configurator-price]').textContent = price === null ? '—' : `€ ${price.toFixed(2).replace('.', ',')}`;
            option.querySelector('.add-to-cart').disabled = price === null;
        });
    });
    optionsOutput.addEventListener('click', (event) => {
        const zoomableImage = event.target.closest('img.is-zoomable');
        if (zoomableImage && window.openImageLightbox) window.openImageLightbox(zoomableImage.src, zoomableImage.alt);
    });
    const makeProductId = (name) => String(name || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const readCartItems = () => {
        try {
            const raw = localStorage.getItem('edulco_cart_v1');
            const items = raw ? JSON.parse(raw) : [];
            return Array.isArray(items) ? items : [];
        } catch (error) {
            return [];
        }
    };
    const sendSelectionStateToSvg = () => {
        if (!activeSelection || !activeConfiguration) return;

        const cartItems = readCartItems();
        const selected = activeConfiguration.options.some((productName) => {
            const productId = makeProductId(productName);
            const cartItem = cartItems.find((item) => item && item.id === productId);
            return Number(cartItem?.qty) > 0;
        });

        activeSelection.diagram.contentWindow?.postMessage({
            type: 'configurator:set-state',
            id: activeSelection.id,
            selected
        }, '*');
    };
    const closePopup = () => {
        sendSelectionStateToSvg();
        popup.hidden = true;
        document.removeEventListener('keydown', handleKeydown);
    };
    const handleKeydown = (event) => {
        if (event.key === 'Escape') closePopup();
    };
    const normalizeConfiguratorId = (id) => {
        const normalizedId = String(id || '')
            .replace(/'-\d+$/, '')
            .replace(/'$/, '');
        const canonicalIds = {
            connctivit_access_point: 'connectivity_access_point',
            connectivity_access_point: 'connectivity_access_point',
            probe_temp_temp_analog_2: 'probe_temp_analog_2'
        };
        return canonicalIds[normalizedId] || normalizedId;
    };
    const getConfiguration = (details) => {
        const normalizedId = normalizeConfiguratorId(details.id);
        const baseId = normalizedId.replace(/(?:-\d+)+$/, '').replace(/_\d+$/, '');
        if (details.component && configuratorData[details.component]) {
            return configuratorData[details.component];
        }
        if (configuratorData[normalizedId]) {
            return configuratorData[normalizedId];
        }
        if (configuratorData[baseId]) {
            return configuratorData[baseId];
        }

        const sourceHint = `${details.source || ''} ${details.id || ''}`.toLowerCase();
        if (sourceHint.includes('probe') || sourceHint.includes('sond')) return configuratorData.probes || defaultConfiguration;
        if (sourceHint.includes('industrial')) return configuratorData.industrial || defaultConfiguration;
        return defaultConfiguration;
    };
    const showPopup = (details = {}, diagram = null) => {
        const normalizedDetails = {
            ...details,
            id: normalizeConfiguratorId(details.id)
        };
        const configuration = getConfiguration(normalizedDetails);
        activeSelection = diagram ? { diagram, id: details.id } : activeSelection;
        activeConfiguration = configuration;
        titleOutput.textContent = getLocalizedConfiguratorText(configuration, 'title', normalizedDetails.title || 'Component information');
        const description = getLocalizedConfiguratorText(configuration, 'description', normalizedDetails.description || '');
        const terms = configuration.descriptionHighlights || [getLocalizedConfiguratorText(configuration, 'descriptionHighlight', '')];
        const matches = terms.filter(Boolean)
            .map((term) => ({ term, index: description.indexOf(term) }))
            .filter((match) => match.index !== -1)
            .sort((a, b) => a.index - b.index);
        if (matches.length) {
            const nodes = [];
            let position = 0;
            matches.forEach(({ term, index }) => {
                if (index < position) return;
                nodes.push(description.slice(position, index));
                const emphasis = document.createElement('strong');
                emphasis.textContent = term;
                nodes.push(emphasis);
                position = index + term.length;
            });
            nodes.push(description.slice(position));
            descriptionOutput.replaceChildren(...nodes);
        } else {
            descriptionOutput.textContent = description;
        }
        popup.querySelectorAll('[data-configurator-option]').forEach((option) => {
            option.hidden = !configuration.options.includes(option.dataset.configuratorOption);
            const image = option.querySelector('img[data-src]');
            if (!option.hidden && image?.dataset.src && !image.hasAttribute('src')) {
                image.src = image.dataset.src;
            }
        });
        popup.hidden = false;
        closeButton.focus();
        document.addEventListener('keydown', handleKeydown);
    };

    closeButton.addEventListener('click', closePopup);
    popup.addEventListener('click', (event) => {
        const detailsButton = event.target.closest('[data-configurator-details]');
        if (detailsButton) {
            window.openProductDetails?.(detailsButton.dataset.configuratorDetails);
            return;
        }
        if (event.target === popup) closePopup();
    });

    diagrams.forEach((diagram) => {
        const listenToSvg = () => {
            const svg = diagram.contentDocument?.documentElement;
            if (!svg || svg.dataset.configuratorListenerAttached) return;
            svg.dataset.configuratorListenerAttached = 'true';
            svg.addEventListener('configurator:select', (event) => showPopup(event.detail || {}, diagram));
        };

        diagram.addEventListener('load', listenToSvg);
        listenToSvg();
    });

    window.addEventListener('message', (event) => {
        if (event.data?.type !== 'configurator:select') return;
        const sourceDiagram = Array.from(diagrams).find((diagram) => diagram.contentWindow === event.source);
        showPopup(event.data.detail || {}, sourceDiagram || null);
    });
};

initConfiguratorInfoPopup();









document.querySelectorAll('.language-button').forEach((languageButton) => {
    languageButton.addEventListener('click', () => {
        const languageMenu = document.getElementById(languageButton.getAttribute('aria-controls'));
        const isOpen = languageMenu.classList.toggle('open');
        if (isOpen) setNavigationMenuOpen(false);
        languageButton.setAttribute('aria-expanded', String(isOpen));
    });
});

document.addEventListener('click', (event) => {
    const menuToggle = document.querySelector('.menu-toggle');
    const menuContainer = document.querySelector('[data-menu-panel]');
    if (!menuToggle?.contains(event.target) && !menuContainer?.contains(event.target)) {
        setNavigationMenuOpen(false);
    }
    if (!event.target.closest('.language-switcher')) closeLanguageMenus();
});

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openNavigation = document.querySelector('.menu-toggle[aria-expanded="true"]');
    const openLanguage = document.querySelector('.language-button[aria-expanded="true"]');
    if (openNavigation) {
        setNavigationMenuOpen(false);
        openNavigation.focus();
    } else if (openLanguage) {
        closeLanguageMenus();
        openLanguage.focus();
    }
});

document.querySelectorAll('object.bypool-svg').forEach((diagram) => {
    const listenForOutsideClicks = () => {
        const svgDocument = diagram.contentDocument;
        if (!svgDocument) return;
        svgDocument.addEventListener('click', () => {
            setNavigationMenuOpen(false);
            closeLanguageMenus();
        });
    };
    diagram.addEventListener('load', listenForOutsideClicks);
    if (diagram.contentDocument?.readyState === 'complete') listenForOutsideClicks();
});

document.querySelectorAll('.language-option').forEach((languageOption) => {
    languageOption.addEventListener('click', () => {
        if (['home', 'about', 'products', 'bypool', 'byaquarium', 'byhydro', 'bysolar', 'byhabitat', 'cart'].includes(document.body.dataset.page)) {
            const selectedLanguage = languageOption.dataset.language || 'EN';
            const currentLanguage = localStorage.getItem('edulco_language') || 'EN';
            localStorage.setItem('edulco_language', selectedLanguage);
            if (selectedLanguage !== currentLanguage) window.location.reload();
            return;
        }

        const languageButton = languageOption.closest('.language-switcher').querySelector('.language-button');
        const languageMenu = languageOption.closest('.language-menu');
        languageButton.childNodes[0].textContent = `${languageOption.textContent.trim()} `;
        languageMenu.querySelectorAll('.language-option').forEach((option) => option.classList.remove('active'));
        languageOption.classList.add('active');
        languageMenu.classList.remove('open');
        languageButton.setAttribute('aria-expanded', 'false');
    });
});








