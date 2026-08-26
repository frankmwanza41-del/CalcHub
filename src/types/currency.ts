export interface Currency {
  code: string;           // ISO 4217 code (e.g. USD)
  symbol: string;         // Currency symbol (e.g. $)
  name: string;           // Full English name (e.g. US Dollar)
  flag: string;           // Country/Region flag emoji or code
  locale: string;         // Standard formatting locale (e.g. en-US)
  digits: number;         // Standard decimal places (usually 2, 0 for JPY)
  popular?: boolean;      // Featured in quick selection bar
}

export interface CountryTaxPreset {
  id: string;
  country: string;
  flag: string;
  currencyCode: string;
  standardDeduction: number;
  taxBrackets: {
    upTo: number | null; // null for top tier
    rate: number;       // percentage, e.g. 0.22 for 22%
  }[];
  socialSecurityRate: number; // e.g. 0.062
  medicaidOrHealthRate: number;
}
