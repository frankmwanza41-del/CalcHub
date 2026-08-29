"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedNumberProps {
  value: string | number;
  duration?: number; // duration in ms (default 450ms)
  className?: string;
}

/**
 * Extracts prefix, numeric value, suffix, and decimal count from strings like:
 * "$1,234.56" -> { prefix: "$", num: 1234.56, suffix: "", decimals: 2 }
 * "7.5%" -> { prefix: "", num: 7.5, suffix: "%", decimals: 1 }
 * "45+ Currencies" -> { prefix: "", num: 45, suffix: "+ Currencies", decimals: 0 }
 * "€ 10,000 / mo" -> { prefix: "€ ", num: 10000, suffix: " / mo", decimals: 0 }
 */
function parseFormattedString(val: string | number): {
  prefix: string;
  num: number | null;
  suffix: string;
  decimals: number;
} {
  if (typeof val === "number") {
    const decStr = val.toString().split(".")[1];
    return {
      prefix: "",
      num: isNaN(val) || !isFinite(val) ? null : val,
      suffix: "",
      decimals: decStr ? decStr.length : 0,
    };
  }

  const str = String(val).trim();
  // Match: leading non-digits (prefix), the numeric part (with optional minus, commas, decimals), and trailing non-digits (suffix)
  const regex = /^([^\d.-]*)([-+]?[0-9,]+(?:\.[0-9]+)?)(.*)$/;
  const match = str.match(regex);

  if (!match) {
    return { prefix: "", num: null, suffix: str, decimals: 0 };
  }

  const prefix = match[1];
  const numRaw = match[2].replace(/,/g, "");
  const suffix = match[3];
  const num = parseFloat(numRaw);

  if (isNaN(num) || !isFinite(num)) {
    return { prefix: "", num: null, suffix: str, decimals: 0 };
  }

  const dotIdx = match[2].indexOf(".");
  const decimals = dotIdx !== -1 ? match[2].length - dotIdx - 1 : 0;

  return { prefix, num, suffix, decimals };
}

/**
 * Formats a number with commas and fixed decimal places matching the original string format.
 */
function formatNumberWithDecimals(num: number, decimals: number): string {
  const parts = num.toFixed(decimals).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return parts.join(".");
}

export function AnimatedNumber({
  value,
  duration = 450,
  className,
}: AnimatedNumberProps) {
  const parsed = parseFormattedString(value);
  const [displayValue, setDisplayValue] = useState<string>(String(value));
  const currentNumRef = useRef<number | null>(parsed.num);
  const targetNumRef = useRef<number | null>(parsed.num);
  const animFrameRef = useRef<number | null>(null);

  // Check prefers-reduced-motion
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      prefersReducedMotion.current = mediaQuery.matches;

      const handler = (e: MediaQueryListEvent) => {
        prefersReducedMotion.current = e.matches;
      };
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }
  }, []);

  useEffect(() => {
    const nextParsed = parseFormattedString(value);

    // If non-numeric or reduced motion preferred, snap immediately
    if (nextParsed.num === null || prefersReducedMotion.current) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      currentNumRef.current = nextParsed.num;
      targetNumRef.current = nextParsed.num;
      setDisplayValue(String(value));
      return;
    }

    const startNum = currentNumRef.current ?? nextParsed.num;
    const targetNum = nextParsed.num;
    targetNumRef.current = targetNum;

    // If difference is negligible or zero, set directly
    if (Math.abs(startNum - targetNum) < 0.0001) {
      setDisplayValue(
        `${nextParsed.prefix}${formatNumberWithDecimals(targetNum, nextParsed.decimals)}${nextParsed.suffix}`
      );
      currentNumRef.current = targetNum;
      return;
    }

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }

    const startTime = performance.now();
    const effectiveDuration = Math.min(Math.max(duration, 200), 750);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / effectiveDuration, 1);

      // Smooth ease-out cubic curve
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = startNum + (targetNum - startNum) * easeOut;

      setDisplayValue(
        `${nextParsed.prefix}${formatNumberWithDecimals(currentVal, nextParsed.decimals)}${nextParsed.suffix}`
      );

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        currentNumRef.current = targetNum;
        setDisplayValue(
          `${nextParsed.prefix}${formatNumberWithDecimals(targetNum, nextParsed.decimals)}${nextParsed.suffix}`
        );
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [value, duration]);

  return <span className={className}>{displayValue}</span>;
}
