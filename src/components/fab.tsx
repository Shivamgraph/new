/**
 * IGRAPH Floating Action Menu (FAM)
 * ─────────────────────────────────────────────────────────────────────────────
 * Bottom-left positioned button.
 * Click → expands upwards with action items.
 * Each item: icon + label. Clicking navigates or toggles.
 *
 * Features:
 * - Animated expand/collapse
 * - Staggered entry animation (upward)
 * - Backdrop blur on open
 * - Closes on outside click or Escape
 * - Fully mobile friendly
 * - Works with i18n
 * ─────────────────────────────────────────────────────────────────────────────
 */

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Compass,
  Plus,
  Bell,
  MessageSquare,
  User,
  BookMarked,
  TrendingUp,
  Settings,
  Sun,
  Moon,
  LogOut,
  Sparkles,
  Globe,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { useI18n } from "@/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { cn } from "@/utils/cn";

interface FamItem {
  id: string;
  icon: React.ReactNode;
  labelKey: string;
  action: "link" | "func";
  to?: string;
  fn?: () => void;
  badge?: number;
  color?: string;
}

export function FloatingActionMenu() {
  const { isAuthed, theme, toggleTheme, logout, unreadCount } = useStore();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close on outside click
  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close on Escape
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Build menu items dynamically based on auth state
  const items: FamItem[] = [
    {
      id: "home",
      icon: <Home className="h-4 w-4" />,
      labelKey: "nav.home",
      action: "link",
      to: "/",
    },
    {
      id: "explore",
      icon: <Compass className="h-4 w-4" />,
      labelKey: "nav.explore",
      action: "link",
      to: "/explore",
    },
    {
      id: "create",
      icon: <Plus className="h-4 w-4 text-success" />,
      labelKey: "nav.create",
      action: "link",
      to: "/editor",
    },
    {
      id: "notifications",
      icon: <Bell className="h-4 w-4" />,
      labelKey: "nav.notifications",
      action: "link",
      to: isAuthed ? "/notifications" : "/login",
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    {
      id: "messages",
      icon: <MessageSquare className="h-4 w-4" />,
      labelKey: "nav.messages",
      action: "link",
      to: isAuthed ? "/messages" : "/login",
    },
    {
      id: "bookmarks",
      icon: <BookMarked className="h-4 w-4" />,
      labelKey: "nav.bookmarks",
      action: "link",
      to: isAuthed ? "/bookmarks" : "/login",
    },
    {
      id: "trending",
      icon: <TrendingUp className="h-4 w-4 text-secondary" />,
      labelKey: "home.trendingTitle",
      action: "link",
      to: "/explore",
    },
    {
      id: "premium",
      icon: <Sparkles className="h-4 w-4 text-secondary" />,
      labelKey: "nav.premium",
      action: "link",
      to: "/premium",
    },
    {
      id: "settings",
      icon: <Settings className="h-4 w-4" />,
      labelKey: "nav.settings",
      action: "link",
      to: "/settings",
    },
    ...(isAuthed
      ? [
          {
            id: "profile",
            icon: <User className="h-4 w-4 text-primary" />,
            labelKey: "nav.profile",
            action: "link" as const,
            to: "/creator/you",
          },
          {
            id: "logout",
            icon: <LogOut className="h-4 w-4 text-danger" />,
            labelKey: "nav.logout",
            action: "func" as const,
            fn: () => { logout(); setOpen(false); },
          },
        ]
      : []),
    {
      id: "theme",
      icon: theme === "dark" ? <Sun className="h-4 w-4 text-secondary" /> : <Moon className="h-4 w-4 text-secondary" />,
      labelKey: theme === "dark" ? "settings.lightMode" : "settings.darkMode",
      action: "func",
      fn: toggleTheme,
    },
  ];

  const handleItem = (item: FamItem) => {
    if (item.action === "link" && item.to) {
      navigate(item.to);
      setOpen(false);
    } else if (item.action === "func" && item.fn) {
      item.fn();
      setOpen(false);
    }
  };

  return (
    <div ref={ref} className="fixed bottom-24 left-4 z-[400] md:bottom-6">
      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 -z-10 bg-black/20 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Items column (expands upward) */}
      <AnimatePresence>
        {open && (
          <div className="mb-3 flex flex-col-reverse items-start gap-2">
            {/* Language Switcher as a special action */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: 0.02, duration: 0.18 } }}
              exit={{ opacity: 0, y: 8, scale: 0.8, transition: { duration: 0.1 } }}
              className="flex items-center gap-2"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full glass border border-border bg-card/90 shadow-lg text-muted">
                <Globe className="h-4 w-4" />
              </div>
              <div className="glass rounded-btn border border-border bg-card/90 shadow-lg">
                <LanguageSwitcher variant="icon" />
              </div>
            </motion.div>

            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { delay: (i + 1) * 0.03, duration: 0.18 },
                }}
                exit={{
                  opacity: 0,
                  y: 8,
                  scale: 0.8,
                  transition: { delay: (items.length - i) * 0.015, duration: 0.12 },
                }}
                className="flex items-center gap-2"
              >
                {/* Icon bubble */}
                <button
                  onClick={() => handleItem(item)}
                  className={cn(
                    "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110",
                    "glass border border-border bg-card/90",
                    "focus:outline-none focus:ring-2 focus:ring-primary",
                    item.color ?? "text-muted"
                  )}
                  aria-label={t(item.labelKey)}
                >
                  {item.icon}
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-danger px-0.5 text-[9px] font-bold text-white">
                      {item.badge > 9 ? "9+" : item.badge}
                    </span>
                  )}
                </button>

                {/* Label pill */}
                <button
                  onClick={() => handleItem(item)}
                  className={cn(
                    "rounded-btn border border-border bg-card/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow-lg",
                    "hover:bg-surface transition-colors whitespace-nowrap",
                    "focus:outline-none focus:ring-1 focus:ring-primary"
                  )}
                >
                  {t(item.labelKey)}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main toggle button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close quick actions" : "Quick actions"}
        className={cn(
          "relative grid h-14 w-14 place-items-center rounded-full shadow-2xl transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background",
          "glass border",
          open
            ? "border-danger/40 bg-gradient-to-br from-danger/80 to-danger shadow-danger/40"
            : "border-white/20 bg-gradient-to-br from-primary to-primary-600 shadow-primary/50"
        )}
      >
        <motion.span
          key={open ? "x" : "chevron"}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.15 }}
        >
          {open ? (
            <X className="h-6 w-6 text-white" />
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
          )}
        </motion.span>

        {/* Unread badge ring */}
        {!open && unreadCount > 0 && (
          <>
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
            <span className="absolute -right-1 -top-1 h-5 w-5 animate-ping rounded-full bg-danger/50" />
          </>
        )}
      </motion.button>
    </div>
  );
}
