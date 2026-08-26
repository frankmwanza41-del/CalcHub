/**
 * AdSlot — Google AdSense placeholder.
 *
 * In production: replace the inner div with the real <ins class="adsbygoogle"> tag
 * and load the AdSense script in layout.tsx. Format dimensions are intentionally
 * spec-compliant so swapping is trivial.
 *
 * Formats:
 *   leaderboard  728×90  (collapses to 320×50 on mobile)
 *   rectangle    300×250
 *   sidebar      160×600
 *   footer-wide  728×90  (full-width strip at section bottoms)
 */

import React from "react";

type AdFormat = "leaderboard" | "rectangle" | "sidebar" | "footer-wide";

interface AdSlotProps {
  /** Unique HTML id — required for AdSense data-ad-slot wiring */
  id: string;
  format: AdFormat;
  className?: string;
}

const FORMAT_STYLES: Record<AdFormat, React.CSSProperties> = {
  leaderboard:  { width: "100%", maxWidth: 728, height: 90 },
  rectangle:    { width: 300, height: 250 },
  sidebar:      { width: 160, height: 600 },
  "footer-wide":{ width: "100%", maxWidth: 728, height: 90 },
};

const FORMAT_LABELS: Record<AdFormat, string> = {
  leaderboard:   "Advertisement · 728×90",
  rectangle:     "Advertisement · 300×250",
  sidebar:       "Advertisement · 160×600",
  "footer-wide": "Advertisement · 728×90",
};

export function AdSlot({ id, format, className = "" }: AdSlotProps) {
  const style = FORMAT_STYLES[format];
  const label = FORMAT_LABELS[format];

  return (
    <div
      id={id}
      aria-label="Advertisement"
      className={`ad-slot mx-auto ${className}`}
      style={style}
      role="complementary"
    >
      <span>{label}</span>
    </div>
  );
}
