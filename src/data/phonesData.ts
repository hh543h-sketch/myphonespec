import { Phone, NewsArticle } from "../types";

export const POPULAR_BRANDS = [
  "Apple",
  "Samsung",
  "Google",
  "OnePlus",
  "Xiaomi",
  "Realme",
  "Nothing",
  "Motorola",
  "Vivo",
  "Oppo"
];

export const PRESET_PHONES: Phone[] = [
  {
    id: "samsung-galaxy-s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: "$1,299 / ₹1,29,999",
    priceNumeric: 1299,
    rating: 95,
    releaseDate: "January 2024",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=300&q=80",
    keySpecs: [
      "200 MP Quad Camera",
      "Snapdragon 8 Gen 3",
      "6.8\" Dynamic AMOLED 120Hz",
      "5000 mAh, 45W Charging"
    ],
    specs: {
      display: {
        size: "6.8 inches",
        resolution: "1440 x 3120 pixels (~505 ppi density)",
        type: "Dynamic AMOLED 2X, HDR10+, 2600 nits (peak)",
        refreshRate: "120 Hz, LTPO 1-120Hz",
        protection: "Corning Gorilla Glass Armor (anti-reflective)"
      },
      performance: {
        chipset: "Qualcomm Snapdragon 8 Gen 3 (4 nm) - Galaxy Edition",
        cpu: "Octa-core (1x3.39 GHz Cortex-X4 & 3x3.1 GHz & 2x2.9 GHz & 2x2.2 GHz)",
        gpu: "Adreno 750 (1 GHz)",
        ram: "12 GB LPDDR5X",
        storage: "256 GB, 512 GB, 1 TB UFS 4.0"
      },
      camera: {
        main: "200 MP (f/1.7, OIS) + 50 MP (periscope 5x optical zoom, f/3.4, OIS) + 10 MP (telephoto 3x optical, OIS) + 12 MP (ultrawide, f/2.2)",
        front: "12 MP (f/2.2, Dual Pixel PDAF)",
        video: "8K@24/30fps, 4K@30/60/120fps, 1080p@30/60/240fps",
        features: "Super HDR, Galaxy AI integration, LED flash, auto-HDR, panorama"
      },
      battery: {
        capacity: "5000 mAh",
        chargingSpeed: "45W Wired (65% in 30 mins), 15W Wireless, 4.5W Reverse Wireless",
        wirelessCharging: "Yes, 15W Qi"
      },
      software: {
        os: "Android 14",
        customUI: "One UI 6.1 (Eligible for 7 major OS upgrades)"
      },
      design: {
        build: "Gorilla Glass Armor front, Gorilla Glass back, Titanium frame",
        weight: "232 g",
        thickness: "8.6 mm",
        waterResistance: "IP68 dust/water resistant (up to 1.5m for 30 min)"
      },
      connectivity: {
        network: "5G, 4G LTE, GSM, HSPA, EVDO",
        wifi: "Wi-Fi 7 (802.11 a/b/g/n/ac/ax/be)",
        bluetooth: "Bluetooth 5.3, A2DP, LE",
        nfc: "Yes",
        ports: "USB Type-C 3.2, DisplayPort 1.2, OTG"
      }
    },
    pros: [
      "Incredible 200 MP camera specs and 5x lossless zoom package",
      "Stunning anti-reflective screen with massive brightness limits",
      "Premium titanium chassis and ergonomic flat screen design",
      "Promised 7 years of Android OS and security upgrades",
      "First-tier Galaxy AI real-time translation and photo helper tools"
    ],
    cons: [
      "Very heavy in hand, weighs over 232g",
      "Wired charging capped at 45W compared to Chinese brand flagships",
      "Extremely expensive starting at $1,299"
    ],
    verdict: "The ultimate power user smartphone of 2024. Featuring unmatched productivity with the integrated S Pen, stunning display technology, and robust software support."
  },
  {
    id: "apple-iphone-15-pro-max",
    name: "Apple iPhone 15 Pro Max",
    brand: "Apple",
    price: "$1,199 / ₹1,59,900",
    priceNumeric: 1199,
    rating: 94,
    releaseDate: "September 2023",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=300&q=80",
    keySpecs: [
      "48 MP Triple Camera, 5x Zoom",
      "Apple A17 Pro (3nm)",
      "6.7\" Super Retina XDR ProMotion",
      "4441 mAh, 25W Charging"
    ],
    specs: {
      display: {
        size: "6.7 inches",
        resolution: "1290 x 2796 pixels (~460 ppi density)",
        type: "LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision, 2000 nits (peak)",
        refreshRate: "120 Hz ProMotion",
        protection: "Ceramic Shield glass"
      },
      performance: {
        chipset: "Apple A17 Pro (3 nm)",
        cpu: "Hexa-core (2x3.78 GHz + 4x2.11 GHz)",
        gpu: "Apple GPU (6-core graphics)",
        ram: "8 GB LPDDR5",
        storage: "256 GB, 512 GB, 1 TB"
      },
      camera: {
        main: "48 MP (f/1.8, OIS) + 12 MP (periscope 5x zoom, f/2.8, OIS) + 12 MP (ultrawide, f/2.2)",
        front: "12 MP TrueDepth (f/1.9, OIS, Autofocus)",
        video: "4K@24/30/60fps, 1080p@30/60/120/240fps, 10‑bit HDR, ProRes, Cinematic mode",
        features: "Dual-LED dual-tone flash, HDR, TOF 3D LiDAR scanner"
      },
      battery: {
        capacity: "4441 mAh",
        chargingSpeed: "25W Wired (50% in 30 mins), 15W MagSafe Wireless, 7.5W Qi wireless, 4.5W Reverse Wired",
        wirelessCharging: "Yes, 15W MagSafe"
      },
      software: {
        os: "iOS 17 (Upgradable to iOS 18 with Apple Intelligence)",
        customUI: "iOS Original UI"
      },
      design: {
        build: "Ceramic Shield front, matte glass back, Titanium Grade 5 frame",
        weight: "221 g",
        thickness: "8.3 mm",
        waterResistance: "IP68 dust/water resistant (up to 6m for 30 min)"
      },
      connectivity: {
        network: "5G, 4G LTE, HSPA, Ultra Wideband 2 (UWB)",
        wifi: "Wi-Fi 6E (802.11ax)",
        bluetooth: "Bluetooth 5.3, A2DP, LE",
        nfc: "Yes",
        ports: "USB Type-C 3.0 (up to 10Gbps), DisplayPort"
      }
    },
    pros: [
      "Titanium build is noticeably lighter than the old stainless steel frames",
      "Exceptional 5x optical telephoto lens with pristine stabilization",
      "A17 Pro chip plays console-grade games natively",
      "USB-C port finally brings standard cable support and faster speeds",
      "Outstanding video recording quality and ProRes support"
    ],
    cons: [
      "Expensive entry point since Apple removed the 128GB version",
      "Charging speed is slow compared to top tiers of competitors",
      "Included charging accessory does not support full speed"
    ],
    verdict: "The absolute best iPhone for photography, gaming, and battery longevity. It marries high-grade Titanium material with high-level video capture and convenient action controls."
  },
  {
    id: "google-pixel-9-pro-xl",
    name: "Google Pixel 9 Pro XL",
    brand: "Google",
    price: "$1,099 / ₹1,24,999",
    priceNumeric: 1099,
    rating: 93,
    releaseDate: "August 2024",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80",
    keySpecs: [
      "50 MP Triple Camera, Gemini Nano",
      "Google Tensor G4 (4nm)",
      "6.8\" LTPO OLED 120Hz",
      "5060 mAh, 37W Charging"
    ],
    specs: {
      display: {
        size: "6.8 inches",
        resolution: "1344 x 2992 pixels (~486 ppi density)",
        type: "LTPO Super Actua OLED, 120Hz, HDR10+, 3000 nits (peak)",
        refreshRate: "120 Hz, Variable 1-120Hz",
        protection: "Corning Gorilla Glass Victus 2"
      },
      performance: {
        chipset: "Google Tensor G4 (4 nm)",
        cpu: "Octa-core (1x3.1 GHz Cortex-X4 & 3x2.6 GHz & 4x1.92 GHz)",
        gpu: "Mali-G715 MC7",
        ram: "16 GB LPDDR5X",
        storage: "128 GB, 256 GB, 512 GB, 1 TB"
      },
      camera: {
        main: "50 MP (f/1.68, OIS) + 48 MP (5x zoom, f/2.8, OIS) + 48 MP (ultrawide, f/1.7, AF)",
        front: "42 MP (f/2.2, AF)",
        video: "8K@30fps (via Video Boost), 4K@30/60fps, 10-bit HDR, gyro-EIS, OIS",
        features: "Pixel Studio, Magic Editor, Best Take, Zoom Enhance, Gemini Advanced"
      },
      battery: {
        capacity: "5060 mAh",
        chargingSpeed: "37W Wired (70% in 30 mins), 23W Wireless (Pixel Stand), 12W Qi Wireless",
        wirelessCharging: "Yes, 23W Fast Wireless"
      },
      software: {
        os: "Android 14 (Upgradable to Android 15, 7 years updates)",
        customUI: "Pixel UI"
      },
      design: {
        build: "Gorilla Glass Victus 2 front, Victus 2 back, Satin Aluminum frame",
        weight: "221 g",
        thickness: "8.5 mm",
        waterResistance: "IP68 dust/water resistant"
      },
      connectivity: {
        network: "5G, 4G LTE, GSM, Satellite SOS integration",
        wifi: "Wi-Fi 7 (802.11be)",
        bluetooth: "Bluetooth 5.4, A2DP, LE, aptX HD",
        nfc: "Yes",
        ports: "USB Type-C 3.2 Gen 2, UWB support"
      }
    },
    pros: [
      "Incredible camera array with AI Video Boost and flawless low-light performance",
      "Staggering 16GB of RAM facilitates ultimate multi-tasking and on-device Gemini tasks",
      "Outstanding, super bright LTPO Actua display panel",
      "Clean Pixel UI software package backed by 7 years of updates",
      "Amazing AI features like Add Me, Magic Eraser, and on-device voice transcribing"
    ],
    cons: [
      "Tensor G4 chip is efficient but runs hot and falls back under intensive sustained 3D gaming",
      "Starting storage is only 128GB at this price tier",
      "Design camera visor band is still prone to scratch accents"
    ],
    verdict: "The smartest Android device of the year. Unparalleled photography magic from Google, backed by class-leading RAM specs and clean AI productivity toolsets."
  },
  {
    id: "oneplus-12",
    name: "OnePlus 12",
    brand: "OnePlus",
    price: "$799 / ₹64,999",
    priceNumeric: 799,
    rating: 92,
    releaseDate: "December 2023",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80",
    keySpecs: [
      "50 MP Triple Hasselblad Camera",
      "Snapdragon 8 Gen 3 (4nm)",
      "6.82\" AMOLED 4500 nits Peak",
      "5400 mAh, 100W Charging"
    ],
    specs: {
      display: {
        size: "6.82 inches",
        resolution: "1440 x 3168 pixels (~510 ppi density)",
        type: "LTPO AMOLED, 1B colors, HDR10+, Dolby Vision, 4500 nits (peak)",
        refreshRate: "120 Hz, Variable 1-120Hz",
        protection: "Corning Gorilla Glass Victus 2"
      },
      performance: {
        chipset: "Qualcomm Snapdragon 8 Gen 3 (4 nm)",
        cpu: "Octa-core (1x3.3 GHz Cortex-X4 & 3x3.2 GHz & 2x3.0 GHz & 2x2.3 GHz)",
        gpu: "Adreno 750",
        ram: "12 GB, 16 GB, 24 GB LPDDR5X",
        storage: "256 GB, 512 GB, 1 TB UFS 4.0"
      },
      camera: {
        main: "50 MP (f/1.6, OIS) + 64 MP (3x periscope zoom, f/2.6, OIS) + 48 MP (ultrawide, 114°, f/2.2)",
        front: "32 MP (f/2.4, Auto-HDR)",
        video: "8K@24fps, 4K@30/60fps, 1080p@30/60/240fps, gyro-EIS, Dolby Vision HDR",
        features: "Hasselblad Color Calibration, Hasselblad Portrait, Master Mode, Dual-LED flash"
      },
      battery: {
        capacity: "5400 mAh",
        chargingSpeed: "100W Wired (1-100% in 26 mins), 50W Wireless (1-100% in 55 mins), 10W Reverse Wireless",
        wirelessCharging: "Yes, 50W Fast Wireless"
      },
      software: {
        os: "Android 14",
        customUI: "OxygenOS 14 (Global) / ColorOS (China)"
      },
      design: {
        build: "Gorilla Glass Victus 2 front, gorilla glass composite back, aluminum frame",
        weight: "220 g",
        thickness: "9.2 mm",
        waterResistance: "IP65 dust/water resistant"
      },
      connectivity: {
        network: "5G, 4G LTE, GSM, HSPA, IR Blaster",
        wifi: "Wi-Fi 7 (802.11 ax/be)",
        bluetooth: "Bluetooth 5.4, A2DP, LE, aptX HD",
        nfc: "Yes",
        ports: "USB Type-C 3.2, OTG"
      }
    },
    pros: [
      "Unbelievable charging specs: 100W wired and 50W fast wireless",
      "Stunning 4500 nits peak brightness display with Dolby Vision specs",
      "Massive 5,400 mAh battery delivers best-in-class multi-day endurance",
      "Excellent value proposition ($799 for a top Snapdragon flagship)",
      "Iconic Hasselblad mobile tuned colors and zoom lenses"
    ],
    cons: [
      "Only IP65 water resistance rating instead of IP68 full immersion security",
      "Weighs quite heavy and feels bulky",
      "OxygenOS software features have blended look with Oppo's ColorOS"
    ],
    verdict: "A spec powerhouse that crushes expensive competitors. If you want top tier charging, premium endurance, and snappy speeds without spending $1,200, this is the phone."
  },
  {
    id: "samsung-galaxy-a55",
    name: "Samsung Galaxy A55 5G",
    brand: "Samsung",
    price: "$399 / ₹39,999",
    priceNumeric: 399,
    rating: 83,
    releaseDate: "March 2024",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80",
    keySpecs: [
      "50 MP Triple Camera, OIS",
      "Exynos 1480 (4nm) with AMD GPU",
      "6.6\" Super AMOLED 120Hz",
      "5000 mAh, 25W Charging"
    ],
    specs: {
      display: {
        size: "6.6 inches",
        resolution: "1080 x 2340 pixels (~390 ppi density)",
        type: "Super AMOLED, 120Hz, HDR10+, 1000 nits (HBM)",
        refreshRate: "120 Hz",
        protection: "Corning Gorilla Glass Victus+"
      },
      performance: {
        chipset: "Exynos 1480 (4 nm)",
        cpu: "Octa-core (4x2.75 GHz Cortex-A78 & 4x2.0 GHz Cortex-A55)",
        gpu: "Xclipse 530 (AMD RDNA 2 based)",
        ram: "8 GB, 12 GB",
        storage: "128 GB, 256 GB, expandible microSD up to 1TB"
      },
      camera: {
        main: "50 MP (f/1.8, OIS) + 12 MP (ultrawide, f/2.2) + 5 MP (macro, f/2.4)",
        front: "32 MP (f/2.2)",
        video: "4K@30fps, 1080p@30/60fps, gyro-EIS",
        features: "LED flash, panorama, HDR, Auto Nightography"
      },
      battery: {
        capacity: "5000 mAh",
        chargingSpeed: "25W Wired",
        wirelessCharging: "No"
      },
      software: {
        os: "Android 14",
        customUI: "One UI 6.1 (4 major Android upgrades)"
      },
      design: {
        build: "Gorilla Glass Victus+ front, glass back, aluminum frame",
        weight: "213 g",
        thickness: "8.2 mm",
        waterResistance: "IP67 dust/water resistant (up to 1m for 30 min)"
      },
      connectivity: {
        network: "5G, 4G LTE, HSPA",
        wifi: "Wi-Fi 6 (802.11 a/b/g/n/ac/ax)",
        bluetooth: "Bluetooth 5.3, A2DP, LE",
        nfc: "Yes",
        ports: "USB Type-C 2.0, OTG"
      }
    },
    pros: [
      "Premium aluminum frame and Gorilla Glass Victus+ feel luxurious",
      "Super vivid 120Hz AMOLED panel with great sunlight mode",
      "AMD RDNA2-based graphic processor brings nice gaming stability",
      "Robust IP67 dust and water safety certification",
      "Extended 4-year OS upgrade guarantee from Samsung"
    ],
    cons: [
      "Charging speed remains sluggish at 25W with no charger inside the box",
      "Slightly thick bezel profiles compared to similarly priced flagships",
      "Exynos 1480 is fine but lags in extreme high-fps gaming workloads"
    ],
    verdict: "The absolute premium mid-ranger of 2024. Delivers flagship-adjacent design cues, IP67 safety, and exceptional software lifespan under $400."
  },
  {
    id: "apple-iphone-15",
    name: "Apple iPhone 15",
    brand: "Apple",
    price: "$799 / ₹69,900",
    priceNumeric: 799,
    rating: 88,
    releaseDate: "September 2023",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80",
    keySpecs: [
      "48 MP Dual Camera, Dynamic Island",
      "Apple A16 Bionic (4nm)",
      "6.1\" Super Retina XDR OLED",
      "3349 mAh, 20W Charging"
    ],
    specs: {
      display: {
        size: "6.1 inches",
        resolution: "1179 x 2556 pixels (~461 ppi density)",
        type: "Super Retina XDR OLED, HDR10, Dolby Vision, 2000 nits (peak)",
        refreshRate: "60 Hz",
        protection: "Ceramic Shield glass"
      },
      performance: {
        chipset: "Apple A16 Bionic (4 nm)",
        cpu: "Hexa-core (2x3.46 GHz + 4x2.02 GHz)",
        gpu: "Apple GPU (5-core graphics)",
        ram: "6 GB LPDDR5",
        storage: "128 GB, 256 GB, 512 GB"
      },
      camera: {
        main: "48 MP (f/1.6, OIS, dual pixel PDAF) + 12 MP (ultrawide, f/2.4)",
        front: "12 MP (f/1.9, PDAF, OIS)",
        video: "4K@24/30/60fps, 1080p@30/60/120/240fps, Cinematic mode, Action mode",
        features: "Dual-LED dual-tone flash, HDR (photo/panorama)"
      },
      battery: {
        capacity: "3349 mAh",
        chargingSpeed: "20W Wired (50% in 30 mins), 15W MagSafe, 7.5W Qi",
        wirelessCharging: "Yes, 15W MagSafe"
      },
      software: {
        os: "iOS 17 (Upgradable to iOS 18)",
        customUI: "iOS Original UI"
      },
      design: {
        build: "Ceramic Shield front, color-infused glass back, aluminum frame",
        weight: "171 g",
        thickness: "7.8 mm",
        waterResistance: "IP68 dust/water resistant (up to 6m for 30 min)"
      },
      connectivity: {
        network: "5G, 4G LTE, HSPA, Ultra Wideband 2 (UWB)",
        wifi: "Wi-Fi 6 (802.11 ax)",
        bluetooth: "Bluetooth 5.3, A2DP, LE",
        nfc: "Yes",
        ports: "USB Type-C 2.0, DisplayPort"
      }
    },
    pros: [
      "Includes Dynamic Island, leaving the old camera notch behind",
      "Remarkable leap to 48MP main sensor allows clear 2x digital crop zoom",
      "Color-infused frosted matte back feels incredibly comfortable to hold",
      "Very lightweight (171g) and pocket-friendly build",
      "USB-C port allows easy ecosystem connectivity"
    ],
    cons: [
      "Stuck at obsolete 60Hz sweep refresh rate in the $800 category",
      "USB-C port limited to slower USB 2.0 speeds (480Mbps)",
      "No dedicated optical telephoto lenses included"
    ],
    verdict: "A superb vanilla iPhone. Finally inherits the modern Dynamic Island and 48MP high-resolution camera specs. Easily recommended for lightweight daily luxury users."
  },
  {
    id: "google-pixel-8a",
    name: "Google Pixel 8a",
    brand: "Google",
    price: "$499 / ₹52,999",
    priceNumeric: 499,
    rating: 87,
    releaseDate: "May 2024",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80",
    keySpecs: [
      "64 MP Dual Camera, AI Magic Eraser",
      "Google Tensor G3 (4nm)",
      "6.1\" OLED 120Hz Display",
      "4492 mAh, 18W Charging"
    ],
    specs: {
      display: {
        size: "6.1 inches",
        resolution: "1080 x 2400 pixels (~430 ppi density)",
        type: "OLED, 120Hz, HDR, 2000 nits (peak)",
        refreshRate: "120 Hz",
        protection: "Corning Gorilla Glass 3"
      },
      performance: {
        chipset: "Google Tensor G3 (4 nm)",
        cpu: "Nona-core (1x3.0 GHz Cortex-X3 & 4x2.45 GHz & 4x2.15 GHz)",
        gpu: "Immortalis-G715 MC10",
        ram: "8 GB LPDDR5X",
        storage: "128 GB, 256 GB UFS 3.1"
      },
      camera: {
        main: "64 MP (f/1.89, OIS, Dual Pixel PDAF) + 13 MP (ultrawide, f/2.2)",
        front: "13 MP (f/2.2)",
        video: "4K@30/60fps, 1080p@30/60/120/240fps, gyro-EIS, OIS",
        features: "Best Take, Audio Magic Eraser, Real Tone, Night Sight, Photo Unblur"
      },
      battery: {
        capacity: "4492 mAh",
        chargingSpeed: "18W Wired, 7.5W Wireless",
        wirelessCharging: "Yes, 7.5W Qi"
      },
      software: {
        os: "Android 14 (7 years OS & patch support)",
        customUI: "Pixel UI"
      },
      design: {
        build: "Gorilla Glass 3 front, plastic composite matte back, aluminum frame",
        weight: "188 g",
        thickness: "8.9 mm",
        waterResistance: "IP67 dust/water resistant"
      },
      connectivity: {
        network: "5G, 4G LTE, eSIM support",
        wifi: "Wi-Fi 6E/7 (depending on market)",
        bluetooth: "Bluetooth 5.3, A2DP, LE",
        nfc: "Yes",
        ports: "USB Type-C 3.2"
      }
    },
    pros: [
      "Incorruptible AI computing suite matching the flagship Pixel 8 specs",
      "Dynamic 120Hz display is a massive upgrade over the Pixel 7a's 90Hz",
      "Best-in-class point-and-shoot camera algorithm under $500",
      "Stunning seven years of direct OS updating support",
      "IP67 build safety and very smooth matte grip design"
    ],
    cons: [
      "Charging speed capped at a painful 18W",
      "Thick bezels compared to competing devices",
      "Tensor G3 limits gaming specs to medium settings in long runs"
    ],
    verdict: "The absolute smartest phone you can buy for $499. Backed by 7 years of software support and brilliant computational photography."
  },
  {
    id: "nothing-phone-2a",
    name: "Nothing Phone (2a)",
    brand: "Nothing",
    price: "$349 / ₹23,999",
    priceNumeric: 349,
    rating: 85,
    releaseDate: "March 2024",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80",
    keySpecs: [
      "50 MP Dual Camera, Glyph Interface",
      "Dimensity 7200 Pro (4nm)",
      "6.7\" Flexible AMOLED 120Hz",
      "5000 mAh, 45W Charging"
    ],
    specs: {
      display: {
        size: "6.7 inches",
        resolution: "1080 x 2412 pixels (~394 ppi density)",
        type: "AMOLED, 1B colors, HDR10+, 1300 nits (peak)",
        refreshRate: "120 Hz, Variable 30-120Hz",
        protection: "Corning Gorilla Glass 5"
      },
      performance: {
        chipset: "Mediatek Dimensity 7200 Pro (4 nm)",
        cpu: "Octa-core (2x2.8 GHz Cortex-A715 & 6x2.0 GHz Cortex-A510)",
        gpu: "Mali-G610 MC4",
        ram: "8 GB, 12 GB LPDDR4X",
        storage: "128 GB, 256 GB UFS 2.2"
      },
      camera: {
        main: "50 MP (f/1.88, OIS) + 50 MP (ultrawide, 114°, f/2.2)",
        front: "32 MP (f/2.2)",
        video: "4K@30fps, 1080p@30/60fps, gyro-EIS",
        features: "Dual-LED flash, panorama, HDR, Glyph fill light mode"
      },
      battery: {
        capacity: "5000 mAh",
        chargingSpeed: "45W Wired (50% in 23 mins, 100% in 59 mins)",
        wirelessCharging: "No"
      },
      software: {
        os: "Android 14",
        customUI: "Nothing OS 2.5 (3 years Android upgrades)"
      },
      design: {
        build: "Glass front, transparent polymer back, polymer frame",
        weight: "190 g",
        thickness: "8.6 mm",
        waterResistance: "IP54 splash/dust resistant"
      },
      connectivity: {
        network: "5G, 4G LTE, GSM, HSPA",
        wifi: "Wi-Fi 6 (802.11 a/b/g/n/ac/ax)",
        bluetooth: "Bluetooth 5.3, A2DP, LE",
        nfc: "Yes",
        ports: "USB Type-C 2.0, OTG"
      }
    },
    pros: [
      "Stunning, unique transparent design with stylized Glyph light strip details",
      "Nothing OS 2.5 is beautifully designed, clean, and completely bloatware-free",
      "Dual 50MP rear camera system takes very sharp, natural photos",
      "Excellent value-for-money, starts under $350",
      "Remarkable battery health and stamina specs"
    ],
    cons: [
      "Chassis frame is entirely high-gloss polycarbonate (plastic), catches dust",
      "No wireless charging support",
      "IP54 rating means the phone can resist rain but not water dips"
    ],
    verdict: "A design triumph. One of the cleanest software experiences on a budget, backed by gorgeous symmetrical screen bezels and interactive Glyphs."
  }
];

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: "news-samsung-galaxy-s25-rumors",
    title: "Samsung Galaxy S25 Series: Ultimate Specs, Snapdragon 8 Gen 4 and Slim design",
    summary: "Leaked configurations suggest Samsung plans to use Snapdragon globally, paired with slimmer screens and upgraded ultrawide camera lenses.",
    content: "The smartphone industry is buzzing with rumors regarding the upcoming Galaxy S25 generation. Well-known insiders report that Samsung has finally optimized the thermal profiles to deploy Snapdragon 8 Gen 4 globally, ensuring uniform elite performance across markets. The Ultra model is rumored to sport an even flatter, narrower titanium border, weighing only 219g while housing the same high capacity 5000mAh battery with boosted 65W charging standards.",
    date: "June 02, 2026",
    author: "Tanvir Ahmed",
    category: "Rumors",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "news-ios-18-apple-intelligence-reveal",
    title: "iOS 18 Officially Launches With Apple Intelligence on Pro Phones",
    summary: "Apple opens Beta access for its localized LLM system, offering smart writing tools, customizable emojis, and Siri context mapping.",
    content: "Today, Apple launched its public developer preview highlighting iOS 18 with integrated Apple Intelligence. Built on local models optimized for the A17 Pro and M-series chips, the feature suite includes powerful system-wide rewriting options, intelligent notifications prioritization, custom Genmoji, and a rebuilt Siri that maps physical context from on-screen items in real time. Standard iPhones will get standard UI updates, while Pro models leverage the AI pipeline.",
    date: "May 28, 2026",
    author: "Rohan Das",
    category: "Software",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "news-nothing-phone-3-concept",
    title: "Nothing Phone (3) leaks with Dual-Engine AI, modular Glyph designs",
    summary: "Rumors point to a bigger main sensor and interactive glyph modules syncing directly with chat assistant outputs.",
    content: "Carl Pei's team is cooking another interesting smartphone. Reports from supply chain logistics suggest the dynamic Nothing Phone (3) is finalizing a dual-engine processing structure. This config distributes AI prompts locally between a co-processor and cloud nodes. Visually, the third-generation phone retains transparent aesthetics but adds modular custom magnetic clips akin to modern cooling units, triggering unique custom LEDs.",
    date: "May 15, 2026",
    author: "Sadhin Khan",
    category: "Launches",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80"
  }
];
