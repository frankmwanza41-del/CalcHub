---
name: seo-conventions
description: "SEO conventions and structured data standards for CalcHub calculators and directory pages."
---
# SEO Conventions & Guidelines for CalcHub

## 1. Next.js Metadata API
- Use Next.js dynamic metadata `generateMetadata({ params })` for every calculator and category page.
- Format title tags uniquely: `[Calculator Name] — Any Currency | CalcHub`.
- Ensure primary target keyword is placed naturally in the `<title>` and `<h1>` (e.g., "Loan Repayment Calculator — Any Currency").
- Write compelling meta descriptions (140–160 chars) summarizing what the tool calculates with live charts and multi-currency support.
- Include OpenGraph (`og:title`, `og:description`, `og:type: 'website'`, `og:url`) and Twitter Card tags (`summary_large_image`).
- Set self-referencing canonical URLs on every page: `metadataBase` in root layout, `alternates: { canonical: ... }` on subpages.

## 2. Server-Rendered Explanatory Copy & Semantic Content
- Never hide primary SEO content behind client-side state.
- Each calculator page MUST server-render:
  - Heading hierarchy with a single semantic `<h1>`.
  - Comprehensive "How This Is Calculated" section detailing formulas, mathematical principles, and practical examples.
  - "Frequently Asked Questions" section with real Q&A items.
  - "Related Calculators" grid with 3–4 internal context links.

## 3. Structured Data (JSON-LD)
Embed validated JSON-LD scripts on relevant routes:
- **Calculator Pages**: `WebApplication` or `SoftwareApplication` schema with application category (`FinanceApplication`), operatingSystem (`All`), browserRequirements, name, description, and url.
- **Category & Calculator Pages**: `BreadcrumbList` schema showing hierarchy (Home > Category > Calculator).
- **FAQ Page & Calculator FAQs**: `FAQPage` schema with `mainEntity` array of `Question` and `Answer`.

## 4. Sitemap & Robots
- Implement `app/sitemap.ts` that dynamically maps:
  - Homepage (`/`) with priority 1.0.
  - All category routes (`/category/[slug]`) with priority 0.8.
  - All calculator routes (`/calculator/[slug]`) with priority 0.9.
  - Core content pages (`/about`, `/faq`, `/calculators`) with priority 0.6.
- Implement `app/robots.ts` permitting all search crawlers and referencing `sitemap.xml`.

## 5. Performance & Core Web Vitals (CWV)
- Lazy-load Recharts components dynamically with `dynamic(() => import(...), { ssr: false, loading: () => <Skeleton /> })` to avoid SSR hydration mismatches and minimize initial bundle size.
- Reserve strict aspect-ratio and height containers for charts and calculation results to prevent Cumulative Layout Shift (CLS).
- Keep Largest Contentful Paint (LCP) under 1.2s through lean CSS and minimal client JS overhead.
