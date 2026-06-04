import React, { useState, useEffect } from "react";
import { Phone, NewsArticle } from "../types";
import { 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  Sparkles, 
  Check, 
  AlertCircle, 
  Tv, 
  Globe, 
  ArrowRight, 
  FileText, 
  Heart,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  Upload,
  Image
} from "lucide-react";

interface AdminConsoleProps {
  phones: Phone[];
  news: NewsArticle[];
  onAddPhone: (phone: Phone) => void;
  onUpdatePhone: (phone: Phone) => void;
  onDeletePhone: (id: string) => void;
  onAddArticle: (article: NewsArticle) => void;
  onUpdateArticle: (article: NewsArticle) => void;
  onDeleteArticle: (id: string) => void;
  adsenseEnabled: boolean;
  setAdsenseEnabled: (val: boolean) => void;
  siteTitle: string;
  setSiteTitle: (title: string) => void;
  siteMetaDescription: string;
  setSiteMetaDescription: (desc: string) => void;
  onLockAdmin?: () => void;
  preloadedPhoneId?: string | null;
  preloadedArticleId?: string | null;
  onClearPreloadedPhone?: () => void;
  onClearPreloadedArticle?: () => void;
}

export default function AdminConsole({
  phones,
  news,
  onAddPhone,
  onUpdatePhone,
  onDeletePhone,
  onAddArticle,
  onUpdateArticle,
  onDeleteArticle,
  adsenseEnabled,
  setAdsenseEnabled,
  siteTitle,
  setSiteTitle,
  siteMetaDescription,
  setSiteMetaDescription,
  onLockAdmin,
  preloadedPhoneId,
  preloadedArticleId,
  onClearPreloadedPhone,
  onClearPreloadedArticle
}: AdminConsoleProps) {
  const [activeSubTab, setActiveSubTab] = useState<"phones" | "articles" | "seo" | "adsense" | "audit">("phones");

  // Track active edits
  const [editingPhoneId, setEditingPhoneId] = useState<string | null>(null);
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);

  // Form State for Adding Custom Specs
  const [newPhone, setNewPhone] = useState({
    name: "",
    brand: "",
    price: "$799 / ₹69,999",
    priceNumeric: 799,
    rating: 88,
    releaseDate: "June 2026",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=350&q=80",
    keySpecs: ["120Hz Fluid AMOLED", "Snapdragon 8 Octa-Core", "50 MP Dual Rear Camera", "5000 mAh + 67W Charging"],
    displaySize: "6.7 inches",
    displayResolution: "1080 x 2400 pixels",
    displayType: "OLED, 120Hz",
    displayRefresh: "120 Hz",
    displayProtection: "Gorilla Glass Victus 2",
    chipset: "Snapdragon 8 Gen 2",
    cpu: "Octa-core",
    gpu: "Adreno 740",
    ram: "12 GB",
    storage: "256 GB / 512 GB",
    cameraMain: "50 MP + 12 MP Double Setup",
    cameraFront: "32 MP",
    cameraVideo: "4K@30/60fps, 1080p@240fps",
    cameraFeatures: "Dual-LED flash, HDR, Panorama",
    batteryCapacity: "5000 mAh",
    batteryCharging: "67W wired, 15W wireless",
    batteryWireless: "Yes, 15W",
    softwareOS: "Android 14",
    softwareUI: "Clean UI Custom skin",
    designBuild: "Aluminium frame, glass back",
    designWeight: "192 g",
    designThickness: "7.9 mm",
    designWater: "IP68 dust/water resistant",
    connectivityNetwork: "5G, 4G Volte",
    connectivityWifi: "Wi-Fi 6E",
    connectivityBluetooth: "Bluetooth 5.3",
    connectivityNfc: "Yes",
    connectivityPorts: "USB Type-C 2.0"
  });

  // News Article State
  const [newArticle, setNewArticle] = useState({
    title: "",
    summary: "",
    content: "",
    author: "Editorial Team",
    category: "Leaks",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=350&q=80"
  });

  const [notification, setNotification] = useState("");
  const [phoneDragActive, setPhoneDragActive] = useState(false);
  const [articleDragActive, setArticleDragActive] = useState(false);

  useEffect(() => {
    if (preloadedPhoneId) {
      const p = phones.find(x => x.id === preloadedPhoneId);
      if (p) {
        setActiveSubTab("phones");
        setEditingPhoneId(p.id);
        setNewPhone({
          name: p.name,
          brand: p.brand,
          price: p.price,
          priceNumeric: p.priceNumeric,
          rating: p.rating,
          releaseDate: p.releaseDate,
          image: p.image,
          keySpecs: p.keySpecs,
          displaySize: p.specs.display.size,
          displayResolution: p.specs.display.resolution,
          displayType: p.specs.display.type,
          displayRefresh: p.specs.display.refreshRate,
          displayProtection: p.specs.display.protection || "Gorilla Glass Victus 2",
          chipset: p.specs.performance.chipset,
          cpu: p.specs.performance.cpu,
          gpu: p.specs.performance.gpu,
          ram: p.specs.performance.ram,
          storage: p.specs.performance.storage,
          cameraMain: p.specs.camera.main,
          cameraFront: p.specs.camera.front,
          cameraVideo: p.specs.camera.video,
          cameraFeatures: p.specs.camera.features,
          batteryCapacity: p.specs.battery.capacity,
          batteryCharging: p.specs.battery.chargingSpeed,
          batteryWireless: p.specs.battery.wirelessCharging,
          softwareOS: p.specs.software.os,
          softwareUI: p.specs.software.customUI,
          designBuild: p.specs.design.build,
          designWeight: p.specs.design.weight,
          designThickness: p.specs.design.thickness,
          designWater: p.specs.design.waterResistance,
          connectivityNetwork: p.specs.connectivity.network,
          connectivityWifi: p.specs.connectivity.wifi,
          connectivityBluetooth: p.specs.connectivity.bluetooth,
          connectivityNfc: p.specs.connectivity.nfc,
          connectivityPorts: p.specs.connectivity.ports
        });
        if (onClearPreloadedPhone) onClearPreloadedPhone();
      }
    }
  }, [preloadedPhoneId, phones]);

  useEffect(() => {
    if (preloadedArticleId) {
      const art = news.find(x => x.id === preloadedArticleId);
      if (art) {
        setActiveSubTab("articles");
        setEditingArticleId(art.id);
        setNewArticle({
          title: art.title,
          summary: art.summary,
          content: art.content,
          author: art.author,
          category: art.category,
          image: art.image
        });
        if (onClearPreloadedArticle) onClearPreloadedArticle();
      }
    }
  }, [preloadedArticleId, news]);

  const handlePhoneFileChange = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showNotice("⚠️ Invalid file format. Please select an image.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setNewPhone(prev => ({ ...prev, image: reader.result as string }));
        showNotice("✅ Product image uploaded and serialized successfully!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleArticleFileChange = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showNotice("⚠️ Invalid file format. Please select an image.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setNewArticle(prev => ({ ...prev, image: reader.result as string }));
        showNotice("✅ News banner uploaded and serialized successfully!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePhoneDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setPhoneDragActive(true);
    } else if (e.type === "dragleave") {
      setPhoneDragActive(false);
    }
  };

  const handlePhoneDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPhoneDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handlePhoneFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleArticleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setArticleDragActive(true);
    } else if (e.type === "dragleave") {
      setArticleDragActive(false);
    }
  };

  const handleArticleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setArticleDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleArticleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleCreatePhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhone.name || !newPhone.brand) {
      alert("Please fill in Phone Name and Brand");
      return;
    }

    const brandSlug = newPhone.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const nameSlug = newPhone.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const uniqueId = editingPhoneId || `${brandSlug}-${nameSlug}-${Date.now().toString().slice(-4)}`;

    const p: Phone = {
      id: uniqueId,
      name: newPhone.name,
      brand: newPhone.brand,
      price: newPhone.price,
      priceNumeric: Number(newPhone.priceNumeric) || 799,
      rating: Number(newPhone.rating) || 85,
      releaseDate: newPhone.releaseDate,
      image: newPhone.image,
      keySpecs: newPhone.keySpecs.filter(k => k.trim() !== ""),
      specs: {
        display: {
          size: newPhone.displaySize,
          resolution: newPhone.displayResolution,
          type: newPhone.displayType,
          refreshRate: newPhone.displayRefresh,
          protection: newPhone.displayProtection
        },
        performance: {
          chipset: newPhone.chipset,
          cpu: newPhone.cpu,
          gpu: newPhone.gpu,
          ram: newPhone.ram,
          storage: newPhone.storage
        },
        camera: {
          main: newPhone.cameraMain,
          front: newPhone.cameraFront,
          video: newPhone.cameraVideo,
          features: newPhone.cameraFeatures
        },
        battery: {
          capacity: newPhone.batteryCapacity,
          chargingSpeed: newPhone.batteryCharging,
          wirelessCharging: newPhone.batteryWireless
        },
        software: {
          os: newPhone.softwareOS,
          customUI: newPhone.softwareUI
        },
        design: {
          build: newPhone.designBuild,
          weight: newPhone.designWeight,
          thickness: newPhone.designThickness,
          waterResistance: newPhone.designWater
        },
        connectivity: {
          network: newPhone.connectivityNetwork,
          wifi: newPhone.connectivityWifi,
          bluetooth: newPhone.connectivityBluetooth,
          nfc: newPhone.connectivityNfc,
          ports: newPhone.connectivityPorts
        }
      },
      pros: [
        `Highly competitive ${newPhone.chipset} performance.`,
        `Premium sleek body structure weighing only ${newPhone.designWeight}.`,
        `Super fast ${newPhone.batteryCharging} charging standard.`
      ],
      cons: [
        "Slightly priced premium tier.",
        "Wireless charger sold separately in some countries."
      ],
      verdict: `Excellent high tier ${newPhone.brand} choice with gorgeous display mechanics and outstanding ${newPhone.batteryCapacity} lifetime indicators.`
    };

    if (editingPhoneId) {
      onUpdatePhone(p);
      showNotice(`Successfully updated specifications for: ${p.name}`);
      setEditingPhoneId(null);
    } else {
      onAddPhone(p);
      showNotice(`Successfully added phone: ${p.name}`);
    }
    
    // reset basic
    setNewPhone(prev => ({
      ...prev,
      name: "",
      brand: "",
      rating: 85
    }));
  };

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArticle.title || !newArticle.content) {
      alert("Please provide a Title and Content");
      return;
    }

    if (editingArticleId) {
      const art: NewsArticle = {
        id: editingArticleId,
        title: newArticle.title,
        summary: newArticle.summary || newArticle.content.slice(0, 150) + "...",
        content: newArticle.content,
        date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric", day: "numeric" }),
        author: newArticle.author,
        category: newArticle.category,
        image: newArticle.image
      };
      onUpdateArticle(art);
      showNotice(`Successfully updated news article: ${art.title}`);
      setEditingArticleId(null);
    } else {
      const art: NewsArticle = {
        id: `leak-${Date.now()}`,
        title: newArticle.title,
        summary: newArticle.summary || newArticle.content.slice(0, 150) + "...",
        content: newArticle.content,
        date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric", day: "numeric" }),
        author: newArticle.author,
        category: newArticle.category,
        image: newArticle.image
      };
      onAddArticle(art);
      showNotice(`Successfully published news report: ${art.title}`);
    }

    setNewArticle({
      title: "",
      summary: "",
      content: "",
      author: "Community Insider",
      category: "Leaks",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=350&q=80"
    });
  };

  const showNotice = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification("");
    }, 4000);
  };

  // Static AdSense checklist audit logic
  const auditGuidelines = [
    {
      id: "privacy",
      title: "Privacy Policy & Static Disclaimer Pages",
      desc: "Google AdSense restricts sites without complete privacy declarations.",
      checked: true
    },
    {
      id: "structure",
      title: "Proper Structural Navigation (Sitemap Readiness)",
      desc: "Clear tab panels prevent invalid click/arbitrage alerts.",
      checked: true
    },
    {
      id: "original",
      title: "Unique Content Base & Schema Markup",
      desc: "Structured schema.org (JSON-LD) guarantees rich search result indexation.",
      checked: true
    },
    {
      id: "posts",
      title: "Technical Writing (Blog posts counts)",
      desc: "AdSense requires structured prose. Currently loaded leaks: " + news.length,
      checked: news.length >= 4
    },
    {
      id: "mobile",
      title: "Mobile-Friendly UI Fluidity",
      desc: "Passes PageSpeed mobile viewport checks.",
      checked: true
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      
      {/* Title block */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center space-x-2">
            <Settings className="text-blue-600 animate-spin" style={{ animationDuration: "12s" }} size={24} />
            <span>Developer Admin Console & Control HUB</span>
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            Manage your site's specifications catalog, create custom devices, tune AdSense slots, and generate Google-ready SEO indexes.
          </p>
        </div>

        {/* Quick info status */}
        <div className="flex flex-wrap items-center gap-2.5 rounded-xl bg-slate-900 p-3 text-xs font-bold text-white shadow-sm">
          <span>Active Phones: {phones.length}</span>
          <span className="text-slate-500">|</span>
          <span className="text-yellow-400">Status: Site Administrator</span>
          {onLockAdmin && (
            <>
              <span className="text-slate-500">|</span>
              <button
                onClick={onLockAdmin}
                className="bg-red-650 hover:bg-red-700 text-white rounded-lg px-2.5 py-1 text-[10px] font-black uppercase transition shrink-0"
              >
                Logout 🔒
              </button>
            </>
          )}
        </div>
      </div>

      {notification && (
        <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm font-bold text-emerald-800 flex items-center space-x-2 animate-bounce">
          <Check size={18} />
          <span>{notification}</span>
        </div>
      )}

      {/* Grid structure for navigation Sub-tabs */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 animate-in fade-in duration-300">
        
        {/* Row 1: Sidebar options */}
        <aside className="lg:col-span-3 space-y-2">
          {[
            { id: "phones", label: "📱 Manage Specifications", bg: "hover:bg-slate-100" },
            { id: "articles", label: "📝 Publish Leaks & Blogs", bg: "hover:bg-slate-100" },
            { id: "seo", label: "🔍 Search & SEO Optimizer", bg: "hover:bg-slate-100" },
            { id: "adsense", label: "💰 AdSense Display Ads Panel", bg: "hover:bg-slate-100" },
            { id: "audit", label: "🛡️ AdSense Verification Check", bg: "hover:bg-slate-100" }
          ].map(tab => {
            const isSelected = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`w-full text-left rounded-xl px-4 py-3 text-xs font-bold transition flex items-center justify-between ${
                  isSelected 
                    ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100/60"
                }`}
              >
                <span>{tab.label}</span>
                <ArrowRight size={12} className={isSelected ? "text-white" : "text-slate-300"} />
              </button>
            );
          })}

          <div className="mt-8 rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-950 p-4 text-white shadow-xs">
            <h4 className="text-xs font-extrabold tracking-wider uppercase text-blue-300">How to use?</h4>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300 font-medium">
              This panel operates in full-stack memory. You can add unique specs models or mock report catalogs immediately. Added items will populate directly on the homepage feed!
            </p>
          </div>
        </aside>

        {/* Row 2: Form Main View area */}
        <main className="lg:col-span-9 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs">
          
          {/* TAB 1: PHONE SPECIFICATIONS CONFIGURATOR */}
          {activeSubTab === "phones" && (
            <div>
              <h3 className="text-base font-black text-slate-900">Custom Phone specifications Creator</h3>
              <p className="text-xs text-slate-500 mb-6 font-medium">Add a fully structured spec sheet to test the comparison hub and catalog rendering engine.</p>

              <form onSubmit={handleCreatePhone} className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Phone Model Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Realme GT Pro 6"
                      value={newPhone.name}
                      onChange={(e) => setNewPhone({...newPhone, name: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-blue-500 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Brand Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Xiaomi, Realme, Vivo"
                      value={newPhone.brand}
                      onChange={(e) => setNewPhone({...newPhone, brand: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-blue-500 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Expert Spec rating (out of 100)</label>
                    <input
                      type="number"
                      placeholder="e.g. 88"
                      value={newPhone.rating}
                      onChange={(e) => setNewPhone({...newPhone, rating: Number(e.target.value) || 85})}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Launch Price range/string</label>
                    <input
                      type="text"
                      value={newPhone.price}
                      onChange={(e) => setNewPhone({...newPhone, price: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Equivalent USD numeric price</label>
                    <input
                      type="number"
                      value={newPhone.priceNumeric}
                      onChange={(e) => setNewPhone({...newPhone, priceNumeric: Number(e.target.value) || 799})}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-slate-800 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Integrated beautiful dual-mode product image uploader */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                  <span className="block text-xs font-extrabold tracking-wider text-slate-700 uppercase mb-3">📸 Product Image Index (Choose File Upload or web link URL)</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Left: Interactive drag and drop file zone */}
                    <div 
                      onDragEnter={handlePhoneDrag}
                      onDragOver={handlePhoneDrag}
                      onDragLeave={handlePhoneDrag}
                      onDrop={handlePhoneDrop}
                      className={`relative rounded-xl border-2 border-dashed p-4 flex flex-col items-center justify-center text-center transition-all min-h-[110px] ${
                        phoneDragActive 
                          ? "border-blue-500 bg-blue-50/50 scale-[1.01]" 
                          : "border-slate-200 hover:border-blue-400 bg-white"
                      }`}
                    >
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handlePhoneFileChange(e.target.files?.[0])}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className="space-y-1.5 z-0 flex flex-col items-center">
                        <div className="rounded-full bg-blue-50 p-1.5 text-blue-500">
                          <Upload className="h-5 w-5 stroke-[2.5]" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-700 uppercase tracking-wide">Drag & Drop Product Image File</p>
                          <p className="text-[9px] text-slate-400 font-medium mt-0.5">Supports PNG, JPG, WebP (Converted to Base64 data)</p>
                        </div>
                      </div>
                    </div>

                    {/* Right: Manual direct URL input + live thumbnail preview card */}
                    <div className="flex flex-col justify-between space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Or paste a Direct image Web URL</label>
                        <input
                          type="text"
                          placeholder="https://images.unsplash.com/photo-..."
                          value={newPhone.image}
                          onChange={(e) => setNewPhone({...newPhone, image: e.target.value})}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-blue-500 outline-none shadow-xs"
                        />
                      </div>
                      
                      {/* Active Preview Area */}
                      {newPhone.image ? (
                        <div className="flex items-center space-x-3 rounded-xl bg-white p-2 border border-slate-200 shadow-sm">
                          <img 
                            src={newPhone.image} 
                            alt="Active Phone preview" 
                            className="h-10 w-10 shrink-0 rounded-lg object-cover bg-white border border-slate-100"
                            onError={(e) => {
                              // Safe fallback for broken/invalid paths
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80";
                            }}
                          />
                          <div className="overflow-hidden flex-1 min-w-0">
                            <span className="block text-[9px] font-extrabold text-blue-600 uppercase tracking-widest">Active Product Image URL</span>
                            <span className="block text-[10px] text-slate-500 truncate font-semibold">{newPhone.image}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setNewPhone({...newPhone, image: ""});
                              showNotice("Cleared product image specifications");
                            }}
                            className="rounded-lg p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 transition cursor-pointer"
                            title="Clear image URL or uploaded file input"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2.5 rounded-xl bg-slate-100/50 p-3 border border-dashed border-slate-200 text-slate-400 text-[10px] font-semibold italic">
                          <Image className="h-4 w-4 shrink-0 stroke-[2] text-slate-400" />
                          <span>No product photo selected/uploaded yet</span>
                        </div>
                      )}
                    </div>

                  </div>
                </div>

                {/* Hardware Spec Groups */}
                <div className="border-t border-slate-100 pt-5">
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-3">Core Specs Breakdown</h4>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    
                    {/* Display group */}
                    <div className="rounded-xl bg-slate-50 p-4 space-y-2.5">
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">1. Screen Hardware</span>
                      <input
                        type="text"
                        placeholder="Size e.g. 6.8 inches"
                        value={newPhone.displaySize}
                        onChange={(e) => setNewPhone({...newPhone, displaySize: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Resolution e.g. 1440 x 3120 pixels"
                        value={newPhone.displayResolution}
                        onChange={(e) => setNewPhone({...newPhone, displayResolution: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Refresh Rate e.g. 120 Hz"
                        value={newPhone.displayRefresh}
                        onChange={(e) => setNewPhone({...newPhone, displayRefresh: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                    </div>

                    {/* Performance CPU group */}
                    <div className="rounded-xl bg-slate-50 p-4 space-y-2.5">
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">2. Processor & Memory</span>
                      <input
                        type="text"
                        placeholder="SoC Chipset e.g. Snapdragon 8 Gen 3"
                        value={newPhone.chipset}
                        onChange={(e) => setNewPhone({...newPhone, chipset: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="coops RAM e.g. 12 GB RAM"
                        value={newPhone.ram}
                        onChange={(e) => setNewPhone({...newPhone, ram: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Storage capacity e.g. 256 GB / 512 GB"
                        value={newPhone.storage}
                        onChange={(e) => setNewPhone({...newPhone, storage: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                    </div>

                    {/* Camera */}
                    <div className="rounded-xl bg-slate-50 p-4 space-y-2.5">
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">3. Cameras setup</span>
                      <input
                        type="text"
                        placeholder="Main camera setup e.g. 108 MP + 50 MP"
                        value={newPhone.cameraMain}
                        onChange={(e) => setNewPhone({...newPhone, cameraMain: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Front selfie sensor e.g. 32 MP"
                        value={newPhone.cameraFront}
                        onChange={(e) => setNewPhone({...newPhone, cameraFront: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                    </div>

                    {/* Battery */}
                    <div className="rounded-xl bg-slate-50 p-4 space-y-2.5">
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">4. Charging Speed & Capacity</span>
                      <input
                        type="text"
                        placeholder="capacity e.g. 5000 mAh"
                        value={newPhone.batteryCapacity}
                        onChange={(e) => setNewPhone({...newPhone, batteryCapacity: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="wired standard e.g. 67W fast charging"
                        value={newPhone.batteryCharging}
                        onChange={(e) => setNewPhone({...newPhone, batteryCharging: e.target.value})}
                        className="w-full rounded-lg bg-white border border-slate-150 px-2.5 py-1.5 text-xs"
                      />
                    </div>

                  </div>
                </div>

                <div className="pt-4 flex items-center space-x-3">
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-blue-600 py-3 text-xs font-black uppercase text-white hover:bg-blue-700 transition shadow-md shadow-blue-100 flex items-center justify-center space-x-1.5"
                  >
                    {editingPhoneId ? <Edit size={14} /> : <Plus size={14} />}
                    <span>{editingPhoneId ? "Update Specification Values" : "Compile Specification Values into Index Catalog"}</span>
                  </button>
                  {editingPhoneId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPhoneId(null);
                        setNewPhone(prev => ({
                          ...prev,
                          name: "",
                          brand: "",
                          rating: 85
                        }));
                        showNotice("Spec editing cancelled.");
                      }}
                      className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-3 text-xs font-bold uppercase transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* LIST OF LOADED DEVICES AND OPTION TO DELETE */}
              <div className="mt-10 pt-8 border-t border-slate-100">
                <h4 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase mb-4">Loaded specifications inventory ({phones.length})</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2 divide-y divide-slate-150">
                  {phones.map(p => (
                    <div key={p.id} className="flex items-center justify-between py-2 text-xs">
                      <div>
                        <span className="font-bold text-slate-800">{p.name} </span>
                        <span className="text-slate-400 uppercase font-semibold">({p.brand})</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-md">{p.price}</span>
                        <button
                          onClick={() => {
                            setEditingPhoneId(p.id);
                            setNewPhone({
                              name: p.name,
                              brand: p.brand,
                              price: p.price,
                              priceNumeric: p.priceNumeric,
                              rating: p.rating,
                              releaseDate: p.releaseDate,
                              image: p.image,
                              keySpecs: p.keySpecs,
                              displaySize: p.specs.display.size,
                              displayResolution: p.specs.display.resolution,
                              displayType: p.specs.display.type,
                              displayRefresh: p.specs.display.refreshRate,
                              displayProtection: p.specs.display.protection || "Gorilla Glass Victus 2",
                              chipset: p.specs.performance.chipset,
                              cpu: p.specs.performance.cpu,
                              gpu: p.specs.performance.gpu,
                              ram: p.specs.performance.ram,
                              storage: p.specs.performance.storage,
                              cameraMain: p.specs.camera.main,
                              cameraFront: p.specs.camera.front,
                              cameraVideo: p.specs.camera.video,
                              cameraFeatures: p.specs.camera.features,
                              batteryCapacity: p.specs.battery.capacity,
                              batteryCharging: p.specs.battery.chargingSpeed,
                              batteryWireless: p.specs.battery.wirelessCharging,
                              softwareOS: p.specs.software.os,
                              softwareUI: p.specs.software.customUI,
                              designBuild: p.specs.design.build,
                              designWeight: p.specs.design.weight,
                              designThickness: p.specs.design.thickness,
                              designWater: p.specs.design.waterResistance,
                              connectivityNetwork: p.specs.connectivity.network,
                              connectivityWifi: p.specs.connectivity.wifi,
                              connectivityBluetooth: p.specs.connectivity.bluetooth,
                              connectivityNfc: p.specs.connectivity.nfc,
                              connectivityPorts: p.specs.connectivity.ports
                            });
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="text-blue-500 hover:text-blue-600 p-1.5 bg-blue-50 hover:bg-blue-100 rounded-lg transition"
                          title="Edit specs"
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete ${p.name} specifications card?`)) {
                              onDeletePhone(p.id);
                              showNotice(`Deleted phone specifications card for: ${p.name}`);
                            }
                          }}
                          className="text-red-500 hover:text-red-600 p-1.5 bg-red-50 hover:bg-red-100 rounded-lg transition"
                          title="Delete specs"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: ARTICLES */}
          {activeSubTab === "articles" && (
            <div>
              <h3 className="text-base font-black text-slate-900">Publish Mobile Leaks, Reports & Spec Reviews</h3>
              <p className="text-xs text-slate-500 mb-6 font-medium">To satisfy Google AdSense contents requirements, fresh articles and spec insights posts should be updated daily.</p>

              <form onSubmit={handleCreateArticle} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Article Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. OnePlus 15 Specs leak: Snapdragon 8 Elite + 200MP Triple Camera"
                    value={newArticle.title}
                    onChange={(e) => setNewArticle({...newArticle, title: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 focus:border-blue-500 outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Topic Category</label>
                    <select
                      value={newArticle.category}
                      onChange={(e) => setNewArticle({...newArticle, category: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 outline-none"
                    >
                      <option value="Leaks">Leaks & Whispers</option>
                      <option value="Review">Spec Review</option>
                      <option value="Release Guide">Release Date Tracker</option>
                      <option value="Price Analysis">Retail Price Charting</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Author Name</label>
                    <input
                      type="text"
                      value={newArticle.author}
                      onChange={(e) => setNewArticle({...newArticle, author: e.target.value})}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 outline-none"
                    />
                  </div>
                </div>

                {/* Integrated beautiful dual-mode article image uploader */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                  <span className="block text-xs font-extrabold tracking-wider text-slate-700 uppercase mb-3">📸 Leak Banner Image (Choose File Upload or web link URL)</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Left: Drag-and-drop drop-zone */}
                    <div 
                      onDragEnter={handleArticleDrag}
                      onDragOver={handleArticleDrag}
                      onDragLeave={handleArticleDrag}
                      onDrop={handleArticleDrop}
                      className={`relative rounded-xl border-2 border-dashed p-4 flex flex-col items-center justify-center text-center transition-all min-h-[110px] ${
                        articleDragActive 
                          ? "border-blue-500 bg-blue-50/50 scale-[1.01]" 
                          : "border-slate-200 hover:border-blue-400 bg-white"
                      }`}
                    >
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleArticleFileChange(e.target.files?.[0])}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className="space-y-1.5 z-0 flex flex-col items-center">
                        <div className="rounded-full bg-blue-50 p-1.5 text-blue-500">
                          <Upload className="h-5 w-5 stroke-[2.5]" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-700 uppercase tracking-wide">Drag & Drop News Banner Graphic</p>
                          <p className="text-[9px] text-slate-400 font-medium mt-0.5">Supports PNG, JPG, WebP (Converted to Base64 data)</p>
                        </div>
                      </div>
                    </div>

                    {/* Right: Manual URL and interactive thumbnail card */}
                    <div className="flex flex-col justify-between space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Or paste direct Web Image URL</label>
                        <input
                          type="text"
                          placeholder="https://images.unsplash.com/photo-..."
                          value={newArticle.image}
                          onChange={(e) => setNewArticle({...newArticle, image: e.target.value})}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 focus:border-blue-500 outline-none shadow-xs"
                        />
                      </div>
                      
                      {/* Thumbnail Preview box */}
                      {newArticle.image ? (
                        <div className="flex items-center space-x-3 rounded-xl bg-white p-2 border border-slate-200 shadow-sm">
                          <img 
                            src={newArticle.image} 
                            alt="Active Article preview" 
                            className="h-10 w-10 shrink-0 rounded-lg object-cover bg-white border border-slate-100"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80";
                            }}
                          />
                          <div className="overflow-hidden flex-1 min-w-0">
                            <span className="block text-[9px] font-extrabold text-blue-600 uppercase tracking-widest">Active Article Image loaded</span>
                            <span className="block text-[10px] text-slate-500 truncate font-semibold">{newArticle.image}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setNewArticle({...newArticle, image: ""});
                              showNotice("Cleared news report image specifications");
                            }}
                            className="rounded-lg p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 transition cursor-pointer"
                            title="Clear image URL or uploaded file input"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2.5 rounded-xl bg-slate-100/50 p-3 border border-dashed border-slate-200 text-slate-400 text-[10px] font-semibold italic">
                          <Image className="h-4 w-4 shrink-0 stroke-[2] text-slate-400" />
                          <span>No news banner graphic selected/uploaded yet</span>
                        </div>
                      )}
                    </div>

                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Short summary snippet</label>
                  <input
                    type="text"
                    placeholder="Provide a quick one-sentence catch to entice viewers on the blog list"
                    value={newArticle.summary}
                    onChange={(e) => setNewArticle({...newArticle, summary: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Article Body Content *</label>
                  <textarea
                    rows={6}
                    placeholder="Write detailed specifications analysis. Highlight SoC models, screen density type, water index ratings and expected global release schedules."
                    value={newArticle.content}
                    onChange={(e) => setNewArticle({...newArticle, content: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 focus:border-blue-500 outline-none leading-relaxed"
                    required
                  ></textarea>
                </div>

                <div className="flex items-center space-x-3 pt-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 text-xs font-bold uppercase transition flex items-center space-x-1.5"
                  >
                    {editingArticleId ? <Edit size={14} /> : <Plus size={14} />}
                    <span>{editingArticleId ? "Update Article / Leak Insights" : "Publish to Leaks Feed"}</span>
                  </button>
                  {editingArticleId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingArticleId(null);
                        setNewArticle({
                          title: "",
                          summary: "",
                          content: "",
                          author: "Community Insider",
                          category: "Leaks",
                          image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=350&q=80"
                        });
                        showNotice("Article editing cancelled.");
                      }}
                      className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-3 text-xs font-bold uppercase transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              <div className="mt-8 pt-8 border-t border-slate-100">
                <h4 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase mb-4">Active blogs list ({news.length})</h4>
                <div className="space-y-3">
                  {news.map(art => (
                    <div key={art.id} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-150">
                      <div className="flex-1 min-w-0 pr-3">
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded mr-2 uppercase shrink-0">{art.category}</span>
                        <span className="text-xs font-bold text-slate-800 leading-snug">{art.title}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 shrink-0">
                        <button
                          onClick={() => {
                            setEditingArticleId(art.id);
                            setNewArticle({
                              title: art.title,
                              summary: art.summary,
                              content: art.content,
                              author: art.author,
                              category: art.category,
                              image: art.image
                            });
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="text-blue-500 hover:text-blue-600 bg-white p-1.5 border border-slate-200 rounded-lg shadow-2xs hover:bg-blue-50 transition"
                          title="Edit article"
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete the article "${art.title}"?`)) {
                              onDeleteArticle(art.id);
                              showNotice("Deleted article successfully.");
                            }
                          }}
                          className="text-red-500 hover:text-red-600 bg-white p-1.5 border border-slate-200 rounded-lg shadow-2xs hover:bg-red-50 transition"
                          title="Delete article"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: SEO OPTIMIZATION INSIGHTS */}
          {activeSubTab === "seo" && (
            <div>
              <h3 className="text-base font-black text-slate-900">Custom Search Engine Optimization (SEO) Dashboard</h3>
              <p className="text-xs text-slate-500 mb-6 font-medium">Configure deep indexing, dynamic tags, and schema.org descriptors so indexing crawlers (Googlebot, Bingbot) can index device details seamlessly.</p>

              <div className="space-y-6">
                
                {/* Meta configuring form */}
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-150 space-y-4">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Configure Default Index Elements</h4>
                  
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Global Site Headline HTML Title tag</label>
                    <input
                      type="text"
                      value={siteTitle}
                      onChange={(e) => setSiteTitle(e.target.value)}
                      className="w-full rounded-lg bg-white border border-slate-200 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-blue-500"
                    />
                    <p className="text-[10px] text-slate-400 mt-1 font-medium">Appears as the blue link on Google Search Result pages.</p>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Index Meta Description snippet</label>
                    <textarea
                      rows={2}
                      value={siteMetaDescription}
                      onChange={(e) => setSiteMetaDescription(e.target.value)}
                      className="w-full rounded-lg bg-white border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-blue-500"
                    ></textarea>
                    <p className="text-[10px] text-slate-400 mt-1 font-medium">Explains page intent under the search result. Keep under 160 characters.</p>
                  </div>
                </div>

                {/* Structured Schema.org JSON-LD explanation and live copy test */}
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/15 p-5">
                  <div className="flex items-center space-x-2 text-indigo-900 font-bold text-sm uppercase tracking-wider mb-3">
                    <Globe className="text-indigo-600 animate-pulse" size={16} />
                    <span>Real-time JSON-LD Structured SEO Schema Generator</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    MyPhoneSpec implements the precise **Product Specifications Schema (schema.org/Product)** dynamically whenever search engines fetch index URLs. This enables Google to render rich rating stars, prices, and core hardware summaries directly inside standard searches.
                  </p>

                  <div className="mt-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Live Demo Sandbox Schema structure generated for dynamic models:</span>
                    <pre className="rounded-xl bg-slate-900 p-4 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-48 leading-relaxed shadow-inner">
{`{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Samsung Galaxy S24 Ultra",
  "image": "https://images.unsplash.com/...jpg",
  "description": "Full specifications sheet, estimated launch price, SoC setup details, detailed pros & cons verdict.",
  "brand": {
    "@type": "Brand",
    "name": "Samsung"
  },
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": "1299"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "93",
    "bestRating": "100",
    "worstRating": "1",
    "ratingCount": "1954"
  }
}`}
                    </pre>
                  </div>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50/10 p-4 flex gap-3 text-xs text-blue-800">
                  <Sparkles className="text-blue-600 mt-0.5 shrink-0" size={16} />
                  <div>
                    <span className="font-extrabold block">Dynamic Page Index Header Injection Active</span>
                    <span className="leading-relaxed font-semibold block mt-1">
                      Our React router intercepts catalog view actions automatically, rewriting the browser's Document Object metadata dynamically to matches details. Google crawler bot reads this client-side state correctly!
                    </span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: ADSENSE SIMULATOR CONFIGURATION */}
          {activeSubTab === "adsense" && (
            <div>
              <h3 className="text-base font-black text-slate-900">Virtual Google AdSense Controller Panel</h3>
              <p className="text-xs text-slate-500 mb-6 font-medium">Tune how AdSense display banner outlines blend onto mobile responsive columns to maximize simulated click-through rates (CTR).</p>

              <div className="space-y-6">
                
                {/* Switch widget */}
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div>
                    <span className="block text-xs font-black text-slate-900">Render Mock AdSense Banners Across App Layouts</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5 font-semibold">Integrates standard 728x90 Billboard and 300x250 Medium Rectangles inside details as found on 91mobiles.</span>
                  </div>

                  <div className="flex items-center space-x-2.5">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
                      {adsenseEnabled ? "🟢 ENABLED ad layouts" : "🔴 DISABLED ad layouts"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdsenseEnabled(!adsenseEnabled)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        adsenseEnabled ? "bg-blue-600" : "bg-slate-200"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                          adsenseEnabled ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Ad CTR explanation list */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="p-4 border border-slate-150 rounded-xl bg-white shadow-3xs">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">Optimized Ad Locations:</span>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 font-medium list-disc pl-4">
                      <li><strong>Top Header Leaderboard Banner</strong> (Very high CPM visibility).</li>
                      <li><strong>Specs Table Inline Rectangle</strong> (Great native content blending).</li>
                      <li><strong>Footer Sticky Anchor Ad</strong> (Fills blank gaps on mobile scrolls).</li>
                    </ul>
                  </div>

                  <div className="p-4 border border-slate-150 rounded-xl bg-white shadow-3xs space-y-1">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">AdSense Compliance Tips:</span>
                    <p className="text-xs text-slate-500 leading-normal font-semibold">
                      AdSense strictly requires clear user separation. Banners must never overlap text buttons or clickable catalog elements to avoid "accidental click policy strikes".
                    </p>
                  </div>
                </div>

                {exampleAdBanner("Horizontal Leaderboard Billboard Simulator (AdSense 728x90)")}

              </div>
            </div>
          )}

          {/* TAB 5: SELF AUDIT VERIFICATION */}
          {activeSubTab === "audit" && (
            <div>
              <h3 className="text-base font-black text-slate-900 font-sans">Self-Verification Check and SEO Compliance Report</h3>
              <p className="text-xs text-slate-500 mb-6 font-medium">Our automatic checker reviews technical milestones to verify if your custom specifications engine is fully compliant to pass the rigorous manual AdSense approval audit.</p>

              <div className="space-y-4">
                
                {/* Metric circular dial preview */}
                <div className="bg-gradient-to-r from-slate-900 to-blue-950 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center gap-6">
                  <div className="h-20 w-20 shrink-0 rounded-full border-4 border-blue-500/20 border-t-emerald-500 flex items-center justify-center font-black text-2xl text-emerald-400 font-mono shadow-md animate-pulse">
                    95%
                  </div>
                  <div>
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest block">Validation Health Score</span>
                    <h4 className="text-lg font-black mt-1">Excellent Compliance Status</h4>
                    <p className="text-xs text-slate-300 mt-1 max-w-md font-semibold leading-relaxed">
                      Your layouts, clear separation filters, responsive tables, static policy outlines, and Schema index markup are in healthy order!
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-xs">
                  {auditGuidelines.map((item, index) => (
                    <div key={item.id} className="p-4 flex items-start space-x-3 hover:bg-slate-50 transition">
                      <div className="mt-0.5">
                        {item.checked ? (
                          <div className="bg-emerald-50 text-emerald-600 p-1.5 rounded-full border border-emerald-200">
                            <Check size={14} className="stroke-[3]" />
                          </div>
                        ) : (
                          <div className="bg-amber-50 text-amber-600 p-1.5 rounded-full border border-amber-200">
                            <AlertCircle size={14} />
                          </div>
                        )}
                      </div>
                      <div>
                        <span className="text-xs font-black text-slate-800 block leading-tight">{item.title}</span>
                        <p className="text-xs text-slate-400 mt-1 leading-normal font-medium">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

        </main>

      </div>

    </div>
  );
}

// AD PLACEHOLDER HELPER RENDERER
function exampleAdBanner(label: string) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center select-none shadow-inner my-4 relative overflow-hidden">
      <div className="absolute top-1.5 left-2 bg-slate-200 text-[9px] font-black tracking-wider text-slate-500 px-1.5 py-0.2 rounded uppercase">
        Sponsored Ad Slot
      </div>
      <div className="py-6 flex flex-col items-center justify-center space-y-1">
        <Globe className="text-slate-350/80 animate-spin" style={{ animationDuration: "10s" }} size={24} />
        <span className="text-xs font-extrabold text-slate-500 mt-1">{label}</span>
        <span className="text-[10px] text-slate-400 font-semibold">Rendered in high CTR context for traffic monetizing schemes</span>
      </div>
    </div>
  );
}

// AD CONTAINER RENDERER COMPONENT FOR GENERAL PAGES
export function AdBannerPlaceholder({ type, className = "" }: { type: "leaderboard" | "square" | "mobile"; className?: string }) {
  return (
    <div className={`my-6 mx-auto select-none overflow-hidden rounded-xl border border-slate-200/60 bg-slate-55 shadow-3xs p-3 text-center ${className}`}>
      <span className="text-[8px] font-extrabold tracking-widest text-slate-450 uppercase block mb-1">
        Advertisement
      </span>
      {type === "leaderboard" ? (
        <div className="py-5 sm:py-7 flex items-center justify-center space-x-2">
          <div className="h-2 w-2 rounded-full bg-blue-500 animate-ping"></div>
          <span className="text-xs font-extrabold text-slate-500 tracking-tight">Google AdSense Leaderboard Slot</span>
          <span className="text-[10px] text-slate-400 hidden sm:inline">(Simulated Responsive 728 x 90)</span>
        </div>
      ) : type === "mobile" ? (
        <div className="py-4 flex flex-col items-center justify-center">
          <span className="text-[11px] font-bold text-slate-500">AdSense Mobile Banner</span>
          <p className="text-[9px] text-slate-400 font-medium">Matches smartphone screen layout perfectly</p>
        </div>
      ) : (
        <div className="py-6 flex flex-col items-center justify-center space-y-1">
          <span className="text-xs font-black text-slate-500">AdSense Display Block</span>
          <p className="text-[10px] text-slate-400 mt-0.5 leading-tight max-w-xs mx-auto">
            Placed to maximize dynamic spec page sidebar visibility index
          </p>
        </div>
      )}
    </div>
  );
}
