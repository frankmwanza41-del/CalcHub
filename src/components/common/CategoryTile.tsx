"use client";

import React from "react";
import Link from "next/link";
import { CategoryDefinition } from "@/types/calculator";
import {
  CreditCard,
  TrendingUp,
  PieChart,
  Receipt,
  Globe,
  Briefcase,
  Home,
  Compass,
  ChevronRight,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  CreditCard,
  TrendingUp,
  PieChart,
  Receipt,
  Globe,
  Briefcase,
  Home,
  Compass,
};

export function CategoryTile({ category, count }: { category: CategoryDefinition; count?: number }) {
  const IconComponent = ICON_MAP[category.iconName] || CreditCard;

  return (
    <Link
      href={`/category/${category.slug}`}
      className="group flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover hover:-translate-y-1 hover:border-brand-400/50 active:scale-[0.99] transition-all duration-200 ease-out"
    >
      <div className="p-3.5 rounded-2xl bg-slate-900 text-brand-400 group-hover:bg-brand-600 group-hover:text-white group-hover:scale-105 transition-all duration-200 shrink-0 shadow-sm">
        <IconComponent className="w-6 h-6" />
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
            {category.title}
          </h3>
          {count !== undefined && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
              {count} tools
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
          {category.shortDescription}
        </p>
      </div>

      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-600 group-hover:translate-x-1 transition-all self-center shrink-0" />
    </Link>
  );
}
