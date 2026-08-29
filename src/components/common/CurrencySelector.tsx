"use client";

import React, { useState, useRef, useEffect } from "react";
import { useCurrency } from "@/context/CurrencyContext";
import { CURRENCIES } from "@/data/currencies";
import { Currency } from "@/types/currency";
import { Search, Globe, ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredCurrencies = CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const popularCurrencies = CURRENCIES.filter((c) => c.popular);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (selected: Currency) => {
    setCurrency(selected);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white/90 backdrop-blur-sm text-slate-800 hover:border-brand-500 hover:bg-white hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        aria-label="Select global currency"
      >
        <span className="text-base leading-none">{currency.flag}</span>
        <span className="font-mono font-bold text-xs sm:text-sm text-slate-900">
          {currency.code}
        </span>
        <span className="text-xs text-slate-500 font-medium hidden sm:inline">
          ({currency.symbol})
        </span>
        <ChevronDown className={cn("w-3.5 h-3.5 text-slate-400 transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      {/* Popover Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-elevated z-50 p-3 animate-dropdown-in origin-top-right">
          {/* Header */}
          <div className="flex items-center gap-2 px-2 pb-2.5 border-b border-slate-100 mb-2">
            <Globe className="w-4 h-4 text-brand-600" />
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Select Currency ({CURRENCIES.length} Available)
            </span>
          </div>

          {/* Quick Popular Chips */}
          <div className="flex items-center gap-1.5 flex-wrap px-1 pb-2.5 mb-2 border-b border-slate-100">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">Popular:</span>
            {popularCurrencies.map((c) => (
              <button
                key={c.code}
                onClick={() => handleSelect(c)}
                className={cn(
                  "px-2 py-0.5 rounded-md text-xs font-mono font-bold transition-all border flex items-center gap-1",
                  currency.code === c.code
                    ? "bg-brand-600 text-white border-brand-600 shadow-xs"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                )}
              >
                <span>{c.flag}</span>
                <span>{c.code}</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative mb-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search code, symbol, or country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
              autoFocus
            />
          </div>

          {/* Currency List */}
          <div className="max-h-60 overflow-y-auto divide-y divide-slate-50 font-sans">
            {filteredCurrencies.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                No matching currencies found
              </div>
            ) : (
              filteredCurrencies.map((c) => {
                const isSelected = currency.code === c.code;
                return (
                  <button
                    key={c.code}
                    onClick={() => handleSelect(c)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 text-left hover:bg-slate-50 transition-colors rounded-lg",
                      isSelected && "bg-brand-50/80 text-brand-900"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg leading-none">{c.flag}</span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-xs text-slate-900">
                            {c.code}
                          </span>
                          <span className="font-mono text-xs text-slate-500">
                            ({c.symbol})
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium line-clamp-1">
                          {c.name}
                        </p>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-brand-600" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
