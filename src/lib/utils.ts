import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(value: number, min: number, max: number): number {
  if (isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function sanitizeNumber(input: string | number, fallback = 0): number {
  if (typeof input === "number") {
    return isNaN(input) || !isFinite(input) ? fallback : input;
  }
  const parsed = parseFloat(input.replace(/[^0-9.-]+/g, ""));
  return isNaN(parsed) || !isFinite(parsed) ? fallback : parsed;
}
