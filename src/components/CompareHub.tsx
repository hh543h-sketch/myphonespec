import React, { useState } from "react";
import { Phone } from "../types";
import { PRESET_PHONES } from "../data/phonesData";
import { Trash2, Plus, Sparkles, HelpCircle, Columns, X, ArrowRight, Check } from "lucide-react";

interface CompareHubProps {
  compareList: Phone[];
  onRemovePhone: (id: string) => void;
  onClearAll: () => void;
  onAddPhone: (phone: Phone) => void;
  onSelectPhone: (phone: Phone) => void;
}

export default function CompareHub({
  compareList,
  onRemovePhone,
  onClearAll,
  onAddPhone,
  onSelectPhone
}: CompareHubProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  // Filter available options that aren't already in comparison
  const searchResults = PRESET_PHONES.filter(
    p =>
      !compareList.some(comp => comp.id === p.id) &&
      (p.name.toLowerCase().includes(searchVal.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchVal.toLowerCase()))
  );

  // A helper to find specs wins across currently compared phones
  const getHighlightWinner = (type: "battery" | "refreshRate" | "pixels" | "ram", valueStr: string): boolean => {
    if (compareList.length < 2) return false;

    const values = compareList.map(p => {
      if (type === "battery") {
        return parseInt(p.specs.battery.capacity.replace(/\D/g, "")) || 0;
      }
      if (type === "refreshRate") {
        return parseInt(p.specs.display.refreshRate.replace(/\D/g, "")) || 0;
      }
      if (type === "pixels") {
        // extract main camera pixels number
        const matches = p.specs.camera.main.match(/(\d+)\s*MP/);
        return matches ? parseInt(matches[1]) : 0;
      }
      if (type === "ram") {
        return parseInt(p.specs.performance.ram.replace(/\D/g, "")) || 0;
      }
      return 0;
    });

    const maxVal = Math.max(...values);
    if (maxVal === 0) return false;

    let currentVal = 0;
    if (type === "battery") {
      currentVal = parseInt(valueStr.replace(/\D/g, "")) || 0;
    } else if (type === "refreshRate") {
      currentVal = parseInt(valueStr.replace(/\D/g, "")) || 0;
    } else if (type === "pixels") {
      const matches = valueStr.match(/(\d+)\s*MP/);
      currentVal = matches ? parseInt(matches[1]) : 0;
    } else if (type === "ram") {
      currentVal = parseInt(valueStr.replace(/\D/g, "")) || 0;
    }

    return currentVal === maxVal;
  };

  const renderSpecRow = (
    label: string,
    specKey: keyof Phone["specs"] | "price" | "rating",
    subKey?: string,
    highlightType?: "battery" | "refreshRate" | "pixels" | "ram"
  ) => {
    return (
      <tr className="border-b border-slate-100 hover:bg-slate-50/50 transition">
        <td className="sticky left-0 bg-white p-3 text-xs font-bold text-slate-500 uppercase tracking-wider md:text-sm shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
          {label}
        </td>
        {compareList.map(phone => {
          let val = "";
          if (specKey === "price") val = phone.price;
          else if (specKey === "rating") val = `${phone.rating} / 100`;
          else if (subKey) {
            val = (phone.specs[specKey] as any)[subKey] || "";
          }

          const isWin = highlightType ? getHighlightWinner(highlightType, val) : false;

          return (
            <td key={phone.id} className="p-3 text-xs md:text-sm border-l border-slate-100 text-slate-800 font-medium">
              {isWin ? (
                <span className="inline-flex items-center space-x-1.5 rounded-md bg-emerald-50 px-2 py-1 font-bold text-emerald-700 ring-1 ring-emerald-600/10">
                  <span>{val}</span>
                  <Check size={12} className="stroke-[3]" />
                </span>
              ) : (
                <span>{val}</span>
              )}
            </td>
          );
        })}
      </tr>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      
      {/* Title block */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center space-x-2">
            <Columns className="text-blue-600" size={24} />
            <span>Side-by-Side Comparison Hub</span>
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            Analyze critical specs differences and highlight winners using our hardware matching engine.
          </p>
        </div>

        {compareList.length > 0 && (
          <button
            onClick={onClearAll}
            className="flex items-center justify-center space-x-1 rounded-lg border border-red-200 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 transition"
          >
            <Trash2 size={13} />
            <span>Clear Comparison List</span>
          </button>
        )}
      </div>

      {compareList.length === 0 ? (
        /* EMPTY COMPARISON STATE */
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-12 text-center max-w-xl mx-auto my-6">
          <Columns className="mx-auto text-slate-300 mb-4" size={48} />
          <h3 className="text-lg font-black text-slate-800">No phones added for comparison</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto text-center">
            Go back to the catalog, advanced finder, or use search suggestions to select up to 4 devices to compare side-by-side.
          </p>
          
          <div className="mt-6">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center space-x-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-black text-white hover:bg-blue-700 transition shadow-md shadow-blue-100"
            >
              <Plus size={14} />
              <span>Add First Phone From Presets</span>
            </button>
          </div>
        </div>
      ) : (
        /* COMPARISON MATRIX TABLE */
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  {/* Category Empty spacer */}
                  <th className="sticky left-0 bg-slate-50/80 p-4 text-xs font-bold uppercase tracking-wider text-slate-400 w-48 shadow-[2px_0_5px_rgba(0,0,0,0.02)] border-b border-slate-100">
                    Specs Core Parameters
                  </th>

                  {/* Columns for compared phones */}
                  {compareList.map(phone => (
                    <th key={phone.id} className="p-4 border-l border-slate-100 border-b border-slate-100 min-w-[200px]">
                      <div className="relative flex flex-col items-center text-center">
                        
                        {/* Remove button */}
                        <button
                          onClick={() => onRemovePhone(phone.id)}
                          className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 transition"
                        >
                          <X size={13} />
                        </button>

                        <img
                          src={phone.image}
                          alt={phone.name}
                          referrerPolicy="no-referrer"
                          className="h-28 object-contain mb-3 drop-shadow-md cursor-pointer hover:scale-105 transition"
                          onClick={() => onSelectPhone(phone)}
                        />
                        
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{phone.brand}</span>
                        <h4 
                          onClick={() => onSelectPhone(phone)}
                          className="mt-0.5 text-xs font-black text-slate-800 hover:text-blue-600 transition leading-snug cursor-pointer line-clamp-1"
                        >
                          {phone.name}
                        </h4>
                        
                        <p className="mt-1 text-sm font-black text-blue-600">{phone.price}</p>
                      </div>
                    </th>
                  ))}

                  {/* Add Slot if less than 4 */}
                  {compareList.length < 4 && (
                    <th className="p-4 border-l border-slate-100 border-b border-slate-100 min-w-[200px] bg-slate-50/20">
                      <div className="flex flex-col items-center justify-center py-6">
                        <button
                          onClick={() => setSearchOpen(true)}
                          className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-100 transition shadow-xs"
                        >
                          <Plus size={20} />
                        </button>
                        <span className="mt-2.5 text-xs font-bold text-slate-600">Add Next Slot</span>
                        <p className="text-[10px] text-slate-400 font-medium">Up to 4 devices max</p>
                      </div>
                    </th>
                  )}
                </tr>
              </thead>

              <tbody>
                {/* Score and Overview */}
                {renderSpecRow("Expert Spec Score", "rating", undefined)}
                {renderSpecRow("Retail Launch Price", "price", undefined)}

                {/* DISPLAY SECTION */}
                <tr className="bg-slate-50/70">
                  <td colSpan={compareList.length + 1} className="p-2 text-xs font-bold text-slate-400 uppercase tracking-wider pl-4">
                    Display Specs
                  </td>
                </tr>
                {renderSpecRow("Screen Size", "display", "size")}
                {renderSpecRow("Display Tech Type", "display", "type")}
                {renderSpecRow("Screen Resolution", "display", "resolution")}
                {renderSpecRow("Refresh Rate", "display", "refreshRate", "refreshRate")}
                {renderSpecRow("Glass Protection", "display", "protection")}

                {/* PERFORMANCE SECTION */}
                <tr className="bg-slate-50/70">
                  <td colSpan={compareList.length + 1} className="p-2 text-xs font-bold text-slate-400 uppercase tracking-wider pl-4">
                    Performance Hardware
                  </td>
                </tr>
                {renderSpecRow("SoC Chipset", "performance", "chipset")}
                {renderSpecRow("Coops RAM Setup", "performance", "ram", "ram")}
                {renderSpecRow("Internal Storage", "performance", "storage")}
                {renderSpecRow("GPU Processor", "performance", "gpu")}

                {/* SENSORS & OPTICS VIEW */}
                <tr className="bg-slate-50/70">
                  <td colSpan={compareList.length + 1} className="p-2 text-xs font-bold text-slate-400 uppercase tracking-wider pl-4">
                    Camera & Capture
                  </td>
                </tr>
                {renderSpecRow("Rear Main Configuration", "camera", "main", "pixels")}
                {renderSpecRow("Front Selfie config", "camera", "front")}
                {renderSpecRow("Video configurations", "camera", "video")}
                {renderSpecRow("Special Optics capabilities", "camera", "features")}

                {/* POWER AND JUICE */}
                <tr className="bg-slate-50/70">
                  <td colSpan={compareList.length + 1} className="p-2 text-xs font-bold text-slate-400 uppercase tracking-wider pl-4">
                    Endurance & Charging
                  </td>
                </tr>
                {renderSpecRow("Battery Capacity", "battery", "capacity", "battery")}
                {renderSpecRow("Wired Charging standard", "battery", "chargingSpeed")}
                {renderSpecRow("Wireless induction", "battery", "wirelessCharging")}

                {/* SYSTEM INTERFACE */}
                <tr className="bg-slate-50/70">
                  <td colSpan={compareList.length + 1} className="p-2 text-xs font-bold text-slate-400 uppercase tracking-wider pl-4">
                    Operating Software
                  </td>
                </tr>
                {renderSpecRow("Underlying OS", "software", "os")}
                {renderSpecRow("Brand Skin customUI", "software", "customUI")}

                {/* PHYSICAL BODY */}
                <tr className="bg-slate-50/70">
                  <td colSpan={compareList.length + 1} className="p-2 text-xs font-bold text-slate-400 uppercase tracking-wider pl-4">
                    Physical Dimensions
                  </td>
                </tr>
                {renderSpecRow("Chassis build structure", "design", "build")}
                {renderSpecRow("Phone Weight", "design", "weight")}
                {renderSpecRow("Thickness depth", "design", "thickness")}
                {renderSpecRow("Water resistance index", "design", "waterResistance")}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* QUICK INLINE DIALOG FOR MATCHING PHONES ADDITION */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="font-extrabold text-slate-900">Add Phone To Match Slots</h3>
              <button
                onClick={() => { setSearchOpen(false); setSearchVal(""); }}
                className="text-slate-400 hover:text-slate-600 transition"
              >
                <X size={18} />
              </button>
            </div>
            
            <input
              type="text"
              placeholder="Filter preset devices by name..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              autoFocus
            />

            <div className="mt-4 max-h-60 overflow-y-auto divide-y divide-slate-100">
              {searchResults.length > 0 ? (
                searchResults.map(p => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onAddPhone(p);
                      setSearchOpen(false);
                      setSearchVal("");
                    }}
                    className="flex cursor-pointer items-center justify-between py-3 px-2 rounded-lg hover:bg-slate-50 transition"
                  >
                    <div className="flex items-center space-x-3">
                      <img src={p.image} alt={p.name} referrerPolicy="no-referrer" className="h-10 w-10 object-contain" />
                      <div>
                        <p className="text-sm font-bold text-slate-800">{p.name}</p>
                        <p className="text-xs font-semibold text-slate-400 uppercase">{p.brand}</p>
                      </div>
                    </div>
                    <button className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100">
                      <Plus size={14} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-center text-xs font-medium text-slate-400 py-6">
                  No unmatched pre-loaded devices found matching "{searchVal}"
                </p>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
