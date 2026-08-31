/**
 * GET /api/exchange-rates
 *
 * Proxies exchange-rate data from open.er-api.com (free, no key required,
 * covers ZMW, NGN, KES, and 150+ other currencies).
 *
 * Security:
 *  - No API key needed for the free tier of open.er-api.com.
 *  - Rates are cached server-side for 1 hour to stay well within the
 *    free-tier request quota and to keep responses fast.
 *  - Only GET is allowed; other methods return 405.
 *  - Per-IP rate limiting: max 30 requests / minute per client IP.
 *
 * Response shape:
 *  {
 *    base: "USD",
 *    rates: { EUR: 0.856, GBP: 0.733, ZMW: 19.02, ... },
 *    timestamp: 1710000000,
 *    lastUpdated: "Wed, 26 Aug 2026 00:02:31 +0000",
 *    cached: true | false,
 *    stale?: true     // only present when serving an expired cache on error
 *  }
 */

import { NextRequest, NextResponse } from "next/server";

// ── Types ──────────────────────────────────────────────────────────────────
interface RatesPayload {
  base: string;
  rates: Record<string, number>;
  timestamp: number;
  lastUpdated: string;
  cached: boolean;
  stale?: boolean;
}

// ── In-process cache (survives across requests on the same server instance) ─
let cache: { payload: RatesPayload; expiresAt: number } | null = null;
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// ── Per-IP rate limiter (fixed-window, 30 req / 60 s, max 10,000 active entries) ──
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute window
const RATE_LIMIT_MAX = 30;              // requests per window
const MAX_IP_RECORDS = 10000;           // Hard cap to avoid memory exhaustion
const ipCounters = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = ipCounters.get(ip);
  if (!record || now > record.resetAt) {
    if (ipCounters.size >= MAX_IP_RECORDS) {
      // Purge expired records immediately
      for (const [k, v] of ipCounters.entries()) {
        if (now > v.resetAt) ipCounters.delete(k);
      }
      // If still full, drop the oldest record
      if (ipCounters.size >= MAX_IP_RECORDS) {
        const firstKey = ipCounters.keys().next().value;
        if (firstKey) ipCounters.delete(firstKey);
      }
    }
    ipCounters.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true; // allowed
  }
  record.count++;
  if (record.count > RATE_LIMIT_MAX) return false; // blocked
  return true;
}

// Periodically purge expired entries
setInterval(() => {
  const now = Date.now();
  for (const [ip, rec] of ipCounters.entries()) {
    if (now > rec.resetAt) ipCounters.delete(ip);
  }
}, 5 * 60 * 1000);

// ── Fetch from open.er-api.com ─────────────────────────────────────────────
async function fetchRates(): Promise<RatesPayload> {
  // Free tier, no API key required. Supports 150+ currencies including ZMW.
  const url = "https://open.er-api.com/v6/latest/USD";
  const res = await fetch(url, {
    // Tell Next.js not to use its internal cache — we manage our own.
    cache: "no-store",
    signal: AbortSignal.timeout(8000), // 8s timeout to prevent hanging serverless function
  });
  if (!res.ok) throw new Error(`open.er-api.com returned HTTP ${res.status}`);

  const data = await res.json();

  if (data.result !== "success") {
    throw new Error(`open.er-api.com error: ${data["error-type"] ?? "unknown"}`);
  }

  return {
    base: data.base_code ?? "USD",
    rates: data.rates as Record<string, number>,
    timestamp: data.time_last_update_unix as number,
    lastUpdated: data.time_last_update_utc as string,
    cached: false,
  };
}

// ── Route Handler ──────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  // 1. Per-IP rate limiting
  const forwarded = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip");
  const clientIp = forwarded ? forwarded.split(",")[0].trim() : "unknown";

  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment before retrying." },
      {
        status: 429,
        headers: {
          "Retry-After": "60",
          "X-RateLimit-Limit": String(RATE_LIMIT_MAX),
        },
      }
    );
  }

  // 2. Serve from in-process cache if still fresh
  if (cache && Date.now() < cache.expiresAt) {
    return NextResponse.json(
      { ...cache.payload, cached: true },
      {
        status: 200,
        headers: cacheHeaders(Math.ceil((cache.expiresAt - Date.now()) / 1000)),
      }
    );
  }

  // 3. Fetch fresh rates
  try {
    const payload = await fetchRates();
    cache = { payload, expiresAt: Date.now() + CACHE_TTL_MS };

    return NextResponse.json(payload, {
      status: 200,
      headers: cacheHeaders(CACHE_TTL_MS / 1000),
    });
  } catch (err) {
    console.error("[exchange-rates] fetch error:", err);

    // 4. Serve stale cache rather than a hard failure
    if (cache) {
      return NextResponse.json(
        { ...cache.payload, cached: true, stale: true },
        {
          status: 200,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    return NextResponse.json(
      { error: "Failed to fetch exchange rates. Please try again later." },
      { status: 503 }
    );
  }
}

export async function POST() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

export async function PUT() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

export async function DELETE() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

export async function PATCH() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

// ── Helpers ────────────────────────────────────────────────────────────────

function cacheHeaders(maxAgeSeconds: number): Record<string, string> {
  return {
    "Cache-Control": `public, s-maxage=${Math.floor(maxAgeSeconds)}, stale-while-revalidate=3600`,
    "X-Cache-TTL": String(Math.floor(maxAgeSeconds)),
  };
}
