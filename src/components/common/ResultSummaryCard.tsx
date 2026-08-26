"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ResultSummaryCardProps {
  label: string;
  value: string;
  subtitle?: string;
  badgeText?: string;
  badgeVariant?: "emerald" | "amber" | "slate" | "sky";
  isPrimary?: boolean;
  className?: string;
}

export function ResultSummaryCard({
  label,
  value,
  subtitle,
  badgeText,
  badgeVariant = "emerald",
  isPrimary = false,
  className,
}: ResultSummaryCardProps) {
  const badgeStyles = {
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
    amber: "bg-amber-100 text-amber-800 border-amber-200",
    slate: "bg-slate-100 text-slate-700 border-slate-200",
    sky: "bg-sky-100 text-sky-800 border-sky-200",
  };

  return (
    <div
      className={cn(
        "flex flex-col p-5 rounded-2xl border transition-all duration-200 shadow-sm relative overflow-hidden",
        isPrimary
          ? "bg-slate-900 text-white border-slate-800 shadow-elevated"
          : "bg-white text-slate-900 border-slate-200/90 hover:border-slate-300",
        className
      )}
    >
      {isPrimary && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
      )}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span
          className={cn(
            "text-xs uppercase font-bold tracking-wider",
            isPrimary ? "text-brand-300" : "text-slate-500"
          )}
        >
          {label}
        </span>
        {badgeText && (
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-full text-[11px] font-bold border",
              badgeStyles[badgeVariant]
            )}
          >
            {badgeText}
          </span>
        )}
      </div>

      <div
        className={cn(
          "font-mono font-extrabold tracking-tight my-1 break-words",
          isPrimary ? "text-3xl sm:text-4xl text-white" : "text-2xl sm:text-3xl text-slate-900"
        )}
      >
        {value}
      </div>

      {subtitle && (
        <p
          className={cn(
            "text-xs font-medium mt-1",
            isPrimary ? "text-slate-400" : "text-slate-500"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
