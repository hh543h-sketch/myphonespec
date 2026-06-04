import React from "react";
import { Layers, Smartphone, Search, Award, FileText } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  compareCount: number;
  triggerSearch: (q: string) => void;
  showAdminTab?: boolean;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  compareCount,
  triggerSearch,
  showAdminTab = false
}: NavbarProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      triggerSearch(searchQuery);
    }
  };

  const navItems = [
    { id: "mobiles", label: "Mobiles Catalog", icon: Smartphone },
    { id: "finder", label: "Advanced Finder", icon: Award },
    { id: "compare", label: "Compare HUB", icon: Layers },
    { id: "news", label: "Tech News & Leaks", icon: FileText },
    ...(showAdminTab ? [{ id: "admin", label: "Admin Panel ⚙️", icon: Smartphone }] : [])
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-xs">
      {/* Upper Brand Section */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        {/* Brand Logo */}
        <div 
          onClick={() => { setActiveTab("mobiles"); setSearchQuery(""); }} 
          className="flex cursor-pointer items-center space-x-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-xl shadow-md shadow-blue-200">
            M
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-950">
              myphone<span className="text-blue-600 font-black">spec</span>
              <span className="text-xs font-semibold text-slate-400">.com</span>
            </span>
            <p className="text-[10px] text-slate-500 font-medium">Original Spec Engine</p>
          </div>
        </div>

        {/* Global Action Search Input */}
        <div className="relative mx-4 hidden max-w-md flex-1 md:block">
          <input
            type="text"
            placeholder="Search any phone (e.g., iPhone 15 Pro, Nothing Phone)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full rounded-full border border-slate-200 bg-slate-55 py-2 pl-4 pr-10 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
          <button 
            onClick={() => triggerSearch(searchQuery)}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition"
          >
            <Search size={17} />
          </button>
        </div>

        {/* Action Badges / Info */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveTab("compare")}
            className="relative flex items-center space-x-1.5 rounded-lg border border-slate-200 px-3.5 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <Layers size={16} className={compareCount > 0 ? "text-blue-600 animate-pulse" : "text-slate-400"} />
            <span>Compare</span>
            {compareCount > 0 && (
              <span className="absolute -top-2.5 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white ring-2 ring-white animate-bounce">
                {compareCount}
              </span>
            )}
          </button>
          
          <div className="hidden rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 sm:block">
            ● Grounded Live Search
          </div>
        </div>
      </div>

      {/* Navigation Links and Mobile Search bar combined */}
      <div className="border-t border-slate-100 bg-slate-50/60">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch px-4 md:flex-row md:items-center md:justify-between md:px-6">
          
          {/* Main Navigation links */}
          <nav className="flex space-x-1 py-1 overflow-x-auto justify-start scrollbar-none">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                    isActive
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-slate-600 hover:text-slate-800 hover:bg-slate-100/50"
                  }`}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile-Only Search Input */}
          <div className="relative py-2 md:hidden">
            <input
              type="text"
              placeholder="Search specs of any phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-4 pr-10 text-xs text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <button 
              onClick={() => triggerSearch(searchQuery)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400"
            >
              <Search size={16} />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
