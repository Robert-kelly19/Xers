'use client';

import { useEffect, useMemo, useState } from 'react';

export const BASE_CURRENCY = 'XAF';
export type CurrencyCode = 'XAF' | 'NGN' | 'GBP' | 'USD' | 'EUR';

type CurrencyState = {
  currencyCode: CurrencyCode;
  exchangeRate: number;
};

type CachedCurrencyState = CurrencyState & { fetchedAt: number };

const CACHE_KEY = 'kwata-currency-cache';
const CACHE_TTL = 24 * 60 * 60 * 1000;

const COUNTRY_TO_CURRENCY: Record<string, CurrencyCode> = {
  NG: 'NGN',
  GB: 'GBP',
  US: 'USD',
  CM: 'XAF',
};

const EUR_COUNTRIES = new Set(['AT', 'BE', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK']);

const EXCHANGE_RATE_BY_CURRENCY: Record<CurrencyCode, number> = {
  XAF: 1,
  NGN: 0.3571,
  GBP: 714.2857,
  USD: 555.5556,
  EUR: 625.7143,
};

let currencyPromise: Promise<CurrencyState> | null = null;

function getLocaleForCurrency(currencyCode: CurrencyCode) {
  switch (currencyCode) {
    case 'NGN':
      return 'en-NG';
    case 'GBP':
      return 'en-GB';
    case 'USD':
      return 'en-US';
    case 'EUR':
      return 'en-DE';
    case 'XAF':
      return 'fr-CM';
    default:
      return 'en-US';
  }
}

function getCurrencyCodeFromCountry(countryCode?: string) {
  if (!countryCode) {
    return 'XAF' as CurrencyCode;
  }

  const upperCountry = countryCode.toUpperCase();
  if (upperCountry in COUNTRY_TO_CURRENCY) {
    return COUNTRY_TO_CURRENCY[upperCountry];
  }

  if (EUR_COUNTRIES.has(upperCountry)) {
    return 'EUR';
  }

  return 'XAF';
}

function isCameroonTimezone(timezone?: string) {
  if (!timezone) {
    return false;
  }

  const normalized = timezone.toLowerCase();
  return normalized === 'africa/douala' || normalized === 'africa/yaounde';
}

function isCameroonLocale(locale?: string, languages?: readonly string[]) {
  const candidates = [locale, ...(languages ?? [])].filter(Boolean) as string[];
  const normalized = candidates.map((value) => value.toLowerCase()).join(' ');

  return normalized.includes('cm') || normalized.includes('fr-cm') || normalized.includes('en-cm');
}

function getCurrencyCodeFromLocale(locale?: string) {
  if (!locale) {
    return 'XAF' as CurrencyCode;
  }

  const normalized = locale.toLowerCase();
  if (normalized.includes('gb') || normalized.includes('en-gb')) {
    return 'GBP';
  }
  if (normalized.includes('us') || normalized.includes('en-us')) {
    return 'USD';
  }
  if (normalized.includes('cm') || normalized.includes('fr-cm') || normalized.includes('en-cm')) {
    return 'XAF';
  }
  if (normalized.includes('de') || normalized.includes('fr') || normalized.includes('it') || normalized.includes('es') || normalized.includes('nl')) {
    return 'EUR';
  }

  return 'XAF';
}

function readCachedCurrency() {
  if (typeof window === 'undefined') {
    return null;
  }

  const cached = window.localStorage.getItem(CACHE_KEY);
  if (!cached) {
    return null;
  }

  try {
    const parsed = JSON.parse(cached) as CachedCurrencyState;
    if (!parsed?.currencyCode) {
      return null;
    }

    const isFresh = Date.now() - parsed.fetchedAt < CACHE_TTL;
    if (!isFresh) {
      return null;
    }

    return parsed;
  } catch {
    window.localStorage.removeItem(CACHE_KEY);
    return null;
  }
}

function writeCachedCurrency(currencyCode: CurrencyCode, exchangeRate: number) {
  if (typeof window === 'undefined') {
    return;
  }

  const payload: CachedCurrencyState = {
    currencyCode,
    exchangeRate,
    fetchedAt: Date.now(),
  };
  window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
}

async function detectCurrencyState(): Promise<CurrencyState> {
  let currencyCode: CurrencyCode = 'XAF';

  if (typeof window !== 'undefined') {
    try {
      const response = await fetch('https://ipapi.co/json/');
      if (response.ok) {
        const data = await response.json();
        currencyCode = getCurrencyCodeFromCountry(data?.country_code);
      }
    } catch {
      currencyCode = 'XAF';
    }

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const locale = window.navigator.language;
    const languages = window.navigator.languages ?? [];

    if (currencyCode === 'XAF' && (isCameroonTimezone(timeZone) || isCameroonLocale(locale, languages))) {
      currencyCode = 'XAF';
    } else if (currencyCode === 'XAF') {
      currencyCode = getCurrencyCodeFromLocale(locale);
    }
  }

  if (currencyCode === 'XAF') {
    const exchangeRate = EXCHANGE_RATE_BY_CURRENCY.XAF;
    writeCachedCurrency('XAF', exchangeRate);
    return { currencyCode: 'XAF', exchangeRate };
  }

  const cached = readCachedCurrency();
  if (cached) {
    return {
      currencyCode: cached.currencyCode,
      exchangeRate: cached.exchangeRate,
    };
  }

  const exchangeRate = EXCHANGE_RATE_BY_CURRENCY[currencyCode] ?? EXCHANGE_RATE_BY_CURRENCY.XAF;
  writeCachedCurrency(currencyCode, exchangeRate);

  return { currencyCode, exchangeRate };
}

export function useCurrency() {
  const [currencyState, setCurrencyState] = useState<CurrencyState>({
    currencyCode: 'XAF',
    exchangeRate: EXCHANGE_RATE_BY_CURRENCY.XAF,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!currencyPromise) {
      currencyPromise = detectCurrencyState();
    }

    currencyPromise
      .then((next) => {
        setCurrencyState(next);
        setIsLoading(false);
      })
      .catch(() => {
        setCurrencyState({ currencyCode: 'XAF', exchangeRate: EXCHANGE_RATE_BY_CURRENCY.XAF });
        setIsLoading(false);
      });
  }, []);

  const formatPrice = useMemo(() => {
    return (amount: number) => {
      if (isLoading) {
        return `${new Intl.NumberFormat('en-CM', { maximumFractionDigits: 0 }).format(amount)} FCFA`;
      }

      const convertedAmount = amount / currencyState.exchangeRate;
      const locale = getLocaleForCurrency(currencyState.currencyCode);

      if (currencyState.currencyCode === 'XAF') {
        return `${new Intl.NumberFormat('en-CM', { maximumFractionDigits: 0 }).format(convertedAmount)} FCFA`;
      }

      const formatter = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currencyState.currencyCode,
        maximumFractionDigits: 0,
      });

      return formatter.format(convertedAmount);
    };
  }, [currencyState.currencyCode, currencyState.exchangeRate, isLoading]);

  const formatBasePrice = useMemo(() => {
    return (amount: number) => {
      return `${new Intl.NumberFormat('en-CM', { maximumFractionDigits: 0 }).format(amount)} FCFA`;
    };
  }, []);

  return {
    currencyCode: currencyState.currencyCode,
    exchangeRate: currencyState.exchangeRate,
    isLoading,
    formatPrice,
    formatBasePrice,
  };
}

export function getConvertedPrice(amount: number, currencyCode: CurrencyCode, exchangeRate: number) {
  if (!currencyCode || currencyCode === BASE_CURRENCY) {
    return amount;
  }

  const rate = exchangeRate || EXCHANGE_RATE_BY_CURRENCY[currencyCode] || EXCHANGE_RATE_BY_CURRENCY.XAF;
  return amount / rate;
}

export function formatPriceForCurrency(amount: number, currencyCode: CurrencyCode, exchangeRate: number) {
  if (!currencyCode || currencyCode === BASE_CURRENCY) {
    return `${new Intl.NumberFormat('en-CM', { maximumFractionDigits: 0 }).format(amount)} FCFA`;
  }

  const convertedAmount = getConvertedPrice(amount, currencyCode, exchangeRate);
  const locale = getLocaleForCurrency(currencyCode);

  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    maximumFractionDigits: 0,
  });

  return formatter.format(convertedAmount);
}

export function getBaseXafAmount(amountInXaf: number) {
  return amountInXaf;
}

export function formatBaseXafAmount(amountInXaf: number) {
  return `${new Intl.NumberFormat('en-CM', { maximumFractionDigits: 0 }).format(amountInXaf)} FCFA`;
}
