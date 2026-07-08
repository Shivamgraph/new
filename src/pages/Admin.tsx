import * as React from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Users, FileText, Flag, DollarSign, BarChart3, Settings,
  Search, ShieldCheck, Ban, CheckCircle2, TrendingUp, Sparkles,
  Mail, AlertTriangle, ChevronRight, Download, Zap,
} from "lucide-react";
import {
  ADMIN_REPORTS, ADMIN_ORDERS, ADMIN_PAYOUTS, RANKING_WEIGHTS, POSTS, USERS,
  COMMUNITIES, formatNumber,
} from "@/lib/data";
import type { RankingWeight } from "@/lib/types";
import { useStore } from "@/lib/store";
import { Sidebar } from "@/components/layout";
import { Avatar, Badge, Button, Card, Progress } from "@/components/ui";
import { cn } from "@/utils/cn";

export default function Admin() {
  const { isAuthed, user } = useStore();
  const { pathname } = useLocation();
  const seg = pathname.split("/").filter(Boolean)[1] || "overview";

  if (!isAuthed || user?.username !== "you") {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <ShieldCheck className="mx-auto mb-4 h-12 w-12 text-primary" />
        <h1 className="text-2xl font-bold">Admin Console</h1>
        <p className="mt-2 text-muted">Restricted area. You need admin privileges.</p>
        <Link to="/" className="mt-6 inline-block"><Button>Back home</Button></Link>
      </div>
    );
  }

  const items = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" />, to: "/admin" },
    { id: "users", label: "Users", icon: <Users className="h-4 w-4" />, to: "/admin/users" },
    { id: "posts", label: "Posts", icon: <FileText className="h-4 w-4" />, to: "/admin/posts" },
    { id: "reports", label: "Reports", icon: <Flag className="h-4 w-4" />, to: "/admin/reports" },
    { id: "revenue", label: "Revenue", icon: <DollarSign className="h-4 w-4" />, to: "/admin/revenue" },
    { id: "analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" />, to: "/admin/analytics" },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" />, to: "/admin/settings" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-card bg-primary/10 text-primary"><ShieldCheck className="h-5 w-5" /></span>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Admin Console</h1>
          <p className="text-sm text-muted">Platform health, moderation & monetization</p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <Sidebar items={items} active={seg} />
        <div>
          {seg === "overview" && <Overview />}
          {seg === "users" && <UsersView />}
          {seg === "posts" && <PostsView />}
          {seg === "reports" && <ReportsView />}
          {seg === "revenue" && <RevenueView />}
          {seg === "analytics" && <AnalyticsView />}
          {seg === "settings" && <SettingsView />}
        </div>
      </div>
    </div>
  );
}

/* ============================== OVERVIEW ============================== */
function Overview() {
  const pending = ADMIN_REPORTS.filter((r) => r.status === "pending").length;
  const kpis = [
    { label: "DAU", value: "342K", delta: "+8%", icon: <Users className="h-4 w-4 text-primary" /> },
    { label: "MAU", value: "2.4M", delta: "+12%", icon: <TrendingUp className="h-4 w-4 text-success" /> },
    { label: "Revenue (30d)", value: "₹48.2L", delta: "+18%", icon: <DollarSign className="h-4 w-4 text-secondary" /> },
    { label: "Pending reports", value: String(pending), delta: "−3", icon: <Flag className="h-4 w-4 text-danger" /> },
  ];
  const growth = [120, 180, 240, 320, 410, 520, 640, 780, 920];
  const max = Math.max(...growth);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <div className="flex items-center justify-between"><p className="text-sm text-muted">{k.label}</p>{k.icon}</div>
            <p className="mt-1 text-2xl font-extrabold">{k.value}</p>
            <p className={cn("text-xs", k.delta.startsWith("−") || k.delta.startsWith("-") ? "text-danger" : "text-success")}>{k.delta} vs last period</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 flex items-center gap-2 font-semibold"><TrendingUp className="h-4 w-4 text-primary" /> User growth</h3>
          <div className="flex items-end justify-between gap-2">
            {growth.map((v, i) => (
              <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${(v / max) * 130}px` }} transition={{ duration: 0.6, delay: i * 0.05 }}
                className="flex-1 rounded-t-card bg-gradient-to-t from-primary to-primary-400" />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted"><span>Jan</span><span>Sep</span></div>
        </Card>

        <Card>
          <h3 className="mb-4 flex items-center gap-2 font-semibold"><Sparkles className="h-4 w-4 text-secondary" /> Content health</h3>
          {[
            { label: "Avg completion rate", value: 61 },
            { label: "Avg quiz pass rate", value: 76 },
            { label: "Content quality score", value: 92 },
            { label: "Report rate", value: 4 },
          ].map((m) => (
            <div key={m.label} className="mb-3">
              <div className="mb-1 flex justify-between text-sm"><span className="text-muted">{m.label}</span><span className="font-semibold">{m.value}%</span></div>
              <Progress value={m.value} color={m.label === "Report rate" ? "bg-danger" : "bg-primary"} />
            </div>
          ))}
        </Card>
      </div>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4 text-danger" /> Moderation queue</h3>
          <Link to="/admin/reports"><Button variant="outline" size="sm">Review <ChevronRight className="h-4 w-4" /></Button></Link>
        </div>
        <p className="text-sm text-muted">{pending} reports awaiting review. Avg response time: 2.4h.</p>
      </Card>
    </div>
  );
}

/* ============================== USERS ============================== */
function UsersView() {
  const [q, setQ] = React.useState("");
  const [statusMap, setStatusMap] = React.useState<Record<string, string>>({});
  const list = USERS.filter((u) => u.username.includes(q.toLowerCase()) || u.displayName.toLowerCase().includes(q.toLowerCase()));
  const setStatus = (id: string, s: string) => setStatusMap((prev) => ({ ...prev, [id]: s }));
  return (
    <Card>
      <div className="mb-4 flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search users…" className="input pl-9" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left text-muted"><th className="py-2 font-medium">User</th><th className="py-2 font-medium">Followers</th><th className="py-2 font-medium">Plan</th><th className="py-2 font-medium">Status</th><th className="py-2 font-medium text-right">Actions</th></tr></thead>
          <tbody>
            {list.filter((u) => u.id !== "me").map((u) => {
              const st = statusMap[u.id] || "active";
              return (
                <tr key={u.id} className="border-b border-border">
                  <td className="py-2"><div className="flex items-center gap-2"><Avatar src={u.avatarUrl} size={32} ring={u.isVerified} /><div><p className="font-medium">{u.displayName}{u.isVerified && " ✓"}</p><p className="text-xs text-muted">@{u.username}</p></div></div></td>
                  <td className="py-2">{formatNumber(u.followerCount)}</td>
                  <td className="py-2"><Badge variant={u.planType === "free" ? "outline" : "secondary"} className="capitalize">{u.planType}</Badge></td>
                  <td className="py-2"><Badge variant={st === "active" ? "success" : st === "banned" ? "danger" : "outline"} className="capitalize">{st}</Badge></td>
                  <td className="py-2"><div className="flex justify-end gap-1">
                    <Button variant="ghost" size="sm" onClick={() => setStatus(u.id, "verified")} title="Verify"><ShieldCheck className="h-4 w-4 text-primary" /></Button>
                    <Button variant="ghost" size="sm" onClick={() => setStatus(u.id, "suspended")} title="Suspend"><Ban className="h-4 w-4 text-secondary" /></Button>
                    <Button variant="ghost" size="sm" onClick={() => setStatus(u.id, "banned")} title="Ban"><Ban className="h-4 w-4 text-danger" /></Button>
                  </div></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

/* ============================== POSTS ============================== */
function PostsView() {
  const [featured, setFeatured] = React.useState<Record<string, boolean>>({});
  const [hidden, setHidden] = React.useState<Record<string, boolean>>({});
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Mini label="Total posts" value={POSTS.length.toLocaleString()} />
        <Mini label="Trending" value={POSTS.filter((p) => p.isTrending).length.toString()} />
        <Mini label="Avg quality" value={Math.round(POSTS.reduce((s, p) => s + p.contentQualityScore, 0) / POSTS.length) + "/100"} />
        <Mini label="Communities" value={COMMUNITIES.length.toString()} />
      </div>
      <Card className="p-0">
        <div className="divide-y divide-border">
          {POSTS.map((p) => {
            const isFeat = featured[p.id] ?? p.isFeatured;
            const isHidden = hidden[p.id] ?? false;
            return (
              <div key={p.id} className="flex items-center gap-3 p-3">
                <img src={p.thumbnailUrl} alt="" className="h-12 w-16 rounded-card object-cover" />
                <div className="min-w-0 flex-1">
                  <Link to={`/post/${p.slug}`} className="block truncate font-medium hover:text-primary">{p.title}</Link>
                  <p className="text-xs text-muted">{p.creator.displayName} · quality {p.contentQualityScore}</p>
                </div>
                {isHidden ? <Badge variant="danger">Hidden</Badge> : isFeat ? <Badge variant="secondary">Featured</Badge> : <Badge variant="outline">Live</Badge>}
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => setFeatured((f) => ({ ...f, [p.id]: !isFeat }))}>{isFeat ? "Unfeature" : "Feature"}</Button>
                  <Button variant="ghost" size="sm" className="text-danger" onClick={() => setHidden((h) => ({ ...h, [p.id]: !isHidden }))}>{isHidden ? "Unhide" : "Hide"}</Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
function Mini({ label, value }: { label: string; value: string }) {
  return <Card><p className="text-xs text-muted">{label}</p><p className="mt-1 text-xl font-extrabold">{value}</p></Card>;
}

/* ============================== REPORTS ============================== */
function ReportsView() {
  const [reports, setReports] = React.useState(ADMIN_REPORTS);
  const [filter, setFilter] = React.useState<"pending" | "all">("pending");
  const resolve = (id: string, status: "resolved" | "dismissed") =>
    setReports((rs) => rs.map((r) => r.id === id ? { ...r, status } : r));
  const shown = filter === "pending" ? reports.filter((r) => r.status === "pending") : reports;
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(["pending", "all"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-full px-4 py-1.5 text-sm font-medium capitalize", filter === f ? "bg-primary/10 text-primary" : "text-muted hover:bg-surface")}>{f}</button>
        ))}
      </div>
      {shown.length === 0 && <Card className="text-center text-muted">🎉 No pending reports. The community is healthy!</Card>}
      {shown.map((r) => (
        <Card key={r.id} className={cn(r.status === "pending" ? "border-danger/30" : "")}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="danger" className="capitalize">{r.reason}</Badge>
              <Badge variant="outline" className="capitalize">{r.targetType}</Badge>
              <span className="text-sm text-muted">{time(r.createdAt)}</span>
            </div>
            <Badge variant={r.status === "pending" ? "secondary" : r.status === "resolved" ? "success" : "outline"} className="capitalize">{r.status}</Badge>
          </div>
          <p className="mt-2 text-sm font-medium">{r.targetTitle}</p>
          <p className="text-sm text-muted">Reported by {r.reporterName}: {r.description}</p>
          {r.status === "pending" && (
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="success" onClick={() => resolve(r.id, "resolved")}><CheckCircle2 className="h-4 w-4" /> Resolve</Button>
              <Button size="sm" variant="outline" onClick={() => resolve(r.id, "dismissed")}>Dismiss</Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
function time(iso: string) {
  return new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

/* ============================== REVENUE ============================== */
function RevenueView() {
  const [tab, setTab] = React.useState<"orders" | "payouts">("orders");
  const totalRev = ADMIN_ORDERS.filter((o) => o.status === "completed").reduce((s, o) => s + o.amountCents, 0);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><p className="text-xs text-muted">Gross revenue</p><p className="mt-1 text-2xl font-extrabold">₹{formatNumber(totalRev)}</p></Card>
        <Card><p className="text-xs text-muted">Platform fees (15%)</p><p className="mt-1 text-2xl font-extrabold">₹{formatNumber(Math.round(totalRev * 0.15))}</p></Card>
        <Card><p className="text-xs text-muted">Creators paid out</p><p className="mt-1 text-2xl font-extrabold">₹{formatNumber(ADMIN_PAYOUTS.reduce((s, p) => s + p.netCents, 0))}</p></Card>
      </div>
      <div className="flex gap-1 border-b border-border">
        {(["orders", "payouts"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn("relative px-4 py-2.5 text-sm font-medium capitalize", tab === t ? "text-primary" : "text-muted hover:text-foreground")}>{t}<motion.div layoutId="rev-tab" className={cn("absolute inset-x-2 -bottom-px h-0.5 rounded-full", tab === t && "bg-primary")} /></button>
        ))}
      </div>
      {tab === "orders" ? (
        <Card className="p-0"><div className="divide-y divide-border">
          {ADMIN_ORDERS.map((o) => (
            <div key={o.id} className="flex items-center gap-3 p-3">
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{o.productTitle}</p><p className="text-xs text-muted">{o.buyerName} · {time(o.createdAt)}</p></div>
              <span className="text-sm font-semibold">₹{formatNumber(o.amountCents)}</span>
              <Badge variant={o.status === "completed" ? "success" : o.status === "refunded" ? "danger" : "outline"} className="capitalize">{o.status}</Badge>
            </div>
          ))}
        </div></Card>
      ) : (
        <Card className="p-0"><div className="divide-y divide-border">
          {ADMIN_PAYOUTS.map((p) => (
            <div key={p.id} className="flex items-center gap-3 p-3">
              <div className="min-w-0 flex-1"><p className="text-sm font-medium">{p.creatorName}</p><p className="text-xs text-muted">{p.periodStart} → {p.periodEnd}</p></div>
              <div className="text-right text-xs text-muted"><p>Gross ₹{formatNumber(p.amountCents)}</p><p>Fee ₹{formatNumber(p.feeCents)}</p></div>
              <span className="text-sm font-semibold text-success">₹{formatNumber(p.netCents)}</span>
              <Badge variant={p.status === "paid" ? "success" : "secondary"} className="capitalize">{p.status}</Badge>
            </div>
          ))}
        </div></Card>
      )}
    </div>
  );
}

/* ============================== ANALYTICS ============================== */
function AnalyticsView() {
  return (
    <div className="space-y-4">
      <Card>
        <h3 className="mb-3 flex items-center gap-2 font-semibold"><BarChart3 className="h-4 w-4 text-primary" /> Feed ranking performance (A/B)</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {[{ label: "Variant A (current)", ctr: "4.2%", conv: "18%", color: "bg-primary" }, { label: "Variant B (new weights)", ctr: "5.1%", conv: "21%", color: "bg-secondary" }, { label: "Control", ctr: "3.8%", conv: "16%", color: "bg-surface-2" }].map((v) => (
            <div key={v.label} className="rounded-card border border-border p-4">
              <p className="text-sm font-medium">{v.label}</p>
              <p className="mt-2 text-2xl font-extrabold">{v.ctr}</p>
              <p className="text-xs text-muted">CTR · {v.conv} completion</p>
              <div className={cn("mt-2 h-1.5 w-full rounded-full", v.color)} />
            </div>
          ))}
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-success"><Sparkles className="h-4 w-4" /> Variant B is winning by +21% completion. Roll out?</p>
        <Button size="sm" className="mt-3"><Zap className="h-4 w-4" /> Roll out Variant B</Button>
      </Card>
      <Card>
        <h3 className="mb-3 flex items-center gap-2 font-semibold"><Users className="h-4 w-4 text-primary" /> Top acquired channels</h3>
        <div className="space-y-2">
          {[["Organic search", 38], ["Referrals", 24], ["Social", 19], ["Direct", 12], ["Paid", 7]].map(([c, v]) => (
            <div key={c as string} className="flex items-center gap-3">
              <span className="w-28 text-sm text-muted">{c as string}</span>
              <Progress value={v as number} />
              <span className="w-10 text-right text-sm font-semibold">{v as number}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ============================== SETTINGS ============================== */
function SettingsView() {
  const [weights, setWeights] = React.useState<RankingWeight[]>(RANKING_WEIGHTS);
  const [flags, setFlags] = React.useState({ trendingCron: true, aiSummaries: true, newOnboarding: false });
  const [emailTpl, setEmailTpl] = React.useState("Hey {name}, here are 3 posts tailored to your {interests}…");
  const setW = (key: string, v: number) => setWeights((ws) => ws.map((w) => w.key === key ? { ...w, weight: v } : w));
  const total = weights.reduce((s, w) => s + w.weight, 0);
  return (
    <div className="space-y-6">
      <Card>
        <h3 className="mb-1 flex items-center gap-2 font-semibold"><Sparkles className="h-4 w-4 text-primary" /> Ranking weights</h3>
        <p className="mb-4 text-sm text-muted">Weights sum to {total.toFixed(2)}. Changes apply on next ranking recompute.</p>
        <div className="space-y-3">
          {weights.map((w) => (
            <div key={w.key} className="flex items-center gap-3">
              <span className="w-40 text-sm">{w.label}</span>
              <input type="range" min={0} max={0.5} step={0.05} value={w.weight} onChange={(e) => setW(w.key, Number(e.target.value))} className="flex-1 accent-primary" />
              <span className="w-12 text-right font-mono text-sm font-semibold">{w.weight.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <Button size="sm" className="mt-4"><CheckCircle2 className="h-4 w-4" /> Save config</Button>
      </Card>

      <Card>
        <h3 className="mb-4 flex items-center gap-2 font-semibold"><Zap className="h-4 w-4 text-secondary" /> Feature flags</h3>
        <div className="space-y-3">
          {Object.entries(flags).map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <span className="text-sm capitalize">{k.replace(/([A-Z])/g, " $1")}</span>
              <Button variant={v ? "primary" : "outline"} size="sm" onClick={() => setFlags((f) => ({ ...f, [k]: !v }))}>{v ? "On" : "Off"}</Button>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="mb-3 flex items-center gap-2 font-semibold"><Mail className="h-4 w-4 text-primary" /> Email template — daily digest</h3>
        <textarea value={emailTpl} onChange={(e) => setEmailTpl(e.target.value)} className="input min-h-[100px]" />
        <div className="mt-2 flex gap-2">
          <Button size="sm">Save template</Button>
          <Button size="sm" variant="outline"><Download className="h-4 w-4" /> Preview</Button>
        </div>
      </Card>
    </div>
  );
}
