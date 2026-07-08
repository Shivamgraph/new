import * as React from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users, BookOpen, CheckCircle2, Trophy, Flame, Calendar, Crown,
  ArrowRight, ShieldCheck, Share2, PlayCircle,
} from "lucide-react";
import {
  CATEGORIES, POSTS, COMMUNITIES, TOPIC_MAPS, USERS, formatNumber,
} from "@/lib/data";
import type { Post } from "@/lib/types";
import { useStore } from "@/lib/store";
import { PostCard } from "@/components/post-card";
import { Avatar, Badge, Button, Progress } from "@/components/ui";
import { cn } from "@/utils/cn";

type SortKey = "trending" | "new" | "top";

export default function Discover() {
  const { pathname } = useLocation();
  const seg = pathname.split("/").filter(Boolean);
  const kind = seg[0]; // category | creator | community | topics
  if (kind === "category") return <CategoryView />;
  if (kind === "creator") return <CreatorView />;
  if (kind === "community") return <CommunityView />;
  if (kind === "topics") return <TopicView />;
  return null;
}

const SORTS = [
  { id: "trending", label: "Trending" },
  { id: "new", label: "New" },
  { id: "top", label: "Top Rated" },
];

function sortPosts(posts: Post[], key: SortKey): Post[] {
  const arr = [...posts];
  if (key === "new") return arr.sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
  if (key === "top") return arr.sort((a, b) => b.contentQualityScore - a.contentQualityScore);
  return arr.sort((a, b) => b.totalCompletions / Math.max(b.totalViews, 1) - a.totalCompletions / Math.max(a.totalViews, 1));
}

/* ============================== CATEGORY ============================== */
function CategoryView() {
  const { slug } = useParams();
  const cat = CATEGORIES.find((c) => c.slug === slug);
  const [sort, setSort] = React.useState<SortKey>("trending");
  const [lang, setLang] = React.useState("All");
  if (!cat) return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted">Category not found.</div>;
  const posts = sortPosts(POSTS.filter((p) => p.categoryId === cat.id), sort);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-card bg-primary/10 text-4xl">{cat.icon}</span>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">{cat.name}</h1>
            <p className="text-sm text-muted">{formatNumber(cat.postCount)} knowledge posts</p>
          </div>
        </div>
        <div className="flex gap-2">
          {["All", "English", "Hindi", "Tamil"].map((l) => (
            <button key={l} onClick={() => setLang(l)} className={cn("rounded-full border px-3 py-1.5 text-sm font-medium", lang === l ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-surface")}>{l}</button>
          ))}
        </div>
      </div>
      <div className="mb-5 flex gap-1 border-b border-border">
        {SORTS.map((s) => (
          <button key={s.id} onClick={() => setSort(s.id as SortKey)}
            className={cn("relative px-4 py-2.5 text-sm font-medium", sort === s.id ? "text-primary" : "text-muted hover:text-foreground")}>
            {s.label}
            {sort === s.id && <motion.div layoutId="cat-sort" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {posts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
      </div>
    </div>
  );
}

/* ============================== CREATOR ============================== */
function CreatorView() {
  const { username } = useParams();
  const { isAuthed, completed, isFollowing, toggleFollow } = useStore();
  const user = USERS.find((u) => u.username === username);
  const [tab, setTab] = React.useState("posts");
  if (!user) return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted">Creator not found.</div>;
  const posts = POSTS.filter((p) => p.creatorId === user.id);
  const completions = posts.reduce((s, p) => s + p.totalCompletions, 0);
  const avgQuality = Math.round(posts.reduce((s, p) => s + p.contentQualityScore, 0) / Math.max(posts.length, 1));

  return (
    <div>
      <div className="relative h-44 w-full bg-gradient-to-r from-primary to-secondary sm:h-56">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, white 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      </div>
      <div className="mx-auto max-w-5xl px-4">
        <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <Avatar src={user.avatarUrl} size={96} ring={user.isVerified} className="border-4 border-card" />
            <div className="pb-1">
              <h1 className="flex items-center gap-2 text-2xl font-extrabold">
                {user.displayName}
                {user.isVerified && <Badge variant="primary">✓ Verified</Badge>}
              </h1>
              <p className="text-sm text-muted">@{user.username}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Share2 className="h-4 w-4" /> Share</Button>
            {isAuthed ? (
              <Button variant={isFollowing(user.id) ? "outline" : "primary"} size="sm" onClick={() => toggleFollow(user.id, user.displayName)}>
                {isFollowing(user.id) ? "Following ✓" : "Follow"}
              </Button>
            ) : (
              <Link to="/register"><Button size="sm">Follow</Button></Link>
            )}
            {user.planType !== "free" && (
              <Link to="/premium"><Button variant="secondary" size="sm"><Crown className="h-4 w-4" /> Subscribe</Button></Link>
            )}
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-muted">{user.bio}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {user.expertiseTags.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Followers", value: formatNumber(user.followerCount), icon: <Users className="h-4 w-4 text-primary" /> },
            { label: "Posts", value: posts.length, icon: <BookOpen className="h-4 w-4 text-secondary" /> },
            { label: "Completions", value: formatNumber(completions), icon: <CheckCircle2 className="h-4 w-4 text-success" /> },
            { label: "Avg quality", value: avgQuality + "/100", icon: <Trophy className="h-4 w-4 text-secondary" /> },
          ].map((s) => (
            <div key={s.label} className="card flex items-center gap-3 p-4">
              {s.icon}<div><p className="text-lg font-bold">{s.value}</p><p className="text-xs text-muted">{s.label}</p></div>
            </div>
          ))}
        </div>

        <div className="mt-6 mb-4 flex gap-1 border-b border-border">
          {[
            { id: "posts", label: "Posts" },
            { id: "transcript", label: "Transcript" },
            { id: "about", label: "About" },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={cn("relative px-4 py-2.5 text-sm font-medium", tab === t.id ? "text-primary" : "text-muted hover:text-foreground")}>
              {t.label}
              {tab === t.id && <motion.div layoutId="creator-tab" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>

        {tab === "posts" && (
          <div className="grid grid-cols-1 gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
          </div>
        )}
        {tab === "transcript" && (
          <div className="pb-10">
            {user.publicTranscriptEnabled ? (
              <div className="card p-6">
                <div className="mb-4 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-success" />
                  <h3 className="font-semibold">Public learning transcript</h3>
                </div>
                <p className="mb-4 text-sm text-muted">Certificates earned by completing this creator's posts.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {posts.map((p) => (
                    <Link key={p.id} to={`/post/${p.slug}`} className="flex items-center gap-3 rounded-card border border-border p-3 hover:border-primary/40">
                      <CheckCircle2 className="h-6 w-6 text-success" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{p.title}</p>
                        <p className="text-xs text-muted">{completed.has(p.slug) ? "Completed ✓" : "Not yet completed"}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="card p-8 text-center text-muted">This creator hasn't enabled a public transcript.</div>
            )}
          </div>
        )}
        {tab === "about" && (
          <div className="card mx-auto mb-10 max-w-2xl p-6">
            <h3 className="mb-2 font-semibold">About {user.displayName.split(" ")[0]}</h3>
            <p className="text-muted">{user.bio}</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-muted"><Flame className="h-4 w-4 text-secondary" /> {user.streakCount}-day streak · joined {new Date(user.joinedAt).toLocaleDateString()}</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================== COMMUNITY ============================== */
const EVENTS = [
  { id: "e1", title: "Live Q&A: Cracking System Design", type: "live_class", startsAt: "2024-12-01T18:00:00Z", rsvps: 412 },
  { id: "e2", title: "Weekly Study Sprint", type: "meetup", startsAt: "2024-11-30T09:00:00Z", rsvps: 188 },
  { id: "e3", title: "Quiz Night: Python Basics", type: "quiz", startsAt: "2024-12-02T20:00:00Z", rsvps: 305 },
];
const MEMBERS = USERS.slice(0, 8);

function CommunityView() {
  const { slug } = useParams();
  const community = COMMUNITIES.find((c) => c.slug === slug);
  const [tab, setTab] = React.useState("posts");
  const [joined, setJoined] = React.useState(false);
  const [rsvp, setRsvp] = React.useState<Set<string>>(new Set());
  if (!community) return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted">Community not found.</div>;
  const posts = POSTS.filter((p) => p.categoryId === community.categoryId).slice(0, 6);

  return (
    <div>
      <div className="relative h-44 w-full overflow-hidden bg-surface-2 sm:h-56">
        <img src={community.coverUrl} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>
      <div className="mx-auto max-w-5xl px-4">
        <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="text-white">
            <h1 className="text-2xl font-extrabold drop-shadow">{community.name}</h1>
            <p className="max-w-xl text-sm text-white/85">{community.description}</p>
            <p className="mt-1 flex items-center gap-3 text-sm text-white/80">
              <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {formatNumber(community.memberCount)} members</span>
              <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> {formatNumber(community.postCount)} posts</span>
            </p>
          </div>
          <Button variant={joined ? "outline" : "primary"} onClick={() => setJoined((v) => !v)}>
            {joined ? "Leave" : "Join community"}
          </Button>
        </div>

        <div className="mt-6 mb-4 flex gap-1 border-b border-border">
          {[
            { id: "posts", label: "Posts" },
            { id: "members", label: "Members" },
            { id: "events", label: "Events" },
            { id: "rules", label: "Rules" },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={cn("relative px-4 py-2.5 text-sm font-medium", tab === t.id ? "text-primary" : "text-muted hover:text-foreground")}>
              {t.label}
              {tab === t.id && <motion.div layoutId="comm-tab" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>

        {tab === "posts" && (
          <div className="grid grid-cols-1 gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
          </div>
        )}
        {tab === "members" && (
          <div className="grid grid-cols-2 gap-3 pb-10 sm:grid-cols-4">
            {MEMBERS.map((m) => (
              <Link key={m.id} to={`/creator/${m.username}`} className="card flex flex-col items-center p-4 text-center hover:-translate-y-1">
                <Avatar src={m.avatarUrl} size={48} ring={m.isVerified} />
                <p className="mt-2 truncate text-sm font-semibold">{m.displayName.split(" ")[0]}</p>
                <p className="text-xs text-muted">{formatNumber(m.followerCount)} followers</p>
              </Link>
            ))}
          </div>
        )}
        {tab === "events" && (
          <div className="space-y-3 pb-10">
            {EVENTS.map((e) => (
              <div key={e.id} className="card flex items-center gap-4 p-4">
                <span className="grid h-12 w-12 place-items-center rounded-card bg-primary/10 text-primary">
                  {e.type === "quiz" ? <Trophy className="h-5 w-5" /> : e.type === "meetup" ? <Users className="h-5 w-5" /> : <PlayCircle className="h-5 w-5" />}
                </span>
                <div className="flex-1">
                  <p className="font-medium">{e.title}</p>
                  <p className="flex items-center gap-1 text-xs text-muted"><Calendar className="h-3.5 w-3.5" /> {new Date(e.startsAt).toLocaleString()} · {e.rsvps} going</p>
                </div>
                <Button size="sm" variant={rsvp.has(e.id) ? "outline" : "primary"} onClick={() => setRsvp((s) => { const n = new Set(s); n.has(e.id) ? n.delete(e.id) : n.add(e.id); return n; })}>
                  {rsvp.has(e.id) ? "Going ✓" : "RSVP"}
                </Button>
              </div>
            ))}
          </div>
        )}
        {tab === "rules" && (
          <div className="card mx-auto mb-10 max-w-2xl p-6">
            <h3 className="mb-3 font-semibold">Community guidelines</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>• Be respectful and constructive.</li>
              <li>• Share knowledge, not spam or self-promo.</li>
              <li>• Cite sources for factual claims.</li>
              <li>• Report misinformation to moderators.</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================== TOPIC / LEARNING PATH ============================== */
function TopicView() {
  const { slug } = useParams();
  const topic = TOPIC_MAPS.find((t) => t.slug === slug);
  const { completed, isAuthed } = useStore();
  if (!topic) return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted">Learning path not found.</div>;
  const posts = topic.postSlugs.map((s) => POSTS.find((p) => p.slug === s)).filter(Boolean) as Post[];
  const done = posts.filter((p) => completed.has(p.slug)).length;
  const pct = Math.round((done / posts.length) * 100);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link to="/explore" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-primary"><ArrowRight className="h-4 w-4 rotate-180" /> Back to explore</Link>
      <div className="card overflow-hidden p-0">
        <div className="gradient-primary p-6 text-white">
          <Badge variant="outline" className="border-white/40 text-white">Learning Path</Badge>
          <h1 className="mt-2 text-2xl font-extrabold">{topic.title}</h1>
          <p className="mt-1 text-white/85">{topic.description}</p>
          <p className="mt-3 text-sm">by {topic.creatorName}</p>
        </div>
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="font-medium">{done}/{posts.length} completed</span>
            <span className="text-muted">{pct}%</span>
          </div>
          <Progress value={pct} color="bg-secondary" />
          <div className="mt-6 space-y-3">
            {posts.map((p, i) => {
              const isDone = completed.has(p.slug);
              return (
                <div key={p.id} className="flex items-center gap-4 rounded-card border border-border p-4">
                  <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold", isDone ? "bg-success text-white" : "bg-surface-2 text-muted")}>
                    {isDone ? <CheckCircle2 className="h-5 w-5" /> : i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link to={`/post/${p.slug}`} className="block truncate font-medium hover:text-primary">{p.title}</Link>
                    <p className="text-xs text-muted">{p.estimatedMinutes} min · {p.contentTypes.map((c) => c).join(", ")}</p>
                  </div>
                  {!isDone && isAuthed && (
                    <Link to={`/post/${p.slug}`}><Button size="sm">Start <ArrowRight className="h-4 w-4" /></Button></Link>
                  )}
                </div>
              );
            })}
          </div>
          {isAuthed && (
            <Link to={`/post/${posts[done]?.slug ?? posts[0].slug}`}>
              <Button className="mt-6 w-full">{done === posts.length ? "Review path" : `Resume: ${posts[done]?.title.slice(0, 30)}…`} <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
