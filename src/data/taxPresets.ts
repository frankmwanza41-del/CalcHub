import { CountryTaxPreset } from "@/types/currency";

export const COUNTRY_TAX_PRESETS: CountryTaxPreset[] = [
  {
    id: "us-single",
    country: "United States (Single Filer)",
    flag: "🇺🇸",
    currencyCode: "USD",
    standardDeduction: 14600,
    taxBrackets: [
      { upTo: 11600, rate: 0.10 },
      { upTo: 47150, rate: 0.12 },
      { upTo: 100525, rate: 0.22 },
      { upTo: 191950, rate: 0.24 },
      { upTo: 243725, rate: 0.32 },
      { upTo: 609350, rate: 0.35 },
      { upTo: null, rate: 0.37 },
    ],
    socialSecurityRate: 0.062,
    medicaidOrHealthRate: 0.0145,
  },
  {
    id: "uk-individual",
    country: "United Kingdom",
    flag: "🇬🇧",
    currencyCode: "GBP",
    standardDeduction: 12570,
    taxBrackets: [
      { upTo: 12570, rate: 0.0 },
      { upTo: 50270, rate: 0.20 },
      { upTo: 125140, rate: 0.40 },
      { upTo: null, rate: 0.45 },
    ],
    socialSecurityRate: 0.08,
    medicaidOrHealthRate: 0.0,
  },
  {
    id: "ca-federal",
    country: "Canada (Federal Base)",
    flag: "🇨🇦",
    currencyCode: "CAD",
    standardDeduction: 15705,
    taxBrackets: [
      { upTo: 55867, rate: 0.15 },
      { upTo: 111733, rate: 0.205 },
      { upTo: 173205, rate: 0.26 },
      { upTo: 246752, rate: 0.29 },
      { upTo: null, rate: 0.33 },
    ],
    socialSecurityRate: 0.0595,
    medicaidOrHealthRate: 0.0,
  },
  {
    id: "au-resident",
    country: "Australia (Resident)",
    flag: "🇦🇺",
    currencyCode: "AUD",
    standardDeduction: 18200,
    taxBrackets: [
      { upTo: 18200, rate: 0.0 },
      { upTo: 45000, rate: 0.19 },
      { upTo: 120000, rate: 0.325 },
      { upTo: 180000, rate: 0.37 },
      { upTo: null, rate: 0.45 },
    ],
    socialSecurityRate: 0.02, // Medicare levy
    medicaidOrHealthRate: 0.0,
  },
  {
    id: "de-single",
    country: "Germany (Single)",
    flag: "🇩🇪",
    currencyCode: "EUR",
    standardDeduction: 11784,
    taxBrackets: [
      { upTo: 11784, rate: 0.0 },
      { upTo: 66760, rate: 0.24 },
      { upTo: 277825, rate: 0.42 },
      { upTo: null, rate: 0.45 },
    ],
    socialSecurityRate: 0.093,
    medicaidOrHealthRate: 0.073,
  },
  {
    id: "in-new-regime",
    country: "India (New Tax Regime)",
    flag: "🇮🇳",
    currencyCode: "INR",
    standardDeduction: 75000,
    taxBrackets: [
      { upTo: 300000, rate: 0.0 },
      { upTo: 700000, rate: 0.05 },
      { upTo: 1000000, rate: 0.10 },
      { upTo: 1200000, rate: 0.15 },
      { upTo: 1500000, rate: 0.20 },
      { upTo: null, rate: 0.30 },
    ],
    socialSecurityRate: 0.0,
    medicaidOrHealthRate: 0.04, // Cess
  },
  {
    id: "za-individual",
    country: "South Africa",
    flag: "🇿🇦",
    currencyCode: "ZAR",
    standardDeduction: 95750,
    taxBrackets: [
      { upTo: 237100, rate: 0.18 },
      { upTo: 370500, rate: 0.26 },
      { upTo: 512800, rate: 0.31 },
      { upTo: 673000, rate: 0.36 },
      { upTo: 857900, rate: 0.39 },
      { upTo: null, rate: 0.45 },
    ],
    socialSecurityRate: 0.01,
    medicaidOrHealthRate: 0.0,
  },
  {
    id: "zm-individual",
    country: "Zambia",
    flag: "🇿🇲",
    currencyCode: "ZMW",
    // Zambia PAYE bands (annual thresholds, ZRA 2024)
    standardDeduction: 61200, // First ZMW 61,200 is tax-free (ZMW 5,100/mo)
    taxBrackets: [
      { upTo: 61200, rate: 0.0 },
      { upTo: 86400, rate: 0.20 }, // next ZMW 25,200 @ 20%
      { upTo: 111600, rate: 0.30 }, // next ZMW 25,200 @ 30%
      { upTo: null, rate: 0.37 },  // above ZMW 111,600 @ 37%
    ],
    socialSecurityRate: 0.05,   // NAPSA employee contribution (5%)
    medicaidOrHealthRate: 0.01, // NHIMA health insurance (1%)
  },
];
