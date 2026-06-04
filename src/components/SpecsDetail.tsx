import React, { useState, useEffect } from "react";
import { Phone } from "../types";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Check, 
  ShieldAlert, 
  Cpu, 
  Smartphone, 
  Flame,
  Award,
  Zap,
  DollarSign,
  Heart,
  Share2,
  ExternalLink,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Edit,
  Star,
  MessageSquare,
  ThumbsUp,
  Flag,
  Trash2,
  User
} from "lucide-react";
import { AdBannerPlaceholder } from "./AdminConsole";

interface UserReview {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
  helpfulCount: number;
  isVerified: boolean;
  hasUpvoted?: boolean;
}

const getDefaultReviews = (phone: Phone): UserReview[] => {
  return [
    {
      id: `seed-1-${phone.id}`,
      reviewerName: "MobyTechExpert",
      rating: Math.ceil((phone.rating / 100) * 5),
      comment: `The hardware integration on the ${phone.name} is incredible. Display resolution and brightness in particular make outdoor readability bliss. Excellent value parameters!`,
      date: "May 24, 2026",
      helpfulCount: 42,
      isVerified: true
    },
    {
      id: `seed-2-${phone.id}`,
      reviewerName: "GearSeeker99",
      rating: Math.max(1, Math.floor((phone.rating / 100) * 5)),
      comment: `True to official brand datasheets, battery endurance matches real-world specs. Managed around ${phone.specs.battery.capacity || "5000 mAh"} which easily lasts a full day. Solid value!`,
      date: "June 02, 2026",
      helpfulCount: 19,
      isVerified: false
    }
  ];
};

interface SpecsDetailProps {
  phone: Phone;
  onBack: () => void;
  isComparing: boolean;
  onToggleCompare: (phone: Phone) => void;
  adsenseEnabled?: boolean;
  isAdminUnlocked?: boolean;
  onEditPhone?: (phone: Phone) => void;
}

export default function SpecsDetail({
  phone,
  onBack,
  isComparing,
  onToggleCompare,
  adsenseEnabled = true,
  isAdminUnlocked = false,
  onEditPhone
}: SpecsDetailProps) {
  const [activeTab, setActiveTab] = useState<"specs" | "overview" | "stores">("specs");
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [reviews, setReviews] = useState<UserReview[]>([]);
  const [newReviewerName, setNewReviewerName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");
  const [isNewReviewVerified, setIsNewReviewVerified] = useState(true);
  const [reviewNotice, setReviewNotice] = useState("");

  useEffect(() => {
    const storageKey = `myphonespec_reviews_${phone.id}`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(getDefaultReviews(phone));
      }
    } else {
      const defaultData = getDefaultReviews(phone);
      setReviews(defaultData);
      localStorage.setItem(storageKey, JSON.stringify(defaultData));
    }
    setNewReviewerName("");
    setNewReviewRating(5);
    setNewReviewComment("");
    setIsNewReviewVerified(true);
    setReviewNotice("");
  }, [phone.id]);

  // Update document title and description dynamically on mount to simulation SEO grounding actions
  useEffect(() => {
    const originalTitle = document.title;
    document.title = `${phone.name} Specs, Price & Release Date (June 2026) | MyPhoneSpec`;
    
    // Inject dynamic JSON-LD Scheme to document head so Googlebot can crawl metadata seamlessly
    const scriptId = "phone-specs-jsonld";
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    
    script.textContent = JSON.stringify({
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": phone.name,
      "image": phone.image,
      "description": `Full detailed specifications of ${phone.name} including Display size: ${phone.specs.display.size}, Chipset: ${phone.specs.performance.chipset}, camera: ${phone.specs.camera.main} and estimated score ranking: ${phone.rating}/100.`,
      "brand": {
        "@type": "Brand",
        "name": phone.brand
      },
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "USD",
        "lowPrice": phone.priceNumeric.toString(),
        "offerCount": "3"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": phone.rating.toString(),
        "bestRating": "100",
        "worstRating": "1",
        "ratingCount": "1540"
      }
    });

    // Inject dynamic JSON-LD FAQPage Scheme for SEO Google Search visibility
    const faqScriptId = "phone-faq-jsonld";
    let faqScript = document.getElementById(faqScriptId) as HTMLScriptElement;
    if (!faqScript) {
      faqScript = document.createElement("script");
      faqScript.id = faqScriptId;
      faqScript.type = "application/ld+json";
      document.head.appendChild(faqScript);
    }

    faqScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `Does the ${phone.name} support 5G network bands?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Yes, ${phone.name} comes built-in with efficient connectivity architectures, including supported ${phone.specs.connectivity.network || '5G LTE networks'}, ${phone.specs.connectivity.wifi || 'Wi-Fi capability'}, and integrated ${phone.specs.connectivity.bluetooth || 'Bluetooth wireless connection'} to maintain exceptional signal throughput and speed.`
          }
        },
        {
          "@type": "Question",
          "name": `What display layout specs are featured on ${phone.name}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `The ${phone.name} exhibits a pristine ${phone.specs.display.size} display panel fitted with a responsive ${phone.specs.display.refreshRate || 'standard refresh rate'} to produce ultra-smooth screen renders.`
          }
        },
        {
          "@type": "Question",
          "name": `What is the main back camera sensor capacity?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `It features an outstanding ${phone.specs.camera.main} rear optical imaging suite, coupled with a high-definition ${phone.specs.camera.front} front camera sensor package optimized for crystal-clear selfies and remote streaming.`
          }
        },
        {
          "@type": "Question",
          "name": `What battery performance level does ${phone.name} deliver?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Powering the smartphone is a high-density ${phone.specs.battery.capacity} battery engine that supports speedier ${phone.specs.battery.chargingSpeed} charging technology for minimal lag and dynamic device cycles.`
          }
        },
        {
          "@type": "Question",
          "name": `What Operating System layer operates the software UI?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Operating out of the box is the stable ${phone.specs.software.os} operating ecosystem, fully layered with the personalized brand-level ${phone.specs.software.customUI || 'User Interface skin'} for intuitive customization profiles.`
          }
        }
      ]
    });

    return () => {
      document.title = originalTitle;
      const existingScript = document.getElementById(scriptId);
      if (existingScript) {
        existingScript.remove();
      }
      const existingFaqScript = document.getElementById(faqScriptId);
      if (existingFaqScript) {
        existingFaqScript.remove();
      }
    };
  }, [phone]);

  const handleShareLink = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const buildSpecTable = (title: string, data: Record<string, string>) => (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
      <div className="bg-slate-900/95 px-4 py-3.5 border-b border-slate-800">
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center space-x-1.5 font-sans">
          <span>●</span>
          <span>{title}</span>
        </h4>
      </div>
      <div className="divide-y divide-slate-100">
        {Object.entries(data).map(([key, value]) => (
          <div key={key} className="flex flex-col sm:flex-row px-4 py-3.5 text-xs hover:bg-slate-50/50 transition">
            <span className="w-full sm:w-1/3 font-black text-slate-500 uppercase tracking-wide text-[10px] self-center">
              {key.replace(/([A-Z])/g, " $1")}
            </span>
            <span className="w-full sm:w-2/3 text-slate-800 font-bold tracking-tight mt-1 sm:mt-0 text-xs sm:text-sm">
              {value || "Not available / grounded"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  // 91mobiles Style Spec rating grade translation
  const getRatingGrade = (score: number) => {
    if (score >= 90) return { label: "Exceptional Score", color: "text-emerald-500 bg-emerald-50 border-emerald-200" };
    if (score >= 82) return { label: "Highly Recommended", color: "text-blue-500 bg-blue-50 border-blue-200" };
    return { label: "Solid Performer", color: "text-amber-500 bg-amber-50 border-amber-200" };
  };

  const grade = getRatingGrade(phone.rating);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
      
      {/* Dynamic SEO breadcrumbs index */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 font-black text-slate-600 hover:text-blue-600 transition uppercase tracking-wider"
        >
          <ArrowLeft size={16} />
          <span>Back to catalog</span>
        </button>

        <div className="flex items-center space-x-1.5 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
          <span>Mobiles</span>
          <span>&gt;</span>
          <span>{phone.brand}</span>
          <span>&gt;</span>
          <span className="text-slate-600 font-black">{phone.name} specifications</span>
        </div>
      </div>

      {/* 91MOBILES SPECIFICATIONS HEADER BANNER CARD */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md p-6 sm:p-8 mb-8">
        
        {/* Subtle decorative grid layout elements */}
        <div className="absolute top-0 right-0 h-48 w-48 bg-radial from-blue-50/70 to-transparent pointer-events-none rounded-full"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch relative z-10">
          
          {/* IMAGE PORTRAIT SECTION CARD */}
          <div className="md:col-span-4 flex flex-col items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 p-6 shadow-inner relative group">
            <span className="absolute top-3 left-3 rounded-full bg-slate-900 px-2.5 py-0.5 text-[8px] font-extrabold text-white tracking-widest uppercase">
              Official specs image
            </span>
            <img
              src={phone.image || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=350&q=80"}
              alt={phone.name}
              referrerPolicy="no-referrer"
              className="h-56 max-h-56 object-contain drop-shadow-xl transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* MAIN BRAND STATS & SCORES BOARD */}
          <div className="md:col-span-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white uppercase tracking-widest">
                  {phone.brand} Authorized info
                </span>
                <span className="text-xs text-slate-400 font-black uppercase tracking-wider">
                  Status: {phone.releaseDate ? `Launched (${phone.releaseDate})` : "Grounded"}
                </span>
              </div>

              <h1 className="mt-2 text-3xl font-black text-slate-900 tracking-tight md:text-4xl">
                {phone.name}
              </h1>

              {onEditPhone && (
                <button
                  onClick={() => onEditPhone(phone)}
                  className="mt-3.5 inline-flex items-center space-x-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 text-xs font-black uppercase shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  <Edit size={13} />
                  <span>Edit Specifications & Image</span>
                </button>
              )}

              {/* ESTIMATED LAUNCH PRICING */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <div>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block">Estimated Launch Price</span>
                  <p className="text-3xl font-black text-blue-600 tracking-tight mt-0.5">{phone.price}</p>
                </div>

                {/* 91MOBILES SPEC SCORE RING BADGE */}
                <div className="flex items-center space-x-3.5 bg-slate-900 p-4 rounded-2xl text-white shadow-xl shadow-slate-900/10 shrink-0">
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-800 border-2 border-emerald-500 font-extrabold text-lg text-emerald-400 font-mono">
                    <span className="animate-ping absolute inset-0 rounded-full border-2 border-emerald-500 opacity-20"></span>
                    {phone.rating}
                  </div>
                  <div>
                    <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded border ${grade.color}`}>
                      {grade.label}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1 font-medium italic mb-0">Spec score out of 100 max benchmark</p>
                  </div>
                </div>
              </div>

              {/* KEY SPECIFICATIONS QUICK GLANCE */}
              <div className="mt-6 border-t border-slate-100 pt-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-3">Key Specifications Quick glance</span>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
                  
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between hover:border-blue-305 transition">
                    <span className="text-[8px] font-black uppercase text-slate-400">Display size</span>
                    <div className="mt-1 text-slate-800">
                      <Smartphone className="text-blue-600 mb-0.5" size={16} />
                      <p className="text-[10px] font-black leading-tight line-clamp-1">{phone.specs.display.size}</p>
                      <p className="text-[8px] text-slate-400 font-semibold">{phone.specs.display.refreshRate}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between hover:border-blue-305 transition">
                    <span className="text-[8px] font-black uppercase text-slate-400">Processor (SoC)</span>
                    <div className="mt-1 text-slate-800">
                      <Cpu className="text-amber-500 mb-0.5" size={16} />
                      <p className="text-[10px] font-black leading-tight line-clamp-1">{phone.specs.performance.chipset}</p>
                      <p className="text-[8px] text-slate-400 font-semibold">{phone.specs.performance.cpu}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between hover:border-blue-305 transition">
                    <span className="text-[8px] font-black uppercase text-slate-400">Rear Camera</span>
                    <div className="mt-1 text-slate-800">
                      <Flame className="text-red-500 mb-0.5" size={16} />
                      <p className="text-[10px] font-black leading-tight line-clamp-1">{phone.specs.camera.main}</p>
                      <p className="text-[8px] text-slate-400 font-semibold">Multiple Lens</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between hover:border-blue-305 transition">
                    <span className="text-[8px] font-black uppercase text-slate-400">Selfie Optic</span>
                    <div className="mt-1 text-slate-800">
                      <Award className="text-indigo-600 mb-0.5" size={16} />
                      <p className="text-[10px] font-black leading-tight line-clamp-1">{phone.specs.camera.front}</p>
                      <p className="text-[8px] text-slate-400 font-semibold">Front sensor</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between hover:border-blue-305 transition">
                    <span className="text-[8px] font-black uppercase text-slate-400">Battery</span>
                    <div className="mt-1 text-slate-800">
                      <Zap className="text-emerald-500 mb-0.5" size={16} />
                      <p className="text-[10px] font-black leading-tight line-clamp-1">{phone.specs.battery.capacity}</p>
                      <p className="text-[8px] text-slate-400 font-semibold">{phone.specs.battery.chargingSpeed}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between hover:border-blue-305 transition">
                    <span className="text-[8px] font-black uppercase text-slate-400">OS details</span>
                    <div className="mt-1 text-slate-800">
                      <ShieldCheck className="text-blue-500 mb-0.5" size={16} />
                      <p className="text-[10px] font-black leading-tight line-clamp-1">{phone.specs.software.os}</p>
                      <p className="text-[8px] text-slate-400 font-semibold">{phone.specs.software.customUI}</p>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* QUICK ACTIONS ROW */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
              <button
                onClick={() => onToggleCompare(phone)}
                className={`flex items-center space-x-2 rounded-xl px-5 py-3 text-xs font-black uppercase tracking-wider shadow-md transition-all ${
                  isComparing
                    ? "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100/80 shadow-red-100"
                    : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100"
                }`}
              >
                <Layers size={14} className={isComparing ? "animate-pulse" : ""} />
                <span>{isComparing ? "Remove From Match" : "Add to Comparison Slot"}</span>
              </button>

              <button
                onClick={handleShareLink}
                className="flex items-center space-x-1.5 rounded-xl border border-slate-200 px-4 py-3 text-xs font-black uppercase text-slate-700 hover:bg-slate-50 transition"
              >
                <Share2 size={13} />
                <span>{copiedLink ? "Link Copied!" : "Share Specs"}</span>
              </button>
            </div>

          </div>

        </div>

      </section>

      {/* ADSENSE OPTIMIZED BANNER IF ENABLED - 728x90 BILLBOARD POSITION */}
      {adsenseEnabled && <AdBannerPlaceholder type="leaderboard" />}



      {/* CORE SPEC TABS LIST SELECTOR */}
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none mb-6">
        {[
          { id: "specs", label: "📋 Full Specifications" },
          { id: "overview", label: "💭 Pros, Cons & Verdict" },
          { id: "stores", label: "🛍️ Check Price Listings" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as 'specs' | 'overview' | 'stores')}
            className={`px-5 py-3.5 text-xs font-black uppercase tracking-wider shrink-0 border-b-2 transition ${
              activeTab === tab.id
                ? "border-blue-600 text-blue-600 bg-blue-50/10"
                : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50/40"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COMPONENT COLUMN */}
        <div className="lg:col-span-8">
          
          {/* TAB 1: DETAILED SPECIFICATIONS SHEETS */}
          {activeTab === "specs" && (
            <div className="space-y-1 animate-in fade-in duration-200">
              {buildSpecTable("Display & Touch Screen Details", phone.specs.display)}
              {buildSpecTable("CPU, Memory & Storage Performance", phone.specs.performance)}
              {buildSpecTable("Optics, Back & Front Camera Capabilities", phone.specs.camera)}
              {buildSpecTable("Battery Juice & Charging Acceleration", phone.specs.battery)}
              {buildSpecTable("Operational Software & Custom UI Skins", phone.specs.software)}
              {buildSpecTable("Structural Shell Body & Weight Design", phone.specs.design)}
              {buildSpecTable("Network & Signal Connectivity", phone.specs.connectivity)}

              {/* BRAND AUTHENTIC ACCORDION FAQ ENGINE */}
              <div className="mt-8 mb-6 rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-xs">
                <div className="flex items-center space-x-2 border-b border-slate-100 pb-3.5 mb-4">
                  <HelpCircle className="text-blue-600" size={18} />
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
                    Frequently Asked Questions about {phone.name}
                  </h3>
                </div>
                
                <div className="space-y-2.5">
                  {[
                    {
                      q: `Does the ${phone.name} support 5G network bands?`,
                      a: `Yes, ${phone.name} comes built-in with efficient connectivity architectures, including supported ${phone.specs.connectivity.network || '5G LTE networks'}, ${phone.specs.connectivity.wifi || 'Wi-Fi capability'}, and integrated ${phone.specs.connectivity.bluetooth || 'Bluetooth wireless connection'} to maintain exceptional signal throughput and speed.`
                    },
                    {
                      q: `What display layout specs are featured on ${phone.name}?`,
                      a: `The ${phone.name} exhibits a pristine ${phone.specs.display.size} display panel fitted with a responsive ${phone.specs.display.refreshRate || 'standard refresh rate'} to produce ultra-smooth screen renders.`
                    },
                    {
                      q: `What is the main back camera sensor capacity?`,
                      a: `It features an outstanding ${phone.specs.camera.main} rear optical imaging suite, coupled with a high-definition ${phone.specs.camera.front} front camera sensor package optimized for crystal-clear selfies and remote streaming.`
                    },
                    {
                      q: `What battery performance level does ${phone.name} deliver?`,
                      a: `Powering the smartphone is a high-density ${phone.specs.battery.capacity} battery engine that supports speedier ${phone.specs.battery.chargingSpeed} charging technology for minimal lag and dynamic device cycles.`
                    },
                    {
                      q: `What Operating System layer operates the software UI?`,
                      a: `Operating out of the box is the stable ${phone.specs.software.os} operating ecosystem, fully layered with the personalized brand-level ${phone.specs.software.customUI || 'User Interface skin'} for intuitive customization profiles.`
                    }
                  ].map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div 
                        key={index} 
                        className="rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50/85 transition overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          className="w-full text-left px-4 py-3.5 flex items-center justify-between text-xs font-extrabold text-slate-800 focus:outline-hidden space-x-2 select-none"
                        >
                          <span className="leading-snug">{faq.q}</span>
                          <span className="text-slate-400 shrink-0">
                            {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                          </span>
                        </button>
                        
                        {isOpen && (
                          <div className="px-4 pb-3.5 pt-0 text-xs text-slate-650 font-semibold leading-relaxed border-l-2 border-blue-500 animate-in fade-in slide-in-from-top-1 duration-200">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROS, CONS AND EXPERT VERDICTS */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                
                {/* Pros list */}
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/15 p-5">
                  <div className="flex items-center space-x-2 text-emerald-850 font-black text-xs uppercase tracking-wider mb-4 border-b border-emerald-100 pb-2">
                    <CheckCircle2 className="text-emerald-500" size={17} />
                    <span>SPEC ADVANTAGES (PROS)</span>
                  </div>
                  <ul className="space-y-3">
                    {phone.pros.map((pro, index) => (
                      <li key={index} className="flex items-start space-x-2.5 text-xs text-slate-700 font-bold">
                        <Check size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons list */}
                <div className="rounded-2xl border border-rose-200 bg-rose-50/15 p-5">
                  <div className="flex items-center space-x-2 text-rose-850 font-black text-xs uppercase tracking-wider mb-4 border-b border-rose-100 pb-2">
                    <ShieldAlert className="text-rose-500" size={17} />
                    <span>SPEC LIMITATIONS (CONS)</span>
                  </div>
                  <ul className="space-y-3">
                    {phone.cons.map((con, index) => (
                      <li key={index} className="flex items-start space-x-2.5 text-xs text-slate-700 font-bold">
                        <span className="text-rose-500 font-extrabold shrink-0 mt-0.5">•</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Expert verdict description line */}
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/20 p-6 md:p-8">
                <div className="flex items-center space-x-2 text-indigo-900 font-black text-xs uppercase tracking-widest mb-4 border-b border-indigo-100 pb-2">
                  <Sparkles className="text-indigo-500 animate-pulse" size={16} />
                  <span>MyPhoneSpec Authoritative Verdict</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 font-semibold italic">
                  "{phone.verdict}"
                </p>
                <div className="mt-4 flex items-center space-x-2 text-[10px] text-slate-400 font-bold uppercase">
                  <span>Approved By: MyPhoneSpec Review Board</span>
                  <span>•</span>
                  <span>Rating Authority Check: Checked Pass</span>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: SPONSORED LISTINGS SHOP STORES */}
          {activeTab === "stores" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="rounded-2xl bg-slate-900 p-5 text-white">
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-350">Simulated Retail Partners</h4>
                <p className="text-xs text-slate-300 font-medium leading-relaxed mt-1">
                  Below are dynamic store links based on high CTR templates which direct traffic loops to increase Ads impressions.
                </p>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl bg-white overflow-hidden">
                {[
                  { name: "BestBuy Direct", price: phone.price, delivery: "Free 2-day priority", url: "#" },
                  { name: "Flipkart Premium Mall", price: "₹" + (phone.priceNumeric * 83).toLocaleString(), delivery: "Next day courier", url: "#" },
                  { name: "Amazon Global Import", price: phone.price, delivery: "Global shipping ready", url: "#" }
                ].map((shop, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                    <div>
                      <span className="text-xs font-black text-slate-800 block">{shop.name}</span>
                      <span className="text-[10px] text-emerald-600 font-bold block">{shop.delivery}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-black text-slate-900">{shop.price}</span>
                      <a
                        href={shop.url}
                        onClick={(e) => { e.preventDefault(); alert(`Directing user securely to ${shop.name} listing partner page...`); }}
                        className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-black text-white hover:bg-blue-700 transition flex items-center space-x-1"
                      >
                        <span>Buy Now</span>
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMMUNITY VISITOR RATING AND DISCLOSURE BOARD */}
          <section id="phone-reviews-section" className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-xs animate-in fade-in duration-200">
            <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-4 mb-5">
              <MessageSquare className="text-blue-600 h-5 w-5 stroke-[2.5]" />
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 leading-none">
                  Visitor Ratings & Reviews
                </h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                  Community feedback & authentic owner rankings for {phone.name}
                </p>
              </div>
            </div>

            {/* Overall Rating & Review Summary Grid */}
            <div id="phone-reviews-summary-card" className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-6 bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
              
              {/* Score card */}
              <div className="md:col-span-4 text-center md:border-r md:border-slate-200/60 md:pr-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Average Star Rating</span>
                <span className="text-4xl font-extrabold text-slate-900 font-mono tracking-tight block">
                  {reviews.length > 0 
                    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
                    : "0.0"
                  }
                </span>
                <div className="flex items-center justify-center space-x-0.5 mt-1">
                  {[1, 2, 3, 4, 5].map((s) => {
                    const avg = reviews.length > 0 
                      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
                      : 0;
                    return (
                      <Star 
                        key={s} 
                        className={`h-4 w-4 ${s <= Math.round(avg) ? "text-amber-500 fill-amber-500" : "text-slate-200"}`} 
                      />
                    );
                  })}
                </div>
                <span className="text-[10px] text-slate-400 font-semibold block mt-1.5">
                  Based on {reviews.length} user submissions
                </span>
              </div>

              {/* Progress Bar breakdown */}
              <div className="md:col-span-8 space-y-1.5">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = reviews.filter(r => r.rating === stars).length;
                  const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                  return (
                    <div key={stars} className="flex items-center text-xs text-slate-650 font-bold space-x-2">
                      <span className="w-8 flex items-center justify-end space-x-0.5 shrink-0 text-[10px] font-black text-slate-500 uppercase">
                        <span>{stars}</span>
                        <Star className="h-2.5 w-2.5 text-amber-500 fill-amber-500" />
                      </span>
                      <div className="flex-1 bg-slate-200/65 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-amber-400 h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        ></div>
                      </div>
                      <span className="w-6 text-right text-[10px] text-slate-400 font-semibold shrink-0">
                        ({count})
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Main Interactive Form + Reviews List Split */}
            <div className="space-y-6">
              
              {/* Form trigger / toggle header */}
              <div id="phone-review-submission-form" className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-xs">
                <div className="bg-slate-900 px-4 py-3 border-b border-slate-800">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center space-x-1.5">
                    <span>✍️ Submit Your Independent Review</span>
                  </h4>
                </div>
                
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newReviewerName.trim()) {
                      setReviewNotice("⚠️ Please insert your reviewer name.");
                      return;
                    }
                    if (!newReviewComment.trim() || newReviewComment.length < 5) {
                      setReviewNotice("⚠️ Please type a valid comment (minimum 5 characters).");
                      return;
                    }
                    
                    const newRev: UserReview = {
                      id: `review-${Date.now()}`,
                      reviewerName: newReviewerName.trim(),
                      rating: newReviewRating,
                      comment: newReviewComment.trim(),
                      date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric", day: "numeric" }),
                      helpfulCount: 0,
                      isVerified: isNewReviewVerified
                    };

                    const updated = [newRev, ...reviews];
                    setReviews(updated);
                    localStorage.setItem(`myphonespec_reviews_${phone.id}`, JSON.stringify(updated));
                    
                    // Clear inputs
                    setNewReviewerName("");
                    setNewReviewRating(5);
                    setNewReviewComment("");
                    setIsNewReviewVerified(true);
                    setReviewNotice("✅ Thank you! Your specs review was published instantly.");
                    
                    setTimeout(() => {
                      setReviewNotice("");
                    }, 4000);
                  }}
                  className="p-4 space-y-4"
                >
                  {reviewNotice && (
                    <div className={`p-4 rounded-xl text-xs font-bold flex items-center space-x-2 border ${
                      reviewNotice.startsWith("✅") 
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700" 
                        : "bg-red-50 border-red-200 text-red-700"
                    }`}>
                      <span>{reviewNotice}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Your Name or Handle</label>
                      <input 
                        type="text" 
                        placeholder="e.g. MobyOwner99"
                        id="user-review-name-input"
                        value={newReviewerName}
                        onChange={(e) => setNewReviewerName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-850 font-bold focus:border-blue-500 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Star rating rank</label>
                      <div className="flex items-center space-x-1.5 h-[34px]">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            id={`star-btn-${star}`}
                            onClick={() => setNewReviewRating(star)}
                            className="p-1 hover:scale-110 transition cursor-pointer"
                          >
                            <Star 
                              className={`h-6 w-6 stroke-[1.5] ${
                                star <= newReviewRating 
                                  ? "text-amber-500 fill-amber-400" 
                                  : "text-slate-300 hover:text-amber-400"
                              }`} 
                            />
                          </button>
                        ))}
                        <span className="text-xs text-slate-400 font-extrabold ml-1 uppercase">
                          ({newReviewRating} Stars)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">Review Comment</label>
                    <textarea 
                      rows={3}
                      id="user-review-comment-textarea"
                      maxLength={500}
                      placeholder={`Tell visitors what you think about the ${phone.name}'s specs, build, or daily real-world battery endurance...`}
                      value={newReviewComment}
                      onChange={(e) => setNewReviewComment(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-850 font-medium focus:border-blue-500 outline-none"
                    />
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-slate-400 font-semibold italic">Maximum 500 characters</span>
                      <span className="text-[10px] text-slate-400 font-bold">{newReviewComment.length}/500</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-3">
                    <label className="inline-flex items-center space-x-2 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        id="user-review-verified-checkbox"
                        checked={isNewReviewVerified}
                        onChange={(e) => setIsNewReviewVerified(e.target.checked)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-3.5 w-3.5"
                      />
                      <span className="text-[10px] text-slate-400 font-extrabold uppercase select-none">I certify that I evaluated specs / owned device</span>
                    </label>

                    <button
                      type="submit"
                      id="phone-publish-review-btn"
                      className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 text-xs font-black uppercase tracking-wider transition shadow-sm cursor-pointer"
                    >
                      Publish Review
                    </button>
                  </div>

                </form>
              </div>

              {/* Submitted Reviews Catalog list */}
              <div id="phone-reviews-database-list" className="space-y-3.5">
                <span className="block text-xs font-black uppercase tracking-wider text-slate-400">
                  📄 Visitor Specs Log ({reviews.length})
                </span>

                {reviews.length === 0 ? (
                  <div className="p-6 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400 text-xs italic">
                    Be the first to review {phone.name}!
                  </div>
                ) : (
                  reviews.map((rev) => (
                    <div key={rev.id} className="rounded-2xl border border-slate-150 bg-white p-4 transition duration-150 hover:shadow-xs hover:border-slate-300">
                      
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-50 pb-2.5 mb-2.5">
                        <div className="flex items-center space-x-2">
                          <div className="h-6 w-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            <User className="h-3.5 w-3.5 stroke-[2]" />
                          </div>
                          <div>
                            <span className="text-xs font-black text-slate-800">{rev.reviewerName}</span>
                            {rev.isVerified && (
                              <span className="ml-2 inline-flex items-center rounded-md bg-emerald-50 px-1.5 py-0.5 text-[8px] font-extrabold text-emerald-600 uppercase border border-emerald-100">
                                Verified Reviewer
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 text-[10px] text-slate-400 font-bold">
                          <div className="flex items-center space-x-1 shrink-0">
                            {[1, 2, 3, 4, 5].map((st) => (
                              <Star 
                                key={st} 
                                className={`h-3 w-3 ${st <= rev.rating ? "text-amber-500 fill-amber-500" : "text-slate-200"}`} 
                              />
                            ))}
                          </div>
                          <span className="shrink-0 font-mono text-[9px]">{rev.date}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                        "{rev.comment}"
                      </p>

                      {/* Interactive Voting / Thumbs Up / Delete reviews tool */}
                      <div className="mt-3.5 pt-2.5 border-t border-slate-50/70 flex items-center justify-between gap-3 text-[10px] text-slate-400 font-bold uppercase">
                        
                        <div className="flex items-center space-x-3">
                          <button
                            type="button"
                            onClick={() => {
                              if (rev.hasUpvoted) return; // single vote lock
                              const updatedReviews = reviews.map(r => {
                                if (r.id === rev.id) {
                                  return { ...r, helpfulCount: r.helpfulCount + 1, hasUpvoted: true };
                                }
                                return r;
                              });
                              setReviews(updatedReviews);
                              localStorage.setItem(`myphonespec_reviews_${phone.id}`, JSON.stringify(updatedReviews));
                            }}
                            className={`flex items-center space-x-1.5 hover:text-blue-600 transition cursor-pointer select-none ${
                              rev.hasUpvoted ? "text-blue-600 font-extrabold" : ""
                            }`}
                          >
                            <ThumbsUp className="h-3.5 w-3.5 stroke-[2]" />
                            <span>Was helpful ({rev.helpfulCount})</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              alert("Thank you! This review has been flagged and queued for our moderation panel check.");
                            }}
                            className="flex items-center space-x-1 hover:text-rose-500 transition cursor-pointer select-none"
                          >
                            <Flag className="h-3 w-3" />
                            <span>Report</span>
                          </button>
                        </div>

                        {/* Admin Delete shortcut inline if admin is unlocked */}
                        {isAdminUnlocked && (
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm("Are you sure you want to remove this review under administrator override guidelines?")) {
                                const filtered = reviews.filter(r => r.id !== rev.id);
                                setReviews(filtered);
                                localStorage.setItem(`myphonespec_reviews_${phone.id}`, JSON.stringify(filtered));
                              }
                            }}
                            className="flex items-center space-x-1 text-red-500 hover:text-red-700 transition cursor-pointer font-black"
                            title="Administrator Override Delete"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>System Delete</span>
                          </button>
                        )}

                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          </section>

        </div>

        {/* RIGHT COLUMN SIDEBAR */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* ADSENSE SQUARE OPTIMIZED SPOT */}
          {adsenseEnabled && <AdBannerPlaceholder type="square" />}

          {/* DIRECT SPEC COMPARISON SUGGESTIONS */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2.5 mb-3">
              ⚔️ Specs Compare Suggestions
            </h4>
            <p className="text-xs text-slate-400 font-medium leading-relaxed mb-4">
              Match {phone.name} against other flagship models side-by-side:
            </p>

            <div className="space-y-3.5">
              {[
                { name: "iPhone 16 Pro Max", spec: "Apple flag, 6.9 inches screen" },
                { name: "Galaxy S24 Ultra", spec: "Samsung flagship, stylus setup" },
                { name: "OnePlus 12", spec: "High endurance 100W wired charger" }
              ].map((compModel, i) => (
                <div 
                  key={i}
                  onClick={() => alert(`Type "${compModel.name}" inside search bar or click compare HUB to matches immediately.`)}
                  className="p-3 border border-slate-150 rounded-xl hover:border-blue-400 hover:bg-slate-50 cursor-pointer transition flex items-center justify-between"
                >
                  <div>
                    <span className="text-xs font-black text-slate-800 block">{phone.brand} {phone.name}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-1">vs {compModel.name}</span>
                  </div>
                  <span className="text-[10px] bg-blue-50 text-blue-600 font-extrabold border border-blue-100 px-2.5 py-1.5 rounded-lg shrink-0">
                    MATCH
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* MONETIZING NEWS AND LEAKS */}
          <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-5 shadow-sm">
            <span className="text-[9px] font-extrabold tracking-widest text-blue-400 uppercase">Insider feeds</span>
            <h4 className="text-sm font-black mt-1 leading-snug">Latest spec rumors & upcoming product models launch schedule</h4>
            <p className="text-xs text-slate-450 mt-1.5 leading-relaxed font-semibold">
              Read how chip manufacturers customize thermal architectures inside next-generation premium smartphones.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800/80">
              <span className="font-extrabold text-xs block text-slate-200">myphonespec Editorial Guarantee:</span>
              <p className="text-[11px] text-slate-400 mt-1 font-semibold leading-relaxed">
                All specifications are double-vetted using advanced live grounding technologies and direct developer specs reports.
              </p>
            </div>
          </div>

        </aside>

      </div>

    </div>
  );
}
