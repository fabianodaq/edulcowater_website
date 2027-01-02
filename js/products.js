// Technical specifications displayed in the products popup
const products = {
    'Industrial': {
        title: 'Industrial 🏭',
        shortDescription: '💧 pH · ⚗️ ORP · ⚡ EC · 🌡️ 2× Temperature · 🔌 3× Relay Outputs · 📡 Wi-Fi',
        shortDescription_en: 'pH · ORP · EC · 2× Temperature · 3× Relay Outputs · Wi-Fi',
        shortDescription_it: 'pH · ORP · EC · 2× Temperature · 3× Uscite relè · Wi-Fi',
        shortDescription_esp: 'pH · ORP · EC · 2× Temperatura · 3× Salidas de relé · Wi-Fi',
        shortDescription_de: 'pH · ORP · EC · 2× Temperatur · 3× Relaisausgänge · Wi-Fi',
        shortDescription_fr: 'pH · ORP · EC · 2× Température · 3× Sorties relais · Wi-Fi',
        shortDescription_pt: 'pH · ORP · EC · 2× Temperatura · 3× Saídas de relé · Wi-Fi',
        shortDescription_zh: 'pH · ORP · EC · 2× 温度 · 3× 继电器输出 · Wi-Fi',
        description: 'DIN Rail mounted multifunction Wi-Fi controller designed for 💧 water treatment, 🌱 hydroponics, 🐠 aquariums, 🏊 swimming pools, ☀️ solar thermal systems, 🌡️ HVAC applications and ⚙️ general process automation.',
        description_en: 'DIN Rail mounted multifunction Wi-Fi controller designed for water treatment, hydroponics, aquariums, swimming pools, solar thermal systems, HVAC applications and general process automation.',
        description_it: 'Controller multifunzione Wi-Fi su guida DIN progettato per il trattamento dell’acqua, l’idroponica, gli acquari, le piscine, gli impianti solari termici, le applicazioni HVAC e l’automazione dei processi.',
        description_esp: 'Controlador multifunción Wi-Fi para montaje en carril DIN, diseñado para tratamiento de agua, hidroponía, acuarios, piscinas, sistemas solares térmicos, aplicaciones HVAC y automatización de procesos.',
        description_de: 'Multifunktionaler Wi-Fi-Controller für die DIN-Schienenmontage zur Wasseraufbereitung, Hydroponik, Aquarien, Schwimmbäder, solarthermische Anlagen, HVAC-Anwendungen und Prozessautomatisierung.',
        description_fr: 'Contrôleur multifonction Wi-Fi sur rail DIN conçu pour le traitement de l’eau, l’hydroponie, les aquariums, les piscines, les systèmes solaires thermiques, les applications HVAC et l’automatisation des procédés.',
        description_pt: 'Controlador multifunções Wi-Fi para calha DIN, concebido para tratamento de água, hidroponia, aquários, piscinas, sistemas solares térmicos, aplicações HVAC e automação de processos.',
        description_zh: '适用于 DIN 导轨安装的多功能 Wi-Fi 控制器，可用于水处理、水培、鱼缸、泳池、太阳能热系统、HVAC 应用和过程自动化。',
        cardImage: 'industrial.webp',
        detailImages: [ '../assets/products/industrial-detail-1.webp', '../assets/products/industrial-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_INDUSTRIAL.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '230V AC'],
            'Outputs': ['Relay outputs 🔌', '3 relay NO outputs 250Vac 3A'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'EC': ['EC ⚡', '10 – 20,000 µS/cm'],
            'TDS': ['TDS 💎', '6 – 12,800 ppm'],
            'Salinity': ['Salinity 🧂', '6 – 11,000 ppm'],
            'Temperature 1': ['Temperature 1 🌡️', 'digital 0-80°C'],
            'Temperature 2': ['Temperature 2 🌡️', 'analog 0-150°C'],
            'Average Temp': ['Average Temp Ø🌡️', '(T2+T1)/2'],
            'Diff Temp': ['Diff Temp Δ🌡️', 'T2-T1'],
            'Control type': [ 'Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Din Rail'],
            'Dimensions': ['Dimensions 📐', '105 × 90 × 60 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)' ],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands' ],
            'Advanced Functions': [ 'Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },
    'Premium': {
        title: 'Premium 💎',
        shortDescription: '💧 pH · ⚗️ ORP · ⚡ EC · 🌡️ 2× Temperature · 🌊 2× Dosing Pumps · 🔌 1× USB-A Output · 📡 Wi-Fi',
        shortDescription_en: 'pH · ORP · EC · 2× Temperature · 2× Dosing Pumps · 1× USB-A Output · Wi-Fi',
        shortDescription_it: 'pH · ORP · EC · 2× Temperature · 2× Pompe dosatrici · 1× Uscita USB-A · Wi-Fi',
        shortDescription_esp: 'pH · ORP · EC · 2× Temperatura · 2× Bombas dosificadoras · 1× Salida USB-A · Wi-Fi',
        shortDescription_de: 'pH · ORP · EC · 2× Temperatur · 2× Dosierpumpen · 1× USB-A-Ausgang · Wi-Fi',
        shortDescription_fr: 'pH · ORP · EC · 2× Température · 2× Pompes doseuses · 1× Sortie USB-A · Wi-Fi',
        shortDescription_pt: 'pH · ORP · EC · 2× Temperatura · 2× Bombas doseadoras · 1× Saída USB-A · Wi-Fi',
        shortDescription_zh: 'pH · ORP · EC · 2× 温度 · 2× 加药泵 · 1× USB-A 输出 · Wi-Fi',
        description: 'Wall Mounting multifunction Wi-Fi controller designed for water treatment, hydroponics, aquariums, ' +
                     'swimming pools, solar thermal systems, HVAC applications, and general process automation, ' +
                     'provided with 2 built in dosing pumps and a USB-A output for additional dosing or control.',
        description_en: 'Wall-mounted multifunction Wi-Fi controller for water treatment, hydroponics, aquariums, swimming pools, solar thermal systems, HVAC applications and process automation, with two built-in dosing pumps and a USB-A output.',
        description_it: 'Controller multifunzione Wi-Fi da parete per il trattamento dell’acqua, l’idroponica, gli acquari, le piscine, gli impianti solari termici, le applicazioni HVAC e l’automazione, con due pompe dosatrici integrate e un’uscita USB-A.',
        description_esp: 'Controlador multifunción Wi-Fi de pared para tratamiento de agua, hidroponía, acuarios, piscinas, sistemas solares térmicos, aplicaciones HVAC y automatización, con dos bombas dosificadoras integradas y una salida USB-A.',
        description_de: 'Multifunktionaler Wi-Fi-Wandcontroller für Wasseraufbereitung, Hydroponik, Aquarien, Schwimmbäder, solarthermische Anlagen, HVAC-Anwendungen und Automatisierung, mit zwei integrierten Dosierpumpen und einem USB-A-Ausgang.',
        description_fr: 'Contrôleur multifonction Wi-Fi mural pour le traitement de l’eau, l’hydroponie, les aquariums, les piscines, les systèmes solaires thermiques, les applications HVAC et l’automatisation, avec deux pompes doseuses intégrées et une sortie USB-A.',
        description_pt: 'Controlador multifunções Wi-Fi de parede para tratamento de água, hidroponia, aquários, piscinas, sistemas solares térmicos, aplicações HVAC e automação, com duas bombas doseadoras integradas e uma saída USB-A.',
        description_zh: '壁挂式多功能 Wi-Fi 控制器，适用于水处理、水培、鱼缸、泳池、太阳能热系统、HVAC 应用和过程自动化，配备两台内置加药泵和一个 USB-A 输出。',
        cardImage: 'premium.webp',
        detailImages: [ '../assets/products/premium-detail-1.webp', '../assets/products/premium-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_PREMIUM.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC (power adapter included)'],
            'Outputs': ['Outputs 🌊', '2 Built in Pumps 60ml/min, 1 USB-A output'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'EC': ['EC ⚡', '10 – 20,000 µS/cm'],
            'TDS': ['TDS 💎', '6 – 12,800 ppm'],
            'Salinity': ['Salinity 🧂', '6 – 11,000 ppm'],
            'Temperature 1': ['Temperature 1 🌡️', 'digital 0-80°C'],
            'Temperature 2': ['Temperature 2 🌡️', 'analog 0-150°C'],
            'Average Temp': ['Average Temp Ø🌡️', '(T2+T1)/2'],
            'Diff Temp': ['Diff Temp Δ🌡️', 'T2-T1'],
            'Control type': ['Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Wall Mounting'],
            'Dimensions': ['Dimensions 📐', '105 × 90 × 60 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)'],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands'],
            'Advanced Functions': ['Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Modular': {
        title: 'Modular 🧩',
        shortDescription: '💧 pH · ⚗️ ORP · ⚡ EC · 🌡️ 2× Temperature · 🔌 3× USB-A Outputs · 📡 Wi-Fi',
        shortDescription_en: 'pH · ORP · EC · 2× Temperature · 3× USB-A Outputs · Wi-Fi',
        shortDescription_it: 'pH · ORP · EC · 2× Temperature · 3× Uscite USB-A · Wi-Fi',
        shortDescription_esp: 'pH · ORP · EC · 2× Temperatura · 3× Salidas USB-A · Wi-Fi',
        shortDescription_de: 'pH · ORP · EC · 2× Temperatur · 3× USB-A-Ausgänge · Wi-Fi',
        shortDescription_fr: 'pH · ORP · EC · 2× Température · 3× Sorties USB-A · Wi-Fi',
        shortDescription_pt: 'pH · ORP · EC · 2× Temperatura · 3× Saídas USB-A · Wi-Fi',
        shortDescription_zh: 'pH · ORP · EC · 2× 温度 · 3× USB-A 输出 · Wi-Fi',
        description: 'The central controller for building a flexible system around your water quality and dosing needs.',
        description_en: 'The central controller for building a flexible system around your water quality and dosing needs.',
        description_it: 'Il controller centrale per costruire un sistema flessibile in base alle esigenze di qualità dell’acqua e dosaggio.',
        description_esp: 'El controlador central para construir un sistema flexible según tus necesidades de calidad del agua y dosificación.',
        description_de: 'Der zentrale Controller für ein flexibles System zur Wasserqualitätsüberwachung und Dosierung.',
        description_fr: 'Le contrôleur central pour construire un système flexible adapté à vos besoins de qualité de l’eau et de dosage.',
        description_pt: 'Controlador central para construir um sistema flexível de acordo com as necessidades de qualidade da água e dosagem.',
        description_zh: '用于根据水质和加药需求构建灵活系统的中央控制器。',
        cardImage: 'modular-controller.webp',
        detailImages: [ '../assets/products/modular-controller-detail-1.webp', '../assets/products/modular-controller-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '5V DC USB-A'],
            'Outputs': ['Outputs 🔌', '3 USB-A Outputs'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'EC': ['EC ⚡', '10 – 20,000 µS/cm'],
            'TDS': ['TDS 💎', '6 – 12,800 ppm'],
            'Salinity': ['Salinity 🧂', '6 – 11,000 ppm'],
            'Temperature 1': ['Temperature 1 🌡️', 'digital 0-80°C'],
            'Temperature 2': ['Temperature 2 🌡️', 'analog 0-150°C'],
            'Average Temp': ['Average Temp Ø🌡️', '(T2+T1)/2'],
            'Diff Temp': ['Diff Temp Δ🌡️', 'T2-T1'],
            'Control type': ['Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Wall Mounting'],
            'Dimensions': ['Dimensions 📐', '105 × 90 × 60 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)'],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands'],
            'Advanced Functions': ['Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Modular Plug': {
        title: 'Modular Plug 🔌',
        shortDescription: '🔌 Schuko Plug Extension · 🎛️ USB-A Controlled · 🧩 Modular System Expansion',
        shortDescription_en: 'Schuko Plug Extension · USB-A Controlled · Modular System Expansion',
        shortDescription_it: 'Prolunga con presa Schuko · Controllata via USB-A · Espansione del sistema modulare',
        shortDescription_esp: 'Extensión con enchufe Schuko · Controlada por USB-A · Expansión del sistema modular',
        shortDescription_de: 'Schuko-Steckdose · USB-A-Steuerung · Modulare Systemerweiterung',
        shortDescription_fr: 'Extension avec prise Schuko · Contrôlée par USB-A · Extension du système modulaire',
        shortDescription_pt: 'Extensão com tomada Schuko · Controlada por USB-A · Expansão do sistema modular',
        shortDescription_zh: 'Schuko 插座扩展 · USB-A 控制 · 模块化系统扩展',
        description: 'A modular expansion module with a USB-A control input, designed to add and control an additional switched electrical outlet within a modular system.',
        description_en: 'A modular expansion module with a USB-A control input, designed to add and control an additional switched electrical outlet within a modular system.',
        description_it: 'Un modulo di espansione compatto che aggiunge funzioni di controllo e dosaggio a un sistema modulare.',
        description_esp: 'Un módulo de expansión compacto que añade funciones de control y dosificación a un sistema modular.',
        description_de: 'Ein kompaktes Erweiterungsmodul für zusätzliche Steuerungs- und Dosierfunktionen in einem modularen System.',
        description_fr: 'Un module d’extension compact qui ajoute des fonctions de contrôle et de dosage à un système modulaire.',
        description_pt: 'Módulo de expansão com entrada de controlo USB-A, concebido para adicionar e controlar uma tomada elétrica comutada num sistema modular.',
        description_zh: '带 USB-A 控制输入的扩展模块，可在模块化系统中增加和控制一个开关电源插座。',
        cardImage: 'modular-plug.webp',
        detailImages: [ '../assets/products/modular-plug-detail-1.webp', '../assets/products/modular-plug-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '230V AC'],
            'Inputs': ['Inputs 🔌', 'Drive 5V DC USB-A'],
            'Outputs': ['Outputs 🌊', 'Power Plug 250Vac 4A'],
            'Mounting': ['Mounting 🛠️', 'Power Plug'],
            'Dimensions': ['Dimensions 📐', '66 × 93 × 93 mm'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Modular Pump 60': {
        title: 'Modular Pump 60 🌊',
        shortDescription: '🌊 60 ml/min Dosing Pump · 🎛️ USB-A Controlled · 🧩 Modular System Expansion',
        shortDescription_en: '60 ml/min Dosing Pump · USB-A Controlled · Modular System Expansion',
        shortDescription_it: 'Pompa dosatrice 60 ml/min · Controllata via USB-A · Espansione del sistema modulare',
        shortDescription_esp: 'Bomba dosificadora de 60 ml/min · Controlada por USB-A · Expansión del sistema modular',
        shortDescription_de: '60-ml/min-Dosierpumpe · USB-A-Steuerung · Modulare Systemerweiterung',
        shortDescription_fr: 'Pompe doseuse 60 ml/min · Contrôlée par USB-A · Extension du système modulaire',
        shortDescription_pt: 'Bomba doseadora de 60 ml/min · Controlada por USB-A · Expansão do sistema modular',
        shortDescription_zh: '60 ml/min 加药泵 · USB-A 控制 · 模块化系统扩展',
        description: 'A modular expansion module with a USB-A control input and an integrated 60 ml/min peristaltic dosing pump for precise control in modular systems.',
        description_en: 'A modular expansion module with a USB-A control input and an integrated 60 ml/min peristaltic dosing pump for precise control in modular systems.',
        description_it: 'Una pompa dosatrice compatta da 60 ml/min per un controllo preciso ed efficiente nei sistemi modulari più piccoli.',
        description_esp: 'Una bomba dosificadora compacta de 60 ml/min para un control preciso y eficiente en sistemas modulares pequeños.',
        description_de: 'Eine kompakte 60-ml/min-Dosierpumpe für präzise und effiziente Steuerung in kleineren modularen Systemen.',
        description_fr: 'Une pompe doseuse compacte de 60 ml/min pour un contrôle précis et efficace dans les petits systèmes modulaires.',
        description_pt: 'Módulo de expansão com entrada USB-A e bomba doseadora peristáltica integrada de 60 ml/min para um controlo preciso em sistemas modulares.',
        description_zh: '带 USB-A 控制输入和 60 ml/min 蠕动加药泵的扩展模块，可在模块化系统中实现精准控制。',
        cardImage: 'modular-pump60.webp',
        detailImages: [ '../assets/products/modular-pump60-detail-1.webp', '../assets/products/modular-pump60-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC (power adapter included)'],
            'Inputs': ['Inputs 🔌', 'Drive 5V DC USB-A'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 60 ml/min'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '66 × 9 × 116 mm'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Modular Pump 180': {
        title: 'Modular Pump 180 🌊',
        shortDescription: '🌊 180 ml/min Dosing Pump · 🎛️ USB-A Controlled · 🧩 Modular System Expansion',
        shortDescription_en: '180 ml/min Dosing Pump · USB-A Controlled · Modular System Expansion',
        shortDescription_it: 'Pompa dosatrice 180 ml/min · Controllata via USB-A · Espansione del sistema modulare',
        shortDescription_esp: 'Bomba dosificadora de 180 ml/min · Controlada por USB-A · Expansión del sistema modular',
        shortDescription_de: '180-ml/min-Dosierpumpe · USB-A-Steuerung · Modulare Systemerweiterung',
        shortDescription_fr: 'Pompe doseuse 180 ml/min · Contrôlée par USB-A · Extension du système modulaire',
        shortDescription_pt: 'Bomba doseadora de 180 ml/min · Controlada por USB-A · Expansão do sistema modular',
        shortDescription_zh: '180 ml/min 加药泵 · USB-A 控制 · 模块化系统扩展',
        description: 'A modular expansion module with a USB-A control input and an integrated 180 ml/min peristaltic dosing pump for reliable dosing in modular systems.',
        description_en: 'A modular expansion module with a USB-A control input and an integrated 180 ml/min peristaltic dosing pump for reliable dosing in modular systems.',
        description_it: 'Una pompa dosatrice da 180 ml/min equilibrata per le applicazioni quotidiane di trattamento dell’acqua.',
        description_esp: 'Una bomba dosificadora equilibrada de 180 ml/min para aplicaciones habituales de tratamiento de agua.',
        description_de: 'Eine ausgewogene 180-ml/min-Dosierpumpe für alltägliche Anwendungen der Wasseraufbereitung.',
        description_fr: 'Une pompe doseuse équilibrée de 180 ml/min pour les applications courantes de traitement de l’eau.',
        description_pt: 'Módulo de expansão com entrada USB-A e bomba doseadora peristáltica integrada de 180 ml/min para uma dosagem fiável em sistemas modulares.',
        description_zh: '带 USB-A 控制输入和 180 ml/min 蠕动加药泵的扩展模块，可在模块化系统中实现可靠加药。',
        cardImage: 'modular-pump180.webp',
        detailImages: [ '../assets/products/modular-pump180-detail-1.webp', '../assets/products/modular-pump180-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC (power adapter included)'],
            'Inputs': ['Inputs 🔌', 'Drive 5V DC USB-A'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 180 ml/min'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '85 × 90 × 100 mm'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Modular Pump 500': {
        title: 'Modular Pump 500 🌊',
        shortDescription: '🌊 500 ml/min Dosing Pump · 🎛️ USB-A Controlled · 🧩 Modular System Expansion',
        shortDescription_en: '500 ml/min Dosing Pump · USB-A Controlled · Modular System Expansion',
        shortDescription_it: 'Pompa dosatrice 500 ml/min · Controllata via USB-A · Espansione del sistema modulare',
        shortDescription_esp: 'Bomba dosificadora de 500 ml/min · Controlada por USB-A · Expansión del sistema modular',
        shortDescription_de: '500-ml/min-Dosierpumpe · USB-A-Steuerung · Modulare Systemerweiterung',
        shortDescription_fr: 'Pompe doseuse 500 ml/min · Contrôlée par USB-A · Extension du système modulaire',
        shortDescription_pt: 'Bomba doseadora de 500 ml/min · Controlada por USB-A · Expansão do sistema modular',
        shortDescription_zh: '500 ml/min 加药泵 · USB-A 控制 · 模块化系统扩展',
        description: 'A modular expansion module with a USB-A control input and an integrated 500 ml/min peristaltic dosing pump for higher-capacity modular water systems.',
        description_en: 'A modular expansion module with a USB-A control input and an integrated 500 ml/min peristaltic dosing pump for higher-capacity modular water systems.',
        description_it: 'Una pompa dosatrice ad alta capacità da 500 ml/min per sistemi modulari di trattamento dell’acqua più grandi.',
        description_esp: 'Una bomba dosificadora de alta capacidad de 500 ml/min para sistemas modulares de agua más grandes.',
        description_de: 'Eine leistungsstarke 500-ml/min-Dosierpumpe für größere modulare Wassersysteme.',
        description_fr: 'Une pompe doseuse haute capacité de 500 ml/min pour les systèmes modulaires de traitement de l’eau plus importants.',
        description_pt: 'Módulo de expansão com entrada USB-A e bomba doseadora peristáltica integrada de 500 ml/min para sistemas modulares de maior capacidade.',
        description_zh: '带 USB-A 控制输入和 500 ml/min 蠕动加药泵的扩展模块，适用于大容量模块化水系统。',
        cardImage: 'modular-pump500.webp',
        detailImages: [ '../assets/products/modular-pump500-detail-1.webp', '../assets/products/modular-pump500-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC (power adapter included)'],
            'Inputs': ['Inputs 🔌', 'Drive 5V DC USB-A'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 500 ml/min'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '10 × 120 × 125 mm'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Smart Plug': {
        title: 'Smart Plug 🔌',
        shortDescription: '💧 pH / ⚗️ ORP · EC · TDS · Salinity · Temperature · 🔌 Relay Output · 📡 Wi-Fi',
        shortDescription_en: 'pH / ORP · EC · TDS · Salinity · Temperature · Relay Output · Wi-Fi',
        shortDescription_it: 'pH / ORP · EC · TDS · Salinità · Temperatura · Uscita relè · Wi-Fi',
        shortDescription_esp: 'pH / ORP · EC · TDS · Salinidad · Temperatura · Salida de relé · Wi-Fi',
        shortDescription_de: 'pH / ORP · EC · TDS · Salzgehalt · Temperatur · Relaisausgang · Wi-Fi',
        shortDescription_fr: 'pH / ORP · EC · TDS · Salinité · Température · Sortie relais · Wi-Fi',
        shortDescription_pt: 'pH / ORP · EC · TDS · Salinidade · Temperatura · Saída de relé · Wi-Fi',
        shortDescription_zh: 'pH / ORP · EC · TDS · 盐度 · 温度 · 继电器输出 · Wi-Fi',
        description: 'An independent Wi-Fi device for monitoring pH and ORP, plus electrical conductivity (EC, with TDS and salinity readings) and analog temperature (0–150°C), depending on the connected probes. Its relay output can control a connected load using ON-OFF control with hysteresis, positive or negative logic, and an associated timer. It can be managed through its integrated web server, connected to a PLC, or integrated into Smart Home systems for water quality monitoring and control.',
        description_en: 'An independent Wi-Fi device for monitoring pH and ORP, plus electrical conductivity (EC, with TDS and salinity readings) and analog temperature (0–150°C), depending on the connected probes. Its relay output can control a connected load using ON-OFF control with hysteresis, positive or negative logic, and an associated timer. It can be managed through its integrated web server, connected to a PLC, or integrated into Smart Home systems for water quality monitoring and control.',
        description_it: 'Una presa Wi-Fi indipendente per monitorare pH e ORP, oltre alla conducibilità elettrica (EC, con valori di TDS e salinità) e alla temperatura analogica (0–150°C), in base alle sonde collegate. L’uscita relè può comandare un carico collegato con controllo ON-OFF a isteresi, logica positiva o negativa e timer associato. Può essere gestita tramite il server web integrato, collegata a un PLC o integrata in sistemi Smart Home per il monitoraggio e il controllo della qualità dell’acqua.',
        description_esp: 'Un enchufe Wi-Fi independiente para monitorizar pH y ORP, además de la conductividad eléctrica (EC, con valores de TDS y salinidad) y la temperatura analógica (0–150°C), según las sondas conectadas. Su salida de relé puede controlar una carga conectada mediante control ON-OFF con histéresis, lógica positiva o negativa y temporizador asociado. Puede gestionarse a través de su servidor web integrado, conectarse a un PLC o integrarse en sistemas Smart Home para supervisar y controlar la calidad del agua.',
        description_de: 'Ein unabhängiger WLAN-Stecker zur Überwachung von pH und ORP sowie der elektrischen Leitfähigkeit (EC mit TDS- und Salzgehaltswerten) und der analogen Temperatur (0–150°C), abhängig von den angeschlossenen Sensoren. Sein Relaisausgang kann eine angeschlossene Last mit EIN-AUS-Regelung und Hysterese, positiver oder negativer Logik sowie zugeordnetem Timer steuern. Er lässt sich über den integrierten Webserver verwalten, mit einer SPS verbinden oder in Smart-Home-Systeme zur Überwachung und Regelung der Wasserqualität integrieren.',
        description_fr: 'Une prise Wi-Fi autonome pour surveiller le pH et l’ORP, ainsi que la conductivité électrique (EC, avec valeurs de TDS et de salinité) et la température analogique (0–150°C), selon les sondes connectées. Sa sortie relais peut commander une charge connectée avec une régulation tout-ou-rien à hystérésis, une logique positive ou négative et une minuterie associée. Elle peut être gérée via son serveur web intégré, connectée à un automate (PLC) ou intégrée à des systèmes Smart Home pour surveiller et contrôler la qualité de l’eau.',
        description_pt: 'Uma tomada Wi-Fi independente para monitorizar pH e ORP, bem como a condutividade elétrica (EC, com valores de TDS e salinidade) e a temperatura analógica (0–150°C), dependendo das sondas ligadas. A saída de relé pode controlar uma carga ligada através de controlo ON-OFF com histerese, lógica positiva ou negativa e temporizador associado. Pode ser gerida através do servidor web integrado, ligada a um PLC ou integrada em sistemas Smart Home para monitorizar e controlar a qualidade da água.',
        description_zh: '独立式 Wi-Fi 插座，可监测 pH 和 ORP，以及电导率（EC，并显示 TDS 和盐度）和模拟温度（0–150°C），具体取决于所连接的探头。其继电器输出可通过带迟滞的开关控制、正/反逻辑和关联定时器控制连接的负载。设备可通过内置 Web 服务器管理，也可连接 PLC 或集成到智能家居系统中，用于监测和控制水质。',
        cardImage: 'smart-plug.webp',
        detailImages: [ '../assets/products/smart-plug-detail-1.webp', '../assets/products/smart-plug-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '230V AC'],
            'Outputs': ['Outputs 🌊', 'Power Plug 250Vac 4A'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'EC': ['EC ⚡', '10 – 20,000 µS/cm'],
            'TDS': ['TDS 💎', '6 – 12,800 ppm'],
            'Salinity': ['Salinity 🧂', '6 – 11,000 ppm'],
            'Temperature': ['Temperature 🌡️', 'analog 0-150°C'],
            'Control type': ['Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Power Plug'],
            'Dimensions': ['Dimensions 📐', '66 × 93 × 93 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)'],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands'],
            'Advanced Functions': ['Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Smart Pump 60': {
        title: 'Smart Pump 60 🌊',
        shortDescription: '💧 pH / ⚗️ ORP  · 🌊 60 ml/min Dosing Pump  · 📡 Wi-Fi',
        shortDescription_en: 'pH / ORP · 60 ml/min Dosing Pump · Wi-Fi',
        shortDescription_it: 'pH / ORP · Pompa dosatrice 60 ml/min · Wi-Fi',
        shortDescription_esp: 'pH / ORP · Bomba dosificadora de 60 ml/min · Wi-Fi',
        shortDescription_de: 'pH / ORP · 60-ml/min-Dosierpumpe · Wi-Fi',
        shortDescription_fr: 'pH / ORP · Pompe doseuse 60 ml/min · Wi-Fi',
        shortDescription_pt: 'pH / ORP · Bomba doseadora de 60 ml/min · Wi-Fi',
        shortDescription_zh: 'pH / ORP · 60 ml/min 加药泵 · Wi-Fi',
        description: 'An independent Wi-Fi device for measuring pH and ORP values and dosing treatment products through its integrated 60 ml/min peristaltic pump. It can be controlled through its integrated web server, connected to a PLC, or integrated into Smart Home systems for water quality monitoring and control.',
        description_pt: 'Dispositivo Wi-Fi independente para medir pH e ORP e dosear produtos de tratamento através da sua bomba peristáltica integrada de 60 ml/min.',
        description_zh: '独立式 Wi-Fi 设备，可测量 pH 和 ORP，并通过内置的 60 ml/min 蠕动泵投加处理药剂。',
        cardImage: 'smart-pump-60.webp',
        detailImages: [ '../assets/products/smart-pump-60-detail-1.webp', '../assets/products/smart-pump-60-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 60 ml/min'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'Control type': ['Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '66 × 9 × 116 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)'],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands'],
            'Advanced Functions': ['Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Smart Pump 180': {
        title: 'Smart Pump 180 🌊',
        shortDescription: '💧 pH / ⚗️ ORP  · 🌊 180 ml/min Dosing Pump  · 📡 Wi-Fi',
        shortDescription_en: 'pH / ORP · 180 ml/min Dosing Pump · Wi-Fi',
        shortDescription_it: 'pH / ORP · Pompa dosatrice 180 ml/min · Wi-Fi',
        shortDescription_esp: 'pH / ORP · Bomba dosificadora de 180 ml/min · Wi-Fi',
        shortDescription_de: 'pH / ORP · 180-ml/min-Dosierpumpe · Wi-Fi',
        shortDescription_fr: 'pH / ORP · Pompe doseuse 180 ml/min · Wi-Fi',
        shortDescription_pt: 'pH / ORP · Bomba doseadora de 180 ml/min · Wi-Fi',
        shortDescription_zh: 'pH / ORP · 180 ml/min 加药泵 · Wi-Fi',
        description: 'An independent Wi-Fi device for measuring pH and ORP values and dosing treatment products through its integrated 180 ml/min peristaltic pump. It can be controlled through its integrated web server, connected to a PLC, or integrated into Smart Home systems for water quality monitoring and control.',
        description_pt: 'Dispositivo Wi-Fi independente para medir pH e ORP e dosear produtos de tratamento através da sua bomba peristáltica integrada de 180 ml/min.',
        description_zh: '独立式 Wi-Fi 设备，可测量 pH 和 ORP，并通过内置的 180 ml/min 蠕动泵投加处理药剂。',
        cardImage: 'smart-pump-180.webp',
        detailImages: [ '../assets/products/smart-pump-180-detail-1.webp', '../assets/products/smart-pump-180-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 180 ml/min'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'Control type': ['Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '85 × 90 × 100 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)'],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands'],
            'Advanced Functions': ['Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Smart Pump 500': {
        title: 'Smart Pump 500 🌊',
        shortDescription: '💧 pH / ⚗️ ORP  · 🌊 500 ml/min Dosing Pump  · 📡 Wi-Fi',
        shortDescription_en: 'pH / ORP · 500 ml/min Dosing Pump · Wi-Fi',
        shortDescription_it: 'pH / ORP · Pompa dosatrice 500 ml/min · Wi-Fi',
        shortDescription_esp: 'pH / ORP · Bomba dosificadora de 500 ml/min · Wi-Fi',
        shortDescription_de: 'pH / ORP · 500-ml/min-Dosierpumpe · Wi-Fi',
        shortDescription_fr: 'pH / ORP · Pompe doseuse 500 ml/min · Wi-Fi',
        shortDescription_pt: 'pH / ORP · Bomba doseadora de 500 ml/min · Wi-Fi',
        shortDescription_zh: 'pH / ORP · 500 ml/min 加药泵 · Wi-Fi',
        description: 'An independent Wi-Fi device for measuring pH and ORP values and dosing treatment products through its integrated 500 ml/min peristaltic pump. It can be controlled through its integrated web server, connected to a PLC, or integrated into Smart Home systems for water quality monitoring and control.',
        description_pt: 'Dispositivo Wi-Fi independente para medir pH e ORP e dosear produtos de tratamento através da sua bomba peristáltica integrada de 500 ml/min.',
        description_zh: '独立式 Wi-Fi 设备，可测量 pH 和 ORP，并通过内置的 500 ml/min 蠕动泵投加处理药剂。',
        cardImage: 'smart-pump-500.webp',
        detailImages: [ '../assets/products/smart-pump-500-detail-1.webp', '../assets/products/smart-pump-500-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 500 ml/min'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'Control type': ['Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '10 × 120 × 125 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)'],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands'],
            'Advanced Functions': ['Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Smart Sens': {
        title: 'Smart Sens 🔬',
        shortDescription: '💧 pH / ⚗️ ORP · ⚡ EC · 💎 TDS · 🧂 Salinity · 2× 🌡️ Temperature · 🔌 USB-A · 📡 Wi-Fi',
        shortDescription_en: 'pH / ORP · EC · TDS · Salinity · 2× Temperature · USB-A · Arduino Access · Wi-Fi',
        shortDescription_it: 'pH / ORP · EC · TDS · Salinità · 2× Temperatura · USB-A · Accesso Arduino · Wi-Fi',
        shortDescription_esp: 'pH / ORP · EC · TDS · Salinidad · 2× Temperatura · USB-A · Acceso Arduino · Wi-Fi',
        shortDescription_de: 'pH / ORP · EC · TDS · Salzgehalt · 2× Temperatur · USB-A · Arduino-Zugriff · Wi-Fi',
        shortDescription_fr: 'pH / ORP · EC · TDS · Salinité · 2× Température · USB-A · Accès Arduino · Wi-Fi',
        shortDescription_pt: 'pH / ORP · EC · TDS · Salinidade · 2× Temperatura · USB-A · Acesso Arduino · Wi-Fi',
        shortDescription_zh: 'pH / ORP · EC · TDS · 盐度 · 2× 温度 · USB-A · Arduino 接口 · Wi-Fi',
        description: 'A smart Wi-Fi sensor module without relays, designed to monitor pH, ORP, electrical conductivity (EC, with TDS and salinity readings), digital temperature (0–80°C), and analog temperature (0–150°C). It provides Arduino access, Wi-Fi, Smart Home and automation integration, and one USB-A output for a modular accessory.',
        description_en: 'A smart Wi-Fi sensor module without relays, designed to monitor pH, ORP, electrical conductivity (EC, with TDS and salinity readings), digital temperature (0–80°C), and analog temperature (0–150°C). It provides Arduino access, Wi-Fi, Smart Home and automation integration, and one USB-A output for a modular accessory.',
        description_it: 'Un modulo sensore Wi-Fi intelligente senza relè, progettato per monitorare pH, ORP, conducibilità elettrica (EC, con valori di TDS e salinità), temperatura digitale (0–80°C) e temperatura analogica (0–150°C). Offre accesso Arduino, Wi-Fi, integrazione Smart Home e automazione e un’uscita USB-A per un accessorio modulare.',
        description_esp: 'Un módulo sensor Wi-Fi inteligente sin relés para monitorizar pH, ORP, conductividad eléctrica (EC, con valores de TDS y salinidad), temperatura digital (0–80°C) y temperatura analógica (0–150°C). Ofrece acceso Arduino, Wi-Fi, integración con Smart Home y automatización, y una salida USB-A para un accesorio modular.',
        description_de: 'Ein intelligentes WLAN-Sensormodul ohne Relais zur Überwachung von pH, ORP, elektrischer Leitfähigkeit (EC mit TDS- und Salzgehaltswerten), digitaler Temperatur (0–80°C) und analoger Temperatur (0–150°C). Es bietet Arduino-Zugriff, WLAN, Smart-Home- und Automatisierungsintegration sowie einen USB-A-Ausgang für ein modulares Zubehör.',
        description_fr: 'Un module capteur Wi-Fi intelligent sans relais pour surveiller le pH, l’ORP, la conductivité électrique (EC, avec valeurs de TDS et de salinité), la température numérique (0–80°C) et la température analogique (0–150°C). Il offre un accès Arduino, le Wi-Fi, l’intégration Smart Home et automatisation ainsi qu’une sortie USB-A pour un accessoire modulaire.',
        description_pt: 'Módulo sensor Wi-Fi inteligente sem relés para monitorizar pH, ORP, condutividade elétrica (EC, com valores de TDS e salinidade), temperatura digital (0–80°C) e temperatura analógica (0–150°C). Oferece acesso Arduino, Wi-Fi, integração Smart Home e automação e uma saída USB-A para um acessório modular.',
        description_zh: '智能 Wi-Fi 传感器模块，不带继电器，可监测 pH、ORP、电导率（EC，含 TDS 和盐度读数）、数字温度（0–80°C）和模拟温度（0–150°C）。提供 Arduino 接口、Wi-Fi、智能家居和自动化集成，以及一个用于模块化配件的 USB-A 输出。',
        cardImage: 'smart-sens.webp',
        detailImages: [ '../assets/products/smart-sens-detail-1.webp', '../assets/products/smart-sens-detail-2.webp'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_SMART_SENS.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '5V DC'],
            'Outputs': ['Outputs 🔌', '1 USB-A Output'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'EC': ['EC ⚡', '10 – 20,000 µS/cm'],
            'TDS': ['TDS 💎', '6 – 12,800 ppm'],
            'Salinity': ['Salinity 🧂', '6 – 11,000 ppm'],
            'Temperature 1': ['Temperature 1 🌡️', 'digital 0-80°C'],
            'Temperature 2': ['Temperature 2 🌡️', 'analog 0-150°C'],
            'Control type': ['Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting or portable'],
            'Dimensions': ['Dimensions 📐', '90 × 65 × 40 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)'],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands'],
            'Advanced Functions': ['Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'pH Probe': {
        title: 'pH Probe 💧',
        shortDescription: '💧 pH probe electrode with BNC connector.',
        shortDescription_en: 'pH electrode with BNC connector.',
        shortDescription_it: 'Elettrodo pH con connettore BNC.',
        shortDescription_esp: 'Electrodo de pH con conector BNC.',
        shortDescription_de: 'pH-Elektrode mit BNC-Anschluss.',
        shortDescription_fr: 'Électrode pH avec connecteur BNC.',
        shortDescription_pt: 'Elétrodo de pH com conector BNC.',
        shortDescription_zh: '带 BNC 接头的 pH 电极。',
        description: 'pH Electrode Probe BNC Connector for Laboratory Aquarium Hydroponic Water Analyzer',
        description_pt: 'Elétrodo de pH com conector BNC para análise de água em laboratório, aquários e hidroponia.',
        description_zh: '带 BNC 接头的 pH 电极，适用于实验室、鱼缸和水培水质分析。',
        cardImage: 'probe-ph.webp',
        detailImages: [ '../assets/products/probe-ph-detail-1.webp', '../assets/products/probe-ph-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'BNC'],
            'Range': ['Range 🌡️', '0-14.00 pH'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '5-75 ℃'],
        }
    },

    'ORP Probe': {
        title: 'ORP Probe ⚗️',
        shortDescription: '⚗️ ORP probe electrode with BNC connector.',
        shortDescription_en: 'ORP electrode with BNC connector.',
        shortDescription_it: 'Elettrodo ORP con connettore BNC.',
        shortDescription_esp: 'Electrodo ORP con conector BNC.',
        shortDescription_de: 'ORP-Elektrode mit BNC-Anschluss.',
        shortDescription_fr: 'Électrode ORP avec connecteur BNC.',
        shortDescription_pt: 'Elétrodo ORP com conector BNC.',
        shortDescription_zh: '带 BNC 接头的 ORP 电极。',
        description: 'ORP Electrode Probe BNC Connector for Laboratory Aquarium Hydroponic Water Analyzer',
        description_pt: 'Elétrodo ORP com conector BNC para análise de água em laboratório, aquários e hidroponia.',
        description_zh: '带 BNC 接头的 ORP 电极，适用于实验室、鱼缸和水培水质分析。',
        cardImage: 'probe-orp.webp',
        detailImages: [ '../assets/products/probe-orp-detail-1.webp', '../assets/products/probe-orp-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'BNC'],
            'Range': ['Range 🌡️', '-2000 ~ 2000 mv'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '5-75 ℃'],
        }
    },

    'EC Probe DCJack': {
        title: 'EC Probe DCJack ⚡',
        shortDescription: '⚡EC probe with DC Jack',
        shortDescription_en: 'EC probe with DC Jack',
        shortDescription_it: 'Sonda EC con DC Jack',
        shortDescription_esp: 'Sonda EC con DC Jack',
        shortDescription_de: 'EC-Sonde mit DC-Jack',
        shortDescription_fr: 'Sonde EC avec DC Jack',
        shortDescription_pt: 'Sonda EC com DC Jack',
        shortDescription_zh: '带 DC Jack 的 EC 探头',
        description: 'EC TDS Salinity probe with DC Jack', 
        description_pt: 'Sonda de EC, TDS e salinidade com conector DC Jack.',
        description_zh: '带 DC Jack 接头的 EC、TDS 和盐度探头。',
        cardImage: 'probe-ec-DC.webp',
        detailImages: [ '../assets/products/probe-ec-DC-detail-1.webp', '../assets/products/probe-ec-DC-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6 mm'],
            'Range': ['Range 🌡️', '10-20000uS/cm'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'Temperature 0-50°C, 10K B =3950 1% precision, pressure 0-0.5MPA costant K =0.05'],
        }
    },

    'EC Probe TB': {
        title: 'EC Probe TB ⚡',
        shortDescription: '⚡EC probe with Terminal Block', 
        shortDescription_en: 'EC probe with Terminal Block',
        shortDescription_it: 'Sonda EC con morsettiera',
        shortDescription_esp: 'Sonda EC con terminales',
        shortDescription_de: 'EC-Sonde mit Klemmenanschluss',
        shortDescription_fr: 'Sonde EC avec bornier',
        shortDescription_pt: 'Sonda EC com bloco de terminais',
        shortDescription_zh: '带端子排的 EC 探头',
        description: 'EC TDS Salinity probe with Terminal Block',
        description_pt: 'Sonda de EC, TDS e salinidade com bloco de terminais.',
        description_zh: '带端子排的 EC、TDS 和盐度探头。',
        cardImage: 'probe-ec-TB.webp',
        detailImages: [ '../assets/products/probe-ec-TB-detail-1.webp', '../assets/products/probe-ec-TB-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range 🌡️', '10-20000uS/cm'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'NTC DCJack': {
        title: 'NTC DCJack 🌡️',
        shortDescription: '🌡️ Analog Temperature probe with DC Jack connector',
        shortDescription_en: 'Analog temperature probe with DC Jack connector',
        shortDescription_it: 'Sonda analogica di temperatura con connettore DC Jack',
        shortDescription_esp: 'Sonda analógica de temperatura con conector DC Jack',
        shortDescription_de: 'Analoge Temperatursonde mit DC-Jack-Anschluss',
        shortDescription_fr: 'Sonde de température analogique avec connecteur DC Jack',
        shortDescription_pt: 'Sonda analógica de temperatura com conector DC Jack',
        shortDescription_zh: '带 DC Jack 接头的模拟温度探头',
        description: '🌡️ Analog Temperature, waterproof probe with DC Jack connector',
        description_pt: 'Sonda analógica de temperatura à prova de água com conector DC Jack.',
        description_zh: '带 DC Jack 接头的防水模拟温度探头。',
        cardImage: 'probe-ntc-DC.webp',
        detailImages: [ '../assets/products/probe-ntc-DC-detail-1.webp', '../assets/products/probe-ntc-DC-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6 mm'],
            'Range': ['Range 🌡️', '0°C ↔ 70°C'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'NTC TB': {
        title: 'NTC TB 🌡️',
        shortDescription: '🌡️ Analog Temperature probe with Terminal Block connector',
        shortDescription_en: 'Analog temperature probe with Terminal Block connector',
        shortDescription_it: 'Sonda analogica di temperatura con morsettiera',
        shortDescription_esp: 'Sonda analógica de temperatura con terminales',
        shortDescription_de: 'Analoge Temperatursonde mit Klemmenanschluss',
        shortDescription_fr: 'Sonde de température analogique avec bornier',
        shortDescription_pt: 'Sonda analógica de temperatura com bloco de terminais',
        shortDescription_zh: '带端子排的模拟温度探头',
        description: '🌡️ Analog Temperature, waterproof probe with Terminal Block connector',
        description_pt: 'Sonda analógica de temperatura à prova de água com bloco de terminais.',
        description_zh: '带端子排的防水模拟温度探头。',
        cardImage: 'probe-ntc-TB.webp',
        detailImages: [ '../assets/products/probe-ntc-TB-detail-1.webp', '../assets/products/probe-ntc-TB-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range 🌡️', '0°C ↔ 70°C'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'NTC HT TB': {
        title: 'NTC HT TB 🌡️',
        shortDescription: '🌡️ Analog High Temperature probe with Terminal Block connector',
        shortDescription_en: 'Analog high-temperature probe with Terminal Block connector',
        shortDescription_it: 'Sonda analogica alta temperatura con morsettiera',
        shortDescription_esp: 'Sonda analógica de alta temperatura con terminales',
        shortDescription_de: 'Analoge Hochtemperatursonde mit Klemmenanschluss',
        shortDescription_fr: 'Sonde de température analogique haute température avec bornier',
        shortDescription_pt: 'Sonda analógica de alta temperatura com bloco de terminais',
        shortDescription_zh: '带端子排的高温模拟温度探头',
        description: '🌡️ Analog Temperature, waterproof probe with Terminal Block connector for extended measurement range',
        description_pt: 'Sonda analógica de temperatura à prova de água com bloco de terminais para uma gama de medição alargada.',
        description_zh: '带端子排的防水高温模拟温度探头，适用于更宽的测量范围。',
        cardImage: 'probe-ntc-ht-TB.webp',
        detailImages: [ '../assets/products/probe-ntc-ht-TB-detail-1.webp', '../assets/products/probe-ntc-ht-TB-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range 🌡️', '10°C ↔ 180°C'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'NTC HT DCJack': {
        title: 'NTC HT DCJack 🌡️',
        shortDescription: '🌡️ Analog High Temperature probe with DC Jack connector',
        shortDescription_en: 'Analog high-temperature probe with DC Jack connector',
        shortDescription_it: 'Sonda analogica alta temperatura con connettore DC Jack',
        shortDescription_esp: 'Sonda analógica de alta temperatura con conector DC Jack',
        shortDescription_de: 'Analoge Hochtemperatursonde mit DC-Jack-Anschluss',
        shortDescription_fr: 'Sonde de température analogique haute température avec connecteur DC Jack',
        shortDescription_pt: 'Sonda analógica de alta temperatura com conector DC Jack',
        shortDescription_zh: '带 DC Jack 接头的高温模拟温度探头',
        description: '🌡️ Analog Temperature, waterproof probe with DC Jack connector for extended measurement range',
        description_pt: 'Sonda analógica de temperatura à prova de água com conector DC Jack para uma gama de medição alargada.',
        description_zh: '带 DC Jack 接头的防水高温模拟温度探头，适用于更宽的测量范围。',
        cardImage: 'probe-ntc-ht-DC.webp',
        detailImages: [ '../assets/products/probe-ntc-ht-DC-detail-1.webp', '../assets/products/probe-ntc-ht-DC-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6mm'],
            'Range': ['Range 🌡️', '10°C ↔ 180°C'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'Temp DS18 DCJack': {
        title: 'Temp DS18 DCJack 🌡️',
        shortDescription: '🌡️ Digital Temperature probe with DC Jack connector',
        shortDescription_en: 'Digital temperature probe with DC Jack connector',
        shortDescription_it: 'Sonda digitale di temperatura con connettore DC Jack',
        shortDescription_esp: 'Sonda digital de temperatura con conector DC Jack',
        shortDescription_de: 'Digitale Temperatursonde mit DC-Jack-Anschluss',
        shortDescription_fr: 'Sonde de température numérique avec connecteur DC Jack',
        shortDescription_pt: 'Sonda digital de temperatura com conector DC Jack',
        shortDescription_zh: '带 DC Jack 接头的数字温度探头',
        description: 'Digital Temperature, waterproof probe with DC Jack connector',
        description_pt: 'Sonda digital de temperatura à prova de água com conector DC Jack.',
        description_zh: '带 DC Jack 接头的防水数字温度探头。',
        cardImage: 'probe-ds18-DC.webp',
        detailImages: [ '../assets/products/probe-ds18-DC-detail-1.webp', '../assets/products/probe-ds18-DC-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6 mm'],
            'Range': ['Range 🌡️', '-20°C ↔ 85°C'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'DS18B20 1-Wire Digital Temperature Sensor'],
        }
    },

    'Temp DS18 TB': {
        title: 'Temp DS18 TB 🌡️',
        shortDescription: '🌡️ Digital Temperature probe with Terminal Block connector',
        shortDescription_en: 'Digital temperature probe with Terminal Block connector',
        shortDescription_it: 'Sonda digitale di temperatura con morsettiera',
        shortDescription_esp: 'Sonda digital de temperatura con terminales',
        shortDescription_de: 'Digitale Temperatursonde mit Klemmenanschluss',
        shortDescription_fr: 'Sonde de température numérique avec bornier',
        shortDescription_pt: 'Sonda digital de temperatura com bloco de terminais',
        shortDescription_zh: '带端子排的数字温度探头',
        description: 'Digital Temperature, waterproof probe with Terminal Block connector',
        description_pt: 'Sonda digital de temperatura à prova de água com bloco de terminais.',
        description_zh: '带端子排的防水数字温度探头。',
        cardImage: 'probe-ds18-TB.webp',
        detailImages: [ '../assets/products/probe-ds18-TB-detail-1.webp', '../assets/products/probe-ds18-TB-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range 🌡️', '-20°C ↔ 85°C'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'DS18B20 1-Wire Digital Temperature Sensor'],
        }
    },

    'Hum DCJack': {
        title: 'Hum DCJack ☁️',
        shortDescription: '☁️ Digital Humidity probe with DC Jack connector',
        shortDescription_en: '☁️ Digital Humidity probe with DC Jack connector',
        shortDescription_it: '☁️ Sonda digitale di umidità con connettore DC Jack',
        shortDescription_esp: '☁️ Sonda digital de humedad con conector DC Jack',
        shortDescription_de: '☁️ Digitale Feuchtigkeitssonde mit DC-Jack-Anschluss',
        shortDescription_fr: '☁️ Sonde numérique d’humidité avec connecteur DC Jack',
        shortDescription_pt: '☁️ Sonda digital de humidade com conector DC Jack',
        shortDescription_zh: '☁️ 带 DC Jack 接头的数字湿度探头',
        description: 'Digital Humidity probe with DC Jack connector',
        description_it: 'Sonda digitale di umidità con connettore DC Jack',
        description_esp: 'Sonda digital de humedad con conector DC Jack',
        description_de: 'Digitale Feuchtigkeitssonde mit DC-Jack-Anschluss',
        description_fr: 'Sonde numérique d’humidité avec connecteur DC Jack',
        description_pt: 'Sonda digital de humidade com conector DC Jack',
        description_zh: '带 DC Jack 接头的数字湿度探头',
        cardImage: 'probe-hum-DC.webp',
        detailImages: [ '../assets/products/probe-hum-DC-detail-1.webp', '../assets/products/probe-hum-DC-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6 mm'],
            'Range': ['Range ☁️', '0.0% ~ 99.0%'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'DHT11 1-Wire Digital Humidity Sensor'],
        }
    },

    'Hum TB': {
        title: 'Hum TB ☁️',
        shortDescription: '☁️ Digital Humidity probe with Terminal Block connector',
        shortDescription_en: '☁️ Digital Humidity probe with Terminal Block connector',
        shortDescription_it: '☁️ Sonda digitale di umidità con morsettiera',
        shortDescription_esp: '☁️ Sonda digital de humedad con terminales',
        shortDescription_de: '☁️ Digitale Feuchtigkeitssonde mit Klemmenanschluss',
        shortDescription_fr: '☁️ Sonde numérique d’humidité avec bornier',
        shortDescription_pt: '☁️ Sonda digital de humidade com bloco de terminais',
        shortDescription_zh: '☁️ 带端子排的数字湿度探头',
        description: 'Digital Humidity probe with Terminal Block connector',
        description_it: 'Sonda digitale di umidità con morsettiera',
        description_esp: 'Sonda digital de humedad con terminales',
        description_de: 'Digitale Feuchtigkeitssonde mit Klemmenanschluss',
        description_fr: 'Sonde numérique d’humidité avec bornier',
        description_pt: 'Sonda digital de humidade com bloco de terminais',
        description_zh: '带端子排的数字湿度探头',
        cardImage: 'probe-hum-TB.webp',
        detailImages: [ '../assets/products/probe-hum-TB-detail-1.webp', '../assets/products/probe-hum-TB-detail-2.webp'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range ☁️', '0.0% ~ 99.0%'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'DHT11 1-Wire Digital Humidity Sensor'],
        }
    }


};

const humidityProbeConfiguration = {
    title: 'Digital humidity probe ☁️',
    title_en: 'Digital humidity probe ☁️', title_it: 'Sonda digitale di umidità ☁️', title_esp: 'Sonda digital de humedad ☁️', title_de: 'Digitaler Feuchtigkeitssensor ☁️', title_fr: 'Sonde numérique d’humidité ☁️', title_pt: 'Sonda digital de humidade ☁️', title_zh: '数字湿度探头 ☁️',
    description_en: '☁️ Monitor the air humidity in your system by measuring relative humidity (%).',
    description_it: '☁️ Monitora l’umidità dell’aria nel tuo sistema, misurando l’umidità relativa (%).',
    description_esp: '☁️ Monitoriza la humedad del aire de tu sistema midiendo la humedad relativa (%).',
    description_de: '☁️ Überwache die Luftfeuchtigkeit in deinem System durch Messung der relativen Luftfeuchtigkeit (%).',
    description_fr: '☁️ Surveillez l’humidité de l’air dans votre système en mesurant l’humidité relative (%).',
    description_pt: '☁️ Monitorize a humidade do ar no seu sistema, medindo a humidade relativa (%).',
    description_zh: '☁️ 通过测量相对湿度（%），监测系统中的空气湿度。',
    description: '☁️ Monitor the air humidity in your system by measuring relative humidity (%).',
    descriptionHighlight_en: 'relative humidity (%)', descriptionHighlight_it: 'umidità relativa (%)', descriptionHighlight_esp: 'humedad relativa (%)', descriptionHighlight_de: 'relativen Luftfeuchtigkeit (%)', descriptionHighlight_fr: 'humidité relative (%)', descriptionHighlight_pt: 'humidade relativa (%)', descriptionHighlight_zh: '相对湿度（%）'
};

const analogTemperatureProbeConfiguration = {
    title: 'Analog temperature probe 🌡️',
    title_en: 'Analog temperature probe 🌡️', title_it: 'Sonda di temperatura analogica 🌡️', title_esp: 'Sonda de temperatura analógica 🌡️', title_de: 'Analoge Temperatursonde 🌡️', title_fr: 'Sonde de température analogique 🌡️', title_pt: 'Sonda de temperatura analógica 🌡️', title_zh: '模拟温度探头 🌡️',
    description_en: '🌡️ Monitor temperature in air or by immersion with an analog probe, available for different temperature ranges.\n\n🔥 The high-temperature version is suitable for temperatures up to 150 °C.',
    description_it: '🌡️ Monitora la temperatura in aria o a immersione con una sonda analogica, disponibile per diversi intervalli di temperatura.\n\n🔥 La versione per alte temperature è indicata fino a 150 °C.',
    description_esp: '🌡️ Monitoriza la temperatura en el aire o por inmersión con una sonda analógica, disponible para diferentes rangos de temperatura.\n\n🔥 La versión para altas temperaturas es adecuada para temperaturas de hasta 150 °C.',
    description_de: '🌡️ Überwache die Temperatur in Luft oder durch Eintauchen mit einer analogen Sonde, die für verschiedene Temperaturbereiche erhältlich ist.\n\n🔥 Die Hochtemperaturversion ist für Temperaturen bis 150 °C geeignet.',
    description_fr: '🌡️ Surveillez la température dans l’air ou par immersion avec une sonde analogique, disponible pour différentes plages de température.\n\n🔥 La version haute température convient aux températures allant jusqu’à 150 °C.',
    description_pt: '🌡️ Monitorize a temperatura no ar ou por imersão com uma sonda analógica, disponível para diferentes gamas de temperatura.\n\n🔥 A versão para altas temperaturas é adequada para temperaturas até 150 °C.',
    description_zh: '🌡️ 使用模拟探头在空气中或通过浸入方式监测温度，提供适用于不同温度范围的版本。\n\n🔥 高温版本适用于最高 150 °C 的温度。',
    description: '🌡️ Monitor temperature in air or by immersion with an analog probe, available for different temperature ranges.\n\n🔥 The high-temperature version is suitable for temperatures up to 150 °C.',
    descriptionHighlight: '150 °C'
};

const digitalTemperatureProbeConfiguration = {
    title: 'Digital temperature probe 🌡️',
    title_en: 'Digital temperature probe 🌡️', title_it: 'Sonda di temperatura digitale 🌡️', title_esp: 'Sonda de temperatura digital 🌡️', title_de: 'Digitale Temperatursonde 🌡️', title_fr: 'Sonde de température numérique 🌡️', title_pt: 'Sonda de temperatura digital 🌡️', title_zh: '数字温度探头 🌡️',
    description_en: '🌡️ Monitor temperature in air or by immersion with a digital probe.',
    description_it: '🌡️ Monitora la temperatura in aria o a immersione con una sonda digitale.',
    description_esp: '🌡️ Monitoriza la temperatura en el aire o por inmersión con una sonda digital.',
    description_de: '🌡️ Überwache die Temperatur in Luft oder durch Eintauchen mit einer digitalen Sonde.',
    description_fr: '🌡️ Surveillez la température dans l’air ou par immersion avec une sonde numérique.',
    description_pt: '🌡️ Monitorize a temperatura no ar ou por imersão com uma sonda digital.',
    description_zh: '🌡️ 使用数字探头在空气中或通过浸入方式监测温度。',
    description: '🌡️ Monitor temperature in air or by immersion with a digital probe.'
};

const ecProbeConfiguration = {
    title: 'EC ⚡, TDS 💎 and Salinity 🧂 probe',
    title_en: 'EC ⚡, TDS 💎 and Salinity 🧂 probe', title_it: 'Sonda EC ⚡, TDS 💎 e Salinity 🧂', title_esp: 'Sonda de EC ⚡, TDS 💎 y salinidad 🧂', title_de: 'EC- ⚡, TDS- 💎 und Salzgehaltssonde 🧂', title_fr: 'Sonde EC ⚡, TDS 💎 et salinité 🧂', title_pt: 'Sonda de EC ⚡, TDS 💎 e salinidade 🧂', title_zh: 'EC ⚡、TDS 💎 和盐度 🧂探头',
    description_en: 'Monitor the conductivity of the water in your system:\n\n⚡ Electrical conductivity (EC)\n💎 Total dissolved solids (TDS)\n🧂 Salinity\n\n🌡️ The probe features temperature compensation.',
    description_it: 'Monitora la conducibilità dell’acqua del tuo sistema:\n\n⚡ Conducibilità elettrica (EC)\n💎 Solidi disciolti totali (TDS)\n🧂 Salinità (Salinity)\n\n🌡️ La sonda è dotata di compensazione della temperatura.',
    description_esp: 'Monitoriza la conductividad del agua de tu sistema:\n\n⚡ Conductividad eléctrica (EC)\n💎 Sólidos disueltos totales (TDS)\n🧂 Salinidad (Salinity)\n\n🌡️ La sonda dispone de compensación de temperatura.',
    description_de: 'Überwache die Leitfähigkeit des Wassers in deinem System:\n\n⚡ Elektrische Leitfähigkeit (EC)\n💎 Gesamte gelöste Feststoffe (TDS)\n🧂 Salzgehalt (Salinity)\n\n🌡️ Die Sonde verfügt über eine Temperaturkompensation.',
    description_fr: 'Surveillez la conductivité de l’eau de votre système :\n\n⚡ Conductivité électrique (EC)\n💎 Solides dissous totaux (TDS)\n🧂 Salinité (Salinity)\n\n🌡️ La sonde dispose d’une compensation de température.',
    description_pt: 'Monitorize a condutividade da água do seu sistema:\n\n⚡ Condutividade elétrica (EC)\n💎 Sólidos dissolvidos totais (TDS)\n🧂 Salinidade (Salinity)\n\n🌡️ A sonda dispõe de compensação de temperatura.',
    description_zh: '监测系统中的水电导率：\n\n⚡ 电导率（EC）\n💎 总溶解固体（TDS）\n🧂 盐度（Salinity）\n\n🌡️ 探头具有温度补偿功能。',
    description: 'Monitor the conductivity of the water in your system:\n\n⚡ Electrical conductivity (EC)\n💎 Total dissolved solids (TDS)\n🧂 Salinity\n\n🌡️ The probe features temperature compensation.'
};

const configuratorComponents = {
    default: {
        title: 'Configuration component',
        title_en: 'Configuration component', title_it: 'Componente di configurazione', title_esp: 'Componente de configuración', title_de: 'Konfigurationskomponente', title_fr: 'Composant de configuration', title_zh: '配置组件',
        description: 'Choose the product option for this component example.',
        description_en: 'Choose the product option for this component example.', description_it: 'Scegli l’opzione prodotto per questo componente.', description_esp: 'Elige la opción de producto para este componente.', description_de: 'Wähle die Produktoption für diese Komponente.', description_fr: 'Choisissez l’option produit pour ce composant.', description_zh: '请选择此组件的产品选项。',
        options: ['Industrial']
    },
    connectivity_access_point: {
        title: '🔗 Direct connection (Access Point)',
        title_en: '🔗 Direct connection (Access Point)', title_it: '🔗 Connessione diretta (Access Point)', title_esp: '🔗 Conexión directa (punto de acceso)', title_de: '🔗 Direktverbindung (Access Point)', title_fr: '🔗 Connexion directe (point d’accès)', title_pt: '🔗 Ligação direta (ponto de acesso)', title_zh: '🔗 直接连接（接入点）',
        description_en: '📶 Your EdulcoWater device creates its own Wi-Fi network. Connect directly with a smartphone or computer, without a router or Internet connection.\n\n📖 To configure access, see the WIFI Configuration section of the manual.',
        description_it: '📶 Il tuo dispositivo EdulcoWater crea una propria rete Wi-Fi. Collegati direttamente con smartphone o computer, senza router né connessione Internet.\n\n📖 Per configurare l’accesso, consulta la sezione WIFI Configuration del manuale.',
        description_esp: '📶 Tu dispositivo EdulcoWater crea su propia red Wi-Fi. Conéctate directamente con un teléfono inteligente u ordenador, sin router ni conexión a Internet.\n\n📖 Para configurar el acceso, consulta la sección WIFI Configuration del manual.',
        description_de: '📶 Dein EdulcoWater-Gerät erstellt ein eigenes WLAN. Verbinde dich direkt mit einem Smartphone oder Computer, ohne Router oder Internetverbindung.\n\n📖 Informationen zur Einrichtung des Zugangs findest du im Abschnitt WIFI Configuration der Anleitung.',
        description_fr: '📶 Votre appareil EdulcoWater crée son propre réseau Wi-Fi. Connectez-vous directement avec un smartphone ou un ordinateur, sans routeur ni connexion Internet.\n\n📖 Pour configurer l’accès, consultez la section WIFI Configuration du manuel.',
        description_pt: '📶 O seu dispositivo EdulcoWater cria a sua própria rede Wi-Fi. Ligue-se diretamente com um smartphone ou computador, sem router nem ligação à Internet.\n\n📖 Para configurar o acesso, consulte a secção WIFI Configuration do manual.',
        description_zh: '📶 您的 EdulcoWater 设备会创建自己的 Wi-Fi 网络。使用手机或电脑即可直接连接，无需路由器或互联网连接。\n\n📖 有关访问配置，请参阅手册中的 WIFI Configuration 章节。',
        description: '📶 Your EdulcoWater device creates its own Wi-Fi network. Connect directly with a smartphone or computer, without a router or Internet connection.\n\n📖 To configure access, see the WIFI Configuration section of the manual.',
        options: []
    },
    connectivity_remote: {
        title: '🌍 WorldWide Connection',
        title_en: '🌍 WorldWide Connection', title_it: '🌍 Connessione WorldWide', title_esp: '🌍 Conexión WorldWide', title_de: '🌍 WorldWide-Verbindung', title_fr: '🌍 Connexion WorldWide', title_pt: '🌍 Ligação WorldWide', title_zh: '🌍 WorldWide 连接',
        description_en: '🌐 By enabling PORT FORWARDING on your home router, you can access your EdulcoWater systems from anywhere in the world!\n\n📖 To learn how to configure it, consult your router’s documentation or search online for instructions for your router model.',
        description_it: '🌐 Abilitando il PORT FORWARDING sul router domestico puoi accedere ai tuoi sistemi EdulcoWater ovunque nel mondo!\n\n📖 Per sapere come configurarlo, consulta la guida del tuo router o cerca online le istruzioni per il tuo modello.',
        description_esp: '🌐 Al activar el PORT FORWARDING en tu router doméstico, puedes acceder a tus sistemas EdulcoWater desde cualquier lugar del mundo.\n\n📖 Para saber cómo configurarlo, consulta la guía de tu router o busca en línea las instrucciones para tu modelo.',
        description_de: '🌐 Wenn du PORT FORWARDING auf deinem Heimrouter aktivierst, kannst du von überall auf der Welt auf deine EdulcoWater-Systeme zugreifen!\n\n📖 Informationen zur Einrichtung findest du in der Anleitung deines Routers oder online für dein Routermodell.',
        description_fr: '🌐 En activant le PORT FORWARDING sur votre routeur domestique, vous pouvez accéder à vos systèmes EdulcoWater partout dans le monde !\n\n📖 Pour savoir comment le configurer, consultez le guide de votre routeur ou recherchez en ligne les instructions correspondant à votre modèle.',
        description_pt: '🌐 Ao ativar o PORT FORWARDING no seu router doméstico, pode aceder aos seus sistemas EdulcoWater em qualquer parte do mundo!\n\n📖 Para saber como configurá-lo, consulte o manual do seu router ou procure online as instruções para o seu modelo.',
        description_zh: '🌐 在家用路由器上启用 PORT FORWARDING（端口转发），即可在世界各地访问您的 EdulcoWater 系统！\n\n📖 如需了解配置方法，请查阅路由器说明书或在线搜索您的路由器型号对应的配置指南。',
        description: '🌐 By enabling PORT FORWARDING on your home router, you can access your EdulcoWater systems from anywhere in the world!\n\n📖 To learn how to configure it, consult your router’s documentation or search online for instructions for your router model.',
        descriptionHighlight: 'PORT FORWARDING',
        options: []
    },
    connectivity_router: {
        title: '📡 Network connection (home router)',
        title_en: '📡 Network connection (home router)', title_it: '📡 Connessione di rete (router domestico)', title_esp: '📡 Conexión de red (router doméstico)', title_de: '📡 Netzwerkverbindung (Heimrouter)', title_fr: '📡 Connexion réseau (routeur domestique)', title_pt: '📡 Ligação de rede (router doméstico)', title_zh: '📡 网络连接（家用路由器）',
        description_en: '🏠 You can connect your EdulcoWater to your home router and access it from compatible devices on the same network, such as PCs, smartphones and PLCs, via Wi-Fi or Ethernet.\n\n📖 For setup instructions, see the WIFI Configuration section of the manual.',
        description_it: '🏠 Puoi collegare il tuo EdulcoWater al router di casa e accedervi dai dispositivi compatibili sulla stessa rete, come PC, smartphone e PLC, tramite Wi-Fi o Ethernet.\n\n📖 Per informazioni sulla configurazione, consulta la sezione WIFI Configuration del manuale.',
        description_esp: '🏠 Puedes conectar tu EdulcoWater al router de casa y acceder desde dispositivos compatibles de la misma red, como ordenadores, teléfonos inteligentes y PLC, a través de Wi-Fi o Ethernet.\n\n📖 Para obtener instrucciones de configuración, consulta la sección WIFI Configuration del manual.',
        description_de: '🏠 Du kannst dein EdulcoWater mit deinem Heimrouter verbinden und über kompatible Geräte im selben Netzwerk wie PCs, Smartphones und SPS per WLAN oder Ethernet darauf zugreifen.\n\n📖 Informationen zur Einrichtung findest du im Abschnitt WIFI Configuration der Anleitung.',
        description_fr: '🏠 Vous pouvez connecter votre EdulcoWater au routeur de votre domicile et y accéder depuis des appareils compatibles sur le même réseau, comme des ordinateurs, des smartphones et des automates programmables, via Wi-Fi ou Ethernet.\n\n📖 Pour les instructions de configuration, consultez la section WIFI Configuration du manuel.',
        description_pt: '🏠 Pode ligar o seu EdulcoWater ao router de casa e aceder a partir de dispositivos compatíveis na mesma rede, como computadores, smartphones e PLC, através de Wi-Fi ou Ethernet.\n\n📖 Para obter instruções de configuração, consulte a secção WIFI Configuration do manual.',
        description_zh: '🏠 您可以将 EdulcoWater 连接到家用路由器，并通过同一网络中的兼容设备访问，例如通过 Wi-Fi 或以太网连接的电脑、智能手机和 PLC。\n\n📖 有关配置说明，请参阅手册中的 WIFI Configuration 章节。',
        description: '🏠 You can connect your EdulcoWater to your home router and access it from compatible devices on the same network, such as PCs, smartphones and PLCs, via Wi-Fi or Ethernet.\n\n📖 For setup instructions, see the WIFI Configuration section of the manual.',
        options: []
    },
    connectivity_station: {
        title: '🏠 Home network connection',
        title_en: '🏠 Home network connection', title_it: '🏠 Connessione alla rete di casa', title_esp: '🏠 Conexión a la red doméstica', title_de: '🏠 Verbindung mit dem Heimnetzwerk', title_fr: '🏠 Connexion au réseau domestique', title_pt: '🏠 Ligação à rede doméstica', title_zh: '🏠 家庭网络连接',
        description_en: '📶 Connect your EdulcoWater system to your home Wi-Fi router and access it from a smartphone or computer connected to the same network.\n\n🏡 You can also integrate it with compatible home automation systems, such as Home Assistant.\n\n📖 Each device’s manual contains instructions for using the HTTP protocol and the supported commands.',
        description_it: '📶 Collega il tuo sistema EdulcoWater al router Wi-Fi di casa e accedi da smartphone o computer connessi alla stessa rete.\n\n🏡 Puoi anche integrarlo con sistemi di domotica compatibili, come Home Assistant.\n\n📖 Nel manuale di ogni dispositivo trovi le istruzioni per utilizzare il protocollo HTTP e i comandi supportati.',
        description_esp: '📶 Conecta tu sistema EdulcoWater al router Wi-Fi de casa y accede desde un móvil u ordenador conectado a la misma red.\n\n🏡 También puedes integrarlo con sistemas de domótica compatibles, como Home Assistant.\n\n📖 En el manual de cada dispositivo encontrarás las instrucciones para utilizar el protocolo HTTP y los comandos compatibles.',
        description_de: '📶 Verbinde dein EdulcoWater-System mit deinem WLAN-Router zu Hause und greife über ein Smartphone oder einen Computer im selben Netzwerk darauf zu.\n\n🏡 Du kannst es auch in kompatible Hausautomationssysteme wie Home Assistant integrieren.\n\n📖 In der Anleitung des jeweiligen Geräts findest du Informationen zur Nutzung des HTTP-Protokolls und zu den unterstützten Befehlen.',
        description_fr: '📶 Connectez votre système EdulcoWater au routeur Wi-Fi de votre domicile et accédez-y depuis un smartphone ou un ordinateur connecté au même réseau.\n\n🏡 Vous pouvez également l’intégrer à des systèmes domotiques compatibles, comme Home Assistant.\n\n📖 Le manuel de chaque appareil contient les instructions d’utilisation du protocole HTTP et les commandes prises en charge.',
        description_pt: '📶 Ligue o seu sistema EdulcoWater ao router Wi-Fi de casa e aceda a partir de um smartphone ou computador ligado à mesma rede.\n\n🏡 Também pode integrá-lo com sistemas de domótica compatíveis, como o Home Assistant.\n\n📖 No manual de cada dispositivo encontra as instruções para utilizar o protocolo HTTP e os comandos suportados.',
        description_zh: '📶 将 EdulcoWater 系统连接到家用 Wi-Fi 路由器，即可使用连接同一网络的手机或电脑访问。\n\n🏡 您还可以将其集成到兼容的家庭自动化系统中，例如 Home Assistant。\n\n📖 每个设备的使用手册都提供 HTTP 协议的使用说明和支持的命令。',
        description: '📶 Connect your EdulcoWater system to your home Wi-Fi router and access it from a smartphone or computer connected to the same network.\n\n🏡 You can also integrate it with compatible home automation systems, such as Home Assistant.\n\n📖 Each device’s manual contains instructions for using the HTTP protocol and the supported commands.',
        options: []
    },
    connectivity_sps: {
        title: '🏭 PLC Connectivity (e-PROFIBUS)',
        title_en: '🏭 PLC Connectivity (e-PROFIBUS)', title_it: '🏭 Connettività PLC (e-PROFIBUS)', title_esp: '🏭 Conectividad PLC (e-PROFIBUS)', title_de: '🏭 SPS-Konnektivität (e-PROFIBUS)', title_fr: '🏭 Connectivité API (e-PROFIBUS)', title_pt: '🏭 Conectividade PLC (e-PROFIBUS)', title_zh: '🏭 PLC 连接（e-PROFIBUS）',
        description_en: '🔗 Integrate EdulcoWater with PLC and industrial automation systems through PROFIBUS communication.\n\n📊 Monitor process values, exchange operating data and integrate water control directly into your automation system.\n\n📖 For configuration and integration details, refer to the PLC Functions section of the Instruction Manual.',
        description_it: '🔗 Integra EdulcoWater con sistemi PLC e sistemi di automazione industriale tramite comunicazione PROFIBUS.\n\n📊 Monitora i valori di processo, scambia i dati operativi e integra il controllo dell’acqua direttamente nel tuo sistema di automazione.\n\n📖 Per i dettagli sulla configurazione e sull’integrazione, consulta la sezione Funzioni PLC del manuale di istruzioni.',
        description_esp: '🔗 Integra EdulcoWater con sistemas PLC y sistemas de automatización industrial mediante comunicación PROFIBUS.\n\n📊 Monitoriza los valores del proceso, intercambia datos operativos e integra el control del agua directamente en tu sistema de automatización.\n\n📖 Para obtener información sobre la configuración y la integración, consulta la sección Funciones PLC del manual de instrucciones.',
        description_de: '🔗 Integriere EdulcoWater über PROFIBUS-Kommunikation in SPS- und industrielle Automatisierungssysteme.\n\n📊 Überwache Prozesswerte, tausche Betriebsdaten aus und integriere die Wassersteuerung direkt in dein Automatisierungssystem.\n\n📖 Einzelheiten zur Konfiguration und Integration findest du im Abschnitt SPS-Funktionen der Bedienungsanleitung.',
        description_fr: '🔗 Intégrez EdulcoWater aux systèmes API et aux systèmes d’automatisation industrielle via la communication PROFIBUS.\n\n📊 Surveillez les valeurs de processus, échangez les données de fonctionnement et intégrez directement le contrôle de l’eau à votre système d’automatisation.\n\n📖 Pour les détails de configuration et d’intégration, consultez la section Fonctions API du manuel d’instructions.',
        description_pt: '🔗 Integre o EdulcoWater com PLC e sistemas de automação industrial através de comunicação PROFIBUS.\n\n📊 Monitorize os valores do processo, troque dados de funcionamento e integre o controlo da água diretamente no seu sistema de automação.\n\n📖 Para detalhes sobre a configuração e a integração, consulte a secção Funções PLC do manual de instruções.',
        description_zh: '🔗 通过 PROFIBUS 通信将 EdulcoWater 集成到 PLC 和工业自动化系统中。\n\n📊 监控过程数据、交换运行数据，并将水处理控制直接集成到您的自动化系统中。\n\n📖 有关配置和集成的详情，请参阅使用手册中的 PLC 功能章节。',
        description: '🔗 Integrate EdulcoWater with PLC and industrial automation systems through PROFIBUS communication.\n\n📊 Monitor process values, exchange operating data and integrate water control directly into your automation system.\n\n📖 For configuration and integration details, refer to the PLC Functions section of the Instruction Manual.',
        descriptionHighlight_en: 'PLC Functions', descriptionHighlight_it: 'Funzioni PLC', descriptionHighlight_esp: 'Funciones PLC', descriptionHighlight_de: 'SPS-Funktionen', descriptionHighlight_fr: 'Fonctions API', descriptionHighlight_pt: 'Funções PLC', descriptionHighlight_zh: 'PLC 功能',
        options: []
    },
    control_unit_industrial: {
        title: 'Industrial 🏭',
        title_en: 'Industrial 🏭', title_it: 'Industrial 🏭', title_esp: 'Industrial 🏭', title_de: 'Industrial 🏭', title_fr: 'Industrial 🏭', title_pt: 'Industrial 🏭', title_zh: 'Industrial 🏭',
        description_en: 'Wi-Fi controller for electrical panel installation, with a 16 × 2 display featuring white characters on a blue background, to monitor your system and automatically control connected devices.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2)\n• Channel 4: pH 💧 or ORP ⚗️\n\n' +
        '⚙️ Control\n• Three relay outputs with ON/OFF control, hysteresis and positive or negative logic.\n• ⏱️ ON/OFF timer for timed control.\n\n' +
        '🛠️ Installation\nMounts on a DIN rail inside an electrical panel.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        description_it: 'Controller Wi-Fi per montaggio in quadro elettrico, con display 16 × 2 a caratteri bianchi su sfondo blu, per monitorare il tuo sistema e gestire automaticamente i dispositivi collegati.\n\n' +
        '🧪 Misurazioni\n• Canale 1: pH 💧 oppure ORP ⚗️\n• Canale 2: temperatura digitale T1 🌡️ oppure umidità ☁️\n• Canale 3: EC ⚡, TDS 💎 e salinità 🧂 oppure temperatura analogica T2 🌡️, temperatura differenziale Δ🌡️ (T2 − T1) e temperatura media Ø🌡️ ((T2 + T1) / 2)\n• Canale 4: pH 💧 oppure ORP ⚗️\n\n' +
        '⚙️ Regolazione\n• Tre uscite relè, con controllo ON/OFF a isteresi e logica positiva o negativa.\n• ⏱️ Timer ON/OFF per il controllo temporizzato.\n\n' +
        '🛠️ Montaggio\nInstallazione su guida DIN all’interno di un quadro elettrico.\n\n' +
        '📡 Connettività\n🏭 PLC tramite PROFIBUS\n🏠 Smart Home, ad esempio Alexa e Home Assistant\n📶 Accesso tramite rete Wi-Fi locale\n🌍 Accesso remoto tramite Internet\n\n' +
        '✨ Funzioni speciali\n🚨 Notifiche email per gli allarmi\n📊 Report via email\n🤖 Copilot integrato per diagnostica e configurazione automatica.',
        description_esp: 'Controlador Wi-Fi para instalación en cuadro eléctrico, con pantalla de 16 × 2 caracteres blancos sobre fondo azul, para monitorizar tu sistema y controlar automáticamente los dispositivos conectados.\n\n' +
        '🧪 Mediciones\n• Canal 1: pH 💧 u ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ o humedad ☁️\n• Canal 3: EC ⚡, TDS 💎 y salinidad 🧂 o temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) y temperatura media Ø🌡️ ((T2 + T1) / 2)\n• Canal 4: pH 💧 u ORP ⚗️\n\n' +
        '⚙️ Control\n• Tres salidas de relé con control ON/OFF, histéresis y lógica positiva o negativa.\n• ⏱️ Temporizador ON/OFF para control temporizado.\n\n' +
        '🛠️ Montaje\nInstalación en carril DIN dentro de un cuadro eléctrico.\n\n' +
        '📡 Conectividad\n🏭 PLC mediante PROFIBUS\n🏠 Smart Home, por ejemplo Alexa y Home Assistant\n📶 Acceso mediante red Wi-Fi local\n🌍 Acceso remoto por Internet\n\n' +
        '✨ Funciones especiales\n🚨 Notificaciones de alarma por correo electrónico\n📊 Informes por correo electrónico\n🤖 Copilot integrado para diagnóstico y configuración automática.',
        description_de: 'WLAN-Controller für den Einbau in einen Schaltschrank, mit 16 × 2 Display mit weißen Zeichen auf blauem Hintergrund, zur Überwachung deines Systems und automatischen Steuerung angeschlossener Geräte.\n\n' +
        '🧪 Messungen\n• Kanal 1: pH 💧 oder ORP ⚗️\n• Kanal 2: digitale Temperatur T1 🌡️ oder Luftfeuchtigkeit ☁️\n• Kanal 3: EC ⚡, TDS 💎 und Salzgehalt 🧂 oder analoge Temperatur T2 🌡️, Differenztemperatur Δ🌡️ (T2 − T1) und Durchschnittstemperatur Ø🌡️ ((T2 + T1) / 2)\n• Kanal 4: pH 💧 oder ORP ⚗️\n\n' +
        '⚙️ Regelung\n• Drei Relaisausgänge mit EIN/AUS-Regelung, Hysterese und positiver oder negativer Logik.\n• ⏱️ EIN/AUS-Timer zur zeitgesteuerten Regelung.\n\n' +
        '🛠️ Montage\nMontage auf einer DIN-Schiene in einem Schaltschrank.\n\n' +
        '📡 Konnektivität\n🏭 SPS über PROFIBUS\n🏠 Smart Home, zum Beispiel Alexa und Home Assistant\n📶 Zugriff über das lokale WLAN\n🌍 Fernzugriff über das Internet\n\n' +
        '✨ Besondere Funktionen\n🚨 Alarmbenachrichtigungen per E-Mail\n📊 Berichte per E-Mail\n🤖 Integrierter Copilot für Diagnose und automatische Konfiguration.',
        description_fr: 'Contrôleur Wi-Fi pour installation en armoire électrique, avec écran 16 × 2 à caractères blancs sur fond bleu, pour surveiller votre système et commander automatiquement les appareils connectés.\n\n' +
        '🧪 Mesures\n• Canal 1 : pH 💧 ou ORP ⚗️\n• Canal 2 : température numérique T1 🌡️ ou humidité ☁️\n• Canal 3 : EC ⚡, TDS 💎 et salinité 🧂 ou température analogique T2 🌡️, température différentielle Δ🌡️ (T2 − T1) et température moyenne Ø🌡️ ((T2 + T1) / 2)\n• Canal 4 : pH 💧 ou ORP ⚗️\n\n' +
        '⚙️ Régulation\n• Trois sorties relais avec commande ON/OFF à hystérésis et logique positive ou négative.\n• ⏱️ Minuterie ON/OFF pour une commande temporisée.\n\n' +
        '🛠️ Installation\nMontage sur rail DIN dans une armoire électrique.\n\n' +
        '📡 Connectivité\n🏭 API via PROFIBUS\n🏠 Maison connectée, par exemple Alexa et Home Assistant\n📶 Accès par réseau Wi-Fi local\n🌍 Accès à distance par Internet\n\n' +
        '✨ Fonctions spéciales\n🚨 Notifications d’alarme par e-mail\n📊 Rapports par e-mail\n🤖 Copilot intégré pour le diagnostic et la configuration automatique.',
        description_pt: 'Controlador Wi-Fi para instalação em quadro elétrico, com visor de 16 × 2 caracteres brancos sobre fundo azul, para monitorizar o seu sistema e controlar automaticamente os dispositivos ligados.\n\n' +
        '🧪 Medições\n• Canal 1: pH 💧 ou ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ ou humidade ☁️\n• Canal 3: EC ⚡, TDS 💎 e salinidade 🧂 ou temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) e temperatura média Ø🌡️ ((T2 + T1) / 2)\n• Canal 4: pH 💧 ou ORP ⚗️\n\n' +
        '⚙️ Controlo\n• Três saídas de relé com controlo ON/OFF, histerese e lógica positiva ou negativa.\n• ⏱️ Temporizador ON/OFF para controlo temporizado.\n\n' +
        '🛠️ Montagem\nInstalação em calha DIN dentro de um quadro elétrico.\n\n' +
        '📡 Conectividade\n🏭 PLC através de PROFIBUS\n🏠 Smart Home, por exemplo Alexa e Home Assistant\n📶 Acesso através da rede Wi-Fi local\n🌍 Acesso remoto pela Internet\n\n' +
        '✨ Funções especiais\n🚨 Notificações de alarme por email\n📊 Relatórios por email\n🤖 Copilot integrado para diagnóstico e configuração automática.',
        description_zh: '用于电气控制柜安装的 Wi-Fi 控制器，配备蓝底白字的 16 × 2 显示屏，可监测系统并自动控制连接的设备。\n\n' +
        '🧪 测量\n• 通道 1：pH 💧 或 ORP ⚗️\n• 通道 2：数字温度 T1 🌡️ 或湿度 ☁️\n• 通道 3：EC ⚡、TDS 💎 和盐度 🧂，或模拟温度 T2 🌡️、温差 Δ🌡️ (T2 − T1) 和平均温度 Ø🌡️ ((T2 + T1) / 2)\n• 通道 4：pH 💧 或 ORP ⚗️\n\n' +
        '⚙️ 控制\n• 三个继电器输出，支持带迟滞的 ON/OFF 控制及正逻辑或负逻辑。\n• ⏱️ ON/OFF 定时器用于定时控制。\n\n' +
        '🛠️ 安装\n安装在电气控制柜内的 DIN 导轨上。\n\n' +
        '📡 连接方式\n🏭 通过 PROFIBUS 连接 PLC\n🏠 智能家居，例如 Alexa 和 Home Assistant\n📶 通过本地 Wi-Fi 网络访问\n🌍 通过互联网远程访问\n\n' +
        '✨ 特殊功能\n🚨 电子邮件报警通知\n📊 电子邮件报告\n🤖 内置 Copilot，用于诊断和自动配置。',
        description: 'Wi-Fi controller for electrical panel installation, with a 16 × 2 display featuring white characters on a blue background, to monitor your system and automatically control connected devices.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2)\n• Channel 4: pH 💧 or ORP ⚗️\n\n' +
        '⚙️ Control\n• Three relay outputs with ON/OFF control, hysteresis and positive or negative logic.\n• ⏱️ ON/OFF timer for timed control.\n\n' +
        '🛠️ Installation\nMounts on a DIN rail inside an electrical panel.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        options: ['Industrial']
    },
    control_unit_modular: {
        title: 'Modular 🧩',
        title_en: 'Modular 🧩', title_it: 'Modular 🧩', title_esp: 'Modular 🧩', title_de: 'Modular 🧩', title_fr: 'Modular 🧩', title_pt: 'Modular 🧩', title_zh: 'Modular 🧩',
        description_en: 'Modular and expandable Wi-Fi controller with a 16 × 2 display featuring white characters on a blue background. It can be wall-mounted or used as a portable device, powered at 5 V via USB by a power bank or a standard smartphone charger. Additional modules (Modular Accessories) can be purchased and connected later.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2)\n• Channel 4: pH 💧 or ORP ⚗️\n\n' +
        '⚙️ Control\n• Three USB-A outputs for connecting modular pumps or plugs, with ON/OFF control, hysteresis and positive or negative logic.\n• ⏱️ ON/OFF timer for timed control.\n\n' +
        '🛠️ Installation\nWall-mounted or portable.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        description_it: 'Controller Wi-Fi modulare ed espandibile, con display 16 × 2 a caratteri bianchi su sfondo blu. Può essere installato a parete o utilizzato come dispositivo portatile, alimentandolo a 5 V tramite USB con un power bank o un comune caricatore per smartphone. I moduli aggiuntivi (Modular Accessories) possono essere acquistati e collegati anche successivamente.\n\n' +
        '🧪 Misurazioni\n• Canale 1: pH 💧 oppure ORP ⚗️\n• Canale 2: temperatura digitale T1 🌡️ oppure umidità ☁️\n• Canale 3: EC ⚡, TDS 💎 e salinità 🧂 oppure temperatura analogica T2 🌡️, temperatura differenziale Δ🌡️ (T2 − T1) e temperatura media Ø🌡️ ((T2 + T1) / 2)\n• Canale 4: pH 💧 oppure ORP ⚗️\n\n' +
        '⚙️ Regolazione\n• Tre uscite USB-A per collegare pompe o prese modulari, con controllo ON/OFF a isteresi e logica positiva o negativa.\n• ⏱️ Timer ON/OFF per il controllo temporizzato.\n\n' +
        '🛠️ Montaggio\nA parete o portatile.\n\n' +
        '📡 Connettività\n🏭 PLC tramite PROFIBUS\n🏠 Smart Home, ad esempio Alexa e Home Assistant\n📶 Accesso tramite rete Wi-Fi locale\n🌍 Accesso remoto tramite Internet\n\n' +
        '✨ Funzioni speciali\n🚨 Notifiche email per gli allarmi\n📊 Report via email\n🤖 Copilot integrato per diagnostica e configurazione automatica.',
        description_esp: 'Controlador Wi-Fi modular y ampliable, con pantalla de 16 × 2 caracteres blancos sobre fondo azul. Puede instalarse en la pared o utilizarse como dispositivo portátil, alimentado a 5 V por USB mediante una batería externa o un cargador habitual para smartphone. Los módulos adicionales (Modular Accessories) pueden adquirirse y conectarse posteriormente.\n\n' +
        '🧪 Mediciones\n• Canal 1: pH 💧 u ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ o humedad ☁️\n• Canal 3: EC ⚡, TDS 💎 y salinidad 🧂 o temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) y temperatura media Ø🌡️ ((T2 + T1) / 2)\n• Canal 4: pH 💧 u ORP ⚗️\n\n' +
        '⚙️ Control\n• Tres salidas USB-A para conectar bombas o enchufes modulares, con control ON/OFF, histéresis y lógica positiva o negativa.\n• ⏱️ Temporizador ON/OFF para control temporizado.\n\n' +
        '🛠️ Montaje\nEn pared o portátil.\n\n' +
        '📡 Conectividad\n🏭 PLC mediante PROFIBUS\n🏠 Smart Home, por ejemplo Alexa y Home Assistant\n📶 Acceso mediante red Wi-Fi local\n🌍 Acceso remoto por Internet\n\n' +
        '✨ Funciones especiales\n🚨 Notificaciones de alarma por correo electrónico\n📊 Informes por correo electrónico\n🤖 Copilot integrado para diagnóstico y configuración automática.',
        description_de: 'Modularer und erweiterbarer WLAN-Controller mit 16 × 2 Display mit weißen Zeichen auf blauem Hintergrund. Er kann an der Wand montiert oder mobil mit 5 V über USB durch eine Powerbank oder ein übliches Smartphone-Ladegerät betrieben werden. Zusätzliche Module (Modular Accessories) können auch später gekauft und angeschlossen werden.\n\n' +
        '🧪 Messungen\n• Kanal 1: pH 💧 oder ORP ⚗️\n• Kanal 2: digitale Temperatur T1 🌡️ oder Luftfeuchtigkeit ☁️\n• Kanal 3: EC ⚡, TDS 💎 und Salzgehalt 🧂 oder analoge Temperatur T2 🌡️, Differenztemperatur Δ🌡️ (T2 − T1) und Durchschnittstemperatur Ø🌡️ ((T2 + T1) / 2)\n• Kanal 4: pH 💧 oder ORP ⚗️\n\n' +
        '⚙️ Regelung\n• Drei USB-A-Ausgänge zum Anschluss modularer Pumpen oder Steckdosen mit EIN/AUS-Regelung, Hysterese und positiver oder negativer Logik.\n• ⏱️ EIN/AUS-Timer zur zeitgesteuerten Regelung.\n\n' +
        '🛠️ Montage\nAn der Wand oder mobil.\n\n' +
        '📡 Konnektivität\n🏭 SPS über PROFIBUS\n🏠 Smart Home, zum Beispiel Alexa und Home Assistant\n📶 Zugriff über das lokale WLAN\n🌍 Fernzugriff über das Internet\n\n' +
        '✨ Besondere Funktionen\n🚨 Alarmbenachrichtigungen per E-Mail\n📊 Berichte per E-Mail\n🤖 Integrierter Copilot für Diagnose und automatische Konfiguration.',
        description_fr: 'Contrôleur Wi-Fi modulaire et extensible, avec écran 16 × 2 à caractères blancs sur fond bleu. Il peut être fixé au mur ou utilisé comme appareil portable, alimenté en 5 V par USB avec une batterie externe ou un chargeur courant pour smartphone. Les modules supplémentaires (Modular Accessories) peuvent être achetés et connectés ultérieurement.\n\n' +
        '🧪 Mesures\n• Canal 1 : pH 💧 ou ORP ⚗️\n• Canal 2 : température numérique T1 🌡️ ou humidité ☁️\n• Canal 3 : EC ⚡, TDS 💎 et salinité 🧂 ou température analogique T2 🌡️, température différentielle Δ🌡️ (T2 − T1) et température moyenne Ø🌡️ ((T2 + T1) / 2)\n• Canal 4 : pH 💧 ou ORP ⚗️\n\n' +
        '⚙️ Régulation\n• Trois sorties USB-A pour connecter des pompes ou prises modulaires, avec commande ON/OFF à hystérésis et logique positive ou négative.\n• ⏱️ Minuterie ON/OFF pour une commande temporisée.\n\n' +
        '🛠️ Installation\nMurale ou portable.\n\n' +
        '📡 Connectivité\n🏭 API via PROFIBUS\n🏠 Maison connectée, par exemple Alexa et Home Assistant\n📶 Accès par réseau Wi-Fi local\n🌍 Accès à distance par Internet\n\n' +
        '✨ Fonctions spéciales\n🚨 Notifications d’alarme par e-mail\n📊 Rapports par e-mail\n🤖 Copilot intégré pour le diagnostic et la configuration automatique.',
        description_pt: 'Controlador Wi-Fi modular e expansível, com visor de 16 × 2 caracteres brancos sobre fundo azul. Pode ser instalado na parede ou utilizado como dispositivo portátil, alimentado a 5 V por USB através de uma power bank ou um carregador comum para smartphone. Os módulos adicionais (Modular Accessories) podem ser adquiridos e ligados posteriormente.\n\n' +
        '🧪 Medições\n• Canal 1: pH 💧 ou ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ ou humidade ☁️\n• Canal 3: EC ⚡, TDS 💎 e salinidade 🧂 ou temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) e temperatura média Ø🌡️ ((T2 + T1) / 2)\n• Canal 4: pH 💧 ou ORP ⚗️\n\n' +
        '⚙️ Controlo\n• Três saídas USB-A para ligar bombas ou tomadas modulares, com controlo ON/OFF, histerese e lógica positiva ou negativa.\n• ⏱️ Temporizador ON/OFF para controlo temporizado.\n\n' +
        '🛠️ Montagem\nNa parede ou portátil.\n\n' +
        '📡 Conectividade\n🏭 PLC através de PROFIBUS\n🏠 Smart Home, por exemplo Alexa e Home Assistant\n📶 Acesso através da rede Wi-Fi local\n🌍 Acesso remoto pela Internet\n\n' +
        '✨ Funções especiais\n🚨 Notificações de alarme por email\n📊 Relatórios por email\n🤖 Copilot integrado para diagnóstico e configuração automática.',
        description_zh: '模块化、可扩展的 Wi-Fi 控制器，配备蓝底白字的 16 × 2 显示屏。可壁挂安装，也可通过 USB 使用移动电源或普通手机充电器提供 5 V 电源，作为便携设备使用。额外模块（Modular Accessories）可在以后购买并连接。\n\n' +
        '🧪 测量\n• 通道 1：pH 💧 或 ORP ⚗️\n• 通道 2：数字温度 T1 🌡️ 或湿度 ☁️\n• 通道 3：EC ⚡、TDS 💎 和盐度 🧂，或模拟温度 T2 🌡️、温差 Δ🌡️ (T2 − T1) 和平均温度 Ø🌡️ ((T2 + T1) / 2)\n• 通道 4：pH 💧 或 ORP ⚗️\n\n' +
        '⚙️ 控制\n• 三个 USB-A 输出，用于连接模块化泵或插座，支持带迟滞的 ON/OFF 控制及正逻辑或负逻辑。\n• ⏱️ ON/OFF 定时器用于定时控制。\n\n' +
        '🛠️ 安装\n壁挂或便携使用。\n\n' +
        '📡 连接方式\n🏭 通过 PROFIBUS 连接 PLC\n🏠 智能家居，例如 Alexa 和 Home Assistant\n📶 通过本地 Wi-Fi 网络访问\n🌍 通过互联网远程访问\n\n' +
        '✨ 特殊功能\n🚨 电子邮件报警通知\n📊 电子邮件报告\n🤖 内置 Copilot，用于诊断和自动配置。',
        description: 'Modular and expandable Wi-Fi controller with a 16 × 2 display featuring white characters on a blue background. It can be wall-mounted or used as a portable device, powered at 5 V via USB by a power bank or a standard smartphone charger. Additional modules (Modular Accessories) can be purchased and connected later.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2)\n• Channel 4: pH 💧 or ORP ⚗️\n\n' +
        '⚙️ Control\n• Three USB-A outputs for connecting modular pumps or plugs, with ON/OFF control, hysteresis and positive or negative logic.\n• ⏱️ ON/OFF timer for timed control.\n\n' +
        '🛠️ Installation\nWall-mounted or portable.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        options: ['Modular']
    },
    control_unit_premium: {
        title: 'Premium 💎',
        title_en: 'Premium 💎', title_it: 'Premium 💎', title_esp: 'Premium 💎', title_de: 'Premium 💎', title_fr: 'Premium 💎', title_pt: 'Premium 💎', title_zh: 'Premium 💎',
        description_en: 'Compact wall-mounted Wi-Fi controller with a 16 × 2 display featuring white characters on a blue background and two integrated dosing pumps, to monitor your system and automatically control dosing.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2)\n• Channel 4: pH 💧 or ORP ⚗️\n\n' +
        '⚙️ Control\n• Two integrated 60 ml/min peristaltic pumps with ON/OFF control, hysteresis and positive or negative logic.\n• 🔌 One USB-A output for connecting an additional module.\n• ⏱️ ON/OFF timer for timed control.\n\n' +
        '🛠️ Installation\nWall mounting.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        description_it: 'Controller Wi-Fi compatto da parete, con display 16 × 2 a caratteri bianchi su sfondo blu e due pompe dosatrici integrate, per monitorare il tuo sistema e gestire automaticamente il dosaggio.\n\n' +
        '🧪 Misurazioni\n• Canale 1: pH 💧 oppure ORP ⚗️\n• Canale 2: temperatura digitale T1 🌡️ oppure umidità ☁️\n• Canale 3: EC ⚡, TDS 💎 e salinità 🧂 oppure temperatura analogica T2 🌡️, temperatura differenziale Δ🌡️ (T2 − T1) e temperatura media Ø🌡️ ((T2 + T1) / 2)\n• Canale 4: pH 💧 oppure ORP ⚗️\n\n' +
        '⚙️ Regolazione\n• Due pompe peristaltiche integrate da 60 ml/min, con controllo ON/OFF a isteresi e logica positiva o negativa.\n• 🔌 Un’uscita USB-A per collegare un modulo aggiuntivo.\n• ⏱️ Timer ON/OFF per il controllo temporizzato.\n\n' +
        '🛠️ Montaggio\nInstallazione a parete.\n\n' +
        '📡 Connettività\n🏭 PLC tramite PROFIBUS\n🏠 Smart Home, ad esempio Alexa e Home Assistant\n📶 Accesso tramite rete Wi-Fi locale\n🌍 Accesso remoto tramite Internet\n\n' +
        '✨ Funzioni speciali\n🚨 Notifiche email per gli allarmi\n📊 Report via email\n🤖 Copilot integrato per diagnostica e configurazione automatica.',
        description_esp: 'Controlador Wi-Fi compacto de pared, con pantalla de 16 × 2 caracteres blancos sobre fondo azul y dos bombas dosificadoras integradas, para monitorizar tu sistema y controlar automáticamente la dosificación.\n\n' +
        '🧪 Mediciones\n• Canal 1: pH 💧 u ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ o humedad ☁️\n• Canal 3: EC ⚡, TDS 💎 y salinidad 🧂 o temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) y temperatura media Ø🌡️ ((T2 + T1) / 2)\n• Canal 4: pH 💧 u ORP ⚗️\n\n' +
        '⚙️ Control\n• Dos bombas peristálticas integradas de 60 ml/min con control ON/OFF, histéresis y lógica positiva o negativa.\n• 🔌 Una salida USB-A para conectar un módulo adicional.\n• ⏱️ Temporizador ON/OFF para control temporizado.\n\n' +
        '🛠️ Montaje\nInstalación en pared.\n\n' +
        '📡 Conectividad\n🏭 PLC mediante PROFIBUS\n🏠 Smart Home, por ejemplo Alexa y Home Assistant\n📶 Acceso mediante red Wi-Fi local\n🌍 Acceso remoto por Internet\n\n' +
        '✨ Funciones especiales\n🚨 Notificaciones de alarma por correo electrónico\n📊 Informes por correo electrónico\n🤖 Copilot integrado para diagnóstico y configuración automática.',
        description_de: 'Kompakter WLAN-Wandcontroller mit 16 × 2 Display mit weißen Zeichen auf blauem Hintergrund und zwei integrierten Dosierpumpen zur Überwachung deines Systems und automatischen Steuerung der Dosierung.\n\n' +
        '🧪 Messungen\n• Kanal 1: pH 💧 oder ORP ⚗️\n• Kanal 2: digitale Temperatur T1 🌡️ oder Luftfeuchtigkeit ☁️\n• Kanal 3: EC ⚡, TDS 💎 und Salzgehalt 🧂 oder analoge Temperatur T2 🌡️, Differenztemperatur Δ🌡️ (T2 − T1) und Durchschnittstemperatur Ø🌡️ ((T2 + T1) / 2)\n• Kanal 4: pH 💧 oder ORP ⚗️\n\n' +
        '⚙️ Regelung\n• Zwei integrierte 60-ml/min-Schlauchpumpen mit EIN/AUS-Regelung, Hysterese und positiver oder negativer Logik.\n• 🔌 Ein USB-A-Ausgang zum Anschluss eines zusätzlichen Moduls.\n• ⏱️ EIN/AUS-Timer zur zeitgesteuerten Regelung.\n\n' +
        '🛠️ Montage\nWandmontage.\n\n' +
        '📡 Konnektivität\n🏭 SPS über PROFIBUS\n🏠 Smart Home, zum Beispiel Alexa und Home Assistant\n📶 Zugriff über das lokale WLAN\n🌍 Fernzugriff über das Internet\n\n' +
        '✨ Besondere Funktionen\n🚨 Alarmbenachrichtigungen per E-Mail\n📊 Berichte per E-Mail\n🤖 Integrierter Copilot für Diagnose und automatische Konfiguration.',
        description_fr: 'Contrôleur Wi-Fi mural compact, avec écran 16 × 2 à caractères blancs sur fond bleu et deux pompes doseuses intégrées, pour surveiller votre système et gérer automatiquement le dosage.\n\n' +
        '🧪 Mesures\n• Canal 1 : pH 💧 ou ORP ⚗️\n• Canal 2 : température numérique T1 🌡️ ou humidité ☁️\n• Canal 3 : EC ⚡, TDS 💎 et salinité 🧂 ou température analogique T2 🌡️, température différentielle Δ🌡️ (T2 − T1) et température moyenne Ø🌡️ ((T2 + T1) / 2)\n• Canal 4 : pH 💧 ou ORP ⚗️\n\n' +
        '⚙️ Régulation\n• Deux pompes péristaltiques intégrées de 60 ml/min avec commande ON/OFF à hystérésis et logique positive ou négative.\n• 🔌 Une sortie USB-A pour connecter un module supplémentaire.\n• ⏱️ Minuterie ON/OFF pour une commande temporisée.\n\n' +
        '🛠️ Installation\nMontage mural.\n\n' +
        '📡 Connectivité\n🏭 API via PROFIBUS\n🏠 Maison connectée, par exemple Alexa et Home Assistant\n📶 Accès par réseau Wi-Fi local\n🌍 Accès à distance par Internet\n\n' +
        '✨ Fonctions spéciales\n🚨 Notifications d’alarme par e-mail\n📊 Rapports par e-mail\n🤖 Copilot intégré pour le diagnostic et la configuration automatique.',
        description_pt: 'Controlador Wi-Fi compacto de parede, com visor de 16 × 2 caracteres brancos sobre fundo azul e duas bombas doseadoras integradas, para monitorizar o seu sistema e controlar automaticamente a dosagem.\n\n' +
        '🧪 Medições\n• Canal 1: pH 💧 ou ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ ou humidade ☁️\n• Canal 3: EC ⚡, TDS 💎 e salinidade 🧂 ou temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) e temperatura média Ø🌡️ ((T2 + T1) / 2)\n• Canal 4: pH 💧 ou ORP ⚗️\n\n' +
        '⚙️ Controlo\n• Duas bombas peristálticas integradas de 60 ml/min com controlo ON/OFF, histerese e lógica positiva ou negativa.\n• 🔌 Uma saída USB-A para ligar um módulo adicional.\n• ⏱️ Temporizador ON/OFF para controlo temporizado.\n\n' +
        '🛠️ Montagem\nInstalação na parede.\n\n' +
        '📡 Conectividade\n🏭 PLC através de PROFIBUS\n🏠 Smart Home, por exemplo Alexa e Home Assistant\n📶 Acesso através da rede Wi-Fi local\n🌍 Acesso remoto pela Internet\n\n' +
        '✨ Funções especiais\n🚨 Notificações de alarme por email\n📊 Relatórios por email\n🤖 Copilot integrado para diagnóstico e configuração automática.',
        description_zh: '紧凑型壁挂式 Wi-Fi 控制器，配备蓝底白字的 16 × 2 显示屏和两台内置加药泵，可监测系统并自动控制加药。\n\n' +
        '🧪 测量\n• 通道 1：pH 💧 或 ORP ⚗️\n• 通道 2：数字温度 T1 🌡️ 或湿度 ☁️\n• 通道 3：EC ⚡、TDS 💎 和盐度 🧂，或模拟温度 T2 🌡️、温差 Δ🌡️ (T2 − T1) 和平均温度 Ø🌡️ ((T2 + T1) / 2)\n• 通道 4：pH 💧 或 ORP ⚗️\n\n' +
        '⚙️ 控制\n• 两台内置 60 ml/min 蠕动泵，支持带迟滞的 ON/OFF 控制及正逻辑或负逻辑。\n• 🔌 一个 USB-A 输出，用于连接额外模块。\n• ⏱️ ON/OFF 定时器用于定时控制。\n\n' +
        '🛠️ 安装\n壁挂安装。\n\n' +
        '📡 连接方式\n🏭 通过 PROFIBUS 连接 PLC\n🏠 智能家居，例如 Alexa 和 Home Assistant\n📶 通过本地 Wi-Fi 网络访问\n🌍 通过互联网远程访问\n\n' +
        '✨ 特殊功能\n🚨 电子邮件报警通知\n📊 电子邮件报告\n🤖 内置 Copilot，用于诊断和自动配置。',
        description: 'Compact wall-mounted Wi-Fi controller with a 16 × 2 display featuring white characters on a blue background and two integrated dosing pumps, to monitor your system and automatically control dosing.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2)\n• Channel 4: pH 💧 or ORP ⚗️\n\n' +
        '⚙️ Control\n• Two integrated 60 ml/min peristaltic pumps with ON/OFF control, hysteresis and positive or negative logic.\n• 🔌 One USB-A output for connecting an additional module.\n• ⏱️ ON/OFF timer for timed control.\n\n' +
        '🛠️ Installation\nWall mounting.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        options: ['Premium']
    },
    smart_plug: {
        title: 'Smart Plug 🔌',
        title_en: 'Smart Plug 🔌', title_it: 'Smart Plug 🔌', title_esp: 'Smart Plug 🔌', title_de: 'Smart Plug 🔌', title_fr: 'Smart Plug 🔌', title_pt: 'Smart Plug 🔌', title_zh: 'Smart Plug 🔌',
        description_en: 'A Wi-Fi plug for controlling a connected device, such as a pump, an electric heater, a fan or lighting.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2).\n\n' +
        '⚙️ Control\n• One 230 V, 4 A output with ON/OFF control, hysteresis and positive or negative logic.\n• ⏱️ ON/OFF timer for timed output control.\n\n' +
        '🛠️ Installation\nPlugs directly into an electrical outlet.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        description_it: 'Presa Wi-Fi per gestire un attuatore, come una pompa, una resistenza elettrica, un ventilatore o l’illuminazione.\n\n' +
        '🧪 Misurazioni\n• Canale 1: pH 💧 oppure ORP ⚗️\n• Canale 2: temperatura digitale T1 🌡️ oppure umidità ☁️\n• Canale 3: EC ⚡, TDS 💎 e salinità 🧂 oppure temperatura analogica T2 🌡️, temperatura differenziale Δ🌡️ (T2 − T1) e temperatura media Ø🌡️ ((T2 + T1) / 2).\n\n' +
        '⚙️ Regolazione\n• Un’uscita a 230 V, 4 A con controllo ON/OFF a isteresi e logica positiva o negativa.\n• ⏱️ Timer ON/OFF per il controllo temporizzato dell’uscita.\n\n' +
        '🛠️ Montaggio\nSi collega direttamente a una presa elettrica.\n\n' +
        '📡 Connettività\n🏭 PLC tramite PROFIBUS\n🏠 Smart Home, ad esempio Alexa e Home Assistant\n📶 Accesso tramite rete Wi-Fi locale\n🌍 Accesso remoto tramite Internet\n\n' +
        '✨ Funzioni speciali\n🚨 Notifiche email per gli allarmi\n📊 Report via email\n🤖 Copilot integrato per diagnostica e configurazione automatica.',
        description_esp: 'Enchufe Wi-Fi para controlar un dispositivo conectado, como una bomba, una resistencia eléctrica, un ventilador o la iluminación.\n\n' +
        '🧪 Mediciones\n• Canal 1: pH 💧 u ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ o humedad ☁️\n• Canal 3: EC ⚡, TDS 💎 y salinidad 🧂 o temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) y temperatura media Ø🌡️ ((T2 + T1) / 2).\n\n' +
        '⚙️ Control\n• Una salida de 230 V, 4 A con control ON/OFF, histéresis y lógica positiva o negativa.\n• ⏱️ Temporizador ON/OFF para el control temporizado de la salida.\n\n' +
        '🛠️ Montaje\nSe conecta directamente a una toma de corriente.\n\n' +
        '📡 Conectividad\n🏭 PLC mediante PROFIBUS\n🏠 Smart Home, por ejemplo Alexa y Home Assistant\n📶 Acceso mediante red Wi-Fi local\n🌍 Acceso remoto por Internet\n\n' +
        '✨ Funciones especiales\n🚨 Notificaciones de alarma por correo electrónico\n📊 Informes por correo electrónico\n🤖 Copilot integrado para diagnóstico y configuración automática.',
        description_de: 'WLAN-Steckdose zur Steuerung eines angeschlossenen Geräts, zum Beispiel einer Pumpe, einer elektrischen Heizung, eines Lüfters oder einer Beleuchtung.\n\n' +
        '🧪 Messungen\n• Kanal 1: pH 💧 oder ORP ⚗️\n• Kanal 2: digitale Temperatur T1 🌡️ oder Luftfeuchtigkeit ☁️\n• Kanal 3: EC ⚡, TDS 💎 und Salzgehalt 🧂 oder analoge Temperatur T2 🌡️, Differenztemperatur Δ🌡️ (T2 − T1) und Durchschnittstemperatur Ø🌡️ ((T2 + T1) / 2).\n\n' +
        '⚙️ Regelung\n• Ein Ausgang mit 230 V, 4 A und EIN/AUS-Regelung mit Hysterese sowie positiver oder negativer Logik.\n• ⏱️ EIN/AUS-Timer zur zeitgesteuerten Schaltung des Ausgangs.\n\n' +
        '🛠️ Montage\nWird direkt an eine Steckdose angeschlossen.\n\n' +
        '📡 Konnektivität\n🏭 SPS über PROFIBUS\n🏠 Smart Home, zum Beispiel Alexa und Home Assistant\n📶 Zugriff über das lokale WLAN\n🌍 Fernzugriff über das Internet\n\n' +
        '✨ Besondere Funktionen\n🚨 Alarmbenachrichtigungen per E-Mail\n📊 Berichte per E-Mail\n🤖 Integrierter Copilot für Diagnose und automatische Konfiguration.',
        description_fr: 'Prise Wi-Fi pour commander un appareil connecté, comme une pompe, une résistance électrique, un ventilateur ou un éclairage.\n\n' +
        '🧪 Mesures\n• Canal 1 : pH 💧 ou ORP ⚗️\n• Canal 2 : température numérique T1 🌡️ ou humidité ☁️\n• Canal 3 : EC ⚡, TDS 💎 et salinité 🧂 ou température analogique T2 🌡️, température différentielle Δ🌡️ (T2 − T1) et température moyenne Ø🌡️ ((T2 + T1) / 2).\n\n' +
        '⚙️ Régulation\n• Une sortie de 230 V, 4 A avec commande ON/OFF à hystérésis et logique positive ou négative.\n• ⏱️ Minuterie ON/OFF pour commander la sortie selon une durée définie.\n\n' +
        '🛠️ Installation\nSe branche directement sur une prise électrique.\n\n' +
        '📡 Connectivité\n🏭 API via PROFIBUS\n🏠 Maison connectée, par exemple Alexa et Home Assistant\n📶 Accès par réseau Wi-Fi local\n🌍 Accès à distance par Internet\n\n' +
        '✨ Fonctions spéciales\n🚨 Notifications d’alarme par e-mail\n📊 Rapports par e-mail\n🤖 Copilot intégré pour le diagnostic et la configuration automatique.',
        description_pt: 'Tomada Wi-Fi para controlar um dispositivo ligado, como uma bomba, uma resistência elétrica, uma ventoinha ou a iluminação.\n\n' +
        '🧪 Medições\n• Canal 1: pH 💧 ou ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ ou humidade ☁️\n• Canal 3: EC ⚡, TDS 💎 e salinidade 🧂 ou temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) e temperatura média Ø🌡️ ((T2 + T1) / 2).\n\n' +
        '⚙️ Controlo\n• Uma saída de 230 V, 4 A com controlo ON/OFF, histerese e lógica positiva ou negativa.\n• ⏱️ Temporizador ON/OFF para controlo temporizado da saída.\n\n' +
        '🛠️ Montagem\nLiga-se diretamente a uma tomada elétrica.\n\n' +
        '📡 Conectividade\n🏭 PLC através de PROFIBUS\n🏠 Smart Home, por exemplo Alexa e Home Assistant\n📶 Acesso através da rede Wi-Fi local\n🌍 Acesso remoto pela Internet\n\n' +
        '✨ Funções especiais\n🚨 Notificações de alarme por email\n📊 Relatórios por email\n🤖 Copilot integrado para diagnóstico e configuração automática.',
        description_zh: 'Wi-Fi 插座，可控制连接的设备，例如水泵、电加热器、风扇或照明设备。\n\n' +
        '🧪 测量\n• 通道 1：pH 💧 或 ORP ⚗️\n• 通道 2：数字温度 T1 🌡️ 或湿度 ☁️\n• 通道 3：EC ⚡、TDS 💎 和盐度 🧂，或模拟温度 T2 🌡️、温差 Δ🌡️ (T2 − T1)和平均温度 Ø🌡️ ((T2 + T1) / 2)。\n\n' +
        '⚙️ 控制\n• 一个 230 V、4 A 输出，支持带迟滞的 ON/OFF 控制及正逻辑或负逻辑。\n• ⏱️ ON/OFF 定时器用于定时控制输出。\n\n' +
        '🛠️ 安装\n直接插入电源插座。\n\n' +
        '📡 连接方式\n🏭 通过 PROFIBUS 连接 PLC\n🏠 智能家居，例如 Alexa 和 Home Assistant\n📶 通过本地 Wi-Fi 网络访问\n🌍 通过互联网远程访问\n\n' +
        '✨ 特殊功能\n🚨 电子邮件报警通知\n📊 电子邮件报告\n🤖 内置 Copilot，用于诊断和自动配置。',
        description: 'A Wi-Fi plug for controlling a connected device, such as a pump, an electric heater, a fan or lighting.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2).\n\n' +
        '⚙️ Control\n• One 230 V, 4 A output with ON/OFF control, hysteresis and positive or negative logic.\n• ⏱️ ON/OFF timer for timed output control.\n\n' +
        '🛠️ Installation\nPlugs directly into an electrical outlet.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        options: ['Smart Plug']
    },
    smart_pump_ph_orp: {
        title: 'Smart Pump 🌊',
        title_en: 'Smart Pump 🌊', title_it: 'Smart Pump 🌊', title_esp: 'Smart Pump 🌊', title_de: 'Smart Pump 🌊', title_fr: 'Smart Pump 🌊', title_pt: 'Smart Pump 🌊', title_zh: 'Smart Pump 🌊',
        description_en: 'Wi-Fi peristaltic pump, available in different flow rates, for dosing a corrective chemical solution.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n\n' +
        '⚙️ Control\n• Peristaltic pump with ON/OFF control, hysteresis and positive or negative logic. Flow rate in ml/min depends on the model selected below.\n• ⏱️ ON/OFF timer for timed pump control.\n\n' +
        '🛠️ Installation\nWall mounting with side mounting brackets.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        description_it: 'Pompa peristaltica Wi-Fi, disponibile con diverse portate, per dosare una soluzione chimica riequilibrante.\n\n' +
        '🧪 Misurazioni\n• Canale 1: pH 💧 oppure ORP ⚗️\n\n' +
        '⚙️ Regolazione\n• Pompa peristaltica con controllo ON/OFF a isteresi e logica positiva o negativa. Portata in ml/min secondo il modello scelto qui sotto.\n• ⏱️ Timer ON/OFF per il controllo temporizzato della pompa.\n\n' +
        '🛠️ Montaggio\nInstallazione a parete tramite supporti di fissaggio laterali.\n\n' +
        '📡 Connettività\n🏭 PLC tramite PROFIBUS\n🏠 Smart Home, ad esempio Alexa e Home Assistant\n📶 Accesso tramite rete Wi-Fi locale\n🌍 Accesso remoto tramite Internet\n\n' +
        '✨ Funzioni speciali\n🚨 Notifiche email per gli allarmi\n📊 Report via email\n🤖 Copilot integrato per diagnostica e configurazione automatica.',
        description_esp: 'Bomba peristáltica Wi-Fi, disponible con diferentes caudales, para dosificar una solución química correctora.\n\n' +
        '🧪 Mediciones\n• Canal 1: pH 💧 u ORP ⚗️\n\n' +
        '⚙️ Control\n• Bomba peristáltica con control ON/OFF, histéresis y lógica positiva o negativa. El caudal en ml/min depende del modelo elegido a continuación.\n• ⏱️ Temporizador ON/OFF para el control temporizado de la bomba.\n\n' +
        '🛠️ Montaje\nInstalación en pared mediante soportes de fijación laterales.\n\n' +
        '📡 Conectividad\n🏭 PLC mediante PROFIBUS\n🏠 Smart Home, por ejemplo Alexa y Home Assistant\n📶 Acceso mediante red Wi-Fi local\n🌍 Acceso remoto por Internet\n\n' +
        '✨ Funciones especiales\n🚨 Notificaciones de alarma por correo electrónico\n📊 Informes por correo electrónico\n🤖 Copilot integrado para diagnóstico y configuración automática.',
        description_de: 'WLAN-Schlauchpumpe, erhältlich mit verschiedenen Fördermengen, zur Dosierung einer chemischen Korrekturlösung.\n\n' +
        '🧪 Messungen\n• Kanal 1: pH 💧 oder ORP ⚗️\n\n' +
        '⚙️ Regelung\n• Schlauchpumpe mit EIN/AUS-Regelung, Hysterese und positiver oder negativer Logik. Die Fördermenge in ml/min hängt vom unten gewählten Modell ab.\n• ⏱️ EIN/AUS-Timer zur zeitgesteuerten Pumpensteuerung.\n\n' +
        '🛠️ Montage\nWandmontage mit seitlichen Befestigungshalterungen.\n\n' +
        '📡 Konnektivität\n🏭 SPS über PROFIBUS\n🏠 Smart Home, zum Beispiel Alexa und Home Assistant\n📶 Zugriff über das lokale WLAN\n🌍 Fernzugriff über das Internet\n\n' +
        '✨ Besondere Funktionen\n🚨 Alarmbenachrichtigungen per E-Mail\n📊 Berichte per E-Mail\n🤖 Integrierter Copilot für Diagnose und automatische Konfiguration.',
        description_fr: 'Pompe péristaltique Wi-Fi, disponible avec différents débits, pour doser une solution chimique corrective.\n\n' +
        '🧪 Mesures\n• Canal 1 : pH 💧 ou ORP ⚗️\n\n' +
        '⚙️ Régulation\n• Pompe péristaltique avec commande ON/OFF à hystérésis et logique positive ou négative. Le débit en ml/min dépend du modèle choisi ci-dessous.\n• ⏱️ Minuterie ON/OFF pour commander la pompe selon une durée définie.\n\n' +
        '🛠️ Installation\nMontage mural à l’aide de supports de fixation latéraux.\n\n' +
        '📡 Connectivité\n🏭 API via PROFIBUS\n🏠 Maison connectée, par exemple Alexa et Home Assistant\n📶 Accès par réseau Wi-Fi local\n🌍 Accès à distance par Internet\n\n' +
        '✨ Fonctions spéciales\n🚨 Notifications d’alarme par e-mail\n📊 Rapports par e-mail\n🤖 Copilot intégré pour le diagnostic et la configuration automatique.',
        description_pt: 'Bomba peristáltica Wi-Fi, disponível com diferentes caudais, para dosear uma solução química corretiva.\n\n' +
        '🧪 Medições\n• Canal 1: pH 💧 ou ORP ⚗️\n\n' +
        '⚙️ Controlo\n• Bomba peristáltica com controlo ON/OFF, histerese e lógica positiva ou negativa. O caudal em ml/min depende do modelo escolhido abaixo.\n• ⏱️ Temporizador ON/OFF para controlo temporizado da bomba.\n\n' +
        '🛠️ Montagem\nInstalação na parede através de suportes de fixação laterais.\n\n' +
        '📡 Conectividade\n🏭 PLC através de PROFIBUS\n🏠 Smart Home, por exemplo Alexa e Home Assistant\n📶 Acesso através da rede Wi-Fi local\n🌍 Acesso remoto pela Internet\n\n' +
        '✨ Funções especiais\n🚨 Notificações de alarme por email\n📊 Relatórios por email\n🤖 Copilot integrado para diagnóstico e configuração automática.',
        description_zh: 'Wi-Fi 蠕动泵，提供不同流量型号，用于投加调节用化学溶液。\n\n' +
        '🧪 测量\n• 通道 1：pH 💧 或 ORP ⚗️\n\n' +
        '⚙️ 控制\n• 蠕动泵支持带迟滞的 ON/OFF 控制及正逻辑或负逻辑。流量（ml/min）取决于下方选择的型号。\n• ⏱️ ON/OFF 定时器用于定时控制泵。\n\n' +
        '🛠️ 安装\n使用侧面固定支架安装在墙上。\n\n' +
        '📡 连接方式\n🏭 通过 PROFIBUS 连接 PLC\n🏠 智能家居，例如 Alexa 和 Home Assistant\n📶 通过本地 Wi-Fi 网络访问\n🌍 通过互联网远程访问\n\n' +
        '✨ 特殊功能\n🚨 电子邮件报警通知\n📊 电子邮件报告\n🤖 内置 Copilot，用于诊断和自动配置。',
        description: 'Wi-Fi peristaltic pump, available in different flow rates, for dosing a corrective chemical solution.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n\n' +
        '⚙️ Control\n• Peristaltic pump with ON/OFF control, hysteresis and positive or negative logic. Flow rate in ml/min depends on the model selected below.\n• ⏱️ ON/OFF timer for timed pump control.\n\n' +
        '🛠️ Installation\nWall mounting with side mounting brackets.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        options: ['Smart Pump 60', 'Smart Pump 180', 'Smart Pump 500']
    },
    smart_sens: {
        title: 'Smart Sens 🔬',
        title_en: 'Smart Sens 🔬', title_it: 'Smart Sens 🔬', title_esp: 'Smart Sens 🔬', title_de: 'Smart Sens 🔬', title_fr: 'Smart Sens 🔬', title_pt: 'Smart Sens 🔬', title_zh: 'Smart Sens 🔬',
        description_en: 'Wi-Fi controller for wall-mounted or portable use, powered at 5 V via USB by a power bank or a standard smartphone charger. Ideal for Smart Home integration, remote measurements and portable monitoring. Additional Modular Accessories can be purchased and connected later.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2)\n\n' +
        '⚙️ Control\n• One USB-A output for connecting a modular pump or plug, with ON/OFF control, hysteresis and positive or negative logic.\n• ⏱️ ON/OFF timer for timed control.\n\n' +
        '🛠️ Installation\nWall-mounted or portable.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        description_it: 'Controller Wi-Fi da parete o portatile, alimentato a 5 V tramite USB con un power bank o un comune caricatore per smartphone. Ideale per integrazione Smart Home, misurazioni a distanza e monitoraggio portatile. Gli accessori Modular Accessories possono essere acquistati e collegati anche successivamente.\n\n' +
        '🧪 Misurazioni\n• Canale 1: pH 💧 oppure ORP ⚗️\n• Canale 2: temperatura digitale T1 🌡️ oppure umidità ☁️\n• Canale 3: EC ⚡, TDS 💎 e salinità 🧂 oppure temperatura analogica T2 🌡️, temperatura differenziale Δ🌡️ (T2 − T1) e temperatura media Ø🌡️ ((T2 + T1) / 2)\n\n' +
        '⚙️ Regolazione\n• Un’uscita USB-A per collegare una pompa o una presa modulare, con controllo ON/OFF a isteresi e logica positiva o negativa.\n• ⏱️ Timer ON/OFF per il controllo temporizzato.\n\n' +
        '🛠️ Montaggio\nA parete o portatile.\n\n' +
        '📡 Connettività\n🏭 PLC tramite PROFIBUS\n🏠 Smart Home, ad esempio Alexa e Home Assistant\n📶 Accesso tramite rete Wi-Fi locale\n🌍 Accesso remoto tramite Internet\n\n' +
        '✨ Funzioni speciali\n🚨 Notifiche email per gli allarmi\n📊 Report via email\n🤖 Copilot integrato per diagnostica e configurazione automatica.',
        description_esp: 'Controlador Wi-Fi de pared o portátil, alimentado a 5 V por USB mediante una batería externa o un cargador habitual para smartphone. Ideal para integración Smart Home, mediciones remotas y monitorización portátil. Los accesorios Modular Accessories pueden adquirirse y conectarse posteriormente.\n\n' +
        '🧪 Mediciones\n• Canal 1: pH 💧 u ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ o humedad ☁️\n• Canal 3: EC ⚡, TDS 💎 y salinidad 🧂 o temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) y temperatura media Ø🌡️ ((T2 + T1) / 2)\n\n' +
        '⚙️ Control\n• Una salida USB-A para conectar una bomba o un enchufe modular, con control ON/OFF, histéresis y lógica positiva o negativa.\n• ⏱️ Temporizador ON/OFF para control temporizado.\n\n' +
        '🛠️ Montaje\nEn pared o portátil.\n\n' +
        '📡 Conectividad\n🏭 PLC mediante PROFIBUS\n🏠 Smart Home, por ejemplo Alexa y Home Assistant\n📶 Acceso mediante red Wi-Fi local\n🌍 Acceso remoto por Internet\n\n' +
        '✨ Funciones especiales\n🚨 Notificaciones de alarma por correo electrónico\n📊 Informes por correo electrónico\n🤖 Copilot integrado para diagnóstico y configuración automática.',
        description_de: 'WLAN-Controller zur Wandmontage oder mobilen Nutzung, mit 5 V über USB durch eine Powerbank oder ein übliches Smartphone-Ladegerät betrieben. Ideal für Smart-Home-Integration, Fernmessungen und mobile Überwachung. Modular Accessories können auch später gekauft und angeschlossen werden.\n\n' +
        '🧪 Messungen\n• Kanal 1: pH 💧 oder ORP ⚗️\n• Kanal 2: digitale Temperatur T1 🌡️ oder Luftfeuchtigkeit ☁️\n• Kanal 3: EC ⚡, TDS 💎 und Salzgehalt 🧂 oder analoge Temperatur T2 🌡️, Differenztemperatur Δ🌡️ (T2 − T1) und Durchschnittstemperatur Ø🌡️ ((T2 + T1) / 2)\n\n' +
        '⚙️ Regelung\n• Ein USB-A-Ausgang zum Anschluss einer modularen Pumpe oder Steckdose mit EIN/AUS-Regelung, Hysterese und positiver oder negativer Logik.\n• ⏱️ EIN/AUS-Timer zur zeitgesteuerten Regelung.\n\n' +
        '🛠️ Montage\nAn der Wand oder mobil.\n\n' +
        '📡 Konnektivität\n🏭 SPS über PROFIBUS\n🏠 Smart Home, zum Beispiel Alexa und Home Assistant\n📶 Zugriff über das lokale WLAN\n🌍 Fernzugriff über das Internet\n\n' +
        '✨ Besondere Funktionen\n🚨 Alarmbenachrichtigungen per E-Mail\n📊 Berichte per E-Mail\n🤖 Integrierter Copilot für Diagnose und automatische Konfiguration.',
        description_fr: 'Contrôleur Wi-Fi mural ou portable, alimenté en 5 V par USB avec une batterie externe ou un chargeur courant pour smartphone. Idéal pour l’intégration Smart Home, les mesures à distance et la surveillance portable. Les Modular Accessories peuvent être achetés et connectés ultérieurement.\n\n' +
        '🧪 Mesures\n• Canal 1 : pH 💧 ou ORP ⚗️\n• Canal 2 : température numérique T1 🌡️ ou humidité ☁️\n• Canal 3 : EC ⚡, TDS 💎 et salinité 🧂 ou température analogique T2 🌡️, température différentielle Δ🌡️ (T2 − T1) et température moyenne Ø🌡️ ((T2 + T1) / 2)\n\n' +
        '⚙️ Régulation\n• Une sortie USB-A pour connecter une pompe ou une prise modulaire, avec commande ON/OFF à hystérésis et logique positive ou négative.\n• ⏱️ Minuterie ON/OFF pour une commande temporisée.\n\n' +
        '🛠️ Installation\nMurale ou portable.\n\n' +
        '📡 Connectivité\n🏭 API via PROFIBUS\n🏠 Maison connectée, par exemple Alexa et Home Assistant\n📶 Accès par réseau Wi-Fi local\n🌍 Accès à distance par Internet\n\n' +
        '✨ Fonctions spéciales\n🚨 Notifications d’alarme par e-mail\n📊 Rapports par e-mail\n🤖 Copilot intégré pour le diagnostic et la configuration automatique.',
        description_pt: 'Controlador Wi-Fi de parede ou portátil, alimentado a 5 V por USB através de uma power bank ou um carregador comum para smartphone. Ideal para integração Smart Home, medições remotas e monitorização portátil. Os Modular Accessories podem ser adquiridos e ligados posteriormente.\n\n' +
        '🧪 Medições\n• Canal 1: pH 💧 ou ORP ⚗️\n• Canal 2: temperatura digital T1 🌡️ ou humidade ☁️\n• Canal 3: EC ⚡, TDS 💎 e salinidade 🧂 ou temperatura analógica T2 🌡️, temperatura diferencial Δ🌡️ (T2 − T1) e temperatura média Ø🌡️ ((T2 + T1) / 2)\n\n' +
        '⚙️ Controlo\n• Uma saída USB-A para ligar uma bomba ou tomada modular, com controlo ON/OFF, histerese e lógica positiva ou negativa.\n• ⏱️ Temporizador ON/OFF para controlo temporizado.\n\n' +
        '🛠️ Montagem\nNa parede ou portátil.\n\n' +
        '📡 Conectividade\n🏭 PLC através de PROFIBUS\n🏠 Smart Home, por exemplo Alexa e Home Assistant\n📶 Acesso através da rede Wi-Fi local\n🌍 Acesso remoto pela Internet\n\n' +
        '✨ Funções especiais\n🚨 Notificações de alarme por email\n📊 Relatórios por email\n🤖 Copilot integrado para diagnóstico e configuração automática.',
        description_zh: '壁挂式或便携式 Wi-Fi 控制器，通过 USB 使用移动电源或普通手机充电器提供 5 V 电源。适用于智能家居集成、远程测量和便携监测。可在以后购买并连接 Modular Accessories 模块化配件。\n\n' +
        '🧪 测量\n• 通道 1：pH 💧 或 ORP ⚗️\n• 通道 2：数字温度 T1 🌡️ 或湿度 ☁️\n• 通道 3：EC ⚡、TDS 💎 和盐度 🧂，或模拟温度 T2 🌡️、温差 Δ🌡️ (T2 − T1) 和平均温度 Ø🌡️ ((T2 + T1) / 2)\n\n' +
        '⚙️ 控制\n• 一个 USB-A 输出，用于连接模块化泵或插座，支持带迟滞的 ON/OFF 控制及正逻辑或负逻辑。\n• ⏱️ ON/OFF 定时器用于定时控制。\n\n' +
        '🛠️ 安装\n壁挂或便携使用。\n\n' +
        '📡 连接方式\n🏭 通过 PROFIBUS 连接 PLC\n🏠 智能家居，例如 Alexa 和 Home Assistant\n📶 通过本地 Wi-Fi 网络访问\n🌍 通过互联网远程访问\n\n' +
        '✨ 特殊功能\n🚨 电子邮件报警通知\n📊 电子邮件报告\n🤖 内置 Copilot，用于诊断和自动配置。',
        description: 'Wi-Fi controller for wall-mounted or portable use, powered at 5 V via USB by a power bank or a standard smartphone charger. Ideal for Smart Home integration, remote measurements and portable monitoring. Additional Modular Accessories can be purchased and connected later.\n\n' +
        '🧪 Measurements\n• Channel 1: pH 💧 or ORP ⚗️\n• Channel 2: digital temperature T1 🌡️ or humidity ☁️\n• Channel 3: EC ⚡, TDS 💎 and salinity 🧂 or analog temperature T2 🌡️, differential temperature Δ🌡️ (T2 − T1) and average temperature Ø🌡️ ((T2 + T1) / 2)\n\n' +
        '⚙️ Control\n• One USB-A output for connecting a modular pump or plug, with ON/OFF control, hysteresis and positive or negative logic.\n• ⏱️ ON/OFF timer for timed control.\n\n' +
        '🛠️ Installation\nWall-mounted or portable.\n\n' +
        '📡 Connectivity\n🏭 PLC via PROFIBUS\n🏠 Smart Home, such as Alexa and Home Assistant\n📶 Access via local Wi-Fi network\n🌍 Remote access via the Internet\n\n' +
        '✨ Special features\n🚨 Email alarm notifications\n📊 Email reports\n🤖 Integrated Copilot for diagnostics and automatic configuration.',
        options: ['Smart Sens']
    },
    modular_plug: {
        title: 'Modular Plug 🔌',
        title_en: 'Modular Plug 🔌', title_it: 'Modular Plug 🔌', title_esp: 'Modular Plug 🔌', title_de: 'Modular Plug 🔌', title_fr: 'Modular Plug 🔌', title_pt: 'Modular Plug 🔌', title_zh: 'Modular Plug 🔌',
        description_en: 'Modular plug for controlling an electrical device and expanding your system: Modular 🧩 has 3 USB-A ports, Premium 💎 has 1 USB-A port.\n\n' +
        'When connected to EdulcoWater Modular 🧩, the plug can also power the controller, so it does not need a separate power adapter. This does not apply to Premium.\n\n' +
        '🔌 Output\nOne 230 V, 4 A outlet.\n\n⚙️ Connection\nConnects to the controller via USB-A.\n\n🛠️ Installation\nPlugs directly into an electrical outlet.',
        description_it: 'Presa modulare per controllare un dispositivo elettrico ed espandere il tuo sistema: Modular 🧩 dispone di 3 porte USB-A, Premium 💎 di 1 porta USB-A.\n\n' +
        'Collegata a EdulcoWater Modular 🧩, la presa può alimentare anche il controller, che non necessita quindi di un alimentatore separato. Questa funzione non si applica a Premium.\n\n' +
        '🔌 Uscita\nUna presa a 230 V, 4 A.\n\n⚙️ Collegamento\nAl controller tramite USB-A.\n\n🛠️ Montaggio\nSi collega direttamente a una presa elettrica.',
        description_esp: 'Enchufe modular para controlar un dispositivo eléctrico y ampliar tu sistema: Modular 🧩 dispone de 3 puertos USB-A y Premium 💎 de 1 puerto USB-A.\n\n' +
        'Conectado a EdulcoWater Modular 🧩, el enchufe también puede alimentar el controlador, que no necesita un adaptador de corriente independiente. Esta función no se aplica a Premium.\n\n' +
        '🔌 Salida\nUna toma de 230 V, 4 A.\n\n⚙️ Conexión\nAl controlador mediante USB-A.\n\n🛠️ Montaje\nSe conecta directamente a una toma de corriente.',
        description_de: 'Modulare Steckdose zur Steuerung eines elektrischen Geräts und Erweiterung deines Systems: Modular 🧩 verfügt über 3 USB-A-Anschlüsse, Premium 💎 über 1 USB-A-Anschluss.\n\n' +
        'Angeschlossen an EdulcoWater Modular 🧩 kann die Steckdose auch den Controller mit Strom versorgen, sodass dieser kein separates Netzteil benötigt. Für Premium gilt dies nicht.\n\n' +
        '🔌 Ausgang\nEine Steckdose mit 230 V, 4 A.\n\n⚙️ Anschluss\nAn den Controller über USB-A.\n\n🛠️ Montage\nWird direkt an eine Steckdose angeschlossen.',
        description_fr: 'Prise modulaire pour commander un appareil électrique et étendre votre système : Modular 🧩 dispose de 3 ports USB-A, Premium 💎 de 1 port USB-A.\n\n' +
        'Connectée à EdulcoWater Modular 🧩, la prise peut aussi alimenter le contrôleur, qui ne nécessite donc pas d’adaptateur secteur séparé. Cette fonction ne s’applique pas à Premium.\n\n' +
        '🔌 Sortie\nUne prise de 230 V, 4 A.\n\n⚙️ Connexion\nAu contrôleur par USB-A.\n\n🛠️ Installation\nSe branche directement sur une prise électrique.',
        description_pt: 'Tomada modular para controlar um dispositivo elétrico e expandir o seu sistema: Modular 🧩 dispõe de 3 portas USB-A e Premium 💎 de 1 porta USB-A.\n\n' +
        'Ligada ao EdulcoWater Modular 🧩, a tomada também pode alimentar o controlador, que não necessita de um adaptador de corrente separado. Esta função não se aplica ao Premium.\n\n' +
        '🔌 Saída\nUma tomada de 230 V, 4 A.\n\n⚙️ Ligação\nAo controlador através de USB-A.\n\n🛠️ Montagem\nLiga-se diretamente a uma tomada elétrica.',
        description_zh: '模块化插座，可控制电气设备并扩展系统：Modular 🧩 配备 3 个 USB-A 端口，Premium 💎 配备 1 个 USB-A 端口。\n\n' +
        '连接到 EdulcoWater Modular 🧩 时，插座也可为控制器供电，因此控制器无需单独的电源适配器。此功能不适用于 Premium。\n\n' +
        '🔌 输出\n一个 230 V、4 A 插座。\n\n⚙️ 连接\n通过 USB-A 连接控制器。\n\n🛠️ 安装\n直接插入电源插座。',
        description: 'Modular plug for controlling an electrical device and expanding your system: Modular 🧩 has 3 USB-A ports, Premium 💎 has 1 USB-A port.\n\n' +
        'When connected to EdulcoWater Modular 🧩, the plug can also power the controller, so it does not need a separate power adapter. This does not apply to Premium.\n\n' +
        '🔌 Output\nOne 230 V, 4 A outlet.\n\n⚙️ Connection\nConnects to the controller via USB-A.\n\n🛠️ Installation\nPlugs directly into an electrical outlet.',
        options: ['Modular Plug']
    },
    modular_pump: {
        title: 'Modular Pump 🌊',
        title_en: 'Modular Pump 🌊', title_it: 'Modular Pump 🌊', title_esp: 'Modular Pump 🌊', title_de: 'Modular Pump 🌊', title_fr: 'Modular Pump 🌊', title_pt: 'Modular Pump 🌊', title_zh: 'Modular Pump 🌊',
        description_en: 'Modular peristaltic pump, available in different flow rates (ml/min), for dosing a corrective chemical solution and expanding your system: Modular 🧩 has 3 USB-A ports, Premium 💎 has 1 USB-A port.\n\n' +
        'When connected to EdulcoWater Modular 🧩, the pump can also power the controller, so it does not need a separate power adapter. This does not apply to Premium.\n\n' +
        '⚡ Power supply\nExternal power adapter included.\n\n🛠️ Installation\nWall mounting.',
        description_it: 'Pompa peristaltica modulare, disponibile in differenti portate (ml/min), per dosare una soluzione chimica riequilibrante ed espandere il tuo sistema: Modular 🧩 dispone di 3 porte USB-A, Premium 💎 di 1 porta USB-A.\n\n' +
        'Collegata a EdulcoWater Modular 🧩, la pompa può alimentare anche il controller, che non necessita quindi di un alimentatore separato. Questa funzione non si applica a Premium.\n\n' +
        '⚡ Alimentazione\nAlimentatore esterno fornito.\n\n🛠️ Montaggio\nA parete.',
        description_esp: 'Bomba peristáltica modular, disponible con diferentes caudales (ml/min), para dosificar una solución química correctora y ampliar tu sistema: Modular 🧩 dispone de 3 puertos USB-A y Premium 💎 de 1 puerto USB-A.\n\n' +
        'Conectada a EdulcoWater Modular 🧩, la bomba también puede alimentar el controlador, que no necesita un adaptador de corriente independiente. Esta función no se aplica a Premium.\n\n' +
        '⚡ Alimentación\nAdaptador de corriente externo incluido.\n\n🛠️ Montaje\nEn pared.',
        description_de: 'Modulare Schlauchpumpe, erhältlich mit verschiedenen Fördermengen (ml/min), zur Dosierung einer chemischen Korrekturlösung und Erweiterung deines Systems: Modular 🧩 verfügt über 3 USB-A-Anschlüsse, Premium 💎 über 1 USB-A-Anschluss.\n\n' +
        'Angeschlossen an EdulcoWater Modular 🧩 kann die Pumpe auch den Controller mit Strom versorgen, sodass dieser kein separates Netzteil benötigt. Für Premium gilt dies nicht.\n\n' +
        '⚡ Stromversorgung\nExternes Netzteil im Lieferumfang enthalten.\n\n🛠️ Montage\nAn der Wand.',
        description_fr: 'Pompe péristaltique modulaire, disponible en différents débits (ml/min), pour doser une solution chimique corrective et étendre votre système : Modular 🧩 dispose de 3 ports USB-A, Premium 💎 de 1 port USB-A.\n\n' +
        'Connectée à EdulcoWater Modular 🧩, la pompe peut aussi alimenter le contrôleur, qui ne nécessite donc pas d’adaptateur secteur séparé. Cette fonction ne s’applique pas à Premium.\n\n' +
        '⚡ Alimentation\nAdaptateur secteur externe fourni.\n\n🛠️ Installation\nMontage mural.',
        description_pt: 'Bomba peristáltica modular, disponível com diferentes caudais (ml/min), para dosear uma solução química corretiva e expandir o seu sistema: Modular 🧩 dispõe de 3 portas USB-A e Premium 💎 de 1 porta USB-A.\n\n' +
        'Ligada ao EdulcoWater Modular 🧩, a bomba também pode alimentar o controlador, que não necessita de um adaptador de corrente separado. Esta função não se aplica ao Premium.\n\n' +
        '⚡ Alimentação\nAdaptador de corrente externo incluído.\n\n🛠️ Montagem\nNa parede.',
        description_zh: '模块化蠕动泵，提供不同流量（ml/min）型号，用于投加调节用化学溶液并扩展系统：Modular 🧩 配备 3 个 USB-A 端口，Premium 💎 配备 1 个 USB-A 端口。\n\n' +
        '连接到 EdulcoWater Modular 🧩 时，泵也可为控制器供电，因此控制器无需单独的电源适配器。此功能不适用于 Premium。\n\n' +
        '⚡ 电源\n随附外部电源适配器。\n\n🛠️ 安装\n壁挂安装。',
        description: 'Modular peristaltic pump, available in different flow rates (ml/min), for dosing a corrective chemical solution and expanding your system: Modular 🧩 has 3 USB-A ports, Premium 💎 has 1 USB-A port.\n\n' +
        'When connected to EdulcoWater Modular 🧩, the pump can also power the controller, so it does not need a separate power adapter. This does not apply to Premium.\n\n' +
        '⚡ Power supply\nExternal power adapter included.\n\n🛠️ Installation\nWall mounting.',
        options: ['Modular Pump 60', 'Modular Pump 180', 'Modular Pump 500']
    },
    probe_ec_jack: {
        ...ecProbeConfiguration,
        options: ['EC Probe DCJack']
    },
    probe_ec_tb: {
        ...ecProbeConfiguration,
        options: ['EC Probe TB']
    },
    probe_ph_orp: {
        title: 'pH 💧 and ORP ⚗️ probes',
        title_en: 'pH 💧 and ORP ⚗️ probes', title_it: 'Sonde pH 💧 e ORP ⚗️', title_esp: 'Sondas de pH 💧 y ORP ⚗️', title_de: 'pH- 💧 und ORP-Sonden ⚗️', title_fr: 'Sondes pH 💧 et ORP ⚗️', title_pt: 'Sondas de pH 💧 e ORP ⚗️', title_zh: 'pH 💧 和 ORP ⚗️ 探头',
        description_en: '🔬 Monitor water quality by measuring acidity (pH) or oxidation-reduction potential (ORP).\n\n🔌 Both have a BNC connector. Discover the available probes below.',
        description_it: '🔬 Monitora la qualità dell’acqua leggendo l’acidità (pH) o il potenziale di ossidoriduzione (ORP).\n\n🔌 Entrambe sono dotate di connettore BNC. Scopri qui sotto le sonde disponibili.',
        description_esp: '🔬 Monitoriza la calidad del agua midiendo la acidez (pH) o el potencial de oxidación-reducción (ORP).\n\n🔌 Ambas disponen de conector BNC. Descubre las sondas disponibles a continuación.',
        description_de: '🔬 Überwache die Wasserqualität durch Messung des Säuregrads (pH) oder des Redoxpotenzials (ORP).\n\n🔌 Beide sind mit einem BNC-Anschluss ausgestattet. Entdecke unten die verfügbaren Sonden.',
        description_fr: '🔬 Surveillez la qualité de l’eau en mesurant l’acidité (pH) ou le potentiel d’oxydoréduction (ORP).\n\n🔌 Toutes deux sont équipées d’un connecteur BNC. Découvrez les sondes disponibles ci-dessous.',
        description_pt: '🔬 Monitorize a qualidade da água medindo a acidez (pH) ou o potencial de oxidação-redução (ORP).\n\n🔌 Ambas possuem um conector BNC. Descubra abaixo as sondas disponíveis.',
        description_zh: '🔬 通过测量酸度（pH）或氧化还原电位（ORP）来监测水质。\n\n🔌 两种探头均配有 BNC 接头。请在下方查看可选探头。',
        description: '🔬 Monitor water quality by measuring acidity (pH) or oxidation-reduction potential (ORP).\n\n🔌 Both have a BNC connector. Discover the available probes below.',
        descriptionHighlights: ['pH', 'ORP'],
        options: ['pH Probe', 'ORP Probe']
    },
    probe_temp_analog_jack: {
        ...analogTemperatureProbeConfiguration,
        options: ['NTC DCJack', 'NTC HT DCJack']
    },
    probe_temp_analog_tb: {
        ...analogTemperatureProbeConfiguration,
        options: ['NTC TB', 'NTC HT TB']
    },
    probe_temp_digital_jack: {
        ...digitalTemperatureProbeConfiguration,
        options: ['Temp DS18 DCJack']
    },
    probe_temp_digital_tb: {
        ...digitalTemperatureProbeConfiguration,
        options: ['Temp DS18 TB']
    },
    probe_humidity: {
        ...humidityProbeConfiguration,
        options: ['Hum TB']
    },
    probe_humidity_jack: {
        ...humidityProbeConfiguration,
        options: ['Hum DCJack']
    }
};

window.productCatalog = products;
window.configuratorComponents = configuratorComponents;

// Loads product data into the product cards after prices are available.
const loadProductCards = () => {
    const images = [];
    document.querySelectorAll('.product-card').forEach((productCard) => {
        const productName = productCard.querySelector('.add-to-cart').dataset.product;
        const product = products[productName];

        if (!product) return;

        const language = localStorage.getItem('edulco_language') || 'EN';
        productCard.querySelector('.product-name').textContent = product[`title_${language.toLowerCase()}`] || product.title || productName;
        const shortDescription = productCard.querySelector('.product-short-description');
        if (!shortDescription.classList.contains('product-description-preview')) {
            shortDescription.textContent = product[`shortDescription_${language.toLowerCase()}`] || product.shortDescription;
        }

        const price = window.EDULCO_PRICES?.get(productName);
        productCard.querySelector('.product-price').textContent = price == null
            ? '—'
            : `€ ${price.toFixed(2).replace('.', ',')}`;

        const image = document.createElement('img');
        image.alt = productName;
        image.classList.add('is-zoomable');
        image.addEventListener('click', () => openImageLightbox(image.src, image.alt));

        productCard.querySelector('.product-visual').replaceChildren(image);
        images.push({ image, src: `../assets/products/${product.cardImage}` });
    });

    images.forEach(({ image }) => {
        const bounds = image.getBoundingClientRect();
        const visible = bounds.bottom > 0 && bounds.top < window.innerHeight
            && bounds.right > 0 && bounds.left < window.innerWidth;
        image.loading = visible ? 'eager' : 'lazy';
    });
    images.forEach(({ image, src }) => {
        image.src = src;
    });
};

// Create and add the product details popup to the page.
const productModal = document.createElement('div');
productModal.className = 'product-modal';
productModal.innerHTML = `
    <div class="product-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <button class="product-modal-close" type="button" aria-label="Close product details">×</button>
        <h2 id="product-modal-title"></h2>
        <p class="product-modal-description"></p>
        <div class="product-modal-content">
            <div class="product-modal-layout">
                <dl class="product-modal-spec-table"></dl>
                <div class="product-modal-gallery">
                    <img src="" alt="" hidden>
                    <img src="" alt="" hidden>
                </div>
            </div>
        </div>
    </div>
`;
document.body.append(productModal);

// Create and add the fullscreen image lightbox to the page.
const imageLightbox = document.createElement('div');
imageLightbox.className = 'image-lightbox';
imageLightbox.innerHTML = `
    <button class="image-lightbox-close" type="button" aria-label="Close image">×</button>
    <img src="" alt="">
`;
document.body.append(imageLightbox);

const openImageLightbox = (src, alt) => {
    if (!src) return;
    imageLightbox.querySelector('img').src = src;
    imageLightbox.querySelector('img').alt = alt || '';
    imageLightbox.classList.add('is-open');
};

const closeImageLightbox = () => {
    imageLightbox.classList.remove('is-open');
};

imageLightbox.querySelector('.image-lightbox-close').addEventListener('click', closeImageLightbox);
imageLightbox.addEventListener('click', (event) => {
    if (event.target === imageLightbox) closeImageLightbox();
});
window.openImageLightbox = openImageLightbox;

// Populate the product specification table from products[productName].specs
const renderProductSpecs = (product) => {
    const specTable = productModal.querySelector('.product-modal-spec-table');
    specTable.innerHTML = '';
    Object.entries(product.specs).forEach(([specKey, [label, value]]) => {
        if (product.manual && specKey.toLowerCase() === 'manual') return;
        const row = document.createElement('div');
        row.innerHTML = `
            <dt>${label}</dt>
            <dd>${value}</dd>
        `;
        specTable.append(row);
    });
    if (product.manual) {
        const manualRow = document.createElement('div');
        manualRow.innerHTML = `
            <dt>Manual 📖</dt>
            <dd>
                <a href="${product.manual}"
                   target="_blank"
                   rel="noopener noreferrer">
                    View manual ↗
                </a>
            </dd>
        `;
        specTable.append(manualRow);
    }
};


const openProductDetails = (productName) => {
    const product = products[productName];
    if (!product) return;

    productModal.querySelector('.product-modal-dialog').classList.add('product-modal-dialog--detailed');
    const galleryImages = productModal.querySelectorAll('.product-modal-gallery img');
    const language = localStorage.getItem('edulco_language') || 'EN';
    productModal.querySelector('#product-modal-title').textContent = product[`title_${language.toLowerCase()}`] || product.title || productName;
    const localizedDescription = product[`description_${language.toLowerCase()}`] || product.description;
    productModal.querySelector('.product-modal-description').textContent = localizedDescription || 'Product details coming soon.';
    renderProductSpecs(product);

    galleryImages.forEach((galleryImage, index) => {
        const detailImage = product.detailImages[index];
        galleryImage.src = detailImage || '';
        galleryImage.alt = detailImage ? `${productName} detail ${index + 1}` : '';
        galleryImage.hidden = !detailImage;
        galleryImage.onclick = () => openImageLightbox(galleryImage.src, galleryImage.alt);
    });

    productModal.classList.add('is-open');
};

window.openProductDetails = openProductDetails;

document.querySelectorAll('.discover-link').forEach((discoverLink) => {
    discoverLink.addEventListener('click', (event) => {
        event.preventDefault();
        const productName = discoverLink.closest('.product-card').querySelector('.add-to-cart').dataset.product;
        openProductDetails(productName);
    });
});

// popup closure function
const closeProductModal = () => {
    productModal.classList.remove('is-open');
};

// popup population function
productModal.querySelector('.product-modal-close').addEventListener('click', closeProductModal);
productModal.addEventListener('click', (event) => {
    if (event.target === productModal) closeProductModal();
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeImageLightbox();
        closeProductModal();
    }
});

// Render cards from the product data.
loadProductCards();
if (document.querySelector('.product-card')) {
    window.EDULCO_PRICES.subscribe(() => {
        document.querySelectorAll('.product-card').forEach((card) => {
            const name = card.querySelector('.add-to-cart').dataset.product;
            const price = window.EDULCO_PRICES.get(name);
            card.querySelector('.product-price').textContent = price === null
                ? '—'
                : `€ ${price.toFixed(2).replace('.', ',')}`;
        });
    });
}
