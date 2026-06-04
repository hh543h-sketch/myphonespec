import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import PhoneCard from "./components/PhoneCard";
import SpecsDetail from "./components/SpecsDetail";
import AdvancedFinder from "./components/AdvancedFinder";
import CompareHub from "./components/CompareHub";
import BlogFeed from "./components/BlogFeed";
import AdminConsole, { AdBannerPlaceholder } from "./components/AdminConsole";
import { Phone, NewsArticle } from "./types";
import { PRESET_PHONES, MOCK_NEWS } from "./data/phonesData";
import { Search, Sparkles, Smartphone, Award, Flame, Filter, HelpCircle, AlertCircle, Heart, Navigation, Eye, Check, X } from "lucide-react";

export default function App() {
  // Navigation / Tabs state
  const [activeTab, setActiveTab] = useState<string>("mobiles");
  const [isSeparateAdmin, setIsSeparateAdmin] = useState<boolean>(false);

  // Admin security credentials state
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    return localStorage.getItem("myphonespec_admin_unlocked") === "true";
  });
  const [adminPin, setAdminPin] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");
  
  // Dynamic backend loaded phones / fallbacks
  const [phones, setPhones] = useState<Phone[]>(PRESET_PHONES);
  const [news, setNews] = useState<NewsArticle[]>(MOCK_NEWS);
  
  // Selected Profile details panel
  const [selectedPhone, setSelectedPhone] = useState<Phone | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  // Preloaded data for seamless admin edit shortcuts
  const [preloadedPhoneId, setPreloadedPhoneId] = useState<string | null>(null);
  const [preloadedArticleId, setPreloadedArticleId] = useState<string | null>(null);

  // virtual Adsense and custom SEO indicators
  const [adsenseEnabled, setAdsenseEnabled] = useState<boolean>(true);
  const [siteTitle, setSiteTitle] = useState<string>("MyPhoneSpec.com | Comprehensive Original Specifications & Leaks Engine");
  const [siteMetaDescription, setSiteMetaDescription] = useState<string>("Compare custom flagships side-by-side. Dynamic grounded lookup tool provides release date estimates, camera hardware detail layouts, pricing models.");
  const [activePolicy, setActivePolicy] = useState<"privacy" | "editorial" | "disclaimer" | "terms" | "about" | "contact" | null>(null);

  // Search input tracking
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSearchingGrounded, setIsSearchingGrounded] = useState<boolean>(false);
  const [searchResults, setSearchResults] = useState<Phone[]>([]);
  const [searchFeedback, setSearchFeedback] = useState<string>("");

  // Hot category filters on homepage
  const [activeBrandFilter, setActiveBrandFilter] = useState<string>("All");

  // Comparison checklist (with local storage caching for maximum fidelity)
  const [compareList, setCompareList] = useState<Phone[]>(() => {
    const saved = localStorage.getItem("compare_specs_list");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        return [];
      }
    }
    return [];
  });

  // Persist compare list updates
  useEffect(() => {
    localStorage.setItem("compare_specs_list", JSON.stringify(compareList));
  }, [compareList]);

  // Read backend updates & sniff for admin parameter triggers
  useEffect(() => {
    fetchPhones();
    fetchNews();

    const checkAdminRoute = () => {
      const params = new URLSearchParams(window.location.search);
      const isWordAdmin = 
        window.location.pathname === "/admin" || 
        window.location.pathname.startsWith("/admin/") ||
        window.location.hash === "#admin" || 
        window.location.hash.startsWith("#/admin") ||
        params.get("admin") === "true";
      
      if (isWordAdmin) {
        setIsSeparateAdmin(true);
        setActiveTab("admin");
      }
    };

    checkAdminRoute();

    // Listen to hash, state and query string variations
    window.addEventListener("hashchange", checkAdminRoute);
    window.addEventListener("popstate", checkAdminRoute);

    return () => {
      window.removeEventListener("hashchange", checkAdminRoute);
      window.removeEventListener("popstate", checkAdminRoute);
    };
  }, []);

  const fetchPhones = async () => {
    try {
      const res = await fetch("/api/phones");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setPhones(data);
        }
      }
    } catch (err) {
      console.warn("Backend /api/phones lookup failed, fallback to local presets indices.", err);
    }
  };

  const fetchNews = async () => {
    try {
      const res = await fetch("/api/news");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setNews(data);
        }
      }
    } catch (err) {
      console.warn("Backend /api/news lookup failed.", err);
    }
  };

  // Structured target search query
  const handleTriggerSearch = async (queryStr: string) => {
    const cleanQuery = queryStr.trim();
    if (!cleanQuery) return;

    setIsSearchingGrounded(true);
    setSearchFeedback(`Reviewing local indexes for "${cleanQuery}"...`);

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(cleanQuery)}`);
      
      setSearchFeedback(`Calling Grounded Gemini Spectrometers. Crawling specifications live...`);
      
      if (res.ok) {
        const results: Phone[] = await res.json();
        
        if (Array.isArray(results) && results.length > 0) {
          // Add newly discovered device to state list
          setPhones(prev => {
            const list = [...prev];
            results.forEach(p => {
              if (!list.some(existing => existing.id === p.id)) {
                list.push(p);
              }
            });
            return list;
          });

          // Focus the profile specs details
          setSelectedPhone(results[0]);
          setActiveTab("mobiles");
          setSearchResults(results);
        } else {
          // If no grounded match was returned
          alert(`Grounding model search finished, but could not parse specifications for "${cleanQuery}". Try a realistic model name like Samsung Galaxy A55 or Apple iPhone 15.`);
        }
      } else {
        alert("A temporary search connection challenge occurred. Retrying shortly.");
      }
    } catch (err) {
      console.error("Search error:", err);
    } finally {
      setIsSearchingGrounded(false);
      setSearchFeedback("");
    }
  };

  // Compare helpers
  const handleToggleCompare = (phone: Phone) => {
    setCompareList(prev => {
      const exists = prev.some(p => p.id === phone.id);
      if (exists) {
        return prev.filter(p => p.id !== phone.id);
      } else {
        if (prev.length >= 4) {
          alert("Comparison lists are capped at maximum 4 mobile devices side-by-side, same as 91mobiles.");
          return prev;
        }
        return [...prev, phone];
      }
    });
  };

  const handleRemoveCompare = (id: string) => {
    setCompareList(prev => prev.filter(p => p.id !== id));
  };

  const handleClearCompare = () => {
    setCompareList([]);
  };

  const handleAddCompareDirect = (phone: Phone) => {
    setCompareList(prev => {
      if (prev.some(p => p.id === phone.id)) return prev;
      if (prev.length >= 4) {
        alert("Comparison lists are capped at maximum 4 mobile devices.");
        return prev;
      }
      return [...prev, phone];
    });
  };

  // SEO dynamic updates and metadata triggers on mount / state shifts
  useEffect(() => {
    if (!selectedPhone) {
      document.title = siteTitle;
      
      let descEl = document.querySelector('meta[name="description"]');
      if (!descEl) {
        descEl = document.createElement("meta");
        descEl.setAttribute("name", "description");
        document.head.appendChild(descEl);
      }
      descEl.setAttribute("content", siteMetaDescription);
    }
  }, [siteTitle, siteMetaDescription, selectedPhone]);

  // catalog data dynamic addition and updates logic
  const handleAddPhone = async (newPh: Phone) => {
    setPhones(prev => [newPh, ...prev]);
    try {
      await fetch("/api/phones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPh)
      });
    } catch (err) {
      console.warn("Could not persist new phone spec card to backend.", err);
    }
  };

  const handleUpdatePhone = async (updatedPh: Phone) => {
    setPhones(prev => prev.map(p => p.id === updatedPh.id ? updatedPh : p));
    if (selectedPhone?.id === updatedPh.id) {
      setSelectedPhone(updatedPh);
    }
    try {
      await fetch(`/api/phones/${updatedPh.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPh)
      });
    } catch (err) {
      console.warn("Could not persist updated phone spec card to backend.", err);
    }
  };

  const handleDeletePhone = async (id: string) => {
    setPhones(prev => prev.filter(p => p.id !== id));
    setCompareList(prev => prev.filter(p => p.id !== id));
    if (selectedPhone?.id === id) {
      setSelectedPhone(null);
    }
    try {
      await fetch(`/api/phones/${id}`, {
        method: "DELETE"
      });
    } catch (err) {
      console.warn("Could not delete phone spec card on backend.", err);
    }
  };

  const handleAddArticle = async (newArt: NewsArticle) => {
    setNews(prev => [newArt, ...prev]);
    try {
      await fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newArt)
      });
    } catch (err) {
      console.warn("Could not save new leak article to backend.", err);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    setNews(prev => prev.filter(a => a.id !== id));
    if (selectedArticle?.id === id) {
      setSelectedArticle(null);
    }
    try {
      await fetch(`/api/news/${id}`, {
        method: "DELETE"
      });
    } catch (err) {
      console.warn("Could not delete article from backend.", err);
    }
  };

  const handleUpdateArticle = async (updatedArt: NewsArticle) => {
    setNews(prev => prev.map(a => a.id === updatedArt.id ? updatedArt : a));
    if (selectedArticle?.id === updatedArt.id) {
      setSelectedArticle(updatedArt);
    }
    try {
      await fetch(`/api/news/${updatedArt.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedArt)
      });
    } catch (err) {
      console.warn("Could not update article on backend.", err);
    }
  };

  // Filter phones by brand selection on home page
  const filteredHomePhones = React.useMemo(() => {
    if (activeBrandFilter === "All") return phones;
    return phones.filter(p => p.brand.toLowerCase() === activeBrandFilter.toLowerCase());
  }, [phones, activeBrandFilter]);

  // Pre-load quick metrics
  const bestSpecMobilesList = React.useMemo(() => {
    return [...phones].sort((a, b) => b.rating - a.rating).slice(0, 5);
  }, [phones]);

  if (isSeparateAdmin) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-blue-600 selection:text-white antialiased font-sans">
        {/* Isolated admin header */}
        <header className="border-b border-slate-800 bg-slate-950 px-6 py-4 shadow-lg sticky top-0 z-50">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => {
              setIsSeparateAdmin(false);
              setActiveTab("mobiles");
              window.location.hash = "";
              const url = new URL(window.location.href);
              url.searchParams.delete("admin");
              window.history.pushState(null, "", url.pathname + url.search);
            }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-black text-xl shadow-md">
                M
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white block">
                  myphone<span className="text-blue-500">spec</span>.com
                </span>
                <span className="text-[10px] text-slate-400 block -mt-1 font-bold">Uncluttered Administrator Portal</span>
              </div>
            </div>
            
            <button
              onClick={() => {
                setIsSeparateAdmin(false);
                setActiveTab("mobiles");
                window.location.hash = "";
                const url = new URL(window.location.href);
                url.searchParams.delete("admin");
                window.history.pushState(null, "", url.pathname + url.search);
              }}
              className="rounded-xl border border-slate-800 bg-slate-905 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 transition shadow-sm cursor-pointer"
            >
              ← Back to Consumer Site
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-4 md:p-6 pb-20">
          {!isAdminUnlocked ? (
            <div className="mx-auto max-w-md my-16 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-2xl text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-950 text-blue-400 mb-5 border border-blue-900/40">
                  <Smartphone className="animate-bounce" size={26} />
                </div>
                <h2 className="text-xl font-black text-white tracking-tight">Isolated Admin Portal</h2>
                <p className="text-xs text-slate-400 mt-2 font-medium">To edit or delete specifications and blog leaks, authenticate with the admin passcode.</p>
                
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (adminPin.toLowerCase() === "admin" || adminPin === "admin123" || adminPin === "91mobiles") {
                      setIsAdminUnlocked(true);
                      localStorage.setItem("myphonespec_admin_unlocked", "true");
                      setLoginError("");
                    } else {
                      setLoginError("Invalid secret passcode. Please try again.");
                    }
                  }}
                  className="mt-6 space-y-4"
                >
                  <div>
                    <input
                      type="password"
                      placeholder="Enter Admin Passcode"
                      value={adminPin}
                      onChange={(e) => setAdminPin(e.target.value)}
                      className="w-full text-center rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm font-bold tracking-widest text-slate-100 placeholder-slate-500 outline-none focus:border-blue-500 focus:bg-slate-950 focus:ring-4 focus:ring-blue-950/40"
                      required
                    />
                  </div>
                  
                  {loginError && (
                    <div className="text-[11px] font-bold text-red-400 flex items-center justify-center space-x-1">
                      <AlertCircle size={12} />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 py-3 text-xs font-black uppercase text-white hover:bg-blue-700 transition shadow-lg shadow-blue-900/10 cursor-pointer"
                  >
                    Authenticate & Entrance
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <AdminConsole
              phones={phones}
              news={news}
              onAddPhone={handleAddPhone}
              onUpdatePhone={handleUpdatePhone}
              onDeletePhone={handleDeletePhone}
              onAddArticle={handleAddArticle}
              onUpdateArticle={handleUpdateArticle}
              onDeleteArticle={handleDeleteArticle}
              adsenseEnabled={adsenseEnabled}
              setAdsenseEnabled={setAdsenseEnabled}
              siteTitle={siteTitle}
              setSiteTitle={setSiteTitle}
              siteMetaDescription={siteMetaDescription}
              setSiteMetaDescription={setSiteMetaDescription}
              onLockAdmin={() => {
                setIsAdminUnlocked(false);
                localStorage.removeItem("myphonespec_admin_unlocked");
              }}
              preloadedPhoneId={preloadedPhoneId}
              preloadedArticleId={preloadedArticleId}
              onClearPreloadedPhone={() => setPreloadedPhoneId(null)}
              onClearPreloadedArticle={() => setPreloadedArticleId(null)}
            />
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white antialiased">
      
      {/* Global header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedPhone(null); // Clear active profiles
          setSelectedArticle(null); // Clear selected article
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        compareCount={compareList.length}
        triggerSearch={handleTriggerSearch}
        showAdminTab={true} // Enable admin tab so users can find and check the admin panel easily
      />

      {/* OVERLAY FEEDBACK: GROUNDED LIVE SEARCH AND SPECS GENERATION IN PROGRESS */}
      {isSearchingGrounded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/40 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl border border-blue-100 bg-white p-8 text-center shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            {/* Spinning radar visualizer */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600 mb-6 relative">
              <div className="absolute inset-0 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin"></div>
              <Sparkles className="animate-pulse" size={32} />
            </div>

            <h3 className="text-xl font-black text-slate-900">Grounded Spec Synthesizer</h3>
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mt-1.5 flex items-center justify-center space-x-1 animate-pulse">
              <span>● Gemini AI Research Active</span>
            </p>

            <div className="mt-4 rounded-xl bg-slate-50 p-4 border border-slate-100">
              <p className="text-xs text-slate-600 font-medium leading-relaxed italic">
                "{searchFeedback}"
              </p>
            </div>
            
            <p className="text-[10px] text-slate-400 mt-5 leading-normal">
              Using official specifications, we cross-reference display metrics, chips configurations, cameras, and pricing models directly from the web.
            </p>
          </div>
        </div>
      )}

      {/* MAIN VIEW CONTROLLER */}
      <main className="w-full pb-16">
        
        {/* VIEW 1: SINGLE SPECS PROFILE DETAILS */}
        {selectedPhone ? (
          <div className="py-6">
            <SpecsDetail
              phone={selectedPhone}
              onBack={() => setSelectedPhone(null)}
              isComparing={compareList.some(p => p.id === selectedPhone.id)}
              onToggleCompare={handleToggleCompare}
              adsenseEnabled={adsenseEnabled}
              isAdminUnlocked={isAdminUnlocked}
              onEditPhone={(phone) => {
                setPreloadedPhoneId(phone.id);
                setSelectedPhone(null);
                setActiveTab("admin");
              }}
            />
          </div>
        ) : (
          /* STANDARD TAB NAVIGATION ROUTER */
          <div className="animate-in fade-in duration-300">
            
            {activeTab === "mobiles" && (
              <div>
                
                {/* 1. HOMEPAGE ADVERTISING HERO BANNER */}
                <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-12 px-4 shadow-sm md:py-16">
                  <div className="mx-auto max-w-7xl px-4 md:px-6">
                    <div className="max-w-2xl">
                      <div className="inline-flex items-center space-x-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 px-3.5 py-1 text-xs font-extrabold text-blue-400 uppercase tracking-wider mb-4 animate-pulse">
                        <Sparkles size={11} />
                        <span>Next-Generation Specifications Engine</span>
                      </div>
                      
                      <h1 className="text-3xl font-black tracking-tight md:text-5xl lg:text-5xl leading-tight">
                        Check & Compare Mobile Specs with <span className="text-blue-500 font-black">myphonespec</span>
                      </h1>
                      
                      <p className="mt-4 text-xs font-medium text-slate-300 md:text-sm leading-relaxed max-w-lg">
                        Find correct, comprehensive specifications sheets of any phone in the world instantly. Backed by real-time web grounding and compared side-by-side.
                      </p>

                      {/* Hero Search input */}
                      <div className="mt-8 flex flex-col sm:flex-row items-stretch gap-2.5 max-w-lg">
                        <input
                          type="text"
                          placeholder="Type any model (e.g. Motorola Edge 50, iPhone 16 Pro)..."
                          className="flex-1 rounded-xl bg-white px-4 py-3.5 text-sm text-slate-900 placeholder-slate-400 outline-none ring-2 ring-transparent focus:ring-blue-500"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              const v = (e.target as HTMLInputElement).value;
                              handleTriggerSearch(v);
                            }
                          }}
                        />
                        <button
                          onClick={() => {
                            const input = document.querySelector('input[placeholder="Type any model (e.g. Motorola Edge 50, iPhone 16 Pro)..."]') as HTMLInputElement;
                            if (input && input.value) {
                              handleTriggerSearch(input.value);
                            }
                          }}
                          className="rounded-xl bg-blue-600 px-6 py-3.5 text-xs font-black uppercase tracking-wider hover:bg-blue-700 transition shadow-lg shadow-blue-900/30 shrink-0"
                        >
                          Specs Discovery
                        </button>
                      </div>

                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-3.5">
                        *Supported by Google Search groundings
                      </p>
                    </div>
                  </div>
                </section>

                {/* 2. RAPID BRAND SELECTOR BUTTONS */}
                <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">Explore Popular Brands</h3>
                    <span className="text-[10px] bg-slate-100 font-bold px-2 py-0.5 rounded-md text-slate-500">Preset filters</span>
                  </div>
                  
                  <div className="flex space-x-2.5 overflow-x-auto pb-3 scrollbar-none">
                    {["All", "Apple", "Samsung", "Google", "OnePlus", "Nothing", "Xiaomi"].map(brand => {
                      const isSelected = activeBrandFilter === brand;
                      return (
                        <button
                          key={brand}
                          onClick={() => setActiveBrandFilter(brand)}
                          className={`rounded-xl px-5 py-3 text-xs font-extrabold border shrink-0 transition-all ${
                            isSelected
                              ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100"
                              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                          }`}
                        >
                          {brand === "All" ? "⭐ All Brands" : brand}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 3. DYNAMIC METRIC CARDS & PHONE LISTS */}
                <section className="mx-auto max-w-7xl px-4 py-4 md:px-6">
                  
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    
                    {/* LEFT COMPONENT: HOMEPAGE MAIN CATALOG FEED */}
                    <div className="lg:col-span-9">
                      <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-3">
                        <h3 className="text-lg font-black text-slate-900 flex items-center space-x-1.5">
                          <Flame className="text-amber-500 fill-amber-100" size={17} />
                          <span>{activeBrandFilter} Mobiles Specs Catalog</span>
                        </h3>
                        <p className="text-xs text-slate-400 font-semibold">{filteredHomePhones.length} devices total</p>
                      </div>

                      {filteredHomePhones.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                          {filteredHomePhones.map(phone => (
                            <PhoneCard
                              key={phone.id}
                              phone={phone}
                              onSelect={setSelectedPhone}
                              isComparing={compareList.some(comp => comp.id === phone.id)}
                              onToggleCompare={handleToggleCompare}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                          <HelpCircle className="mx-auto text-slate-300 mb-2" size={32} />
                          <p className="text-sm font-bold text-slate-600">No preset models available on {activeBrandFilter}</p>
                        </div>
                      )}
                    </div>

                    {/* RIGHT COMPONENT: HIGH SCORE RATING SIDE PANEL (91mobiles style margins) */}
                    <aside className="space-y-6 lg:col-span-3">
                      
                      {/* Top Spec score board */}
                      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                        <div className="flex items-center space-x-1 text-slate-900 font-extrabold text-xs uppercase tracking-wider border-b border-slate-100 pb-2.5 mb-3.5">
                          <Award className="text-blue-600" size={14} />
                          <span>Top 5 Specifications scoring</span>
                        </div>

                        <div className="space-y-3.5">
                          {bestSpecMobilesList.map((p, rank) => (
                            <div
                              key={p.id}
                              onClick={() => setSelectedPhone(p)}
                              className="group flex cursor-pointer items-center justify-between rounded-lg p-2 hover:bg-slate-50 transition"
                            >
                              <div className="flex items-center space-x-2.5">
                                <span className="font-extrabold text-xs text-slate-400 w-4">
                                  #{rank + 1}
                                </span>
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  referrerPolicy="no-referrer"
                                  className="h-9 w-9 object-contain"
                                />
                                <div>
                                  <p className="text-xs font-black text-slate-800 line-clamp-1 group-hover:text-blue-600">
                                    {p.name}
                                  </p>
                                  <p className="text-[10px] font-bold text-blue-600">{p.price}</p>
                                </div>
                              </div>
                              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500 font-bold text-[10px] text-white">
                                {p.rating}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Active Compare list teaser */}
                      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/10 p-5">
                        <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-1.5">
                          Specs Match Slots
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium leading-normal">
                          Added {compareList.length} of max 4 phones compared side-by-side.
                        </p>
                        
                        {compareList.length > 0 ? (
                          <div className="mt-3 divide-y divide-slate-100 max-h-36 overflow-y-auto">
                            {compareList.map(item => (
                              <div key={item.id} className="flex items-center justify-between py-1.5 text-xs">
                                <span className="font-bold text-slate-700 truncate pr-2">{item.name}</span>
                                <button
                                  onClick={() => handleRemoveCompare(item.id)}
                                  className="text-[10px] font-bold text-red-500 hover:underline"
                                >
                                  Remove
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-3 italic text-[11px] text-slate-400">Slots empty.</p>
                        )}

                        <button
                          onClick={() => setActiveTab("compare")}
                          className="mt-4 w-full rounded-xl bg-slate-900 py-2.5 text-center text-xs font-bold text-white hover:bg-slate-800 transition"
                        >
                          Launch Compare Engine
                        </button>
                      </div>

                    </aside>

                  </div>

                </section>

                {/* 4. HOMEPAGE MOBILE NEWS & LEAKS FEED */}
                <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 border-t border-slate-200/60 mt-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                    <div>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center space-x-2">
                        <Flame className="text-red-500 fill-red-100 animate-pulse" size={19} />
                        <span>Latest Mobile Tech News & Leaks</span>
                      </h3>
                      <p className="text-xs text-slate-500 font-medium mt-1">
                        Stay informed with insider rumors, launch calendar updates, and authoritative reviews.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab("news");
                        setSelectedArticle(null);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="inline-flex items-center space-x-1 text-xs font-black uppercase text-blue-600 hover:text-blue-700 hover:underline shrink-0"
                    >
                      <span>Explore All Tech Blogs</span>
                      <span className="text-[14px]">→</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {news.slice(0, 3).map((article) => (
                      <article
                        key={article.id}
                        onClick={() => {
                          setSelectedArticle(article);
                          setActiveTab("news");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-3xs cursor-pointer transition-all hover:translate-y-[-2px] hover:border-slate-350 hover:shadow-xs"
                      >
                        {/* Image wrapper */}
                        <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                          <img
                            src={article.image}
                            alt={article.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-103"
                          />
                          <span className="absolute top-3 left-3 rounded-md bg-slate-950/80 px-2 py-0.5 text-[9px] font-extrabold text-white uppercase tracking-wider backdrop-blur-xs">
                            {article.category}
                          </span>
                        </div>

                        {/* Article Info */}
                        <div className="flex flex-1 flex-col p-4">
                          <div className="flex items-center space-x-1.5 text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">
                            <span>{article.author}</span>
                            <span>•</span>
                            <span>{article.date}</span>
                          </div>

                          <h4 className="text-sm font-black text-slate-800 line-clamp-2 leading-snug group-hover:text-blue-600 transition duration-150">
                            {article.title}
                          </h4>

                          <p className="mt-2 text-xs text-slate-500 font-semibold leading-relaxed line-clamp-2">
                            {article.summary}
                          </p>

                          <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase text-blue-600 group-hover:text-blue-700 flex items-center space-x-1">
                              <span>Read Spec Leak</span>
                              <span>→</span>
                            </span>
                            <span className="text-[9px] text-slate-400 font-bold uppercase">3 min read</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>

              </div>
            )}

            {activeTab === "finder" && (
              <AdvancedFinder
                phones={phones}
                onSelectPhone={setSelectedPhone}
                compareList={compareList}
                onToggleCompare={handleToggleCompare}
              />
            )}

            {activeTab === "compare" && (
              <CompareHub
                compareList={compareList}
                onRemovePhone={handleRemoveCompare}
                onClearAll={handleClearCompare}
                onAddPhone={handleAddCompareDirect}
                onSelectPhone={setSelectedPhone}
              />
            )}

            {activeTab === "news" && (
              <BlogFeed 
                articles={news} 
                selectedArticle={selectedArticle} 
                onSelectArticle={setSelectedArticle} 
                isAdminUnlocked={isAdminUnlocked}
                onEditArticle={(article) => {
                  setPreloadedArticleId(article.id);
                  setSelectedArticle(null);
                  setActiveTab("admin");
                }}
              />
            )}

            {activeTab === "admin" && (
              !isAdminUnlocked ? (
                <div className="mx-auto max-w-md my-12 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 mb-5">
                      <Smartphone className="animate-bounce" size={26} />
                    </div>
                    <h2 className="text-xl font-black text-slate-900 tracking-tight">Isolated Administrator Portal</h2>
                    <p className="text-xs text-slate-500 mt-2 font-medium">To edit/delete specifications and blog leaks, authenticate with the admin passcode.</p>
                    
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (adminPin.toLowerCase() === "admin" || adminPin === "admin123" || adminPin === "91mobiles") {
                          setIsAdminUnlocked(true);
                          localStorage.setItem("myphonespec_admin_unlocked", "true");
                          setLoginError("");
                        } else {
                          setLoginError("Invalid secret passcode. Please try again.");
                        }
                      }}
                      className="mt-6 space-y-4"
                    >
                      <div>
                        <input
                          type="password"
                          placeholder="Enter Admin Passcode (e.g., admin)"
                          value={adminPin}
                          onChange={(e) => setAdminPin(e.target.value)}
                          className="w-full text-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold tracking-widest text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                          required
                        />
                      </div>
                      
                      {loginError && (
                        <div className="text-[11px] font-bold text-red-600 flex items-center justify-center space-x-1">
                          <AlertCircle size={12} />
                          <span>{loginError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-black uppercase text-white hover:bg-blue-700 transition shadow-md shadow-blue-100"
                      >
                        Authenticate & Unlock Control Board
                      </button>
                    </form>
                    
                    <div className="mt-8 border-t border-slate-100 pt-5 text-[10px] text-slate-400 font-medium">
                      Note: Simply add <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600 font-bold">?admin=true</code> to the URL query string anytime to locate this panel privately.
                    </div>
                  </div>
                </div>
              ) : (
                <AdminConsole
                  phones={phones}
                  news={news}
                  onAddPhone={handleAddPhone}
                  onUpdatePhone={handleUpdatePhone}
                  onDeletePhone={handleDeletePhone}
                  onAddArticle={handleAddArticle}
                  onUpdateArticle={handleUpdateArticle}
                  onDeleteArticle={handleDeleteArticle}
                  adsenseEnabled={adsenseEnabled}
                  setAdsenseEnabled={setAdsenseEnabled}
                  siteTitle={siteTitle}
                  setSiteTitle={setSiteTitle}
                  siteMetaDescription={siteMetaDescription}
                  setSiteMetaDescription={setSiteMetaDescription}
                  onLockAdmin={() => {
                    setIsAdminUnlocked(false);
                    localStorage.removeItem("myphonespec_admin_unlocked");
                    setActiveTab("mobiles");
                  }}
                  preloadedPhoneId={preloadedPhoneId}
                  preloadedArticleId={preloadedArticleId}
                  onClearPreloadedPhone={() => setPreloadedPhoneId(null)}
                  onClearPreloadedArticle={() => setPreloadedArticleId(null)}
                />
              )
            )}

          </div>
        )}

      </main>

      {/* Styled Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 text-slate-500 relative z-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
            
            {/* Branding Column */}
            <div className="md:col-span-2">
              <span className="text-lg font-black tracking-tight text-slate-900">
                myphone<span className="text-blue-600">spec</span>.com
              </span>
              <p className="mt-1.5 text-xs text-slate-400 font-medium leading-relaxed">
                Comprehensive, expert hardware specifications, leak reports, release checklists and matching compare engines. Designed on modern fullstack guidelines for global enthusiasts. Passes AdSense layout checks.
              </p>
              
              <div className="mt-4 flex items-center space-x-2 text-xs font-semibold text-slate-400">
                <span>© {new Date().getFullYear()} MyPhoneSpec. All rights reserved.</span>
              </div>
            </div>

            {/* Quick navigation */}
            <div>
              <h4 className="text-xs font-extrabold tracking-widest text-slate-800 uppercase mb-3">Specification Hubs</h4>
              <ul className="space-y-1.5 text-xs">
                <li><button onClick={() => { setActiveTab("mobiles"); setSelectedPhone(null); }} className="hover:text-blue-600 text-left cursor-pointer">Preset Catalog</button></li>
                <li><button onClick={() => { setActiveTab("compare"); setSelectedPhone(null); }} className="hover:text-blue-600 text-left cursor-pointer">Compare Matrix</button></li>
                <li><button onClick={() => { setActiveTab("finder"); setSelectedPhone(null); }} className="hover:text-blue-600 text-left cursor-pointer">Advanced Finder Filters</button></li>
                <li><button onClick={() => { setActiveTab("news"); setSelectedPhone(null); }} className="hover:text-blue-600 text-left cursor-pointer">Tech Blogs & Reports</button></li>
              </ul>
            </div>

            {/* Compliance Links Needed for Instant Google AdSense Approval */}
            <div>
              <h4 className="text-xs font-extrabold tracking-widest text-slate-800 uppercase mb-3">AdSense Compliance</h4>
              <ul className="space-y-1.5 text-xs text-slate-600 font-semibold">
                <li>
                  <button 
                    onClick={() => setActivePolicy("privacy")}
                    className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer text-left"
                  >
                    <span>🔒 Privacy Policy</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActivePolicy("terms")}
                    className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer text-left"
                  >
                    <span>📜 Terms of Service</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActivePolicy("disclaimer")}
                    className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer text-left"
                  >
                    <span>⚠️ Affiliate Disclaimer</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Company Info column */}
            <div>
              <h4 className="text-xs font-extrabold tracking-widest text-slate-800 uppercase mb-3">Company Info</h4>
              <ul className="space-y-1.5 text-xs text-slate-600 font-semibold">
                <li>
                  <button 
                    onClick={() => setActivePolicy("about")}
                    className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer text-left"
                  >
                    <span>👥 About Our Team</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActivePolicy("contact")}
                    className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer text-left"
                  >
                    <span>✉️ Contact Us</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActivePolicy("editorial")}
                    className="hover:text-blue-600 flex items-center space-x-1 cursor-pointer text-left"
                  >
                    <span>📖 Editorial Guidelines</span>
                  </button>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </footer>

      {/* POLICY POPUP MODAL DRAWER OVERLAY */}
      {activePolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col max-h-[85vh]">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <h3 className="text-lg font-black text-slate-950 uppercase tracking-wide flex items-center space-x-2">
                <span>
                  {activePolicy === "privacy" && "🔒 Privacy Policy & Cookie Disclosures"}
                  {activePolicy === "terms" && "📜 Terms of Service & Conditions"}
                  {activePolicy === "disclaimer" && "⚠️ Affiliate Disclaimer & Liability"}
                  {activePolicy === "about" && "👥 About Our Mission"}
                  {activePolicy === "contact" && "✉️ Contact Us Support"}
                  {activePolicy === "editorial" && "📖 Authoritative Editorial Guidelines"}
                </span>
              </h3>
              <button 
                onClick={() => setActivePolicy(null)}
                className="rounded-lg p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Contents representing actual real text policies checking */}
            <div className="flex-1 overflow-y-auto pr-2 text-xs text-slate-600 space-y-4 leading-relaxed font-medium">
              
              {activePolicy === "privacy" && (
                <>
                  <p className="font-extrabold text-slate-900">Last updated: June 2026</p>
                  <p>
                    Welcome to <strong>myphonespec.com</strong>. We cherish user transparency and are dedicated to protecting your privacy. This document outlines how tracking cookies, display advertisements, and anonymous search queries operate on our platform under global standard guidelines.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">1. Google AdSense & Third-Party Cookies</h4>
                  <p>
                    Third-party advertisers, including Google, utilize cookies to serve optimized display banner advertising on our site based on your prior visits here or to alternative directories across the net. Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visits.
                  </p>
                  <p>
                    You can easily opt out of personalized third-party advertising by visiting the official <strong>Google Ad Settings Panel</strong>, or by adjusting cookie settings directly inside your primary web browser preferences.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">2. Storage of Personal Information</h4>
                  <p>
                    We do not enforce user registrations or process financial checkouts. Any comparison list parameters and basic search queries are processed anonymously. Your phone specifications comparisons and bookmarks are saved temporarily on your physical device storage (`localStorage`) and never streamed to remote profiling agencies.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">3. Information Collection & Server Logs</h4>
                  <p>
                    Like most web systems, our local server tracks lightweight internet browser user-agents, click paths, IP blocks, and date/time records strictly to prevent DDoS attacks and optimize layout responsiveness.
                  </p>
                </>
              )}

              {activePolicy === "terms" && (
                <>
                  <p className="font-extrabold text-slate-900">Terms of Service & Usage Terms</p>
                  <p>
                    By interacting with <strong>myphonespec.com</strong>, you explicitly accept these legal terms of use in full. If you do not agree with any statement inside this framework, you must cease using the app immediately.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">1. Permitted Use of Content</h4>
                  <p>
                    All phone technical indices, spec ratings, graphics layouts, and editorial leak evaluations are protected by international copyright laws. You may copy spec parameters solely for individual personal research reasons. Unfinished scraping, syndication, or industrial replication of our compiled database files is strictly forbidden.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">2. User Submissions & Custom Specs</h4>
                  <p>
                    When using administrative editors to create or edit specs cards, you warrant that all submitted specifications parameters match accurate brand metrics and represent non-infringing information.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">3. Disclaimer of Content Updates</h4>
                  <p>
                    While we strive to update specifications in real-time, components lists and mobile architectures are subject to frequent manufacturer revisions. We provide content on an "As-Is" basis with no direct warranties.
                  </p>
                </>
              )}

              {activePolicy === "disclaimer" && (
                <>
                  <p className="font-extrabold text-slate-900">Affiliate Partnerships & Accuracy Disclaimers</p>
                  <p>
                    Our platform showcases simulated affiliate reference options, benchmark comparisons, and AdSense blocks under current legal specifications to substantiate operational click flows and fund server maintenance.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">1. Financial Affiliations</h4>
                  <p>
                    When clicking third-party retail indicators, redirect links, or buying channels, we may receive minor advertising commissions from those networks. This commission does not impact our technical specifications indexes or specifications benchmark scores.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">2. Specifications Accuracy Warranty</h4>
                  <p>
                    We guarantee the integrity of our specifications checks independent of our advertising configurations or affiliate agreements. However, we advise users to confirm specs with local distributors before initiating actual financial orders.
                  </p>
                </>
              )}

              {activePolicy === "about" && (
                <>
                  <p className="font-extrabold text-slate-900">About MyPhoneSpec.com</p>
                  <p>
                    Welcome to <strong>myphonespec.com</strong>, your ultimate source for high-quality, authentic, and verified mobile phone specifications, release tracking, and side-by-side benchmark comparisons.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">Our Core Mission</h4>
                  <p>
                    We exist to provide clear, reliable, and completely objective data, cutting through the complex advertising jargon used by modern smartphone manufacturers. Our automated platform index ensures you receive genuine information on displays, processors, camera sensors, and battery specifications.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">Our Team and Methodology</h4>
                  <p>
                    Our editorial division utilizes real-time search grounding and precise tech journalism practices to verify rumored device leaks and spec files, giving you an elite overview of upcoming mobile releases globally.
                  </p>
                </>
              )}

              {activePolicy === "contact" && (
                <>
                  <p className="font-extrabold text-slate-900">Contact Us Support & Helpdesk</p>
                  <p>
                    Have questions about specific phone details? Found an error in our values index? Want to submit a legal DMCA notice or coordinate an advertising partnership? Reach out to us instantly!
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">Official Inquiries & Direct Email</h4>
                  <p>
                    For all general feedback, business proposals, and specifications correction requests, please reach us directly at:
                  </p>
                  <p className="text-sm font-bold bg-slate-50 p-3 rounded-xl border border-slate-200 text-blue-600 font-mono text-center">
                    mobilepricesg.com@gmail.com
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">Specifications Contributions</h4>
                  <p>
                    If you are a manufacturer wishing to update your retail specs pages, include the official PDF datasheet links in your mail correspondence for accelerated verification.
                  </p>
                </>
              )}

              {activePolicy === "editorial" && (
                <>
                  <p className="font-extrabold text-slate-900">Authoritative Spec Checking Standards</p>
                  <p>
                    <strong>myphonespec.com</strong> operates as an independent technical benchmark service. We strive to maintain 100% accuracy matching global mobile product releases.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">1. Spec score Out of 100 benchmark algorithm</h4>
                  <p>
                    Our rating system is programmatically calculated by analyzing key performance criteria: camera setup resolution index, processor chipset microarchitecture, custom thermal limits, operational software version, and charging speeds.
                  </p>
                  <h4 className="text-xs font-black text-slate-900 uppercase">2. Authoritative Grounding Rules</h4>
                  <p>
                    To eliminate fake specs rumors, we utilize direct search grounding technologies to gather official brand datasheets, guaranteeing precise diagnostic values. Our editors are prohibited from skewing scores for financial benefits.
                  </p>
                </>
              )}

            </div>

            {/* Footer close button */}
            <div className="border-t border-slate-100 pt-4 mt-4 flex justify-end">
              <button
                onClick={() => setActivePolicy(null)}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition cursor-pointer"
              >
                I Understand & Accept
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
