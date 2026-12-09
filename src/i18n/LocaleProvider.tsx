"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Locale = "it" | "en";

export const SUPPORTED_LOCALES: readonly Locale[] = ["it", "en"];
export const DEFAULT_LOCALE: Locale = "it";
export const LOCALE_STORAGE_KEY = "hcore_site_locale";

interface LocaleContextValue {
  locale: Locale;
  supportedLocales: readonly Locale[];
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  supportedLocales: SUPPORTED_LOCALES,
  setLocale: () => {},
  toggleLocale: () => {},
});

export function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;
  const cleaned = value.toLowerCase().trim();
  if (cleaned === "it" || cleaned.startsWith("it-")) return "it";
  if (cleaned === "en" || cleaned.startsWith("en-")) return "en";
  return null;
}

export function detectInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }

  try {
    const saved = normalizeLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY));
    if (saved) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }

  const candidates: string[] = [];
  if (Array.isArray(window.navigator.languages)) {
    candidates.push(...window.navigator.languages);
  }
  if (window.navigator.language) {
    candidates.push(window.navigator.language);
  }

  for (const candidate of candidates) {
    const matched = normalizeLocale(candidate);
    if (matched) {
      return matched;
    }
  }

  return DEFAULT_LOCALE;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const initial = detectInitialLocale();
    setLocaleState(initial);
    document.documentElement.lang = initial;
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "it" ? "en" : "it");
  }, [locale, setLocale]);

  return (
    <LocaleContext.Provider
      value={{ locale, supportedLocales: SUPPORTED_LOCALES, setLocale, toggleLocale }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
