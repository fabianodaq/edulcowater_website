const PRODUCTS_PAGE_TRANSLATIONS = {
    EN: {
        familyTitles: ['CONTROLLERS-MONITORS', 'MODULAR EXPANDABILITY ACCESSORIES', 'SMART PLUG / SMART SENSORS', 'SMART PUMPS', 'PH/ORP/EC PROBES', 'TEMPERATURE ANALOG PROBES', 'TEMPERATURE AND HUMIDITY DIGITAL PROBES'],
        add: 'Add',
        details: 'Details',
        price: 'Price'
    },
    IT: {
        familyTitles: ['CONTROLLER-MONITOR', 'ACCESSORI MODULARI', 'SMART PLUG / SMART SENSORI', 'SMART POMPE', 'SONDE PH/ORP/EC', 'SONDE ANALOGICHE DI TEMPERATURA', 'SONDE DIGITALI DI TEMPERATURA E UMIDITÀ'],
        add: 'Aggiungi',
        details: 'Dettagli',
        price: 'Prezzo'
    },
    ESP: {
        familyTitles: ['CONTROLADORES-MONITORES', 'ACCESORIOS MODULARES', 'SMART PLUG / SMART SENSORES', 'SMART BOMBAS', 'SONDAS PH/ORP/EC', 'SONDAS ANALÓGICAS DE TEMPERATURA', 'SONDAS DIGITALES DE TEMPERATURA Y HUMEDAD'],
        add: 'Añadir',
        details: 'Detalles',
        price: 'Precio'
    },
    DE: {
        familyTitles: ['CONTROLLER-MONITORE', 'MODULARE ERWEITERUNGEN', 'SMART-STECKER / SMART-SENSOREN', 'SMART-PUMPEN', 'PH/ORP/EC-SONDEN', 'ANALOGE TEMPERATURSONDEN', 'DIGITALE TEMPERATUR- UND FEUCHTIGKEITSSONDEN'],
        add: 'Hinzufügen',
        details: 'Details',
        price: 'Preis'
    },
    FR: {
        familyTitles: ['CONTRÔLEURS-MONITEURS', 'ACCESSOIRES MODULAIRES', 'SMART PLUG / SMART CAPTEURS', 'SMART POMPES', 'SONDES PH/ORP/EC', 'SONDES DE TEMPÉRATURE ANALOGIQUES', 'SONDES NUMÉRIQUES DE TEMPÉRATURE ET D’HUMIDITÉ'],
        add: 'Ajouter',
        details: 'Détails',
        price: 'Prix'
    },
    PT: {
        familyTitles: ['CONTROLADORES-MONITORES', 'ACESSÓRIOS MODULARES', 'SMART PLUG / SMART SENSORES', 'SMART BOMBAS', 'SONDAS DE PH/ORP/EC', 'SONDAS ANALÓGICAS DE TEMPERATURA', 'SONDAS DIGITAIS DE TEMPERATURA E HUMIDADE'],
        add: 'Adicionar',
        details: 'Detalhes',
        price: 'Preço'
    },
    ZH: {
        familyTitles: ['控制器-监测器', '模块化扩展配件', '智能插座 / 智能传感器', '智能泵', 'PH/ORP/EC 探头', '模拟温度探头', '数字温湿度探头'],
        add: '添加',
        details: '详情',
        price: '价格'
    }
};

const applyProductsLanguage = () => {
    const language = localStorage.getItem('edulco_language') || 'EN';
    const translation = PRODUCTS_PAGE_TRANSLATIONS[language] || PRODUCTS_PAGE_TRANSLATIONS.EN;
    document.documentElement.lang = language.toLowerCase();

    document.querySelectorAll('.product-family-title').forEach((title, index) => {
        if (translation.familyTitles[index]) title.textContent = translation.familyTitles[index];
    });

    document.querySelectorAll('.add-to-cart').forEach((button) => {
        button.textContent = translation.add;
    });

    document.querySelectorAll('.discover-link').forEach((link) => {
        const arrow = link.querySelector('span');
        link.childNodes[0].textContent = `${translation.details} `;
        if (arrow) arrow.textContent = '↗';
    });

    document.querySelectorAll('.product-price').forEach((priceNode) => {
        priceNode.textContent = priceNode.textContent.replace(/^(Price|Prezzo|Precio|Preis|Prix|Preço):\s*/, `${translation.price}: `);
    });

    const languageOption = document.querySelector(`.language-option[data-language="${language}"]`);
    const languageButton = document.querySelector('.language-button');
    if (languageOption && languageButton) {
        languageButton.childNodes[0].textContent = `${languageOption.textContent.trim()} `;
        document.querySelectorAll('.language-option').forEach((option) => option.classList.toggle('active', option === languageOption));
    }
};

applyProductsLanguage();