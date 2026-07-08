import * as React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Bell, MessageSquare, Settings as SettingsIcon, Bookmark, Check, Search, Send,
  ShieldCheck, Smartphone, Globe, Trash2, User, Lock, KeyRound,
  Wifi, Mail, Fingerprint, Eye, LogOut, Sun, Moon,
} from "lucide-react";
import { CONVERSATIONS, POSTS } from "@/lib/data";
import type { Notification } from "@/lib/types";
import { useStore } from "@/lib/store";
import { PostCard } from "@/components/post-card";
import { Avatar, Badge, Button, Card, Switch, EmptyState, Dialog } from "@/components/ui";
import { PricingExperience } from "@/components/pricing-experience";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useI18n } from "@/i18n";
import { cn } from "@/utils/cn";

export default function Account() {
  const { pathname } = useLocation();
  if (pathname === "/notifications") return <Notifications />;
  if (pathname === "/messages") return <Messages />;
  if (pathname === "/settings") return <Settings />;
  if (pathname === "/premium") return <PricingExperience />;
  if (pathname === "/bookmarks") return <Bookmarks />;
  return null;
}

/* ============================== NOTIFICATIONS ============================== */
function Notifications() {
  const { notifications, markRead, markAllRead, unreadCount, isAuthed } = useStore();
  const { t } = useI18n();
  const [digest, setDigest] = React.useState(true);
  const [tab, setTab] = React.useState<"all" | "unread">("all");
  if (!isAuthed) return <Gate title={t("notifications.title")} icon={<Bell className="h-12 w-12 text-primary" />} />;

  const groups = React.useMemo(() => {
    const list = tab === "unread" ? notifications.filter((n) => !n.isRead) : notifications;
    const byType: Record<string, Notification[]> = {};
    list.forEach((n) => (byType[n.type] = byType[n.type] || []).push(n));
    return Object.entries(byType);
  }, [notifications, tab]);

  const iconFor = (type: string) =>
    type === "streak" ? "🔥" : type === "like" ? "❤️" : type === "follow" ? "👤" : type === "payment" ? "💸" : type === "quiz_result" ? "🎯" : "💬";

  const labelFor = (type: string) =>
    t(`notifications.${type}`, type.replace("_", " "));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight">{t("notifications.title")}</h1>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-sm text-muted">
            {t("notifications.dailyDigest")} <Switch checked={digest} onChange={setDigest} />
          </span>
          <Button variant="ghost" size="sm" onClick={markAllRead} disabled={unreadCount === 0}>{t("notifications.markAllRead")}</Button>
        </div>
      </div>

      <div className="mb-4 flex gap-1">
        {(["all", "unread"] as const).map((tabVal) => (
          <button key={tabVal} onClick={() => setTab(tabVal)} className={cn("rounded-full px-4 py-1.5 text-sm font-medium capitalize", tab === tabVal ? "bg-primary/10 text-primary" : "text-muted hover:bg-surface")}>
            {tabVal === "all" ? t("notifications.allTab") : t("notifications.unreadTab")}{tabVal === "unread" && unreadCount > 0 && ` (${unreadCount})`}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {groups.map(([type, items]) => (
          <div key={type}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{labelFor(type)}</p>
            <div className="space-y-2">
              {items.map((n) => (
                <Link key={n.id} to={n.link} onClick={() => markRead(n.id)}
                  className={cn("flex items-start gap-3 rounded-card border p-3 transition-colors hover:bg-surface", !n.isRead && "border-primary/30 bg-primary/5")}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-lg">{iconFor(n.type)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-sm text-muted">{n.body}</p>
                  </div>
                  {!n.isRead && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                </Link>
              ))}
            </div>
          </div>
        ))}
        {groups.length === 0 && <EmptyState icon={<Bell />} title="You're all caught up" description="New notifications will appear here in real time." />}
      </div>
    </div>
  );
}

/* ============================== MESSAGES ============================== */
function Messages() {
  const { isAuthed, user } = useStore();
  const { t } = useI18n();
  const [activeId, setActiveId] = React.useState(CONVERSATIONS[0].id);
  const [convos, setConvos] = React.useState(CONVERSATIONS);
  const [text, setText] = React.useState("");
  const active = convos.find((c) => c.id === activeId)!;

  if (!isAuthed) return <Gate title={t("messages.title")} icon={<MessageSquare className="h-12 w-12 text-primary" />} />;

  const send = () => {
    if (!text.trim()) return;
    const msg = { id: `m${Date.now()}`, senderId: user!.id, senderName: user!.displayName, content: text, createdAt: new Date().toISOString(), isRead: true };
    setConvos((cs) => cs.map((c) => c.id === activeId ? { ...c, messages: [...c.messages, msg], lastMessage: text, lastMessageAt: new Date().toISOString() } : c));
    setText("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-5 text-2xl font-extrabold tracking-tight">{t("messages.title")}</h1>
      <div className="grid gap-4 md:grid-cols-[300px_1fr]">
        {/* list */}
        <div className="card max-h-[70vh] overflow-y-auto p-2">
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input placeholder={t("messages.searchPlaceholder")} className="input pl-9" />
          </div>
          {convos.map((c) => (
            <button key={c.id} onClick={() => setActiveId(c.id)}
              className={cn("flex w-full items-center gap-3 rounded-btn p-2 text-left hover:bg-surface", c.id === activeId && "bg-primary/10")}>
              <div className="relative">
                <Avatar src={c.avatar} size={42} />
                {c.online && <span className="absolute -bottom-0 -right-0 h-3 w-3 rounded-full border-2 border-card bg-success" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{c.name || "Group"}</p>
                <p className="truncate text-xs text-muted">{c.lastMessage}</p>
              </div>
              {c.unread > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">{c.unread}</span>}
            </button>
          ))}
        </div>

        {/* chat */}
        <Card className="flex max-h-[70vh] flex-col p-0">
          <div className="flex items-center gap-3 border-b border-border p-3">
            <Avatar src={active.avatar} size={38} />
            <div className="flex-1">
              <p className="text-sm font-semibold">{active.name}</p>
              <p className="flex items-center gap-1 text-xs text-muted">{active.online ? <><Wifi className="h-3 w-3 text-success" /> {t("messages.online")}</> : t("messages.offline")}</p>
            </div>
            <Badge variant="outline" className="gap-1"><Lock className="h-3 w-3" /> E2E</Badge>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {active.messages.map((m) => {
              const mine = m.senderId === user!.id;
              return (
                <div key={m.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
                  <div className={cn("max-w-[75%] rounded-2xl px-3.5 py-2 text-sm", mine ? "bg-primary text-white" : "bg-surface")}>
                    {!mine && active.name.startsWith("Design") && <p className="mb-0.5 text-xs font-semibold text-primary">{m.senderName}</p>}
                    {m.content}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex gap-2 border-t border-border p-3">
            <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder={t("messages.typePlaceholder")} className="input" />
            <Button onClick={send}><Send className="h-4 w-4" /></Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ============================== SETTINGS ============================== */
function Settings() {
  const { user, isAuthed, theme, toggleTheme, logout } = useStore();
  const { t } = useI18n();
  const [twoFa, setTwoFa] = React.useState(false);
  const [showDelete, setShowDelete] = React.useState(false);
  const devices = [
    { id: "d1", name: "MacBook Pro · Web", ip: "49.43.x.x", current: true, last: "Now" },
    { id: "d2", name: "iPhone 15 · iOS", ip: "49.43.x.x", current: false, last: "2h ago" },
    { id: "d3", name: "Pixel 8 · Android", ip: "102.x.x.x", current: false, last: "3d ago" },
  ];
  if (!isAuthed) return <Gate title={t("settings.title")} icon={<SettingsIcon className="h-12 w-12 text-primary" />} />;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-extrabold tracking-tight">{t("settings.title")}</h1>
      <div className="space-y-6">
        <Card>
          <h3 className="mb-4 flex items-center gap-2 font-semibold"><User className="h-4 w-4 text-primary" /> {t("settings.profileSection")}</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Avatar src={user!.avatarUrl} size={56} />
              <Button variant="outline" size="sm">{t("settings.changeAvatar")}</Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="mb-1 block text-sm font-medium">{t("settings.displayName")}</label><input defaultValue={user!.displayName} className="input" /></div>
              <div><label className="mb-1 block text-sm font-medium">{t("settings.username")}</label><input defaultValue={user!.username} className="input" /></div>
            </div>
            <div><label className="mb-1 block text-sm font-medium">{t("settings.bio")}</label><textarea defaultValue={user!.bio} maxLength={500} className="input min-h-[70px]" /></div>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 flex items-center gap-2 font-semibold"><Eye className="h-4 w-4 text-primary" /> {t("settings.privacySection")}</h3>
          <div className="space-y-3">
            <Row label={t("settings.whoCanMessage")} value={t("settings.everyone")} />
            <Row label={t("settings.publicTranscript")} value={user!.publicTranscriptEnabled ? t("settings.enabled") : t("settings.disabled")} />
            <Row label={t("settings.showStats")} value={t("settings.followersOnly")} />
          </div>
        </Card>

        {/* ── Language selection — now uses the real LanguageSwitcher (settings variant) ── */}
        <Card>
          <h3 className="mb-4 flex items-center gap-2 font-semibold"><Globe className="h-4 w-4 text-primary" /> {t("settings.language")}</h3>
          <p className="mb-4 text-sm text-muted">
            {t("settings.language")} — {t("common.required")}. {t("common.loading", "Change takes effect instantly.")}
          </p>
          <LanguageSwitcher variant="settings" />
        </Card>

        <Card>
          <h3 className="mb-4 flex items-center gap-2 font-semibold"><ShieldCheck className="h-4 w-4 text-success" /> {t("settings.securitySection")}</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><KeyRound className="h-4 w-4 text-muted" /> <span className="text-sm font-medium">{t("settings.twoFactor")}</span></div>
              <Switch checked={twoFa} onChange={setTwoFa} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Fingerprint className="h-4 w-4 text-muted" /> <span className="text-sm font-medium">{t("settings.passkeys")}</span></div>
              <Button variant="outline" size="sm">{t("settings.addPasskey")}</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {[["Google", <Mail key="g" className="h-4 w-4" />], ["GitHub", <GithubIcon key="h" />]].map(([n, ic]) => (
                <span key={n as string} className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-sm"><span className="grid h-4 w-4 place-items-center">{ic as React.ReactNode}</span>{n as string} <Check className="h-3 w-3 text-success" /></span>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 flex items-center gap-2 font-semibold"><Smartphone className="h-4 w-4 text-primary" /> {t("settings.devicesSection")}</h3>
          <div className="space-y-2">
            {devices.map((d) => (
              <div key={d.id} className="flex items-center gap-3 rounded-btn border border-border p-3">
                <Smartphone className="h-5 w-5 text-muted" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{d.name} {d.current && <Badge variant="success" className="ml-1">{t("settings.thisDevice")}</Badge>}</p>
                  <p className="text-xs text-muted">{d.ip} · {d.last}</p>
                </div>
                {!d.current && <Button variant="ghost" size="sm" className="text-danger">{t("settings.signOut")}</Button>}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="mb-3 flex items-center gap-2 font-semibold"><Globe className="h-4 w-4 text-primary" /> {t("settings.appearanceSection")}</h3>
          <div className="flex items-center justify-between">
            <span className="text-sm">{t("settings.theme")}</span>
            <Button variant="outline" size="sm" onClick={toggleTheme}>{theme === "dark" ? <><Sun className="h-4 w-4" /> {t("settings.lightMode")}</> : <><Moon className="h-4 w-4" /> {t("settings.darkMode")}</>}</Button>
          </div>
        </Card>

        <Card className="border-danger/30">
          <h3 className="mb-2 flex items-center gap-2 font-semibold text-danger"><Trash2 className="h-4 w-4" /> {t("settings.dangerSection")}</h3>
          <p className="text-sm text-muted">{t("settings.dangerDesc")}</p>
          <Button variant="danger" size="sm" className="mt-3" onClick={() => setShowDelete(true)}>{t("settings.deleteAccount")}</Button>
        </Card>

        <div className="flex justify-center">
          <Button variant="ghost" onClick={logout}><LogOut className="h-4 w-4" /> {t("settings.logoutBtn")}</Button>
        </div>
      </div>

      <Dialog open={showDelete} onClose={() => setShowDelete(false)} title={t("settings.deleteTitle")}>
        <p className="text-sm text-muted">{t("settings.deleteDesc")}</p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setShowDelete(false)}>{t("settings.cancel")}</Button>
          <Button variant="danger" onClick={() => { setShowDelete(false); logout(); }}>{t("settings.deleteForever")}</Button>
        </div>
      </Dialog>
    </div>
  );
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <span className="rounded-full bg-surface px-3 py-1 text-sm text-muted">{value}</span>
    </div>
  );
}

/* ============================== BOOKMARKS ============================== */
function Bookmarks() {
  const { saved, isAuthed } = useStore();
  const { t } = useI18n();
  const posts = POSTS.filter((p) => saved.has(p.slug));
  if (!isAuthed) return <Gate title={t("bookmarks.title")} icon={<Bookmark className="h-12 w-12 text-primary" />} />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-extrabold tracking-tight">{t("bookmarks.title")}</h1>
      <p className="mb-5 text-sm text-muted">{posts.length} {t("bookmarks.subtitle")}</p>
      {posts.length === 0 ? (
        <EmptyState icon={<Bookmark />} title={t("bookmarks.empty")} description={t("bookmarks.emptyDesc")}
          action={<Link to="/explore"><Button>{t("bookmarks.explore")}</Button></Link>} />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
        </div>
      )}
    </div>
  );
}

/* ============================== SHARED ============================== */
function Gate({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div className="mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full bg-primary/10">{icon}</div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-muted">Please log in to view this page.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/login"><Button variant="outline">Log in</Button></Link>
        <Link to="/register"><Button>Sign up</Button></Link>
      </div>
    </div>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1.8 1.7 2.6 1.2.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.6 18 4.9 18 4.9c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
    </svg>
  );
}
