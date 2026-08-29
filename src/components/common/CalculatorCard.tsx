"use client";

import React from "react";
import Link from "next/link";
import { CalculatorDefinition } from "@/types/calculator";
import { CATEGORIES } from "@/data/categories";
import {
  Calculator,
  TrendingUp,
  Globe,
  Target,
  PieChart,
  Flame,
  Home,
  Compass,
  BarChart3,
  Receipt,
  Percent,
  Users,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  Calculator,
  TrendingUp,
  Globe,
  Target,
  PieChart,
  Flame,
  Home,
  Compass,
  BarChart3,
  Receipt,
  Percent,
  Users,
};

export function CalculatorCard({ calc }: { calc: CalculatorDefinition }) {
  const IconComponent = ICON_MAP[calc.iconName] || Calculator;
  const categoryInfo = CATEGORIES.find((c) => c.id === calc.category);

  return (
    <Link
      href={`/calculator/${calc.slug}`}
      className="group relative flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover hover:-translate-y-1 hover:border-brand-400/50 active:scale-[0.99] transition-all duration-200 ease-out overflow-hidden"
    >
      {calc.featured && (
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-brand-500/10 text-brand-700 border border-brand-500/20">
          <Sparkles className="w-3 h-3 text-brand-600" />
          <span>POPULAR</span>
        </div>
      )}

      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-3 rounded-xl bg-brand-50 text-brand-700 border border-brand-100 group-hover:bg-brand-600 group-hover:text-white group-hover:scale-105 transition-all duration-200">
            <IconComponent className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {categoryInfo?.title || calc.category}
            </span>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-700 transition-colors line-clamp-1">
              {calc.shortTitle}
            </h3>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-4">
          {calc.description}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-700 group-hover:translate-x-0.5 transition-transform">
        <span>Use Calculator</span>
        <ChevronRight className="w-4 h-4 text-brand-600 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
