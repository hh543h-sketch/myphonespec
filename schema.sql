-- D1 Database Schema for MyPhoneSpec.com
-- This file can be used to set up and seed your Cloudflare D1 SQL database.
-- To run: npx wrangler d1 execute myphonespec_db --file=./schema.sql (or use --local for local testing)

DROP TABLE IF EXISTS phones;
CREATE TABLE IF NOT EXISTS phones (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price TEXT NOT NULL,
  priceNumeric REAL NOT NULL,
  rating INTEGER NOT NULL,
  releaseDate TEXT NOT NULL,
  image TEXT NOT NULL,
  keySpecs TEXT NOT NULL, -- JSON formatted array
  specs TEXT NOT NULL, -- JSON formatted deep details object
  pros TEXT NOT NULL, -- JSON formatted array
  cons TEXT NOT NULL, -- JSON formatted array
  verdict TEXT NOT NULL
);

DROP TABLE IF EXISTS news;
CREATE TABLE IF NOT EXISTS news (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  date TEXT NOT NULL,
  author TEXT NOT NULL,
  category TEXT NOT NULL,
  image TEXT NOT NULL
);

-- Seed Initial Premium Phones Data
INSERT INTO phones (id, name, brand, price, priceNumeric, rating, releaseDate, image, keySpecs, specs, pros, cons, verdict) VALUES
(
  'samsung-galaxy-s24-ultra',
  'Samsung Galaxy S24 Ultra',
  'Samsung',
  '$1,299 / ₹1,29,999',
  1299,
  95,
  'January 2024',
  'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=300&q=80',
  '["200 MP Quad Camera", "Snapdragon 8 Gen 3", "6.8\" Dynamic AMOLED 120Hz", "5000 mAh, 45W Charging"]',
  '{"display":{"size":"6.8 inches","resolution":"1440 x 3120 pixels (~505 ppi density)","type":"Dynamic AMOLED 2X, HDR10+, 2600 nits (peak)","refreshRate":"120 Hz, LTPO 1-120Hz","protection":"Corning Gorilla Glass Armor (anti-reflective)"},"performance":{"chipset":"Qualcomm Snapdragon 8 Gen 3 (4 nm) - Galaxy Edition","cpu":"Octa-core (1x3.39 GHz Cortex-X4 & 3x3.1 GHz & 2x2.9 GHz & 2x2.2 GHz)","gpu":"Adreno 750 (1 GHz)","ram":"12 GB LPDDR5X","storage":"256 GB, 512 GB, 1 TB UFS 4.0"},"camera":{"main":"200 MP (f/1.7, OIS) + 50 MP (periscope 5x optical zoom, f/3.4, OIS) + 10 MP (telephoto 3x optical, OIS) + 12 MP (ultrawide, f/2.2)","front":"12 MP (f/2.2, Dual Pixel PDAF)","video":"8K@24/30fps, 4K@30/60/120fps, 1080p@30/60/240fps","features":"Super HDR, Galaxy AI integration, LED flash, auto-HDR, panorama"},"battery":{"capacity":"5000 mAh","chargingSpeed":"45W Wired (65% in 30 mins), 15W Wireless, 4.5W Reverse Wireless","wirelessCharging":"Yes, 15W Qi"},"software":{"os":"Android 14","customUI":"One UI 6.1 (Eligible for 7 major OS upgrades)"},"design":{"build":"Gorilla Glass Armor front, Gorilla Glass back, Titanium frame","weight":"232 g","thickness":"8.6 mm","waterResistance":"IP68 dust/water resistant (up to 1.5m for 30 min)"},"connectivity":{"network":"5G, 4G LTE, GSM, HSPA, EVDO","wifi":"Wi-Fi 7 (802.11 a/b/g/n/ac/ax/be)","bluetooth":"Bluetooth 5.3, A2DP, LE","nfc":"Yes","ports":"USB Type-C 3.2, DisplayPort 1.2, OTG"}}',
  '["Incredible 200 MP camera specs and 5x lossless zoom package","Stunning anti-reflective screen with massive brightness limits","Premium titanium chassis and ergonomic flat screen design","Promised 7 years of Android OS and security upgrades","First-tier Galaxy AI real-time translation and photo helper tools"]',
  '["Very heavy in hand, weighs over 232g","Wired charging capped at 45W compared to Chinese brand flagships","Extremely expensive starting at $1,299"]',
  'The ultimate power user smartphone of 2024. Featuring unmatched productivity with the integrated S Pen, stunning display technology, and robust software support.'
),
(
  'apple-iphone-15-pro-max',
  'Apple iPhone 15 Pro Max',
  'Apple',
  '$1,199 / ₹1,59,900',
  1199,
  94,
  'September 2023',
  'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=300&q=80',
  '["48 MP Triple Camera, 5x Zoom", "Apple A17 Pro (3nm)", "6.7\" Super Retina XDR ProMotion", "4441 mAh, 25W Charging"]',
  '{"display":{"size":"6.7 inches","resolution":"1290 x 2796 pixels (~460 ppi density)","type":"LTPO Super Retina XDR OLED, 120Hz, HDR10, Dolby Vision, 2000 nits (peak)","refreshRate":"120 Hz ProMotion","protection":"Ceramic Shield glass"},"performance":{"chipset":"Apple A17 Pro (3 nm)","cpu":"Hexa-core (2x3.78 GHz + 4x2.11 GHz)","gpu":"Apple GPU (6-core graphics)","ram":"8 GB LPDDR5","storage":"256 GB, 512 GB, 1 TB"},"camera":{"main":"48 MP (f/1.8, OIS) + 12 MP (periscope 5x zoom, f/2.8, OIS) + 12 MP (ultrawide, f/2.2)","front":"12 MP TrueDepth (f/1.9, OIS, Autofocus)","video":"4K@24/30/60fps, 1080p@30/60/120/240fps, 10-bit HDR, ProRes, Cinematic mode","features":"Dual-LED dual-tone flash, HDR, TOF 3D LiDAR scanner"},"battery":{"capacity":"4441 mAh","chargingSpeed":"25W Wired (50% in 30 mins), 15W MagSafe Wireless, 7.5W Qi wireless, 4.5W Reverse Wired","wirelessCharging":"Yes, 15W MagSafe"},"software":{"os":"iOS 17 (Upgradable to iOS 18 with Apple Intelligence)","customUI":"iOS Original UI"},"design":{"build":"Ceramic Shield front, matte glass back, Titanium Grade 5 frame","weight":"221 g","thickness":"8.3 mm","waterResistance":"IP68 dust/water resistant (up to 6m for 30 min)"},"connectivity":{"network":"5G, 4G LTE, HSPA, Ultra Wideband 2 (UWB)","wifi":"Wi-Fi 6E (802.11ax)","bluetooth":"Bluetooth 5.3, A2DP, LE","nfc":"Yes","ports":"USB Type-C 3.0 (up to 10Gbps), DisplayPort"}}',
  '["Titanium build is noticeably lighter than the old stainless steel frames","Exceptional 5x optical telephoto lens with pristine stabilization","A17 Pro chip plays console-grade games natively","USB-C port finally brings standard cable support and faster speeds","Outstanding video recording quality and ProRes support"]',
  '["Expensive entry point since Apple removed the 128GB version","Charging speed is slow compared to top tiers of competitors","Included charging accessory does not support full speed"]',
  'The absolute best iPhone for photography, gaming, and battery longevity. It marries high-grade Titanium material with high-level video capture and convenient action controls.'
),
(
  'google-pixel-9-pro-xl',
  'Google Pixel 9 Pro XL',
  'Google',
  '$1,099 / ₹1,24,999',
  1099,
  93,
  'August 2024',
  'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80',
  '["50 MP Triple Camera, Gemini Nano", "Google Tensor G4 (4nm)", "6.8\" LTPO OLED 120Hz", "5060 mAh, 37W Charging"]',
  '{"display":{"size":"6.8 inches","resolution":"1344 x 2992 pixels (~486 ppi density)","type":"LTPO Super Actua OLED, 120Hz, HDR10+, 3000 nits (peak)","refreshRate":"120 Hz, Variable 1-120Hz","protection":"Corning Gorilla Glass Victus 2"},"performance":{"chipset":"Google Tensor G4 (4 nm)","cpu":"Octa-core (1x3.1 GHz Cortex-X4 & 3x2.6 GHz & 4x1.92 GHz)","gpu":"Mali-G715 MC7","ram":"16 GB LPDDR5X","storage":"128 GB, 256 GB, 512 GB, 1 TB"},"camera":{"main":"50 MP (f/1.68, OIS) + 48 MP (5x zoom, f/2.8, OIS) + 48 MP (ultrawide, f/1.7, AF)","front":"42 MP (f/2.2, AF)","video":"8K@30fps (via Video Boost), 4K@30/60fps, 10-bit HDR, gyro-EIS, OIS","features":"Pixel Studio, Magic Editor, Best Take, Zoom Enhance, Gemini Advanced"},"battery":{"capacity":"5060 mAh","chargingSpeed":"37W Wired (70% in 30 mins), 23W Wireless (Pixel Stand), 12W Qi Wireless","wirelessCharging":"Yes, 23W Fast Wireless"},"software":{"os":"Android 14 (Upgradable to Android 15, 7 years updates)","customUI":"Pixel UI"},"design":{"build":"Gorilla Glass Victus 2 front, Victus 2 back, Satin Aluminum frame","weight":"221 g","thickness":"8.5 mm","waterResistance":"IP68 dust/water resistant"},"connectivity":{"network":"5G, 4G LTE, GSM, Satellite SOS integration","wifi":"Wi-Fi 7 (802.11be)","bluetooth":"Bluetooth 5.4, A2DP, LE, aptX HD","nfc":"Yes","ports":"USB Type-C 3.2 Gen 2, UWB support"}}',
  '["Incredible camera array with AI Video Boost and flawless low-light performance","Staggering 16GB of RAM facilitates ultimate multi-tasking and on-device Gemini tasks","Outstanding, super bright LTPO Actua display panel","Clean Pixel UI software package backed by 7 years of updates","Amazing AI features like Add Me, Magic Eraser, and on-device voice transcribing"]',
  '["Tensor G4 chip is efficient but runs hot and falls back under intensive sustained 3D gaming","Starting storage is only 128GB at this price tier","Design camera visor band is still prone to scratch accents"]',
  'The smartest Android device of the year. Unparalleled photography magic from Google, backed by class-leading RAM specs and clean AI productivity toolsets.'
),
(
  'oneplus-12',
  'OnePlus 12',
  'OnePlus',
  '$799 / ₹64,999',
  799,
  92,
  'December 2023',
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80',
  '["50 MP Triple Hasselblad Camera", "Snapdragon 8 Gen 3 (4nm)", "6.82\" AMOLED 4500 nits Peak", "5400 mAh, 100W Charging"]',
  '{"display":{"size":"6.82 inches","resolution":"1440 x 3168 pixels (~510 ppi density)","type":"LTPO AMOLED, 1B colors, HDR10+, Dolby Vision, 4500 nits (peak)","refreshRate":"120 Hz, Variable 1-120Hz","protection":"Corning Gorilla Glass Victus 2"},"performance":{"chipset":"Qualcomm Snapdragon 8 Gen 3 (4 nm)","cpu":"Octa-core (1x3.3 GHz Cortex-X4 & 3x3.2 GHz & 2x3.0 GHz & 2x2.3 GHz)","gpu":"Adreno 750","ram":"12 GB, 16 GB, 24 GB LPDDR5X","storage":"256 GB, 512 GB, 1 TB UFS 4.0"},"camera":{"main":"50 MP (f/1.6, OIS) + 64 MP (3x periscope zoom, f/2.6, OIS) + 48 MP (ultrawide, 114°, f/2.2)","front":"32 MP (f/2.4, Auto-HDR)","video":"8K@24fps, 4K@30/60fps, 1080p@30/60/240fps, gyro-EIS, Dolby Vision HDR","features":"Hasselblad Color Calibration, Hasselblad Portrait, Master Mode, Dual-LED flash"},"battery":{"capacity":"5400 mAh","chargingSpeed":"100W Wired (1-100% in 26 mins), 50W Wireless (1-100% in 55 mins), 10W Reverse Wireless","wirelessCharging":"Yes, 50W Fast Wireless"},"software":{"os":"Android 14","customUI":"OxygenOS 14 (Global) / ColorOS (China)"},"design":{"build":"Gorilla Glass Victus 2 front, gorilla glass composite back, aluminum frame","weight":"220 g","thickness":"9.2 mm","waterResistance":"IP65 dust/water resistant"},"connectivity":{"network":"5G, 4G LTE, GSM, HSPA, IR Blaster","wifi":"Wi-Fi 7 (802.11 ax/be)","bluetooth":"Bluetooth 5.4, A2DP, LE, aptX HD","nfc":"Yes","ports":"USB Type-C 3.2, OTG"}}',
  '["Unbelievable charging specs: 100W wired and 50W fast wireless","Stunning 4500 nits peak brightness display with Dolby Vision specs","Massive 5,400 mAh battery delivers best-in-class multi-day endurance","Excellent value proposition ($799 for a top Snapdragon flagship)","Iconic Hasselblad mobile tuned colors and zoom lenses"]',
  '["Only IP65 water resistance rating instead of IP68 full immersion security","Weighs quite heavy and feels bulky","OxygenOS software features have blended look with Oppo''s ColorOS"]',
  'A spec powerhouse that crushes expensive competitors. If you want top tier charging, premium endurance, and snappy speeds without spending $1,200, this is the phone.'
);

-- Seed Initial News Leaks Data
INSERT INTO news (id, title, summary, content, date, author, category, image) VALUES
(
  'news-samsung-galaxy-s25-rumors',
  'Samsung Galaxy S25 Series: Ultimate Specs, Snapdragon 8 Gen 4 and Slim design',
  'Leaked configurations suggest Samsung plans to use Snapdragon globally, paired with slimmer screens and upgraded ultrawide camera lenses.',
  'The smartphone industry is buzzing with rumors regarding the upcoming Galaxy S25 generation. Well-known insiders report that Samsung has finally optimized the thermal profiles to deploy Snapdragon 8 Gen 4 globally, ensuring uniform elite performance across markets. The Ultra model is rumored to sport an even flatter, narrower titanium border, weighing only 219g while housing the same high capacity 5000mAh battery with boosted 65W charging standards.',
  'June 02, 2026',
  'Tanvir Ahmed',
  'Rumors',
  'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80'
),
(
  'news-ios-18-apple-intelligence-reveal',
  'iOS 18 Officially Launches With Apple Intelligence on Pro Phones',
  'Apple opens Beta access for its localized LLM system, offering smart writing tools, customizable emojis, and Siri context mapping.',
  'Today, Apple launched its public developer preview highlighting iOS 18 with integrated Apple Intelligence. Built on local models optimized for the A17 Pro and M-series chips, the feature suite includes powerful system-wide rewriting options, intelligent notifications prioritization, custom Genmoji, and a rebuilt Siri that maps physical context from on-screen items in real time. Standard iPhones will get standard UI updates, while Pro models leverage the AI pipeline.',
  'May 28, 2026',
  'Rohan Das',
  'Software',
  'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80'
),
(
  'news-nothing-phone-3-concept',
  'Nothing Phone (3) leaks with Dual-Engine AI, modular Glyph designs',
  'Rumors point to a bigger main sensor and interactive glyph modules syncing directly with chat assistant outputs.',
  'Carl Pei''s team is cooking another interesting smartphone. Reports from supply chain logistics suggest the dynamic Nothing Phone (3) is finalizing a dual-engine processing structure. This config distributes AI prompts locally between a co-processor and cloud nodes. Visually, the third-generation phone retains transparent aesthetics but adds modular custom magnetic clips akin to modern cooling units, triggering unique custom LEDs.',
  'May 15, 2026',
  'Sadhin Khan',
  'Launches',
  'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80'
);
