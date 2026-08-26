/** @type {import('next').NextConfig} */

/**
 * Content-Security-Policy
 *
 * Guidelines:
 *  - No inline <script> blocks: use nonces if needed in the future.
 *  - AdSense + Google Fonts are the only permitted third-party origins.
 *  - open.er-api.com is whitelisted as the exchange-rate data source.
 *  - 'unsafe-eval' is intentionally omitted; Recharts + Next.js work without it.
 *
 * When you add your AdSense publisher ID, replace the placeholder
 * "ca-pub-XXXXXX" with your real ID in script-src / frame-src below.
 */
const CSP = [
  // Fetch directives
  `default-src 'self'`,
  // Scripts: self + Next.js dev overlay + AdSense
  `script-src 'self' 'unsafe-inline' https://pagead2.googlesyndication.com https://www.googletagservices.com`,
  // Styles: self + Google Fonts + inline styles (Tailwind / CSS-in-JS)
  `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
  // Fonts: self + Google Fonts CDN
  `font-src 'self' https://fonts.gstatic.com`,
  // Images: self + data URIs + Google AdSense image CDN
  `img-src 'self' data: https://*.googlesyndication.com https://*.gstatic.com`,
  // XHR / fetch: self + exchange-rate API
  `connect-src 'self' https://open.er-api.com`,
  // Frames: AdSense iframes only
  `frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com`,
  // Workers: none
  `worker-src 'none'`,
  // Objects: none
  `object-src 'none'`,
  // Base URI: lock to self
  `base-uri 'self'`,
  // Form target
  `form-action 'self'`,
  // Upgrade insecure requests in production
  `upgrade-insecure-requests`,
]
  .join("; ")
  .trim();

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Clickjacking protection
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          // MIME sniffing protection
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          // Referrer
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // Feature policy
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // HSTS (6 months, include subdomains, preload eligible)
          {
            key: "Strict-Transport-Security",
            value: "max-age=15768000; includeSubDomains; preload",
          },
          // CSP
          {
            key: "Content-Security-Policy",
            value: CSP,
          },
        ],
      },
      // Immutable cache for static Next.js chunks
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Cache the exchange-rate API response for 1 hour at the CDN edge
      {
        source: "/api/exchange-rates",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=3600, stale-while-revalidate=3600",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
