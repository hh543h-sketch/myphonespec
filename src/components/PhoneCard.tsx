import React from "react";
import { Phone } from "../types";
import { PlusCircle, CheckCircle, ArrowRight, Zap, Award } from "lucide-react";

interface PhoneCardProps {
  key?: string;
  phone: Phone;
  onSelect: (phone: Phone) => void;
  isComparing: boolean;
  onToggleCompare: (phone: Phone) => void;
}

export default function PhoneCard({
  phone,
  onSelect,
  isComparing,
  onToggleCompare
}: PhoneCardProps) {
  // Score rating styling helper
  const getScoreColor = (score: number) => {
    if (score >= 90) return "bg-emerald-500 text-white";
    if (score >= 80) return "bg-teal-500 text-white";
    if (score >= 70) return "bg-amber-500 text-white";
    return "bg-slate-400 text-white";
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:translate-y-[-4px] hover:border-slate-300 hover:shadow-md">
      
      {/* Spec Score Badge */}
      <div className="absolute top-3 left-3 z-10 flex items-center space-x-1 rounded-lg bg-slate-900/80 px-2 py-1 text-xs font-bold text-white backdrop-blur-xs">
        <Award size={12} className="text-amber-400" />
        <span>Score: {phone.rating}</span>
      </div>

      {/* Hero Image Block */}
      <div className="relative flex h-52 w-full items-center justify-center bg-slate-50 p-4 transition duration-300 group-hover:bg-slate-100/50">
        <img
          src={phone.image || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80"}
          alt={phone.name}
          referrerPolicy="no-referrer"
          className="h-full max-h-40 object-contain drop-shadow-md transition duration-500 group-hover:scale-105"
        />
        {/* Release tag */}
        <span className="absolute bottom-2 right-2 rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider border border-slate-100">
          {phone.releaseDate}
        </span>
      </div>

      {/* Details Box */}
      <div className="flex flex-1 flex-col p-4">
        {/* Brand */}
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          {phone.brand}
        </span>
        
        {/* Name */}
        <h3 className="mt-0.5 text-base font-bold text-slate-800 line-clamp-1 group-hover:text-blue-600 transition">
          {phone.name}
        </h3>

        {/* Pricing Segment */}
        <div className="mt-1 flex items-baseline space-x-2">
          <span className="text-lg font-black text-slate-950">{phone.price}</span>
        </div>

        {/* Highlight Badges (Quick specs) */}
        <div className="mt-3.5 space-y-1.5 flex-1">
          {phone.keySpecs.slice(0, 4).map((spec, index) => (
            <div key={index} className="flex items-center space-x-1.5 text-xs text-slate-600">
              <Zap size={11} className="shrink-0 text-amber-500" />
              <span className="line-clamp-1">{spec}</span>
            </div>
          ))}
        </div>

        {/* Action Controls */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
          {/* Toggle comparison */}
          <button
            onClick={() => onToggleCompare(phone)}
            className={`flex items-center space-x-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
              isComparing
                ? "bg-red-50 text-red-600 hover:bg-red-100"
                : "bg-blue-50 text-blue-600 hover:bg-blue-100"
            }`}
          >
            {isComparing ? (
              <>
                <CheckCircle size={13} className="fill-red-200" />
                <span>Comparing</span>
              </>
            ) : (
              <>
                <PlusCircle size={13} />
                <span>Add Compare</span>
              </>
            )}
          </button>

          {/* Load details */}
          <button
            onClick={() => onSelect(phone)}
            className="flex items-center space-x-1 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-slate-800"
          >
            <span>Specs Sheet</span>
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
