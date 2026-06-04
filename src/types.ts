export interface PhoneSpecDetails {
  display: {
    size: string;         // e.g., "6.8 inches"
    resolution: string;   // e.g., "1440 x 3120 pixels"
    type: string;         // e.g., "Dynamic AMOLED 2X"
    refreshRate: string;  // e.g., "120 Hz"
    protection: string;   // e.g., "Corning Gorilla Glass Armor"
  };
  performance: {
    chipset: string;      // e.g., "Snapdragon 8 Gen 3"
    cpu: string;          // e.g., "Octa-core"
    gpu: string;          // e.g., "Adreno 750"
    ram: string;          // e.g., "12 GB"
    storage: string;      // e.g., "256 GB, 512 GB, 1 TB"
  };
  camera: {
    main: string;         // e.g., "200 MP + 50 MP + 12 MP + 10 MP"
    front: string;        // e.g., "12 MP"
    video: string;        // e.g., "8K@30fps, 4K@30/60fps"
    features: string;     // e.g., "LED flash, auto-HDR, panorama"
  };
  battery: {
    capacity: string;     // e.g., "5000 mAh"
    chargingSpeed: string;// e.g., "45W wired, 15W wireless"
    wirelessCharging: string; // e.g., "Yes, 15W"
  };
  software: {
    os: string;           // e.g., "Android 14"
    customUI: string;     // e.g., "One UI 6.1"
  };
  design: {
    build: string;        // e.g., "Glass front, titanium frame, glass back"
    weight: string;       // e.g., "232 g"
    thickness: string;    // e.g., "8.6 mm"
    waterResistance: string; // e.g., "IP68 dust/water resistant"
  };
  connectivity: {
    network: string;      // e.g., "5G, 4G LTE"
    wifi: string;         // e.g., "Wi-Fi 7"
    bluetooth: string;    // e.g., "Bluetooth 5.3"
    nfc: string;          // e.g., "Yes"
    ports: string;        // e.g., "USB Type-C 3.2"
  };
}

export interface Phone {
  id: string;               // Unique slug format: e.g., "samsung-galaxy-s24-ultra"
  name: string;             // e.g., "Samsung Galaxy S24 Ultra"
  brand: string;            // e.g., "Samsung"
  price: string;            // e.g., "$1,299 / ₹1,29,999"
  priceNumeric: number;     // e.g., 1299 (usd equivalent)
  rating: number;           // e.g., 93 (out of 100)
  releaseDate: string;      // e.g., "January 2024"
  image: string;            // URL or inline icon path
  keySpecs: string[];       // 4 key high-impact specifications for badges
  specs: PhoneSpecDetails;
  pros: string[];
  cons: string[];
  verdict: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
}

export interface ComparisonGroup {
  id: string;
  phones: Phone[];
}

export interface FilterState {
  search: string;
  brands: string[];
  priceRange: [number, number];   // USD equivalent [min, max]
  ram: string[];
  battery: string[];
  os: string[];
}
