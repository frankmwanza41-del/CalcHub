"use client";

import React from "react";

/**
 * CalculatorSkeleton — layout-preserving shimmer skeleton for the calculator widget.
 *
 * Matches the real layout of all financial calculators (header bar, two-column
 * inputs/results, chart container, and amortisation table). Prevents CLS when
 * the client bundle loads: skeleton height closely mirrors the real rendered height.
 */

function SkeletonBlock({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-slate-200/80 ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
}

export function CalculatorSkeleton() {
  return (
    <div
      className="flex flex-col gap-8 w-full"
      role="status"
      aria-label="Loading calculator..."
    >
      {/* ── Top Header Bar ─────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/10">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="w-10 h-10 !rounded-xl shrink-0" />
          <div className="flex flex-col gap-2">
            <SkeletonBlock className="w-40 h-4" />
            <SkeletonBlock className="w-56 h-3" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <SkeletonBlock className="w-24 h-9 !rounded-xl" />
          <SkeletonBlock className="w-24 h-9 !rounded-xl" />
        </div>
      </div>

      {/* ── Main Calculator Body ────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column — inputs */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <SkeletonBlock className="w-32 h-3" />
          {/* SliderInput skeletons */}
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-2.5 p-4 rounded-xl bg-slate-100 border border-slate-200/80"
            >
              <div className="flex items-center justify-between gap-3">
                <SkeletonBlock className="w-32 h-3.5" />
                <SkeletonBlock className="w-36 h-9 !rounded-lg" />
              </div>
              <SkeletonBlock className="w-full h-2 !rounded-lg" />
              <div className="flex items-center justify-between">
                <SkeletonBlock className="w-12 h-2.5" />
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((j) => (
                    <SkeletonBlock key={j} className="w-10 h-5 !rounded-md" />
                  ))}
                </div>
                <SkeletonBlock className="w-16 h-2.5" />
              </div>
            </div>
          ))}
        </div>

        {/* Right column — results + chart */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Result Summary Card skeleton */}
          <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col gap-4">
            <SkeletonBlock className="w-48 h-4" />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex flex-col gap-2">
                  <SkeletonBlock className="w-full h-3" />
                  <SkeletonBlock className="w-3/4 h-5" />
                </div>
              ))}
            </div>
          </div>

          {/* Chart container skeleton */}
          <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col gap-3">
            <SkeletonBlock className="w-40 h-4" />
            <SkeletonBlock className="w-full" style={{ height: 260 }} />
          </div>
        </div>
      </div>

      {/* ── Amortization Table skeleton ─────────────────────── */}
      <div className="flex flex-col w-full bg-white rounded-2xl border border-slate-200 overflow-hidden mt-2">
        <div className="flex items-center justify-between p-4 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="w-9 h-9 !rounded-lg" />
            <div className="flex flex-col gap-1.5">
              <SkeletonBlock className="w-44 h-4" />
              <SkeletonBlock className="w-64 h-3" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <SkeletonBlock className="w-28 h-8 !rounded-lg" />
            <SkeletonBlock className="w-16 h-8 !rounded-lg" />
          </div>
        </div>
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between px-5 py-3 border-b border-slate-100 last:border-0"
          >
            <SkeletonBlock className="w-16 h-3.5" />
            <SkeletonBlock className="w-20 h-3.5" />
            <SkeletonBlock className="w-20 h-3.5" />
            <SkeletonBlock className="w-24 h-3.5" />
          </div>
        ))}
      </div>

      {/* Visually hidden loading label */}
      <span className="sr-only">Loading calculator, please wait…</span>
    </div>
  );
}
