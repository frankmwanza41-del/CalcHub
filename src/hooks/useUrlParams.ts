"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useRef } from "react";

/**
 * useUrlParams — syncs calculator inputs with URL query params.
 *
 * Uses window.history.replaceState to update the URL silently, which avoids
 * triggering a full Next.js router re-render on every slider movement.
 * getParamNumber reads from useSearchParams so it stays SSR-compatible and
 * correctly populates inputs from the URL on initial mount.
 */
export function useUrlParams() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // debounce timer ref — prevents hammering history on rapid slider drags
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getParamNumber = useCallback(
    (key: string, fallback: number): number => {
      const val = searchParams.get(key);
      if (!val) return fallback;
      const parsed = parseFloat(val);
      return isNaN(parsed) ? fallback : parsed;
    },
    [searchParams]
  );

  const setParams = useCallback(
    (params: Record<string, number | string>, debounceMs = 150) => {
      if (typeof window === "undefined") return;

      if (debounceRef.current) clearTimeout(debounceRef.current);

      debounceRef.current = setTimeout(() => {
        const current = new URLSearchParams(window.location.search);

        Object.entries(params).forEach(([key, value]) => {
          if (value === undefined || value === null || value === "") {
            current.delete(key);
          } else {
            current.set(key, String(value));
          }
        });

        const search = current.toString();
        const query = search ? `?${search}` : "";
        // replaceState keeps the URL in sync without a Next.js navigation event
        window.history.replaceState(null, "", `${pathname}${query}`);
      }, debounceMs);
    },
    [pathname]
  );

  return { getParamNumber, setParams, searchParams };
}
