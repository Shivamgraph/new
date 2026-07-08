import * as React from "react";
import { motion } from "framer-motion";
import {
  SlidersHorizontal,
  TrendingUp,
  Clock,
  Star,
  X,
  Flame,
  Filter,
} from "lucide-react";
import { POSTS, CATEGORIES, formatNumber } from "@/lib/data";
import type { ContentType, Difficulty, Post } from "@/lib/types";
import { PostCard } from "@/components/post-card";
import { CategoryBar } from "@/components/layout";
import { Badge, Button, Select, Tabs } from "@/components/ui";
import { cn } from "@/utils/cn";

type SortKey = "trending" | "new" | "top";
const SORTS: { id: SortKey; label: string; icon: React.ReactNode }[] = [
  { id: "trending", label: "Trending", icon: <Flame className="h-4 w-4" /> },
  { id: "new", label: "New", icon: <Clock className="h-4 w-4" /> },
  { id: "top", label: "Top Rated", icon: <Star className="h-4 w-4" /> },
];

const DIFFS: Difficulty[] = ["beginner", "intermediate", "advanced"];
const TYPES: ContentType[] = ["video", "article", "pdf", "audio", "quiz", "image"];
const LANGS = ["Any", "English", "Hindi", "Tamil", "Telugu"];

function sortPosts(posts: Post[], key: SortKey): Post[] {
  const arr = [...posts];
  if (key === "new") return arr.sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
  if (key === "top")
    return arr.sort((a, b) => b.contentQualityScore - a.contentQualityScore);
  return arr.sort(
    (a, b) =>
      b.totalCompletions / Math.max(b.totalViews, 1) -
      a.totalCompletions / Math.max(a.totalViews, 1)
  );
}

export default function Explore() {
  const [sort, setSort] = React.useState<SortKey>("trending");
  const [diffs, setDiffs] = React.useState<Set<Difficulty>>(new Set());
  const [types, setTypes] = React.useState<Set<ContentType>>(new Set());
  const [lang, setLang] = React.useState("Any");
  const [dur, setDur] = React.useState("Any");
  const [visible, setVisible] = React.useState(8);
  const [filtersOpen, setFiltersOpen] = React.useState(false);

  const toggle = <T,>(set: Set<T>, val: T, setter: (s: Set<T>) => void) => {
    const next = new Set(set);
    next.has(val) ? next.delete(val) : next.add(val);
    setter(next);
  };

  const filtered = React.useMemo(() => {
    let r = POSTS.filter((p) => {
      if (diffs.size && !diffs.has(p.difficulty)) return false;
      if (types.size && !p.contentTypes.some((t) => types.has(t))) return false;
      if (lang !== "Any") return false; // all sample data is 'en'; simulated
      if (dur !== "Any") {
        const d = p.estimatedMinutes;
        if (dur === "<15" && d >= 15) return false;
        if (dur === "15-30" && (d < 15 || d > 30)) return false;
        if (dur === "30+" && d <= 30) return false;
      }
      return true;
    });
    r = sortPosts(r, sort);
    return r;
  }, [sort, diffs, types, lang, dur]);

  const shown = filtered.slice(0, visible);
  const sentinel = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visible < filtered.length) {
          setVisible((v) => Math.min(v + 8, filtered.length));
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible, filtered.length]);

  const activeFilters = diffs.size + types.size + (lang !== "Any" ? 1 : 0) + (dur !== "Any" ? 1 : 0);

  const FilterBlock = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-semibold"><Filter className="h-4 w-4" /> Filters</h3>
        {activeFilters > 0 && (
          <button
            onClick={() => { setDiffs(new Set()); setTypes(new Set()); setLang("Any"); setDur("Any"); }}
            className="text-xs text-primary hover:underline"
          >Clear all</button>
        )}
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-muted">Difficulty</p>
        <div className="flex flex-wrap gap-2">
          {DIFFS.map((d) => (
            <button key={d} onClick={() => toggle(diffs, d, setDiffs)}
              className={cn("rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                diffs.has(d) ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-surface")}>
              {d}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-muted">Content type</p>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button key={t} onClick={() => toggle(types, t, setTypes)}
              className={cn("rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                types.has(t) ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-surface")}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-muted">Language</p>
        <Select value={lang} onChange={(e) => setLang(e.target.value)}>
          {LANGS.map((l) => <option key={l}>{l}</option>)}
        </Select>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-muted">Duration</p>
        <Select value={dur} onChange={(e) => setDur(e.target.value)}>
          <option>Any</option>
          <option value="<15">Under 15 min</option>
          <option value="15-30">15–30 min</option>
          <option value="30+">30+ min</option>
        </Select>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-5">
        <h1 className="text-2xl font-extrabold tracking-tight">Explore knowledge</h1>
        <p className="text-sm text-muted">Discover posts across {CATEGORIES.length} topics</p>
      </div>

      <CategoryBar />

      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-20 p-5">{FilterBlock}</div>
        </aside>

        <div>
          <div className="sticky top-16 z-30 -mx-4 mb-4 border-b border-border bg-background/80 px-4 py-3 backdrop-blur md:top-16">
            <div className="flex items-center justify-between gap-3">
              <Tabs tabs={SORTS} active={sort} onChange={(s) => setSort(s as SortKey)} layoutId="explore-sort" />
              <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setFiltersOpen(true)}>
                <SlidersHorizontal className="h-4 w-4" /> Filters
                {activeFilters > 0 && <Badge variant="primary" className="ml-1 px-1.5">{activeFilters}</Badge>}
              </Button>
            </div>
          </div>

          {shown.length === 0 ? (
            <div className="card flex flex-col items-center justify-center py-20 text-center">
              <TrendingUp className="mb-3 h-10 w-10 text-muted" />
              <p className="font-semibold">No posts match these filters</p>
              <p className="mt-1 text-sm text-muted">Try removing a filter or explore a different topic.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((p, i) => (
                  <PostCard key={p.id} post={p} index={i} />
                ))}
              </div>
              <div ref={sentinel} className="py-8 text-center text-sm text-muted">
                {visible < filtered.length ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="inline-block h-4 w-4 rounded-full border-2 border-primary border-t-transparent" />
                    Loading more knowledge…
                  </span>
                ) : (
                  <span>🎉 You've reached the end · {formatNumber(filtered.length)} posts</span>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* mobile filter sheet */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[90] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            className="card absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-b-none p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} className="grid h-9 w-9 place-items-center rounded-btn hover:bg-surface"><X /></button>
            </div>
            {FilterBlock}
            <Button className="mt-6 w-full" onClick={() => setFiltersOpen(false)}>Show {filtered.length} results</Button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
