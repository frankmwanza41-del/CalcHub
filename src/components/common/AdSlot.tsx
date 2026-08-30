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
  leaderboard:  { width: "100%", maxWidth: 728, minHeight: 90 },
  rectangle:    { width: "100%", maxWidth: 300, minHeight: 250 },
  sidebar:      { width: "100%", maxWidth: 160, minHeight: 600 },
  "footer-wide":{ width: "100%", maxWidth: 728, minHeight: 90 },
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

  const isDev = process.env.NODE_ENV === "development";
  const isAdSenseEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";
  const adClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

  // If live ads are enabled via environment variable
  if (isAdSenseEnabled) {
    return (
      <div
        id={id}
        aria-label="Advertisement"
        className={`ad-slot mx-auto overflow-hidden ${className}`}
        style={style}
        role="complementary"
      >
        <ins
          className="adsbygoogle"
          style={{ display: "block", width: "100%", height: "100%" }}
          data-ad-client={adClientId}
          data-ad-slot={id}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // In local development, show the layout placeholder for debugging
  if (isDev) {
    return (
      <div
        id={id}
        aria-label="Advertisement Placeholder"
        className={`ad-slot-dev mx-auto ${className}`}
        style={style}
        role="complementary"
      >
        <span>{label}</span>
      </div>
    );
  }

  // In production with no active ad unit: reserve exact space invisibly to prevent CLS
  return (
    <div
      id={id}
      aria-hidden="true"
      className={`ad-slot-invisible mx-auto ${className}`}
      style={{ ...style, pointerEvents: "none" }}
    />
  );
}

