import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Sparkles,
  Flame,
  TrendingUp,
  PlayCircle,
  Users,
  BookOpen,
  GraduationCap,
  ArrowRight,
  Zap,
  BrainCircuit,
} from "lucide-react";
import {
  POSTS,
  CATEGORIES,
  COMMUNITIES,
  USERS,
  rankedPosts,
  formatNumber,
} from "@/lib/data";
import { useStore } from "@/lib/store";
import { useI18n } from "@/i18n";
import { PostCard } from "@/components/post-card";
import { CategoryBar } from "@/components/layout";
import { StoriesBar } from "@/components/stories";
import { ActivityFeed } from "@/components/activity";
import { Avatar, Badge, Button, SectionHeader } from "@/components/ui";

const creators = USERS.filter((u) => u.isVerified);

function Rail({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar">
      {React.Children.map(children, (c) => (
        <div className="w-[280px] shrink-0 snap-start sm:w-[300px]">{c}</div>
      ))}
    </div>
  );
}

export default function Home() {
  const { isAuthed, completed, isFollowing, toggleFollow } = useStore();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [q, setQ] = React.useState("");
  const trending = rankedPosts(10);
  const latest = [...POSTS].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
  const continuePosts = POSTS.filter((p) => completed.has(p.slug));
  const completedSlug = [...completed][0];
  const because = completedSlug
    ? POSTS.find((p) => p.slug === completedSlug)?.relatedSlugs
        .map((s) => POSTS.find((p) => p.slug === s))
        .filter(Boolean)
    : [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4">
      {/* HERO */}
      <section className="relative overflow-hidden py-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute right-0 top-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-success/15 blur-3xl" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge variant="primary" className="mb-4 gap-1 px-3 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5" /> {t("home.heroBadge")}
            </Badge>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              {t("home.heroTitle")} <br />
              <span className="gradient-text">{t("home.heroGradient")}</span> {t("home.heroSub")}
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted">{t("home.heroDesc")}</p>

            <form onSubmit={submit} className="mt-6 flex max-w-md gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t("home.searchPlaceholder")}
                  className="input pl-9"
                />
              </div>
              <Button type="submit">{t("home.search")}</Button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {isAuthed ? (
                <Link to="/editor">
                  <Button variant="secondary" className="gap-1.5"><Zap className="h-4 w-4" /> {t("home.createPost")}</Button>
                </Link>
              ) : (
                <Link to="/register">
                  <Button className="gap-1.5"><GraduationCap className="h-4 w-4" /> {t("home.startFree")}</Button>
                </Link>
              )}
              <Link to="/explore">
                <Button variant="outline" className="gap-1.5">{t("home.exploreTopics")} <ArrowRight className="h-4 w-4" /></Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm">
              {[
                { icon: <Users className="h-4 w-4" />, label: `2.4M ${t("home.learners")}` },
                { icon: <BookOpen className="h-4 w-4" />, label: `12,000+ ${t("home.posts")}` },
                { icon: <Flame className="h-4 w-4 text-secondary" />, label: `340K ${t("home.streak")}` },
              ].map((s) => (
                <span key={s.label} className="flex items-center gap-1.5 text-muted">
                  {s.icon} {s.label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* floating preview card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="card mx-auto w-full max-w-md overflow-hidden p-0 shadow-2xl"
            >
              <img src={POSTS[0].thumbnailUrl} alt="" className="aspect-video w-full object-cover" />
              <div className="p-5">
                <div className="mb-2 flex gap-1">
                  {POSTS[0].contentTypes.map((t) => (
                    <Badge key={t} variant="primary" className="capitalize">{t}</Badge>
                  ))}
                </div>
                <h3 className="font-bold leading-snug">{POSTS[0].title}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar src={POSTS[0].creator.avatarUrl} size={28} />
                    <span className="text-sm font-medium">{POSTS[0].creator.displayName}</span>
                  </div>
                  <span className="flex items-center gap-1 text-sm text-success"><PlayCircle className="h-4 w-4" /> Start</span>
                </div>
              </div>
            </motion.div>
            <div className="absolute -right-6 -top-6 hidden rotate-6 rounded-card bg-secondary px-3 py-2 text-sm font-bold text-black shadow-lg xl:block">
              ⚡ 35 min to complete
            </div>
          </motion.div>
        </div>
      </section>

      {/* STORIES — Instagram-style knowledge bursts */}
      <StoriesBar />

      <div className="mb-8">
        <CategoryBar />
      </div>

      {/* CONTINUE LEARNING */}
      {isAuthed && continuePosts.length > 0 && (
        <section className="mb-10">
          <SectionHeader
            icon={<PlayCircle className="text-primary" />}
            title={t("home.continueTitle")}
            subtitle={t("home.continueSub")}
            action={<Link to="/dashboard" className="text-sm font-medium text-primary hover:underline">{t("home.viewDashboard")}</Link>}
          />
          <Rail>
            {continuePosts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </Rail>
        </section>
      )}

      {/* BECAUSE YOU COMPLETED */}
      {isAuthed && because && because.length > 0 && (
        <section className="mb-10">
          <SectionHeader
            icon={<BrainCircuit className="text-secondary" />}
            title="Because you completed this"
            subtitle={`Recommended after “${POSTS.find((p) => p.slug === completedSlug)?.title.slice(0, 28)}…”`}
          />
          <Rail>
            {because.map((p) => p && <PostCard key={p.id} post={p} />)}
          </Rail>
        </section>
      )}

      {/* TRENDING */}
      <section className="mb-10">
        <SectionHeader
          icon={<Flame className="text-secondary" />}
          title="Trending now"
          subtitle="Ranked by completions, saves & quiz performance"
          action={<Link to="/explore" className="text-sm font-medium text-primary hover:underline">See all</Link>}
        />
        <Rail>
          {trending.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </Rail>
      </section>

      {/* FEATURED CREATORS */}
      <section className="mb-10">
        <SectionHeader
          icon={<Users className="text-primary" />}
          title="Featured creators"
          subtitle="Learn from verified experts"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {creators.map((c) => (
            <div
              key={c.id}
              className="card group flex flex-col items-center p-5 text-center transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <Link to={`/creator/${c.username}`} className="flex flex-col items-center">
                <Avatar src={c.avatarUrl} size={64} ring={c.isVerified} />
                <p className="mt-3 flex items-center gap-1 text-sm font-semibold">
                  {c.displayName.split(" ")[0]}
                  {c.isVerified && <Badge variant="primary" className="px-1 py-0">✓</Badge>}
                </p>
                <p className="text-xs text-muted">{formatNumber(c.followerCount)} followers</p>
              </Link>
              <div className="mt-2 flex flex-wrap justify-center gap-1">
                {c.expertiseTags.slice(0, 2).map((t) => (
                  <Badge key={t} variant="outline">{t}</Badge>
                ))}
              </div>
              <Button
                size="sm"
                variant={isFollowing(c.id) ? "outline" : "primary"}
                className="mt-3 w-full"
                onClick={() => toggleFollow(c.id, c.displayName)}
              >
                {isFollowing(c.id) ? "Following ✓" : "Follow"}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="mb-10">
        <SectionHeader icon={<TrendingUp className="text-success" />} title="Popular categories" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.slice(0, 18).map((c) => (
            <Link
              key={c.id}
              to={`/category/${c.slug}`}
              className="card group flex items-center gap-3 p-4 transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <span className="grid h-11 w-11 place-items-center rounded-card bg-surface text-2xl">{c.icon}</span>
              <div>
                <p className="text-sm font-semibold leading-tight">{c.name}</p>
                <p className="text-xs text-muted">{formatNumber(c.postCount)} posts</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* LATEST */}
      <section className="mb-10">
        <SectionHeader icon={<BookOpen className="text-primary" />} title="Latest knowledge posts" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {latest.map((p, i) => (
            <PostCard key={p.id} post={p} index={i} />
          ))}
        </div>
      </section>

      {/* COMMUNITY ACTIVITY + LIVE FEED */}
      <section className="mb-10 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <SectionHeader icon={<Users className="text-secondary" />} title="Active communities" subtitle="Learn together" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {COMMUNITIES.map((c) => (
              <Link key={c.id} to={`/community/${c.slug}`} className="card group overflow-hidden p-0">
                <img src={c.coverUrl} alt="" className="h-24 w-full object-cover transition-transform group-hover:scale-105" />
                <div className="p-4">
                  <p className="font-semibold">{c.name}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{c.description}</p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-muted">
                    <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {formatNumber(c.memberCount)}</span>
                    <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {formatNumber(c.postCount)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Live activity rail */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>
            <h2 className="text-xl font-bold tracking-tight">Live activity</h2>
          </div>
          <div className="card p-2 lg:sticky lg:top-20">
            <ActivityFeed />
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mb-10">
        <div className="gradient-primary relative overflow-hidden rounded-card p-8 text-white sm:p-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative max-w-xl">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Get the weekly knowledge digest</h2>
            <p className="mt-2 text-white/80">
              The best new posts in your interests, every Sunday. No spam, unsubscribe anytime.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-5 flex max-w-md gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                className="input border-white/30 bg-white/15 text-white placeholder:text-white/60"
              />
              <Button variant="secondary">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
