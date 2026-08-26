"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CurrencySelector } from "@/components/common/CurrencySelector";
import { CALCULATORS } from "@/data/calculators";
import { CATEGORIES } from "@/data/categories";
import { Calculator, Search, Menu, X, Sparkles, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchResults = query.trim()
    ? CALCULATORS.filter(
        (c) =>
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.description.toLowerCase().includes(query.toLowerCase()) ||
          c.keywords.some((k) => k.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-800 to-brand-600 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
            <Calculator className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-lg tracking-tight text-slate-900 leading-none">
              Calc<span className="text-brand-600">Hub</span>
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-0.5">
              Global Finance
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700">
          <Link href="/calculators" className="hover:text-brand-600 transition-colors">
            All Calculators
          </Link>
          <div className="relative group py-2">
            <span className="cursor-pointer hover:text-brand-600 transition-colors flex items-center gap-1">
              Categories
              <ChevronRight className="w-3.5 h-3.5 rotate-90 text-slate-400 group-hover:text-brand-600 transition-colors" />
            </span>
            <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-elevated p-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  className="flex items-center justify-between p-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-700 transition-colors"
                >
                  <span>{cat.title}</span>
                  <ChevronRight className="w-3 h-3 text-slate-300" />
                </Link>
              ))}
            </div>
          </div>
          <Link href="/about" className="hover:text-brand-600 transition-colors">
            About
          </Link>
          <Link href="/faq" className="hover:text-brand-600 transition-colors">
            FAQ
          </Link>
        </nav>

        {/* Right Action Tools: Search + Currency Selector */}
        <div className="flex items-center gap-3">
          {/* Quick Search Button */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300 text-slate-500 text-xs font-medium transition-all shadow-xs"
            aria-label="Search financial calculators"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Search calculators...</span>
          </button>

          {/* Currency Selector */}
          <CurrencySelector />

          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Quick Search Modal Drawer */}
      {searchOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-start justify-center pt-16 px-4 animate-fade-in">
          <div className="bg-white w-full max-w-2xl rounded-2xl border border-slate-200 shadow-elevated p-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <div className="flex items-center gap-2 text-brand-700 font-bold text-sm">
                <Search className="w-4 h-4" />
                <span>Search Financial Calculators</span>
              </div>
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              placeholder="Try searching 'loan repayment', 'compound interest', 'mortgage', 'tax'..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
              autoFocus
            />

            <div className="mt-3 max-h-80 overflow-y-auto divide-y divide-slate-100">
              {query.trim() && searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  No calculators found for &quot;{query}&quot;
                </div>
              ) : (
                searchResults.map((c) => (
                  <Link
                    key={c.id}
                    href={`/calculator/${c.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900 group-hover:text-brand-600 transition-colors">
                          {c.title}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200 uppercase">
                          {c.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {c.description}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-brand-600 transition-colors" />
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 py-4 flex flex-col gap-3 animate-slide-up">
          <Link
            href="/calculators"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-semibold text-slate-800 border-b border-slate-100"
          >
            All Calculators
          </Link>
          <div className="py-1">
            <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">
              Categories
            </span>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 bg-slate-50 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-semibold text-slate-800 border-b border-slate-100"
          >
            About
          </Link>
          <Link
            href="/faq"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-sm font-semibold text-slate-800"
          >
            FAQ
          </Link>
        </div>
      )}
    </header>
  );
}
