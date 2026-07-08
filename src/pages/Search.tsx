import * as React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search as SearchIcon, Sparkles, PlusCircle, Filter, X } from "lucide-react";
import { POSTS, CATEGORIES } from "@/lib/data";
import type { ContentType, Post } from "@/lib/types";
import { PostCard } from "@/components/post-card";
import { Button, EmptyState, Select } from "@/components/ui";

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const [term, setTerm] = React.useState(q);
  const [cat, setCat] = React.useState("all");
  const [diff, setDiff] = React.useState("all");
  const [type, setType] = React.useState("all");

  React.useEffect(() => setTerm(q), [q]);

  const results = React.useMemo<Post[]>(() => {
    const t = term.trim().toLowerCase();
    return POSTS.filter((p) => {
      if (!t) return true;
      const hay = (
        p.title + " " + p.description + " " + p.tags.join(" ") + " " + p.category.name + " " + p.creator.displayName
      ).toLowerCase();
      return hay.includes(t);
    }).filter((p) => (cat === "all" ? true : p.categoryId === cat))
      .filter((p) => (diff === "all" ? true : p.difficulty === diff))
      .filter((p) => (type === "all" ? true : p.contentTypes.includes(type as ContentType)));
  }, [term, cat, diff, type]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setParams({ q: term });
  };

  const hasResults = results.length > 0 || !term;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <form onSubmit={submit} className="sticky top-16 z-30 -mx-4 mb-6 border-b border-border bg-background/85 px-4 py-3 backdrop-blur">
        <div className="relative max-w-2xl">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            autoFocus
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search posts, creators, topics..."
            className="input pl-10 text-base"
          />
          {term && (
            <button type="button" onClick={() => { setTerm(""); setParams({}); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {term && (
        <div className="mb-5 flex items-center gap-2 text-sm text-muted">
          <Sparkles className="h-4 w-4 text-primary" />
          {hasResults ? (
            <span><b className="text-foreground">{results.length}</b> results for “{term}” · powered by Meilisearch</span>
          ) : (
            <span>No results for “{term}”</span>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_240px]">
        <div>
          {!hasResults ? (
            <EmptyState
              icon={<SearchIcon className="text-muted" />}
              title={`We couldn't find “${term}”`}
              description="This is a content gap. Request it and we'll notify creators to build it — or be the first to create it."
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <Link to="/editor"><Button><PlusCircle className="h-4 w-4" /> Create this post</Button></Link>
                  <Button variant="outline" onClick={() => alert("Content gap logged to creators 📊")}>Request this topic</Button>
                </div>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <PostCard key={p.id} post={p} index={i} />
              ))}
            </div>
          )}
        </div>

        <aside className="order-first mb-6 lg:order-last lg:mb-0">
          <div className="card space-y-4 p-4 lg:sticky lg:top-20">
            <h3 className="flex items-center gap-2 text-sm font-semibold"><Filter className="h-4 w-4" /> Refine</h3>
            <div>
              <label className="mb-1 block text-xs text-muted">Category</label>
              <Select value={cat} onChange={(e) => setCat(e.target.value)}>
                <option value="all">All categories</option>
                {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
              </Select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted">Difficulty</label>
              <Select value={diff} onChange={(e) => setDiff(e.target.value)}>
                <option value="all">Any</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </Select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted">Content type</label>
              <Select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="all">Any</option>
                <option value="video">Video</option>
                <option value="article">Article</option>
                <option value="pdf">PDF</option>
                <option value="audio">Audio</option>
                <option value="quiz">Quiz</option>
              </Select>
            </div>
            {(cat !== "all" || diff !== "all" || type !== "all") && (
              <Button variant="ghost" size="sm" className="w-full" onClick={() => { setCat("all"); setDiff("all"); setType("all"); }}>
                Reset filters
              </Button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
