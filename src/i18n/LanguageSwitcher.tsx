"use client";

import { useLocale, type Locale } from "@/i18n/LocaleProvider";

interface LanguageSwitcherProps {
  className?: string;
}

const LOCALE_LABELS: Record<Locale, string> = {
  it: "IT",
  en: "EN",
};

export function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const { locale, supportedLocales, setLocale } = useLocale();

  return (
    <div
      className={`lang-switcher ${className}`.trim()}
      role="group"
      aria-label={locale === "it" ? "Seleziona lingua" : "Select language"}
    >
      {supportedLocales.map((code) => {
        const isActive = locale === code;
        return (
          <button
            key={code}
            type="button"
            className={`lang-btn${isActive ? " is-active" : ""}`}
            aria-pressed={isActive}
            onClick={() => setLocale(code)}
          >
            {LOCALE_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}