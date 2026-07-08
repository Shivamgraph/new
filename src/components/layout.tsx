import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Plus,
  Home,
  Compass,
  User as UserIcon,
  Flame,
  Settings,
  LogOut,
  Menu,
  X,
  TrendingUp,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { useI18n } from "@/i18n";
import { LanguageSwitcher } from "./language-switcher";
import { Avatar, Button } from "./ui";
import { CATEGORIES, POSTS, formatNumber } from "@/lib/data";
import { cn } from "@/utils/cn";

function Logo({ size = 28 }: { size?: number }) {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-card bg-primary text-white shadow-sm shadow-primary/40">
        <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 32 32" fill="none">
          <path d="M9 22V10l14 12V10" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="22" r="2.6" fill="#F59E0B" />
          <circle cx="23" cy="10" r="2.6" fill="#10B981" />
        </svg>
      </span>
      <span className="text-lg font-extrabold tracking-tight">
        IG<span className="gradient-text">RAPH</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const { theme, toggleTheme, user, isAuthed, logout, unreadCount, notifications, markAllRead } = useStore();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [q, setQ] = React.useState("");
  const [bellOpen, setBellOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [mobileMenu, setMobileMenu] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
        <Logo />
        <form onSubmit={submit} className="relative ml-2 hidden flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("nav.search")}
            className="input pl-9"
            aria-label={t("common.search")}
          />
        </form>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          <Link to="/explore" className="rounded-btn px-3 py-2 text-sm font-medium text-muted hover:bg-surface hover:text-foreground">{t("nav.explore")}</Link>
          <Link to="/premium" className="rounded-btn px-3 py-2 text-sm font-medium text-muted hover:bg-surface hover:text-foreground">{t("nav.premium")}</Link>
          <Link to="/dashboard" className="rounded-btn px-3 py-2 text-sm font-medium text-muted hover:bg-surface hover:text-foreground">{t("nav.dashboard")}</Link>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-2">
          <LanguageSwitcher />
          <button
            onClick={toggleTheme}
            className="grid h-10 w-10 place-items-center rounded-btn hover:bg-surface"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {isAuthed && (
            <div className="relative">
              <button
                onClick={() => { setBellOpen((v) => !v); }}
                className="relative grid h-10 w-10 place-items-center rounded-btn hover:bg-surface"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {bellOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    className="card absolute right-0 mt-2 w-80 p-2 shadow-2xl"
                  >
                    <div className="flex items-center justify-between px-2 py-1.5">
                      <span className="text-sm font-semibold">{t("notifications.title")}</span>
                      <button onClick={markAllRead} className="text-xs font-medium text-primary hover:underline">
                        {t("nav.markAllRead")}
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.slice(0, 6).map((n) => (
                        <Link
                          key={n.id}
                          to={n.link}
                          onClick={() => { markAllRead(); setBellOpen(false); }}
                          className={cn("flex gap-2 rounded-btn p-2 text-sm hover:bg-surface", !n.isRead && "bg-primary/5")}
                        >
                          <div className="mt-0.5">
                            {n.type === "streak" ? "🔥" : n.type === "like" ? "❤️" : n.type === "follow" ? "👤" : n.type === "payment" ? "💸" : "💬"}
                          </div>
                          <div>
                            <p className="font-medium leading-tight">{n.title}</p>
                            <p className="text-xs text-muted">{n.body}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {isAuthed ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-btn p-1 hover:bg-surface"
              >
                <Avatar src={user!.avatarUrl} size={32} ring={user!.isVerified} />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    className="card absolute right-0 mt-2 w-60 p-2 shadow-2xl"
                  >
                    <Link to={`/creator/${user!.username}`} onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-btn p-2 hover:bg-surface">
                      <Avatar src={user!.avatarUrl} size={40} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{user!.displayName}</p>
                        <p className="truncate text-xs text-muted">@{user!.username}</p>
                      </div>
                    </Link>
                    <div className="my-1 h-px bg-border" />
                    <MenuLink to="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />} label={t("nav.dashboard")} onClick={() => setMenuOpen(false)} />
                    <MenuLink to="/creator/dashboard" icon={<TrendingUp className="h-4 w-4" />} label={t("nav.creatorStudio")} onClick={() => setMenuOpen(false)} />
                    <MenuLink to="/notifications" icon={<Bell className="h-4 w-4" />} label={t("nav.notifications")} onClick={() => setMenuOpen(false)} />
                    <MenuLink to="/messages" icon={<UserIcon className="h-4 w-4" />} label={t("nav.messages")} onClick={() => setMenuOpen(false)} />
                    <MenuLink to="/settings" icon={<Settings className="h-4 w-4" />} label={t("nav.settings")} onClick={() => setMenuOpen(false)} />
                    {user!.username === "you" && (
                      <MenuLink to="/admin" icon={<ShieldCheck className="h-4 w-4" />} label={t("nav.admin")} onClick={() => setMenuOpen(false)} />
                    )}
                    <div className="my-1 h-px bg-border" />
                    <button onClick={logout} className="flex w-full items-center gap-2 rounded-btn p-2 text-sm text-danger hover:bg-danger/10">
                      <LogOut className="h-4 w-4" /> {t("nav.logout")}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link to="/login">
                <Button variant="ghost" size="sm">{t("nav.login")}</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">{t("nav.signup")}</Button>
              </Link>
            </div>
          )}

          <button
            onClick={() => setMobileMenu((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-btn hover:bg-surface lg:hidden"
            aria-label="Menu"
          >
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <div className="space-y-1 p-3">
              <form onSubmit={submit} className="relative mb-2">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("nav.searchShort")} className="input pl-9" />
              </form>
              <MobileLink to="/explore" label={t("nav.explore")} onClick={() => setMobileMenu(false)} />
              <MobileLink to="/premium" label={t("nav.premium")} onClick={() => setMobileMenu(false)} />
              <MobileLink to="/dashboard" label={t("nav.dashboard")} onClick={() => setMobileMenu(false)} />
              <MobileLink to="/bookmarks" label={t("nav.bookmarks")} onClick={() => setMobileMenu(false)} />
              {user?.username === "you" && <MobileLink to="/admin" label={t("nav.admin")} onClick={() => setMobileMenu(false)} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MenuLink({ to, icon, label, onClick }: { to: string; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <Link to={to} onClick={onClick} className="flex items-center gap-2 rounded-btn p-2 text-sm hover:bg-surface">
      {icon} {label}
    </Link>
  );
}
function MobileLink({ to, label, onClick }: { to: string; label: string; onClick: () => void }) {
  return (
    <Link to={to} onClick={onClick} className="block rounded-btn px-3 py-2.5 text-sm font-medium text-muted hover:bg-surface hover:text-foreground">
      {label}
    </Link>
  );
}

// ---------------------------------------------------------------- Mobile Bottom Nav
export function MobileBottomNav() {
  const { isAuthed } = useStore();
  const { t } = useI18n();
  const navigate = useNavigate();
  const items = [
    { to: "/", icon: <Home className="h-5 w-5" />, label: t("nav.home") },
    { to: "/explore", icon: <Compass className="h-5 w-5" />, label: t("nav.explore") },
    { to: "/editor", icon: <Plus className="h-5 w-5" />, label: t("nav.create"), primary: true },
    { to: isAuthed ? "/notifications" : "/login", icon: <Bell className="h-5 w-5" />, label: t("nav.alerts") },
    { to: isAuthed ? "/creator/you" : "/login", icon: <UserIcon className="h-5 w-5" />, label: t("nav.profile") },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border glass md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {items.map((it) =>
          "primary" in it && it.primary ? (
            <button
              key={it.label}
              onClick={() => navigate(it.to)}
              className="relative -mt-5 grid h-14 w-14 place-items-center rounded-full bg-primary p-3.5 text-white shadow-lg shadow-primary/40"
              aria-label="Create"
            >
              {it.icon}
            </button>
          ) : (
            <Link
              key={it.label}
              to={it.to}
              className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium text-muted"
            >
              {it.icon}
              {it.label}
            </Link>
          )
        )}
      </div>
    </nav>
  );
}

// ---------------------------------------------------------------- Footer
export function Footer() {
  const { t } = useI18n();
  const cols = [
    {
      titleKey: "footer.learnCol",
      links: [
        { labelKey: "footer.exploreTopics", to: "/explore" },
        { labelKey: "footer.categories", to: "/explore" },
        { labelKey: "footer.trendingPosts", to: "/explore" },
        { labelKey: "footer.learningPaths", to: "/explore" },
        { labelKey: "footer.blog", to: "/blog" },
      ],
    },
    {
      titleKey: "footer.createCol",
      links: [
        { labelKey: "footer.becomeCreator", to: "/become-a-creator" },
        { labelKey: "footer.creatorStudio", to: "/creator/dashboard" },
        { labelKey: "footer.earnMoney", to: "/earn-money" },
        { labelKey: "footer.affiliate", to: "/affiliate-program" },
      ],
    },
    {
      titleKey: "footer.companyCol",
      links: [
        { labelKey: "footer.about", to: "/about" },
        { labelKey: "footer.careers", to: "/careers" },
        { labelKey: "footer.press", to: "/press" },
        { labelKey: "footer.contact", to: "/contact" },
      ],
    },
    {
      titleKey: "footer.legalCol",
      links: [
        { labelKey: "footer.privacy", to: "/privacy-policy" },
        { labelKey: "footer.terms", to: "/terms" },
        { labelKey: "footer.cookies", to: "/cookie-policy" },
        { labelKey: "footer.contentPolicy", to: "/content-policy" },
        { labelKey: "footer.disclaimer", to: "/disclaimer" },
      ],
    },
  ];
  return (
    <footer className="mt-16 border-t border-border bg-surface/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted">
            {t("footer.tagline")}
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted">
            <Flame className="h-4 w-4 text-secondary" /> 2.4M {t("footer.learners")}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.titleKey}>
            <h4 className="mb-3 text-sm font-semibold">{t(c.titleKey)}</h4>
            <ul className="space-y-2 text-sm text-muted">
              {c.links.map((l) => (
                <li key={l.labelKey}>
                  <Link to={l.to} className="hover:text-primary transition-colors">
                    {t(l.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} {t("footer.rights")}</span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-success" /> {t("footer.allSystems")}</span>
            <span>{t("footer.madeWith")}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------- Sidebar (dashboard/creator/admin)
export function Sidebar({
  items,
  active,
}: {
  items: { id: string; label: string; icon: React.ReactNode; to: string }[];
  active: string;
}) {
  return (
    <aside className="w-full shrink-0 lg:w-60">
      <div className="card sticky top-20 space-y-1 p-3">
        {items.map((it) => (
          <Link
            key={it.id}
            to={it.to}
            className={cn(
              "flex items-center gap-2.5 rounded-btn px-3 py-2.5 text-sm font-medium transition-colors",
              active === it.id ? "bg-primary/10 text-primary" : "text-muted hover:bg-surface hover:text-foreground"
            )}
          >
            {it.icon}
            {it.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}

// ---------------------------------------------------------------- Category quick bar
export function CategoryBar({ activeSlug }: { activeSlug?: string }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {CATEGORIES.map((c) => (
        <Link
          key={c.id}
          to={`/category/${c.slug}`}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
            activeSlug === c.slug
              ? "border-primary bg-primary/10 text-primary"
              : "border-border hover:border-primary/40 hover:bg-surface"
          )}
        >
          <span>{c.icon}</span>
          {c.name}
        </Link>
      ))}
    </div>
  );
}

export { POSTS, formatNumber };
