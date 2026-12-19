// Technical specifications displayed in the products popup
const products = {
    'Industrial': {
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
        cardImage: 'industrial.jpg',
        price: 55,
        detailImages: [ '../assets/products/industrial-detail-1.png', '../assets/products/industrial-detail-2.png'],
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
        cardImage: 'premium.jpg',
        price: 80,
        detailImages: [ '../assets/products/premium-detail-1.jpg', '../assets/products/premium-detail-2.jpg'],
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
        cardImage: 'modular-controller.jpg',
        price: 60,
        detailImages: [ '../assets/products/modular-controller-detail-1.jpg', '../assets/products/modular-controller-detail-2.png'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC (power adapter included)'],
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
        cardImage: 'modular-plug.png',
        price: 40,
        detailImages: [ '../assets/products/modular-plug-detail-1.jpg', '../assets/products/modular-plug-detail-2.jpg'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '230V AC'],
            'Inputs': ['Inputs 🔌', 'Drive 5V DC USB-A'],
            'Outputs': ['Outputs 🌊', 'Power Plug 250Vac 3A'],
            'Mounting': ['Mounting 🛠️', 'Power Plug'],
            'Dimensions': ['Dimensions 📐', '66 × 93 × 93 mm'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Modular Pump 60': {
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
        cardImage: 'modular-pump60.png',
        price: 45,
        detailImages: [ '../assets/products/modular-pump60-detail-1.jpg', '../assets/products/modular-pump60-detail-2.jpg'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC'],
            'Inputs': ['Inputs 🔌', 'Drive 5V DC USB-A'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 60 ml/min'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '66 × 9 × 116 mm'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Modular Pump 180': {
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
        cardImage: 'modular-pump180.jpg',
        price: 55,
        detailImages: [ '../assets/products/modular-pump180-detail-1.jpg', '../assets/products/modular-pump180-detail-2.jpg'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC'],
            'Inputs': ['Inputs 🔌', 'Drive 5V DC USB-A'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 180 ml/min'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '85 × 90 × 100 mm'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Modular Pump 500': {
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
        cardImage: 'modular-pump500.jpg',
        price: 75,
        detailImages: [ '../assets/products/modular-pump500-detail-1.jpg', '../assets/products/modular-pump500-detail-2.jpg'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '12V DC'],
            'Inputs': ['Inputs 🔌', 'Drive 5V DC USB-A'],
            'Outputs': ['Outputs 🌊', 'Peristaltic Pump 500 ml/min'],
            'Mounting': ['Mounting 🛠️', 'Wall mounting'],
            'Dimensions': ['Dimensions 📐', '10 × 120 × 125 mm'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'Smart Plug': {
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
        cardImage: 'smart-plug.jpg',
        price: 57,
        detailImages: [ '../assets/products/smart-plug-detail-1.jpg', '../assets/products/smart-plug-detail-2.jpg'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_MODULAR.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '230V AC'],
            'Outputs': ['Outputs 🌊', 'Power Plug 250Vac 3A'],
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
        cardImage: 'smart-pump-60.jpg',
        price: 60,
        detailImages: [ '../assets/products/smart-pump-60-detail-1.jpg', '../assets/products/smart-pump-60-detail-2.jpg'],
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
        cardImage: 'smart-pump-180.jpg',
        price: 65,
        detailImages: [ '../assets/products/smart-pump-180-detail-1.jpg', '../assets/products/smart-pump-180-detail-2.jpg'],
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
        cardImage: 'smart-pump-500.jpg',
        price: 75,
        detailImages: [ '../assets/products/smart-pump-500-detail-1.jpg', '../assets/products/smart-pump-500-detail-2.jpg'],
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
        shortDescription: '💧 pH / ⚗️ ORP · ⚡ EC · 💎 TDS · 🧂 Salinity · 2× 🌡️ Temperature ·  📡 Wi-Fi',
        shortDescription_en: 'pH / ORP · EC · TDS · Salinity · 2× Temperature · Arduino Access · Wi-Fi',
        shortDescription_it: 'pH / ORP · EC · TDS · Salinità · 2× Temperatura · Accesso Arduino · Wi-Fi',
        shortDescription_esp: 'pH / ORP · EC · TDS · Salinidad · 2× Temperatura · Acceso Arduino · Wi-Fi',
        shortDescription_de: 'pH / ORP · EC · TDS · Salzgehalt · 2× Temperatur · Arduino-Zugriff · Wi-Fi',
        shortDescription_fr: 'pH / ORP · EC · TDS · Salinité · 2× Température · Accès Arduino · Wi-Fi',
        shortDescription_pt: 'pH / ORP · EC · TDS · Salinidade · 2× Temperatura · Acesso Arduino · Wi-Fi',
        shortDescription_zh: 'pH / ORP · EC · TDS · 盐度 · 2× 温度 · Arduino 接口 · Wi-Fi',
        description: 'A smart Wi-Fi sensor module without relays or electrical contacts, designed to monitor pH, ORP, electrical conductivity (EC, with TDS and salinity readings), digital temperature (0–80°C), and analog temperature (0–150°C). It provides live water quality data through Arduino access, Wi-Fi, and integration with Smart Home or automation systems.',
        description_en: 'A smart Wi-Fi sensor module without relays or electrical contacts, designed to monitor pH, ORP, electrical conductivity (EC, with TDS and salinity readings), digital temperature (0–80°C), and analog temperature (0–150°C). It provides live water quality data through Arduino access, Wi-Fi, and integration with Smart Home or automation systems.',
        description_it: 'Un modulo sensore Wi-Fi intelligente senza relè né contatti elettrici, progettato per monitorare pH, ORP, conducibilità elettrica (EC, con valori di TDS e salinità), temperatura digitale (0–80°C) e temperatura analogica (0–150°C). Fornisce dati aggiornati sulla qualità dell’acqua tramite accesso Arduino, Wi-Fi e integrazione con sistemi Smart Home o di automazione.',
        description_esp: 'Un módulo sensor Wi-Fi inteligente sin relés ni contactos eléctricos, diseñado para monitorizar pH, ORP, conductividad eléctrica (EC, con valores de TDS y salinidad), temperatura digital (0–80°C) y temperatura analógica (0–150°C). Proporciona datos actualizados sobre la calidad del agua mediante acceso Arduino, Wi-Fi e integración con sistemas Smart Home o de automatización.',
        description_de: 'Ein intelligentes WLAN-Sensormodul ohne Relais oder elektrische Kontakte zur Überwachung von pH, ORP, elektrischer Leitfähigkeit (EC mit TDS- und Salzgehaltswerten), digitaler Temperatur (0–80°C) und analoger Temperatur (0–150°C). Es liefert aktuelle Wasserqualitätsdaten über Arduino-Zugriff und WLAN und lässt sich in Smart-Home- und Automatisierungssysteme integrieren.',
        description_fr: 'Un module capteur Wi-Fi intelligent sans relais ni contacts électriques, conçu pour surveiller le pH, l’ORP, la conductivité électrique (EC, avec valeurs de TDS et de salinité), la température numérique (0–80°C) et la température analogique (0–150°C). Il fournit des données actualisées sur la qualité de l’eau via Arduino, Wi-Fi et l’intégration à des systèmes Smart Home ou d’automatisation.',
        description_pt: 'Módulo sensor Wi-Fi inteligente sem relés nem contactos elétricos, concebido para monitorizar pH, ORP, condutividade elétrica (EC, com valores de TDS e salinidade), temperatura digital (0–80°C) e temperatura analógica (0–150°C). Fornece dados atualizados sobre a qualidade da água através de acesso Arduino, Wi-Fi e integração com sistemas Smart Home ou de automação.',
        description_zh: '智能 Wi-Fi 传感器模块，不带继电器或电气触点，可监测 pH、ORP、电导率（EC，含 TDS 和盐度读数）、数字温度（0–80°C）和模拟温度（0–150°C）。通过 Arduino 接口和 Wi-Fi 提供实时水质数据，并可集成到智能家居或自动化系统中。',
        cardImage: 'smart-sens.jpg',
        price: 40,
        detailImages: [ '../assets/products/smart-sens-detail-1.jpg', '../assets/products/smart-sens-detail-2.jpg'],
        manual: 'https://github.com/fabianodaq/EdulcoWaterDocs/blob/main/Manuals/EDULCOWATER_SMART_SENS.pdf',
        specs: {
            'Power supply': ['Power supply ⚡', '5V DC'],
            'pH': ['pH 💧', '0.01 – 14.00'],
            'ORP': ['ORP ⚗️', '-1800 – +1800 mV'],
            'EC': ['EC ⚡', '10 – 20,000 µS/cm'],
            'TDS': ['TDS 💎', '6 – 12,800 ppm'],
            'Salinity': ['Salinity 🧂', '6 – 11,000 ppm'],
            'Temperature 1': ['Temperature 1 🌡️', 'digital 0-80°C'],
            'Temperature 2': ['Temperature 2 🌡️', 'analog 0-150°C'],
            'Control type': ['Control Type ⚙️', 'ON-OFF with Hysteresis, logic Positive/negative, Timer associated'],
            'Mounting': ['Mounting 🛠️', 'Power Plug'],
            'Dimensions': ['Dimensions 📐', '90 × 65 × 40 mm'],
            'Connectivity': ['Connectivity 📡', 'WiFi in 🔗Access Point (No Router) and in 🌐 Station (with router)'],
            'Smart functions': ['Smart Functions 🌐', '🏠 Home Assistant, 🏭 PLC / SCADA, HTTP Commands'],
            'Advanced Functions': ['Advanced Functions ⚙️', '🛡️ Sentinel, 📊 Reporter, 📧 Email Notification, 🤖 Copilot'],
            'Manual': ['Manual 📖', 'View Manual']
        }
    },

    'pH Probe': {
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
        cardImage: 'probe-ph.png',
        price: 15,
        detailImages: [ '../assets/products/probe-ph-detail-1.png', '../assets/products/probe-ph-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'BNC'],
            'Range': ['Range 🌡️', '0-14.00 pH'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '5-75 ℃'],
        }
    },

    'ORP Probe': { 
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
        cardImage: 'probe-orp.png',
        price: 25,
        detailImages: [ '../assets/products/probe-orp-detail-1.png', '../assets/products/probe-orp-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'BNC'],
            'Range': ['Range 🌡️', '-2000 ~ 2000 mv'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '5-75 ℃'],
        }
    },

    'EC Probe DCJack': {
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
        cardImage: 'probe-ec-DC.png',
        price: 20,
        detailImages: [ '../assets/products/probe-ec-DC-detail-1.png', '../assets/products/probe-ec-DC-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6 mm'],
            'Range': ['Range 🌡️', '10-20000uS/cm'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'Temperature 0-50°C, 10K B =3950 1% precision, pressure 0-0.5MPA costant K =0.05'],
        }
    },

    'EC Probe TB': {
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
        cardImage: 'probe-ec-TB.png',
        price: 20,
        detailImages: [ '../assets/products/probe-ec-TB-detail-1.png', '../assets/products/probe-ec-TB-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range 🌡️', '10-20000uS/cm'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'NTC DCJack': {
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
        cardImage: 'probe-ntc-DC.png',
        price: 10,
        detailImages: [ '../assets/products/probe-ntc-DC-detail-1.png', '../assets/products/probe-ntc-DC-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6 mm'],
            'Range': ['Range 🌡️', '-55 ~ +85'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'NTC TB': {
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
        cardImage: 'probe-ntc-TB.png',
        price: 10,
        detailImages: [ '../assets/products/probe-ntc-TB-detail-1.png', '../assets/products/probe-ntc-TB-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range 🌡️', '-55 ~ +85'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'NTC HT TB': {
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
        cardImage: 'probe-ntc-ht-TB.png',
        price: 10,
        detailImages: [ '../assets/products/probe-ntc-ht-TB-detail-1.png', '../assets/products/probe-ntc-ht-TB-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range 🌡️', '-55 to 180 ℃'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'NTC HT DCJack': {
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
        cardImage: 'probe-ntc-ht-DC.png',
        price: 10,
        detailImages: [ '../assets/products/probe-ntc-ht-DC-detail-1.png', '../assets/products/probe-ntc-ht-DC-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6mm'],
            'Range': ['Range 🌡️', '-55 to 180 ℃'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', '10K B =3950 1% precision'],
        }
    },

    'Temp DS18 DCJack': {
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
        cardImage: 'probe-ds18-DC.png',
        price: 10,
        detailImages: [ '../assets/products/probe-ds18-DC-detail-1.png', '../assets/products/probe-ds18-DC-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6 mm'],
            'Range': ['Range 🌡️', '-55 ~ +85'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'DS18B20 1-Wire Digital Temperature Sensor'],
        }
    },

    'Temp DS18 TB': {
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
        cardImage: 'probe-ds18-TB.png',
        price: 10,
        detailImages: [ '../assets/products/probe-ds18-TB-detail-1.png', '../assets/products/probe-ds18-TB-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'Terminal Block'],
            'Range': ['Range 🌡️', '-55 ~ +85'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'DS18B20 1-Wire Digital Temperature Sensor'],
        }
    },

    'Hum DCJack': {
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
        cardImage: 'probe-hum-DC.png',
        price: 10,
        detailImages: [ '../assets/products/probe-hum-DC-detail-1.png', '../assets/products/probe-hum-DC-detail-2.png'],
        manual: null,
        specs: {
            'Connector': ['Connector 🔌', 'DC Jack 3.6 mm'],
            'Range': ['Range ☁️', '0.0% ~ 99.0%'],
            'CableLength': ['Cable Length 📏', '1 m'],
            'Rating': ['Electrical Rating ⚡', 'DHT11 1-Wire Digital Humidity Sensor'],
        }
    },

    'Hum TB': {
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
        cardImage: 'probe-hum-TB.png',
        price: 10,
        detailImages: [ '../assets/products/probe-hum-TB-detail-1.png', '../assets/products/probe-hum-TB-detail-2.png'],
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
    title: 'Digital humidity probe',
    title_it: 'Sonda digitale di umidità',
    description_en: 'Digital humidity probe for measuring air humidity. Install the sensor in the air, above the water.',
    description_it: 'Sonda digitale per misurare l’umidità dell’aria. Installare il sensore in aria, sopra l’acqua.'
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
        title: 'Direct connection (Access point)',
        title_en: 'Direct connection (Access point)', title_it: 'Connessione diretta (Access point)', title_esp: 'Conexión directa (punto de acceso)', title_de: 'Direktverbindung (Access Point)', title_fr: 'Connexion directe (point d’accès)', title_zh: '直接连接（接入点）',
        description_en: 'Device is accessible directly via its own Wi-Fi network.', description_it: 'Il dispositivo è accessibile direttamente tramite la propria rete Wi-Fi.', description_esp: 'El dispositivo es accesible directamente mediante su propia red Wi-Fi.', description_de: 'Das Gerät ist direkt über sein eigenes Wi-Fi-Netzwerk erreichbar.', description_fr: 'L’appareil est accessible directement via son propre réseau Wi-Fi.', description_zh: '设备可通过自己的 Wi-Fi 网络直接访问。',
    description: 'Device is accessible directly via its own Wi-Fi network. ' +
        'No Internet needed, simple access with your Phone or Laptop. ' +
        'Wi-Fi credentials, access IP address can be modified by the user.',
    options: []
    },
    connectivity_remote: {
        title: 'Remote connection (All over the World)',
        title_en: 'Remote connection (All over the World)', title_it: 'Connessione remota (da tutto il mondo)', title_esp: 'Conexión remota (desde cualquier lugar)', title_de: 'Fernverbindung (weltweit)', title_fr: 'Connexion à distance (partout dans le monde)', title_zh: '远程连接（全球）',
        description_en: 'Access and control the device remotely from anywhere in the world.', description_it: 'Accedi e controlla il dispositivo da remoto ovunque nel mondo.', description_esp: 'Accede y controla el dispositivo a distancia desde cualquier lugar del mundo.', description_de: 'Greife weltweit auf das Gerät zu und steuere es aus der Ferne.', description_fr: 'Accédez et contrôlez l’appareil à distance depuis n’importe où dans le monde.', description_zh: '可从世界任何地方远程访问和控制设备。',
        description: 'By configuring Port Forwarding on your router, you can access and control the device remotely from anywhere in the world. ' +
        'No dedicated app required — simply connect through a standard web browser by using your global static IP address.',
        options: []
    },
    connectivity_station: {
        title: 'Network connection (Domestic Router)',
        title_en: 'Network connection (Domestic Router)', title_it: 'Connessione di rete (router domestico)', title_esp: 'Conexión de red (router doméstico)', title_de: 'Netzwerkverbindung (Heimrouter)', title_fr: 'Connexion réseau (routeur domestique)', title_zh: '网络连接（家用路由器）',
        description_en: 'Device connects to your existing Wi-Fi network for local access and home automation.', description_it: 'Il dispositivo si collega alla rete Wi-Fi esistente per l’accesso locale e la domotica.', description_esp: 'El dispositivo se conecta a tu red Wi-Fi para acceso local y domótica.', description_de: 'Das Gerät verbindet sich mit deinem Wi-Fi-Netzwerk für lokalen Zugriff und Hausautomation.', description_fr: 'L’appareil se connecte à votre réseau Wi-Fi pour l’accès local et la domotique.', description_zh: '设备连接到现有 Wi-Fi 网络，用于本地访问和家庭自动化。',
        description: 'Device connects to your existing Wi-Fi network. ' +
        'Access and control it from any Phone or Laptop on the same network. ' +
        'Network credentials and connection settings can be configured by the user.' +
        ' System supports also http protocol therefore is easily interfacable with Home Automation systems like Home Assistant.',
        options: []
    },
    connectivity_sps: {
        title: 'PLC Connectivity (e-PROFIBUS)',
        title_en: 'PLC Connectivity (e-PROFIBUS)', title_it: 'Connettività PLC (e-PROFIBUS)', title_esp: 'Conectividad PLC (e-PROFIBUS)', title_de: 'SPS-Konnektivität (e-PROFIBUS)', title_fr: 'Connectivité API (e-PROFIBUS)', title_zh: 'PLC 连接（e-PROFIBUS）',
        description_en: 'Integrate EdulcoWater with PLC and industrial automation systems through PROFIBUS communication. ' +
            'Monitor process values, exchange operating data and integrate water control directly into your automation system. ' +
            'For configuration and integration details, refer to the PLC Functions section of the Instruction Manual.',
        description_it: 'Integra EdulcoWater con sistemi PLC e sistemi di automazione industriale tramite comunicazione PROFIBUS. ' +
            'Monitora i valori di processo, scambia i dati operativi e integra il controllo dell’acqua direttamente nel tuo sistema di automazione. ' +
            'Per i dettagli sulla configurazione e sull’integrazione, consulta la sezione Funzioni PLC del manuale di istruzioni.',
        description_esp: 'Integra EdulcoWater con sistemas PLC y sistemas de automatización industrial mediante comunicación PROFIBUS. ' +
            'Monitoriza los valores del proceso, intercambia datos operativos e integra el control del agua directamente en tu sistema de automatización. ' +
            'Para obtener información sobre la configuración y la integración, consulta la sección Funciones PLC del manual de instrucciones.',
        description_de: 'Integriere EdulcoWater über PROFIBUS-Kommunikation in SPS- und industrielle Automatisierungssysteme. ' +
            'Überwache Prozesswerte, tausche Betriebsdaten aus und integriere die Wassersteuerung direkt in dein Automatisierungssystem. ' +
            'Einzelheiten zur Konfiguration und Integration findest du im Abschnitt SPS-Funktionen der Bedienungsanleitung.',
        description_fr: 'Intégrez EdulcoWater aux systèmes API et aux systèmes d’automatisation industrielle via la communication PROFIBUS. ' +
            'Surveillez les valeurs de processus, échangez les données de fonctionnement et intégrez directement le contrôle de l’eau à votre système d’automatisation. ' +
            'Pour les détails de configuration et d’intégration, consultez la section Fonctions API du manuel d’instructions.',
        description_zh: '通过 PROFIBUS 通信将 EdulcoWater 集成到 PLC 和工业自动化系统中，监控过程数据并直接集成水处理控制。',
        description: 'Integrate EdulcoWater with PLC and industrial automation systems through PROFIBUS communication. ' +
            'Monitor process values, exchange operating data and integrate water control directly into your automation system. ' +
            'For configuration and integration details, refer to the PLC Functions section of the Instruction Manual.',
        options: []
    },
    control_unit_industrial: {
        title: 'DIN Rail Industrial Controller',
        title_en: 'DIN Rail Industrial Controller', title_it: 'Controller industriale su guida DIN', title_esp: 'Controlador industrial para carril DIN', title_de: 'Industriecontroller für DIN-Schiene', title_fr: 'Contrôleur industriel sur rail DIN', title_zh: 'DIN 导轨工业控制器',
        description_en: 'DIN rail controller with display, relay outputs, configurable hysteresis, timers, Wi-Fi and advanced functions.', description_it: 'Controller su guida DIN con display, uscite relè, isteresi configurabile, timer, Wi-Fi e funzioni avanzate.', description_esp: 'Controlador para carril DIN con pantalla, relés, histéresis configurable, temporizadores, Wi-Fi y funciones avanzadas.', description_de: 'DIN-Schienen-Controller mit Display, Relaisausgängen, Hysterese, Timern, Wi-Fi und erweiterten Funktionen.', description_fr: 'Contrôleur sur rail DIN avec écran, sorties relais, hystérésis configurable, minuteries, Wi-Fi et fonctions avancées.', description_zh: 'DIN 导轨控制器，配备显示屏、继电器输出、可配置滞回、定时器、Wi-Fi 和高级功能。',
        description: 'DIN rail controller designed for electrical panel installation, featuring an integrated display and 3 relay outputs assignable to 4 independent internal control channels. ' +
        'Each channel supports configurable hysteresis logic and timer-based operation for precise control of load activation over time. ' +
        'Built-in Wi-Fi and web server provide direct, local network or remote access via router Port Forwarding, with integrated AI features such as Copilot and additional advanced functions. See product details for more information.',
        options: ['Industrial']
    },
    control_unit_modular: {
        title: 'Modular Controller',
        title_en: 'Modular Controller', title_it: 'Controller modulare', title_esp: 'Controlador modular', title_de: 'Modularer Controller', title_fr: 'Contrôleur modulaire', title_zh: '模块化控制器',
        description_en: 'Expandable controller for flexible, portable or wall-mounted water monitoring and control systems.', description_it: 'Controller espandibile per sistemi flessibili, portatili o a parete di monitoraggio e controllo dell’acqua.', description_esp: 'Controlador ampliable para sistemas flexibles, portátiles o murales de control y monitorización del agua.', description_de: 'Erweiterbarer Controller für flexible, mobile oder wandmontierte Wasserüberwachungs- und Steuerungssysteme.', description_fr: 'Contrôleur extensible pour systèmes flexibles, portables ou muraux de surveillance et contrôle de l’eau.', description_zh: '可扩展控制器，适用于灵活、便携式或壁挂式水质监测和控制系统。',
        description: 'Expandable controller designed for wall-mounted or portable use. Powered via USB, it can also operate from a standard power bank, making it suitable for flexible and mobile installations. ' +
        'It can be used as a standalone monitoring unit or expanded into a complete control system by connecting Modular Pumps and Modular Plugs. ' +
        'Built-in Wi-Fi and web server provide direct, local network or remote access via router Port Forwarding, with configurable control logic, timers, integrated AI features such as Copilot, and additional advanced functions. See product details for more information.',
        options: ['Modular']
    },
    control_unit_premium: {
        title: 'Compact Premium Controller',
        title_en: 'Compact Premium Controller', title_it: 'Controller Premium compatto', title_esp: 'Controlador Premium compacto', title_de: 'Kompakter Premium-Controller', title_fr: 'Contrôleur Premium compact', title_zh: '紧凑型 Premium 控制器',
        description_en: 'Elegant wall-mounted controller with two integrated 60 ml/min dosing pumps and USB expansion.', description_it: 'Elegante controller da parete con due pompe dosatrici integrate da 60 ml/min ed espansione USB.', description_esp: 'Elegante controlador mural con dos bombas dosificadoras integradas de 60 ml/min y expansión USB.', description_de: 'Eleganter Wandcontroller mit zwei integrierten 60-ml/min-Dosierpumpen und USB-Erweiterung.', description_fr: 'Élégant contrôleur mural avec deux pompes doseuses intégrées de 60 ml/min et extension USB.', description_zh: '优雅的壁挂式控制器，配备两台内置 60 ml/min 加药泵和 USB 扩展接口。',
        description: 'Compact all-in-one controller designed as an elegant wall-mounted solution, featuring two integrated 60 ml/min dosing pumps for a clean and practical installation. ' +
        'It can operate as a complete monitoring and control system and includes a USB expansion port for additional Modular Pumps or Modular Plugs. ' +
        'Built-in Wi-Fi and web server provide direct, local network or remote access via router Port Forwarding, with configurable control logic, timers, integrated AI features such as Copilot, and additional advanced functions. See product details for more information.',
        options: ['Premium']
    },
    smart_plug: {
        title: 'Smart Plug',
        title_en: 'Smart Plug', title_it: 'Smart Plug', title_esp: 'Smart Plug', title_de: 'Smart Plug', title_fr: 'Smart Plug', title_zh: 'Smart Plug',
        description_en: 'Compact Wi-Fi plug for pH, ORP, EC (with TDS and salinity readings), or analog temperature monitoring and control.', description_it: 'Presa Wi-Fi compatta per il monitoraggio e il controllo di pH, ORP, EC (con valori di TDS e salinità) o temperatura analogica.', description_esp: 'Enchufe Wi-Fi compacto para monitorizar y controlar pH, ORP, EC (con valores de TDS y salinidad) o temperatura analógica.', description_de: 'Kompakter WLAN-Stecker zur Überwachung und Steuerung von pH, ORP, EC (mit TDS- und Salzgehaltswerten) oder analoger Temperatur.', description_fr: 'Prise Wi-Fi compacte pour surveiller et contrôler le pH, l’ORP, l’EC (avec les valeurs TDS et de salinité) ou la température analogique.', description_zh: '紧凑型 Wi-Fi 插座，用于监测和控制 pH、ORP、电导率（EC，含 TDS 和盐度读数）或模拟温度。',
        description: 'Compact display-free controller designed for pH, ORP, EC (with TDS and salinity readings), or analog temperature monitoring and control, depending on the connected probe, with an extremely simple plug-and-play installation directly into a standard electrical outlet. ' +
        'It provides a controlled power outlet for connecting and automatically managing the desired electrical load according to the measured value. ' +
        'Built-in Wi-Fi and web server provide direct, local network or remote access via router Port Forwarding, with configurable control logic, timers, integrated AI features such as Copilot, and additional advanced functions.',
        options: ['Smart Plug']
    },
    smart_pump_ph_orp: {
        title: 'Smart pH and ORP Pump',
        title_en: 'Smart pH and ORP Pump', title_it: 'Smart Pompa pH e ORP', title_esp: 'Smart Bomba de pH y ORP', title_de: 'Smart-Pumpe für pH und ORP', title_fr: 'Smart Pompe pH et ORP', title_zh: '智能 pH 和 ORP 泵',
        description_en: 'Compact dosing pump for precise pH or ORP control.', description_it: 'Pompa dosatrice compatta per il controllo preciso di pH o ORP.', description_esp: 'Bomba dosificadora compacta para un control preciso de pH u ORP.', description_de: 'Kompakte Dosierpumpe zur präzisen pH- oder ORP-Regelung.', description_fr: 'Pompe doseuse compacte pour un contrôle précis du pH ou de l’ORP.', description_zh: '用于精确控制 pH 或 ORP 的紧凑型加药泵。',
        description: 'Compact dosing pump designed for precise pH or ORP control, with an extremely simple plug-and-play installation directly into a standard electrical outlet. ' +
        'It provides a controlled power outlet for connecting and automatically managing the desired electrical load according to the measured value. ' +
        'Built-in Wi-Fi and web server provide direct, local network or remote access via router Port Forwarding, with configurable control logic, timers, integrated AI features such as Copilot, and additional advanced functions.',
        options: ['Smart Pump 60', 'Smart Pump 180', 'Smart Pump 500']
    },
    smart_sens: {
        title: 'Smart Sens',
        title_en: 'Smart Sens', title_it: 'Smart Sens', title_esp: 'Smart Sens', title_de: 'Smart Sens', title_fr: 'Smart Sens', title_zh: 'Smart Sens',
        description_en: 'Compact display-free Wi-Fi sensor for pH, ORP, EC (with TDS and salinity readings), digital temperature (0–80°C), and analog temperature (0–150°C). It provides Arduino access and live water-quality data without relays or electrical contacts.',
        description_it: 'Sensore Wi-Fi compatto senza display per pH, ORP, EC (con valori di TDS e salinità), temperatura digitale (0–80°C) e analogica (0–150°C). Offre accesso Arduino e dati aggiornati sulla qualità dell’acqua, senza relè né contatti elettrici.',
        description_esp: 'Sensor Wi-Fi compacto sin pantalla para pH, ORP, EC (con valores de TDS y salinidad), temperatura digital (0–80°C) y analógica (0–150°C). Ofrece acceso Arduino y datos actualizados sobre la calidad del agua, sin relés ni contactos eléctricos.',
        description_de: 'Kompakter WLAN-Sensor ohne Display für pH, ORP, EC (mit TDS- und Salzgehaltswerten), digitale Temperatur (0–80°C) und analoge Temperatur (0–150°C). Er bietet Arduino-Zugriff und aktuelle Wasserqualitätsdaten, ohne Relais oder elektrische Kontakte.',
        description_fr: 'Capteur Wi-Fi compact sans écran pour le pH, l’ORP, l’EC (avec valeurs de TDS et de salinité), la température numérique (0–80°C) et analogique (0–150°C). Il fournit un accès Arduino et des données actualisées sur la qualité de l’eau, sans relais ni contacts électriques.',
        description_zh: '紧凑型无显示屏 Wi-Fi 传感器，可监测 pH、ORP、EC（含 TDS 和盐度读数）、数字温度（0–80°C）和模拟温度（0–150°C）。提供 Arduino 接口和实时水质数据，不带继电器或电气触点。',
        description: 'Compact display-free Wi-Fi sensor for pH, ORP, EC (with TDS and salinity readings), digital temperature (0–80°C), and analog temperature (0–150°C). It provides Arduino access and live water-quality data without relays or electrical contacts.',
        options: ['Smart Sens']
    },
    modular_plug: {
        title: 'Modular plug',
        title_en: 'Modular plug', title_it: 'Presa modulare', title_esp: 'Enchufe modular', title_de: 'Modularer Stecker', title_fr: 'Prise modulaire', title_zh: '模块化插座',
        description_en: 'USB-A controlled expansion plug for an additional switched electrical outlet.', description_it: 'Presa di espansione controllata via USB-A per un’uscita elettrica aggiuntiva.', description_esp: 'Enchufe de expansión controlado por USB-A para una salida eléctrica adicional.', description_de: 'USB-A-gesteuerter Erweiterungsstecker für einen zusätzlichen geschalteten Ausgang.', description_fr: 'Prise d’extension contrôlée par USB-A pour une sortie électrique supplémentaire.', description_zh: '通过 USB-A 控制的扩展插座，用于增加一个开关电源输出。',
        description: 'The Modular Plug is designed to be controlled via USB-A, allowing EDULCOWATER systems to be easily expanded with an additional controlled electrical outlet. ' +
        'It allows you to connect and control a general-purpose electrical load according to your application requirements. ' +
        'The connected load can be managed directly by the EDULCOWATER system.',
        options: ['Modular Plug']
    },
    modular_pump: {
        title: 'Modular pump',
        title_en: 'Modular pump', title_it: 'Pompa modulare', title_esp: 'Bomba modular', title_de: 'Modulare Pumpe', title_fr: 'Pompe modulaire', title_zh: '模块化泵',
        description_en: 'USB-A controlled expansion pump available in different flow-rate versions.', description_it: 'Pompa di espansione controllata via USB-A disponibile con diverse portate.', description_esp: 'Bomba de expansión controlada por USB-A disponible con diferentes caudales.', description_de: 'USB-A-gesteuerte Erweiterungspumpe mit verschiedenen Förderleistungen.', description_fr: 'Pompe d’extension contrôlée par USB-A disponible avec plusieurs débits.', description_zh: '通过 USB-A 控制的扩展泵，提供多种流量版本。',
        description: 'The Modular Pump is designed to be controlled via USB-A, allowing EDULCOWATER systems to be easily expanded with additional dosing channels. ' +
        'Different pump versions are available in this category to meet different flow-rate requirements. ' +
        'Each Modular Pump uses an external power supply, while control and communication are managed directly by the EDULCOWATER system.',
        options: ['Modular Pump 60', 'Modular Pump 180', 'Modular Pump 500']
    },
    probe_ec_jack: {
        title: 'EC Jack probe',
        title_en: 'EC Jack probe', title_it: 'Sonda EC Jack', title_esp: 'Sonda EC Jack', title_de: 'EC-Jack-Sonde', title_fr: 'Sonde EC Jack', title_zh: 'EC Jack 探头',
        description_en: 'EC probe with integrated temperature compensation and DC Jack connector.', description_it: 'Sonda EC con compensazione integrata della temperatura e connettore DC Jack.', description_esp: 'Sonda EC con compensación de temperatura integrada y conector DC Jack.', description_de: 'EC-Sonde mit integrierter Temperaturkompensation und DC-Jack-Anschluss.', description_fr: 'Sonde EC avec compensation de température intégrée et connecteur DC Jack.', description_zh: '带集成温度补偿和 DC Jack 接头的 EC 探头。',
        description: 'EC probe designed for conductivity measurements from 0 to 2,000 µS with 1 µS resolution, and from 2,000 to 20,000 µS with 10 µS resolution. ' +
        'The probe includes an integrated NTC sensor for simultaneous temperature measurement and temperature compensation. ' +
        'Supplied with a DC Jack connector for quick and convenient connection.',
        options: ['EC Probe DCJack']
    },
    probe_ec_tb: {
        title: 'EC probe with Terminal Block',
        title_en: 'EC probe with Terminal Block', title_it: 'Sonda EC con morsettiera', title_esp: 'Sonda EC con terminales', title_de: 'EC-Sonde mit Klemmenanschluss', title_fr: 'Sonde EC avec bornier', title_zh: '带端子排的 EC 探头',
        description_en: 'EC probe with integrated temperature compensation and Terminal Block connection.', description_it: 'Sonda EC con compensazione integrata della temperatura e collegamento a morsettiera.', description_esp: 'Sonda EC con compensación de temperatura integrada y conexión de terminales.', description_de: 'EC-Sonde mit integrierter Temperaturkompensation und Klemmenanschluss.', description_fr: 'Sonde EC avec compensation de température intégrée et connexion par bornier.', description_zh: '带集成温度补偿和端子排连接的 EC 探头。',
        description: 'EC probe designed for conductivity measurements from 0 to 2,000 µS with 1 µS resolution, and from 2,000 to 20,000 µS with 10 µS resolution. ' +
        'The probe includes an integrated NTC sensor for simultaneous temperature measurement and temperature compensation. ' +
        'Supplied with a Terminal Block connection for simple and reliable installation.',
        options: ['EC Probe TB']
    },
    probe_ph_orp: {
        title: 'pH and ORP probes',
        title_en: 'pH and ORP probes', title_it: 'Sonde pH e ORP', title_esp: 'Sondas de pH y ORP', title_de: 'pH- und ORP-Sonden', title_fr: 'Sondes pH et ORP', title_zh: 'pH 和 ORP 探头',
        description_en: 'Professional BNC probes for reliable pH and ORP water quality monitoring.', description_it: 'Sonde professionali BNC per un monitoraggio affidabile di pH e ORP.', description_esp: 'Sondas BNC profesionales para una monitorización fiable de pH y ORP.', description_de: 'Professionelle BNC-Sonden zur zuverlässigen Überwachung von pH und ORP.', description_fr: 'Sondes BNC professionnelles pour une surveillance fiable du pH et de l’ORP.', description_zh: '配备标准 BNC 接头的专业探头，用于可靠监测 pH 和 ORP 水质。',
        description: 'Professional pH and ORP probes equipped with a standard BNC connector for quick and reliable connection. ' +
        'The pH probe provides a measurement range from 0 to 14 pH, while the ORP (Redox) probe measures from -200 to +200 mV. ' +
        'Designed for reliable and continuous water quality monitoring.',
        options: ['pH Probe', 'ORP Probe']
    },
    probe_temp_analog_jack: {
        title: 'Analog temperature probes with Jack connector',
        title_en: 'Analog temperature probes with Jack connector', title_it: 'Sonde analogiche di temperatura con connettore Jack', title_esp: 'Sondas analógicas de temperatura con conector Jack', title_de: 'Analoge Temperatursonden mit Jack-Anschluss', title_fr: 'Sondes de température analogiques avec connecteur Jack', title_zh: '带 Jack 接头的模拟温度探头',
        description_en: 'Immersion analog temperature probes with standard and high-temperature versions.', description_it: 'Sonde analogiche a immersione con versioni standard e alta temperatura.', description_esp: 'Sondas analógicas de inmersión en versiones estándar y de alta temperatura.', description_de: 'Analoge Tauch-Temperatursonden in Standard- und Hochtemperaturausführung.', description_fr: 'Sondes de température analogiques à immersion en versions standard et haute température.', description_zh: '用于浸入式测量的模拟温度探头，提供标准和高温版本。',
        description: 'Immersion analog temperature probe designed for reliable measurements over a wide temperature range. ' +
        'The standard version measures temperatures up to 60°C, while the High Temperature version supports measurements up to 150°C. ' +
        'Both versions feature a Jack connector for quick and convenient connection.',
        options: ['NTC DCJack', 'NTC HT DCJack']
    },
    probe_temp_analog_tb: {
        title: 'Analog temperature probe with terminal block',
        title_en: 'Analog temperature probe with terminal block', title_it: 'Sonda analogica di temperatura con morsettiera', title_esp: 'Sonda analógica de temperatura con terminales', title_de: 'Analoge Temperatursonde mit Klemmenanschluss', title_fr: 'Sonde de température analogique avec bornier', title_zh: '带端子排的模拟温度探头',
        description_en: 'Immersion analog temperature probes with Terminal Block connection.', description_it: 'Sonde analogiche a immersione con collegamento a morsettiera.', description_esp: 'Sondas analógicas de inmersión con conexión de terminales.', description_de: 'Analoge Tauch-Temperatursonden mit Klemmenanschluss.', description_fr: 'Sondes de température analogiques à immersion avec connexion par bornier.', description_zh: '带端子排连接的浸入式模拟温度探头。',
        description: 'Immersion analog temperature probe designed for reliable measurements over a wide temperature range. ' +
        'The standard version measures temperatures up to 60°C, while the High Temperature version supports measurements up to 150°C. ' +
        'Both versions are designed for immersion applications and are supplied with a terminal block for easy connection.',
        options: ['NTC TB', 'NTC HT TB']
    },
    probe_temp_digital_jack: {
        title: 'Digital temperature probe DS18 with Jack connector',
        title_en: 'Digital temperature probe DS18 with Jack connector', title_it: 'Sonda digitale di temperatura DS18 con connettore Jack', title_esp: 'Sonda digital de temperatura DS18 con conector Jack', title_de: 'Digitale DS18-Temperatursonde mit Jack-Anschluss', title_fr: 'Sonde de température numérique DS18 avec connecteur Jack', title_pt: 'Sonda digital de temperatura DS18 com conector Jack', title_zh: '带 Jack 接头的 DS18 数字温度探头',
        description_en: 'Waterproof digital DS18 temperature probe with DC Jack connector.', description_it: 'Sonda digitale di temperatura DS18 impermeabile con connettore DC Jack.', description_esp: 'Sonda digital de temperatura DS18 impermeable con conector DC Jack.', description_de: 'Wasserdichte digitale DS18-Temperatursonde mit DC-Jack-Anschluss.', description_fr: 'Sonde numérique de température DS18 étanche avec connecteur DC Jack.', description_pt: 'Sonda digital de temperatura DS18 à prova de água com conector DC Jack.', description_zh: '带 DC Jack 接头的防水 DS18 数字温度探头。',
        description: 'Waterproof digital DS18 temperature probe with DC Jack connector.',
        options: ['Temp DS18 DCJack']
    },
    probe_temp_digital_tb: {
        title: 'Digital temperature probe DS18 with terminal block',
        title_en: 'Digital temperature probe DS18 with terminal block', title_it: 'Sonda digitale di temperatura DS18 con morsettiera', title_esp: 'Sonda digital de temperatura DS18 con terminales', title_de: 'Digitale DS18-Temperatursonde mit Klemmenanschluss', title_fr: 'Sonde de température numérique DS18 avec bornier', title_zh: '带端子排的 DS18 数字温度探头',
        description_en: 'Immersion DS18 digital temperature probe with secure Terminal Block connection.', description_it: 'Sonda digitale DS18 a immersione con collegamento sicuro a morsettiera.', description_esp: 'Sonda digital DS18 de inmersión con conexión segura de terminales.', description_de: 'Digitale DS18-Tauch-Temperatursonde mit sicherem Klemmenanschluss.', description_fr: 'Sonde de température numérique DS18 à immersion avec connexion sécurisée par bornier.', description_zh: '带安全端子排连接的 DS18 浸入式数字温度探头。',
        description: 'Immersion digital temperature probe designed for precise and reliable temperature measurements. ' +
        'Suitable for continuous monitoring in applications with temperatures up to 60°C. ' +
        'Supplied with terminal block for simple and secure connection.',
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
    document.querySelectorAll('.product-card').forEach((productCard) => {
        const productName = productCard.querySelector('.add-to-cart').dataset.product;
        const product = products[productName];

        if (!product) return;

        const language = localStorage.getItem('edulco_language') || 'EN';
        productCard.querySelector('.product-name').textContent = product[`title_${language.toLowerCase()}`] || productName;
        const localizedShortDescription = product[`shortDescription_${language.toLowerCase()}`] || product.shortDescription;
        productCard.querySelector('.product-short-description').textContent = localizedShortDescription;

        productCard.querySelector('.product-price').textContent = product.price === undefined
            ? ''
            : `Price: € ${Number(product.price).toFixed(2).replace('.', ',')}`;

        const image = document.createElement('img');
        image.src = `../assets/products/${product.cardImage}`;
        image.alt = productName;
        image.classList.add('is-zoomable');
        image.addEventListener('click', () => openImageLightbox(image.src, image.alt));

        productCard.querySelector('.product-visual').replaceChildren(image);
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
    productModal.querySelector('#product-modal-title').textContent = product[`title_${language.toLowerCase()}`] || productName;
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
