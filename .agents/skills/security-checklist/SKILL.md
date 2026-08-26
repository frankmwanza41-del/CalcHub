---
name: security-checklist
description: "Security standards, input validation, headers, and risk mitigation for CalcHub."
---
# Security Standards & Checklist for CalcHub

## 1. Input Validation & Numeric Clamping
- Every numeric input (loan amount, interest rate, term, expense items) must be validated and clamped against boundary limits.
- Never allow `NaN`, `Infinity`, negative amounts where invalid, or non-finite values to propagate into calculations, Recharts datasets, or display tables.
- Graceful degradation: invalid/out-of-range user input must revert to fallback defaults or display a clear inline validation message without throwing exceptions or crashing the React tree.

## 2. Cross-Site Scripting (XSS) Prevention
- Never use `dangerouslySetInnerHTML` for any dynamic user input or untrusted string.
- If rendering rich calculator descriptions or markdown, sanitize all inputs with strict rules.
- Currency search terms, custom tax bracket labels, and URL query parameter values must all undergo React's standard text escaping.

## 3. Security Headers Configuration
Configure standard HTTP security headers via `next.config.mjs`:
- `Content-Security-Policy`: Restrict scripts, styles, fonts, connect-src, and frame-ancestors.
- `X-Frame-Options: DENY` (or `SAMEORIGIN`).
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy`: camera=(), microphone=(), geolocation=().

## 4. API & Secret Protection
- No credentials, API keys, or secret tokens in client-side bundles or git.
- Live exchange rates API proxy: If external rate providers are used, route through Next.js server route handlers (`/api/exchange-rates`), keep upstream API keys in `.env.local`, and implement in-memory caching and IP rate-limiting to prevent quota abuse.
- Ensure `.env*.local` is strictly in `.gitignore`.

## 5. Dependency Governance & Auditing
- Stick strictly to well-maintained packages (`zustand`, `recharts`, `lucide-react`, `clsx`, `tailwind-merge`, `radix-ui`).
- Run `npm audit` and ensure 0 high or critical vulnerabilities before deployment.
- Prohibit any user account, credential collection, or server-side sensitive financial data persistence in v1 without explicit architecture review.
