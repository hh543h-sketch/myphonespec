import React, { useState, useMemo } from "react";
import { Phone, FilterState } from "../types";
import { POPULAR_BRANDS } from "../data/phonesData";
import { Sliders, HelpCircle, Check, Columns, SortAsc, RefreshCw, Smartphone } from "lucide-react";
import PhoneCard from "./PhoneCard";

interface AdvancedFinderProps {
  phones: Phone[];
  onSelectPhone: (phone: Phone) => void;
  compareList: Phone[];
  onToggleCompare: (phone: Phone) => void;
}

export default function AdvancedFinder({
  phones,
  onSelectPhone,
  compareList,
  onToggleCompare
}: AdvancedFinderProps) {
  // Filters local states
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRam, setSelectedRam] = useState<string[]>([]);
  const [selectedBattery, setSelectedBattery] = useState<string[]>([]);
  const [selectedOs, setSelectedOs] = useState<string[]>([]);
  const [priceBracket, setPriceBracket] = useState<string | null>(null);
  
  // Sorting local state
  const [sortBy, setSortBy] = useState<"rating" | "price_asc" | "price_desc">("rating");

  // Reset helper
  const handleClearAll = () => {
    setSelectedBrands([]);
    setSelectedRam([]);
    setSelectedBattery([]);
    setSelectedOs([]);
    setPriceBracket(null);
    setSortBy("rating");
  };

  const handleToggleBrand = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleToggleRam = (ram: string) => {
    setSelectedRam(prev =>
      prev.includes(ram) ? prev.filter(r => r !== ram) : [...prev, ram]
    );
  };

  const handleToggleBattery = (capacity: string) => {
    setSelectedBattery(prev =>
      prev.includes(capacity) ? prev.filter(b => b !== capacity) : [...prev, capacity]
    );
  };

  const handleToggleOs = (os: string) => {
    setSelectedOs(prev =>
      prev.includes(os) ? prev.filter(o => o !== os) : [...prev, os]
    );
  };

  // Perform filtering logic locally
  const filteredPhones = useMemo(() => {
    return phones.filter(phone => {
      // 1. Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(phone.brand)) {
        return false;
      }

      // 2. RAM filter
      if (selectedRam.length > 0) {
        const matchesRam = selectedRam.some(ramVal => 
          phone.specs.performance.ram.toLowerCase().includes(ramVal.toLowerCase())
        );
        if (!matchesRam) return false;
      }

      // 3. Battery filter
      if (selectedBattery.length > 0) {
        const batteryCap = parseInt(phone.specs.battery.capacity.replace(/\D/g, "")) || 4000;
        const matchesBattery = selectedBattery.some(bracket => {
          if (bracket === "small") return batteryCap < 4000;
          if (bracket === "medium") return batteryCap >= 4000 && batteryCap < 5000;
          if (bracket === "large") return batteryCap >= 5000;
          return true;
        });
        if (!matchesBattery) return false;
      }

      // 4. OS filter
      if (selectedOs.length > 0) {
        const matchesOs = selectedOs.some(osVal =>
          phone.specs.software.os.toLowerCase().includes(osVal.toLowerCase())
        );
        if (!matchesOs) return false;
      }

      // 5. Price Brackets
      if (priceBracket) {
        const price = phone.priceNumeric;
        if (priceBracket === "under-350" && price >= 350) return false;
        if (priceBracket === "350-600" && (price < 350 || price > 600)) return false;
        if (priceBracket === "600-1000" && (price < 600 || price > 1000)) return false;
        if (priceBracket === "over-1000" && price <= 1000) return false;
      }

      return true;
    }).sort((a, b) => {
      // Sorting
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price_asc") return a.priceNumeric - b.priceNumeric;
      if (sortBy === "price_desc") return b.priceNumeric - a.priceNumeric;
      return 0;
    });
  }, [phones, selectedBrands, selectedRam, selectedBattery, selectedOs, priceBracket, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      
      {/* Title Hub */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center space-x-2">
            <Sliders className="text-blue-600" size={22} />
            <span>Advanced Specifications Phone Finder</span>
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            Filters specifications parameters seamlessly to find your custom smartphone winner.
          </p>
        </div>
        
        {/* Reset button */}
        <button
          onClick={handleClearAll}
          className="flex items-center justify-center space-x-1 rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition shrink-0"
        >
          <RefreshCw size={13} />
          <span>Clear Active Filters</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* SIDEBAR SIDE: FILTERS CONTROLS */}
        <aside className="space-y-6 lg:col-span-3">
          
          {/* Price Brackets Filter */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Price Bracket (USD)</h3>
            <div className="space-y-2">
              {[
                { id: "under-350", label: "Under $350 (Budget Range)" },
                { id: "350-600", label: "$350 - $600 (Mid-Range)" },
                { id: "600-1000", label: "$600 - $1,000 (Premium)" },
                { id: "over-1000", label: "Above $1,000 (Super Flags)" }
              ].map(bracket => (
                <button
                  key={bracket.id}
                  onClick={() => setPriceBracket(priceBracket === bracket.id ? null : bracket.id)}
                  className={`w-full text-left px-3.5 py-2 text-xs font-semibold rounded-lg transition-all ${
                    priceBracket === bracket.id
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {bracket.label}
                </button>
              ))}
            </div>
          </div>

          {/* Brands Selection Filter */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Brands Toggle</h3>
            <div className="grid grid-cols-2 gap-2">
              {POPULAR_BRANDS.map(brand => {
                const isSelected = selectedBrands.includes(brand);
                return (
                  <button
                    key={brand}
                    onClick={() => handleToggleBrand(brand)}
                    className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-lg border text-left transition-all ${
                      isSelected
                        ? "bg-blue-50 border-blue-300 text-blue-700"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-55"
                    }`}
                  >
                    <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                      isSelected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300"
                    }`}>
                      {isSelected && <Check size={10} strokeWidth={4} />}
                    </div>
                    <span className="truncate">{brand}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Random Access Memory Filter */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Memory (RAM) Specs</h3>
            <div className="flex flex-wrap gap-1.5">
              {["6 GB", "8 GB", "12 GB", "16 GB"].map(ram => {
                const isSelected = selectedRam.includes(ram);
                return (
                  <button
                    key={ram}
                    onClick={() => handleToggleRam(ram)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold border transition ${
                      isSelected
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {ram}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Battery Juice Filter */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Battery Capacity</h3>
            <div className="space-y-2">
              {[
                { id: "small", label: "Compact (< 4000 mAh)" },
                { id: "medium", label: "Standard (4000 - 5000 mAh)" },
                { id: "large", label: "Massive (5000+ mAh)" }
              ].map(battery => {
                const isSelected = selectedBattery.includes(battery.id);
                return (
                  <button
                    key={battery.id}
                    onClick={() => handleToggleBattery(battery.id)}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-xs font-semibold rounded-lg border transition ${
                      isSelected
                        ? "bg-blue-50 border-blue-300 text-blue-700"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-55"
                    }`}
                  >
                    <span>{battery.label}</span>
                    {isSelected && <Check size={12} className="text-blue-600 font-bold" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Operating system Filter */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Operating System</h3>
            <div className="flex space-x-2">
              {["Android", "iOS"].map(osVal => {
                const isSelected = selectedOs.includes(osVal);
                return (
                  <button
                    key={osVal}
                    onClick={() => handleToggleOs(osVal)}
                    className={`flex-1 py-1.5 text-xs font-bold border rounded-lg transition text-center ${
                      isSelected
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {osVal}
                  </button>
                );
              })}
            </div>
          </div>

        </aside>

        {/* RIGHT SIDE: FILTER RESULTS LISTING */}
        <main className="lg:col-span-9">
          
          {/* Sorter Header */}
          <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center">
            <div className="text-sm font-bold text-slate-800">
              Found <span className="text-blue-600">{filteredPhones.length}</span> devices matching parameters
            </div>
            
            {/* Sorting trigger */}
            <div className="flex items-center space-x-2 shrink-0">
              <span className="text-xs font-semibold text-slate-400 flex items-center space-x-1">
                <SortAsc size={13} />
                <span>Sort by:</span>
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 outline-none focus:border-blue-500"
              >
                <option value="rating">Popularity (Spec Score)</option>
                <option value="price_asc">Price Low to High</option>
                <option value="price_desc">Price High to Low</option>
              </select>
            </div>
          </div>

          {/* Card Grids */}
          {filteredPhones.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredPhones.map(phone => (
                <PhoneCard
                  key={phone.id}
                  phone={phone}
                  onSelect={onSelectPhone}
                  isComparing={compareList.some(p => p.id === phone.id)}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center">
              <Smartphone className="mx-auto text-slate-300 mb-3" size={44} />
              <h3 className="text-lg font-black text-slate-800">No matching specs found</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                Try loosening up your criteria tags, selected brands, or price sliders to view available models!
              </p>
              <button
                onClick={handleClearAll}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-black text-white hover:bg-blue-700 transition"
              >
                Reset Filter Board
              </button>
            </div>
          )}

        </main>

      </div>
    </div>
  );
}
