import { Currency } from "@/types/currency";

/**
 * CURRENCIES — canonical registry for CalcHub.
 *
 * Rules:
 *   • `code`   — ISO 4217 three-letter code.
 *   • `locale` — BCP 47 locale used for Intl.NumberFormat.
 *   • `digits`  — standard decimal places (0 for whole-unit currencies).
 *   • `popular` — shown first in the CurrencySelector dropdown.
 *
 * Audited against ISO 4217 (2024 revision).
 */
export const CURRENCIES: Currency[] = [
  // ─── Popular / Major ────────────────────────────────────────────────────
  { code: "USD", symbol: "$",    name: "US Dollar",            flag: "🇺🇸", locale: "en-US", digits: 2, popular: true },
  { code: "EUR", symbol: "€",    name: "Euro",                 flag: "🇪🇺", locale: "de-DE", digits: 2, popular: true },
  { code: "GBP", symbol: "£",    name: "British Pound",        flag: "🇬🇧", locale: "en-GB", digits: 2, popular: true },
  { code: "JPY", symbol: "¥",    name: "Japanese Yen",         flag: "🇯🇵", locale: "ja-JP", digits: 0, popular: true },
  { code: "CAD", symbol: "CA$",  name: "Canadian Dollar",      flag: "🇨🇦", locale: "en-CA", digits: 2, popular: true },
  { code: "AUD", symbol: "A$",   name: "Australian Dollar",    flag: "🇦🇺", locale: "en-AU", digits: 2, popular: true },
  { code: "CHF", symbol: "CHF",  name: "Swiss Franc",          flag: "🇨🇭", locale: "de-CH", digits: 2, popular: true },
  { code: "CNY", symbol: "CN¥",  name: "Chinese Yuan",         flag: "🇨🇳", locale: "zh-CN", digits: 2, popular: true },
  { code: "INR", symbol: "₹",    name: "Indian Rupee",         flag: "🇮🇳", locale: "en-IN", digits: 2, popular: true },
  { code: "KRW", symbol: "₩",    name: "South Korean Won",     flag: "🇰🇷", locale: "ko-KR", digits: 0, popular: true },
  { code: "SGD", symbol: "S$",   name: "Singapore Dollar",     flag: "🇸🇬", locale: "en-SG", digits: 2, popular: true },
  { code: "HKD", symbol: "HK$",  name: "Hong Kong Dollar",     flag: "🇭🇰", locale: "zh-HK", digits: 2, popular: true },
  { code: "AED", symbol: "AED",  name: "UAE Dirham",           flag: "🇦🇪", locale: "ar-AE", digits: 2, popular: true },

  // ─── Africa ─────────────────────────────────────────────────────────────
  { code: "ZAR", symbol: "R",    name: "South African Rand",   flag: "🇿🇦", locale: "en-ZA", digits: 2, popular: true },
  { code: "NGN", symbol: "₦",    name: "Nigerian Naira",       flag: "🇳🇬", locale: "en-NG", digits: 2, popular: true },
  { code: "KES", symbol: "KSh",  name: "Kenyan Shilling",      flag: "🇰🇪", locale: "en-KE", digits: 2 },
  { code: "GHS", symbol: "GH₵",  name: "Ghanaian Cedi",        flag: "🇬🇭", locale: "en-GH", digits: 2 },
  { code: "EGP", symbol: "E£",   name: "Egyptian Pound",       flag: "🇪🇬", locale: "ar-EG", digits: 2 },
  { code: "MAD", symbol: "MAD",  name: "Moroccan Dirham",      flag: "🇲🇦", locale: "ar-MA", digits: 2 },
  { code: "DZD", symbol: "DA",   name: "Algerian Dinar",       flag: "🇩🇿", locale: "ar-DZ", digits: 2 },
  { code: "ZMW", symbol: "ZMW",  name: "Zambian Kwacha",       flag: "🇿🇲", locale: "en-ZM", digits: 2 }, // ← Added per brief
  { code: "TZS", symbol: "TSh",  name: "Tanzanian Shilling",   flag: "🇹🇿", locale: "sw-TZ", digits: 0 },
  { code: "UGX", symbol: "USh",  name: "Ugandan Shilling",     flag: "🇺🇬", locale: "en-UG", digits: 0 },
  { code: "XOF", symbol: "CFA",  name: "West African CFA Franc",flag: "🌍", locale: "fr-SN", digits: 0 },

  // ─── Americas ───────────────────────────────────────────────────────────
  { code: "BRL", symbol: "R$",   name: "Brazilian Real",       flag: "🇧🇷", locale: "pt-BR", digits: 2, popular: true },
  { code: "MXN", symbol: "MX$",  name: "Mexican Peso",         flag: "🇲🇽", locale: "es-MX", digits: 2, popular: true },
  { code: "CLP", symbol: "CLP$", name: "Chilean Peso",         flag: "🇨🇱", locale: "es-CL", digits: 0 },
  { code: "COP", symbol: "COL$", name: "Colombian Peso",       flag: "🇨🇴", locale: "es-CO", digits: 0 },
  { code: "PEN", symbol: "S/.",  name: "Peruvian Sol",         flag: "🇵🇪", locale: "es-PE", digits: 2 },
  { code: "ARS", symbol: "ARS$", name: "Argentine Peso",       flag: "🇦🇷", locale: "es-AR", digits: 2 },

  // ─── Europe ─────────────────────────────────────────────────────────────
  { code: "SEK", symbol: "kr",   name: "Swedish Krona",        flag: "🇸🇪", locale: "sv-SE", digits: 2 },
  { code: "NOK", symbol: "kr",   name: "Norwegian Krone",      flag: "🇳🇴", locale: "nb-NO", digits: 2 },
  { code: "DKK", symbol: "kr.",  name: "Danish Krone",         flag: "🇩🇰", locale: "da-DK", digits: 2 },
  { code: "PLN", symbol: "zł",   name: "Polish Zloty",         flag: "🇵🇱", locale: "pl-PL", digits: 2 },
  { code: "TRY", symbol: "₺",    name: "Turkish Lira",         flag: "🇹🇷", locale: "tr-TR", digits: 2 },
  { code: "CZK", symbol: "Kč",   name: "Czech Koruna",         flag: "🇨🇿", locale: "cs-CZ", digits: 2 },
  { code: "HUF", symbol: "Ft",   name: "Hungarian Forint",     flag: "🇭🇺", locale: "hu-HU", digits: 0 },
  { code: "RON", symbol: "lei",  name: "Romanian Leu",         flag: "🇷🇴", locale: "ro-RO", digits: 2 },

  // ─── Middle East & Central Asia ─────────────────────────────────────────
  { code: "SAR", symbol: "SAR",  name: "Saudi Riyal",          flag: "🇸🇦", locale: "ar-SA", digits: 2 },
  { code: "ILS", symbol: "₪",    name: "Israeli New Shekel",   flag: "🇮🇱", locale: "he-IL", digits: 2 },
  { code: "QAR", symbol: "QAR",  name: "Qatari Riyal",         flag: "🇶🇦", locale: "ar-QA", digits: 2 },
  { code: "KWD", symbol: "KWD",  name: "Kuwaiti Dinar",        flag: "🇰🇼", locale: "ar-KW", digits: 3 },

  // ─── Asia-Pacific ────────────────────────────────────────────────────────
  { code: "NZD", symbol: "NZ$",  name: "New Zealand Dollar",   flag: "🇳🇿", locale: "en-NZ", digits: 2, popular: true },
  { code: "IDR", symbol: "Rp",   name: "Indonesian Rupiah",    flag: "🇮🇩", locale: "id-ID", digits: 0 },
  { code: "THB", symbol: "฿",    name: "Thai Baht",            flag: "🇹🇭", locale: "th-TH", digits: 2 },
  { code: "MYR", symbol: "RM",   name: "Malaysian Ringgit",    flag: "🇲🇾", locale: "ms-MY", digits: 2 },
  { code: "PHP", symbol: "₱",    name: "Philippine Peso",      flag: "🇵🇭", locale: "en-PH", digits: 2 },
  { code: "VND", symbol: "₫",    name: "Vietnamese Dong",      flag: "🇻🇳", locale: "vi-VN", digits: 0 },
  { code: "TWD", symbol: "NT$",  name: "New Taiwan Dollar",    flag: "🇹🇼", locale: "zh-TW", digits: 2 },
  { code: "BDT", symbol: "৳",    name: "Bangladeshi Taka",     flag: "🇧🇩", locale: "bn-BD", digits: 2 }, // Fixed: was BGD
  { code: "PKR", symbol: "₨",    name: "Pakistani Rupee",      flag: "🇵🇰", locale: "ur-PK", digits: 2 },
  { code: "LKR", symbol: "Rs",   name: "Sri Lankan Rupee",     flag: "🇱🇰", locale: "si-LK", digits: 2 },
  { code: "NPR", symbol: "Rs.",  name: "Nepalese Rupee",       flag: "🇳🇵", locale: "ne-NP", digits: 2 },
];

export const DEFAULT_CURRENCY: Currency = CURRENCIES[0]; // USD
