"use client";

import React, { useState } from "react";
import { CALCULATORS } from "@/data/calculators";
import { CATEGORIES } from "@/data/categories";
import { CalculatorCard } from "@/components/common/CalculatorCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/common/AdSlot";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function CalculatorDirectory() {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");

  const filteredCalculators = CALCULATORS.filter((c) => {
    const matchesCat = activeCat === "all" || c.category === activeCat;
    const matchesSearch =
      !search.trim() ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.keywords.some((k) => k.toLowerCase().includes(search.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <Breadcrumbs items={[{ label: "All Calculators" }]} />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Financial Calculator Directory
        </h1>
        <p className="text-sm text-slate-500 max-w-2xl">
          Browse our suite of 12+ multi-currency financial tools. Search by keyword or filter by category below.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <button
            id="filter-all"
            onClick={() => setActiveCat("all")}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 border",
              activeCat === "all"
                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            )}
          >
            All ({CALCULATORS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = CALCULATORS.filter((c) => c.category === cat.id).length;
            if (count === 0) return null;
            return (
              <button
                id={`filter-${cat.id}`}
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 border",
                  activeCat === cat.id
                    ? "bg-brand-600 text-white border-brand-600 shadow-xs"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                )}
              >
                {cat.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Live Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            id="calculator-search"
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Ad slot — directory top */}
      <ScrollReveal delay={60}>
        <AdSlot id="ad-directory-top" format="leaderboard" />
      </ScrollReveal>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCalculators.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
            No calculators found matching your query
          </div>
        ) : (
          filteredCalculators.map((calc, index) => (
            <ScrollReveal key={calc.id} delay={index * 40} distance={14}>
              <CalculatorCard calc={calc} />
            </ScrollReveal>
          ))
        )}
      </div>

      {/* Ad slot — directory bottom */}
      <ScrollReveal delay={100}>
        <AdSlot id="ad-directory-bottom" format="leaderboard" />
      </ScrollReveal>
    </div>
  );
}
