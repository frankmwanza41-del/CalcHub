"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Currency } from "@/types/currency";
import { CURRENCIES, DEFAULT_CURRENCY } from "@/data/currencies";

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatAmount: (amount: number, options?: { compact?: boolean; digits?: number }) => string;
  formatCompact: (amount: number) => string;
  currencyCode: string;
  currencySymbol: string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "calchub_user_currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(DEFAULT_CURRENCY);

  useEffect(() => {
    try {
      const savedCode = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedCode) {
        const found = CURRENCIES.find((c) => c.code === savedCode);
        if (found) {
          setCurrencyState(found);
          return;
        }
      }

      // Explicit locale → ISO 4217 currency code map.
      // navigator.language is a BCP 47 tag such as "en-ZM" or "sw-TZ".
      // We cannot rely on Intl.NumberFormat to tell us the currency, so we
      // maintain a lookup table keyed on the region subtag.
      const LOCALE_CURRENCY_MAP: Record<string, string> = {
        // Africa
        "en-ZM": "ZMW", "bem-ZM": "ZMW",
        "en-ZA": "ZAR", "af-ZA": "ZAR", "zu-ZA": "ZAR",
        "en-NG": "NGN", "ha-NG": "NGN", "ig-NG": "NGN", "yo-NG": "NGN",
        "en-KE": "KES", "sw-KE": "KES",
        "en-GH": "GHS", "ak-GH": "GHS",
        "en-TZ": "TZS", "sw-TZ": "TZS",
        "en-UG": "UGX", "sw-UG": "UGX",
        "ar-EG": "EGP",
        "ar-MA": "MAD",
        "ar-DZ": "DZD",
        "fr-SN": "XOF", "fr-CI": "XOF", "fr-ML": "XOF",
        // Americas
        "en-US": "USD", "es-US": "USD",
        "en-CA": "CAD", "fr-CA": "CAD",
        "pt-BR": "BRL",
        "es-MX": "MXN",
        "es-CL": "CLP",
        "es-CO": "COP",
        "es-PE": "PEN",
        "es-AR": "ARS",
        // Europe
        "de-DE": "EUR", "fr-FR": "EUR", "it-IT": "EUR", "es-ES": "EUR",
        "nl-NL": "EUR", "pt-PT": "EUR", "fi-FI": "EUR", "el-GR": "EUR",
        "en-GB": "GBP",
        "de-CH": "CHF", "fr-CH": "CHF", "it-CH": "CHF",
        "sv-SE": "SEK",
        "nb-NO": "NOK", "nn-NO": "NOK",
        "da-DK": "DKK",
        "pl-PL": "PLN",
        "tr-TR": "TRY",
        "cs-CZ": "CZK",
        "hu-HU": "HUF",
        "ro-RO": "RON",
        // Middle East
        "ar-AE": "AED",
        "ar-SA": "SAR",
        "he-IL": "ILS",
        "ar-QA": "QAR",
        "ar-KW": "KWD",
        // Asia-Pacific
        "ja-JP": "JPY",
        "zh-CN": "CNY",
        "ko-KR": "KRW",
        "en-IN": "INR", "hi-IN": "INR",
        "en-AU": "AUD",
        "en-NZ": "NZD",
        "en-SG": "SGD", "zh-SG": "SGD",
        "zh-HK": "HKD",
        "id-ID": "IDR",
        "th-TH": "THB",
        "ms-MY": "MYR",
        "en-PH": "PHP", "fil-PH": "PHP",
        "vi-VN": "VND",
        "zh-TW": "TWD",
        "bn-BD": "BDT",
        "ur-PK": "PKR",
        "si-LK": "LKR",
        "ne-NP": "NPR",
      };

      const userLocale = navigator.language || "en-US";
      // Try the full tag first (e.g. "en-ZM"), then just the region subtag.
      const currencyCode =
        LOCALE_CURRENCY_MAP[userLocale] ||
        LOCALE_CURRENCY_MAP[
          Object.keys(LOCALE_CURRENCY_MAP).find(
            (k) => k.split("-")[1]?.toUpperCase() === userLocale.split("-")[1]?.toUpperCase()
          ) || ""
        ];

      if (currencyCode) {
        const detected = CURRENCIES.find((c) => c.code === currencyCode);
        if (detected) setCurrencyState(detected);
      }
    } catch {
      // Fallback silently if localStorage or navigator is unavailable
    }
  }, []);

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, newCurrency.code);
    } catch {
      // Ignore storage errors
    }
  };

  const formatAmount = (
    amount: number,
    options: { compact?: boolean; digits?: number } = {}
  ): string => {
    if (isNaN(amount) || !isFinite(amount)) return `${currency.symbol}0`;

    const { compact = false, digits } = options;
    const fractionDigits = digits !== undefined ? digits : currency.digits;

    try {
      if (compact && Math.abs(amount) >= 1000) {
        return new Intl.NumberFormat(currency.locale, {
          style: "currency",
          currency: currency.code,
          notation: "compact",
          maximumFractionDigits: 1,
        }).format(amount);
      }

      return new Intl.NumberFormat(currency.locale, {
        style: "currency",
        currency: currency.code,
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(amount);
    } catch {
      // Fallback string construction
      return `${currency.symbol}${amount.toLocaleString("en-US", {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      })}`;
    }
  };

  const formatCompact = (amount: number): string => {
    return formatAmount(amount, { compact: true });
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        formatAmount,
        formatCompact,
        currencyCode: currency.code,
        currencySymbol: currency.symbol,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextType {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
