"use client";

import type { CSSProperties } from "react";
import { useLocale, type Locale } from "@/i18n/LocaleProvider";

interface LanguageSwitcherProps {
  className?: string;
}

const LOCALE_LABELS: Record<Locale, string> = {
  it: "IT",
  en: "EN",
};

const WRAPPER_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "2px",
  backgroundColor: "var(--surface-alt, #f1f5f9)",
  border: "1px solid var(--border, #e2e8f0)",
  borderRadius: "8px",
  gap: "2px",
  flexShrink: 0,
};

function getButtonStyle(isActive: boolean): CSSProperties {
  return {
    padding: "0.28rem 0.6rem",
    fontSize: "0.8rem",
    fontWeight: 700,
    lineHeight: 1.2,
    border: isActive ? "1px solid #cbd5e1" : "1px solid transparent",
    borderRadius: "6px",
    backgroundColor: isActive ? "var(--surface, #ffffff)" : "transparent",
    color: isActive ? "var(--accent, #1d4ed8)" : "var(--muted, #475569)",
    boxShadow: isActive ? "0 1px 2px rgba(15, 23, 42, 0.06)" : "none",
    cursor: "pointer",
    appearance: "none",
  };
}

export function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const { locale, supportedLocales, setLocale } = useLocale();

  return (
    <div
      className={`lang-switcher ${className}`.trim()}
      style={WRAPPER_STYLE}
      role="group"
      aria-label={locale === "it" ? "Seleziona lingua" : "Select language"}
      data-testid="language-switcher"
    >
      {supportedLocales.map((code) => {
        const isActive = locale === code;
        return (
          <button
            key={code}
            type="button"
            className={`lang-btn${isActive ? " is-active" : ""}`}
            style={getButtonStyle(isActive)}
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
