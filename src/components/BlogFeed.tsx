import React, { useState } from "react";
import { NewsArticle } from "../types";
import { FileText, User, Calendar, BookOpen, Clock, ArrowRight, Share2, Sparkles, ChevronLeft, Edit } from "lucide-react";

interface BlogFeedProps {
  articles: NewsArticle[];
  selectedArticle?: NewsArticle | null;
  onSelectArticle?: (article: NewsArticle | null) => void;
  isAdminUnlocked?: boolean;
  onEditArticle?: (article: NewsArticle) => void;
}

export default function BlogFeed({ 
  articles, 
  selectedArticle: propSelectedArticle, 
  onSelectArticle: propOnSelectArticle,
  isAdminUnlocked = false,
  onEditArticle
}: BlogFeedProps) {
  const [localSelectedArticle, setLocalSelectedArticle] = useState<NewsArticle | null>(null);

  const selectedArticle = propSelectedArticle !== undefined ? propSelectedArticle : localSelectedArticle;
  const setSelectedArticle = (art: NewsArticle | null) => {
    if (propOnSelectArticle) {
      propOnSelectArticle(art);
    } else {
      setLocalSelectedArticle(art);
    }
  };

  if (selectedArticle) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 md:px-0">
        {/* Back button */}
        <button
          onClick={() => setSelectedArticle(null)}
          className="mb-6 flex items-center space-x-2 text-sm font-bold text-slate-600 hover:text-blue-600 transition"
        >
          <ChevronLeft size={16} />
          <span>Back to Leaks & Reports</span>
        </button>

        {/* Article image */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <img
            src={selectedArticle.image}
            alt={selectedArticle.title}
            referrerPolicy="no-referrer"
            className="h-64 md:h-96 w-full object-cover"
          />
        </div>

        {/* Upper stats info */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-blue-600 font-extrabold border border-blue-100 uppercase">
            {selectedArticle.category}
          </span>
          <span className="flex items-center space-x-1">
            <User size={12} />
            <span>By {selectedArticle.author}</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <Calendar size={12} />
            <span>{selectedArticle.date}</span>
          </span>
        </div>

        <h1 className="text-2xl font-black text-slate-900 md:text-4xl leading-tight">
          {selectedArticle.title}
        </h1>

        {onEditArticle && (
          <button
            onClick={() => onEditArticle(selectedArticle)}
            className="mt-4 inline-flex items-center space-x-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 text-xs font-black uppercase shadow-md transition cursor-pointer"
          >
            <Edit size={13} />
            <span>Edit Leak Article & Image URL</span>
          </button>
        )}

        <div className="mt-6 border-l-4 border-blue-600 pl-4 py-1 italic font-medium text-slate-600 leading-relaxed text-base">
          {selectedArticle.summary}
        </div>

        {/* Actual reading bodies */}
        <div className="mt-8 prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm md:text-base space-y-4">
          <p>{selectedArticle.content}</p>
          <p>
            As technology advances rapidly inside {new Date().getFullYear()}, we can expect further performance tuning, integrated localized LLM capabilities directly inside the operating skins (like Pixel Studio on Google models, Dynamic Island context mapping inside iOS updates, and advanced productivity toolsets of Galaxy AI).
          </p>
          <p>
            Stay tuned to myphonespec.com as we update specifications spreadsheets in real-time, sourcing correct, grounded specifications metrics for our global readers.
          </p>
        </div>

        {/* Share buttons info */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase">
            <Clock size={12} />
            <span>3 min read</span>
          </div>
          <button 
            onClick={() => alert("Article link copied to your clipboard!")}
            className="flex items-center space-x-1.5 rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
          >
            <Share2 size={13} />
            <span>Share Article</span>
          </button>
        </div>

      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      
      {/* Title Hub */}
      <div className="mb-8 border-b border-slate-100 pb-5">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center space-x-2">
          <FileText className="text-blue-600" size={22} />
          <span>Mobiles Industry Leaks & Reports</span>
        </h2>
        <p className="text-sm text-slate-500 font-medium">
          Get latest insider updates, hardware leaks, launch schedules, and detailed specifications previews directly from the community.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:translate-y-[-2px] hover:border-slate-300 hover:shadow-xs"
          >
            {/* Visual Cover */}
            <div className="relative h-48 w-full overflow-hidden bg-slate-100">
              <img
                src={article.image}
                alt={article.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-103"
              />
              <span className="absolute top-3 left-3 rounded-md bg-slate-900/80 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-xs">
                {article.category}
              </span>
              {onEditArticle && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditArticle(article);
                  }}
                  className="absolute top-3 right-3 rounded-md bg-amber-500 hover:bg-amber-600 px-2.5 py-1 text-[10px] font-black text-white uppercase tracking-wider flex items-center space-x-1 shadow-md z-10 cursor-pointer"
                  title="Edit post"
                >
                  <Edit size={10} />
                  <span>Edit</span>
                </button>
              )}
            </div>

            {/* details padding */}
            <div className="flex flex-1 flex-col p-5">
              
              <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                <span>{article.author}</span>
                <span>•</span>
                <span>{article.date}</span>
              </div>
              
              <h3 className="text-base font-black text-slate-800 line-clamp-2 leading-snug group-hover:text-blue-600 transition">
                {article.title}
              </h3>

              <p className="mt-2.5 text-xs text-slate-500 font-medium leading-relaxed line-clamp-3">
                {article.summary}
              </p>

              {/* Action */}
              <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="flex items-center space-x-1.5 text-xs font-bold text-blue-600 group-hover:text-blue-700"
                >
                  <span>Read Full Spec Leak</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </button>
                <span className="text-[10px] font-bold text-slate-400">Spec Preview</span>
              </div>

            </div>
          </article>
        ))}
      </div>

      {/* Styled subscription card as in 91mobiles margin grids */}
      <div className="mt-12 rounded-3xl border border-blue-100 bg-blue-50/20 p-6 md:p-8 text-center max-w-4xl mx-auto">
        <Sparkles className="mx-auto text-blue-600 mb-3 animate-pulse" size={26} />
        <h3 className="text-base font-black text-slate-900 md:text-lg">Subscribe to myphonespec leaks & release calendars</h3>
        <p className="text-xs text-slate-500 font-medium max-w-md mx-auto mt-1 leading-relaxed">
          Get dynamic real-time notifications on launch rates, final spec configurations sheets, and side-by-side comparison alerts directly to your inbox.
        </p>
        <div className="mt-4 flex max-w-md mx-auto items-stretch border border-slate-200 overflow-hidden rounded-full bg-white p-1">
          <input
            type="email"
            placeholder="Enter your personal email account..."
            className="flex-1 px-4 py-1.5 text-xs text-slate-700 outline-none placeholder-slate-400"
          />
          <button 
            onClick={() => alert("Success! You have subscribed to leaks and reviews feeds.")}
            className="rounded-full bg-blue-600 px-5 text-xs font-bold text-white hover:bg-blue-700 transition"
          >
            Subscribe
          </button>
        </div>
      </div>

    </div>
  );
}
