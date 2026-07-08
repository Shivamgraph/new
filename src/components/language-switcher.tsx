/**
 * IGRAPH Language Switcher
 * ─────────────────────────────────────────────────────────────────────────────
 * Renders a floating dropdown anchored to a trigger button.
 * On selection → calls setLocale() → I18nProvider re-renders ALL consumers
 * instantly. No page reload. Preference is written to localStorage.
 *
 * Variants:
 *   • <LanguageSwitcher />            — compact globe icon button (Navbar)
 *   • <LanguageSwitcher variant="settings" /> — full list for the Settings page
 * ─────────────────────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Check } from "lucide-react";
import { useI18n, LOCALES, type Locale } from "@/i18n";
import { cn } from "@/utils/cn";

interface Props {
  variant?: "icon" | "settings";
}

export function LanguageSwitcher({ variant = "icon" }: Props) {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close on outside click
  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const current = LOCALES.find((l) => l.code === locale)!;

  // ── Settings variant — show all locales as a static list ──────────────
  if (variant === "settings") {
    return (
      <div className="grid gap-2 sm:grid-cols-2">
        {LOCALES.map((loc) => (
          <button
            key={loc.code}
            onClick={() => {
              setLocale(loc.code);
            }}
            className={cn(
              "flex items-center gap-3 rounded-card border p-3.5 text-left transition-all",
              locale === loc.code
                ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                : "border-border hover:border-primary/40 hover:bg-surface"
            )}
          >
            <span className="text-2xl" role="img" aria-label={loc.name}>
              {loc.flag}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold leading-tight text-foreground">
                {loc.nativeName}
              </p>
              <p className="text-xs text-muted">{loc.name}</p>
            </div>
            {locale === loc.code && (
              <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-white shrink-0">
                <Check className="h-3 w-3" />
              </span>
            )}
          </button>
        ))}
      </div>
    );
  }

  // ── Icon dropdown variant (Navbar) ────────────────────────────────────
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-10 items-center gap-1.5 rounded-btn px-2.5 hover:bg-surface transition-colors",
          open && "bg-surface"
        )}
        aria-label={t("settings.language")}
        title={t("settings.language")}
      >
        <Globe className="h-4 w-4 text-muted" />
        <span className="hidden text-xs font-semibold text-muted sm:block">
          {current.flag} {current.nativeName}
        </span>
        <span className="block text-lg sm:hidden">{current.flag}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="card absolute right-0 z-[200] mt-2 w-52 overflow-hidden p-1.5 shadow-2xl"
          >
            <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-muted">
              {t("settings.language")}
            </p>
            {LOCALES.map((loc) => (
              <button
                key={loc.code}
                onClick={() => {
                  setLocale(loc.code as Locale);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-btn px-3 py-2.5 text-left text-sm transition-colors",
                  locale === loc.code
                    ? "bg-primary/10 text-primary font-semibold"
                    : "hover:bg-surface text-muted hover:text-foreground"
                )}
              >
                <span className="text-base">{loc.flag}</span>
                <span className="flex-1">{loc.nativeName}</span>
                {locale === loc.code && <Check className="h-3.5 w-3.5 text-primary" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
