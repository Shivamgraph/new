/**
 * IGRAPH i18n Engine
 * ─────────────────────────────────────────────────────────────────────────────
 * • Zero external dependencies — pure React context + typed hook
 * • Supports en | hi | bn | mr with full JSON message files
 * • Nested key access via dot notation:  t("nav.explore")
 * • Falls back to English if a key is missing in the active locale
 * • Language preference persisted to localStorage ("igraph-lang")
 * • Instant re-render on language switch — no page reload needed
 * • Production-ready, tree-shakeable, SSR-compatible shape
 * ─────────────────────────────────────────────────────────────────────────────
 */

import * as React from "react";

// ── Raw message catalogues ─────────────────────────────────────────────────
import en from "./en.json";
import hi from "./hi.json";
import bn from "./bn.json";
import mr from "./mr.json";

// ── Supported locale codes ────────────────────────────────────────────────
export type Locale = "en" | "hi" | "bn" | "mr";

// ── Locale metadata for the picker UI ────────────────────────────────────
export const LOCALES: { code: Locale; name: string; nativeName: string; flag: string }[] = [
  { code: "en", name: "English",  nativeName: "English", flag: "🇬🇧" },
  { code: "hi", name: "Hindi",    nativeName: "हिंदी",   flag: "🇮🇳" },
  { code: "bn", name: "Bengali",  nativeName: "বাংলা",   flag: "🇧🇩" },
  { code: "mr", name: "Marathi",  nativeName: "मराठी",   flag: "🇮🇳" },
];

// ── Message catalogue map ─────────────────────────────────────────────────
const CATALOGUES: Record<Locale, Record<string, unknown>> = { en, hi, bn, mr };

// ── Internal: resolve a dot-path key from a nested object ─────────────────
function resolve(obj: Record<string, unknown>, path: string): string | undefined {
  const parts = path.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[p];
  }
  return typeof cur === "string" ? cur : undefined;
}

// ── Context shape ─────────────────────────────────────────────────────────
export interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Translate a dot-notation key, e.g. t("nav.explore") */
  t: (key: string, fallback?: string) => string;
  /** Formatted locale name for display */
  localeName: string;
}

const I18nCtx = React.createContext<I18nContextValue | null>(null);

// ── Detect initial locale ─────────────────────────────────────────────────
function detectLocale(): Locale {
  // 1. Stored preference
  const stored = localStorage.getItem("igraph-lang") as Locale | null;
  if (stored && stored in CATALOGUES) return stored;
  // 2. Browser language hint
  const browser = navigator.language.slice(0, 2).toLowerCase();
  if (browser in CATALOGUES) return browser as Locale;
  return "en";
}

// ── Provider ──────────────────────────────────────────────────────────────
export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(detectLocale);

  const setLocale = React.useCallback((next: Locale) => {
    localStorage.setItem("igraph-lang", next);
    setLocaleState(next);
    // Update <html lang=""> for accessibility / SEO
    document.documentElement.lang = next;
  }, []);

  // Build the translator once per locale change
  const t = React.useCallback(
    (key: string, fallback?: string): string => {
      // Try active locale first, then English, then key itself
      const active = CATALOGUES[locale] as Record<string, unknown>;
      const english = CATALOGUES.en as Record<string, unknown>;
      return (
        resolve(active, key) ??
        resolve(english, key) ??
        fallback ??
        key
      );
    },
    [locale]
  );

  const localeName =
    LOCALES.find((l) => l.code === locale)?.nativeName ?? "English";

  // Sync html lang on mount
  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <I18nCtx.Provider value={{ locale, setLocale, t, localeName }}>
      {children}
    </I18nCtx.Provider>
  );
}

// ── Hook ──────────────────────────────────────────────────────────────────
export function useI18n(): I18nContextValue {
  const ctx = React.useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}

/** Convenience alias — mirrors next-intl's naming */
export const useT = useI18n;
