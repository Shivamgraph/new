import * as React from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  PlayCircle, PauseCircle, FileText, Image as ImageIcon, Headphones, FileQuestion,
  StickyNote, Sparkles, MessageSquare, Download, Link2, BookOpen, CheckCircle2,
  X, Share2, Flag, Bookmark, Heart, Eye, Clock, ChevronRight, Lightbulb,
  Send, RotateCcw, List, Trophy, Quote, FileDown,
  Layers, ArrowRight,
} from "lucide-react";
import { POST_BY_SLUG, POSTS, TOPIC_MAPS, formatBytes, formatDuration, formatNumber, timeAgo } from "@/lib/data";
import type { Comment, Post, PostMedia, Quiz, QuizQuestion } from "@/lib/types";
import { useStore } from "@/lib/store";
import { Avatar, Badge, Button, Confetti, Dialog, Progress, Tabs, EmptyState } from "@/components/ui";
import { PostCard } from "@/components/post-card";
import { cn } from "@/utils/cn";

type TabId =
  | "overview" | "video" | "images" | "article" | "pdf" | "audio"
  | "quiz" | "notes" | "ai" | "discussion" | "resources" | "references" | "related";

const TAB_DEFS: { id: TabId; label: string; icon: React.ReactNode; needs?: keyof Post }[] = [
  { id: "overview", label: "Overview", icon: <BookOpen className="h-4 w-4" /> },
  { id: "video", label: "Video", icon: <PlayCircle className="h-4 w-4" />, needs: "video" },
  { id: "images", label: "Images", icon: <ImageIcon className="h-4 w-4" /> },
  { id: "article", label: "Article", icon: <FileText className="h-4 w-4" /> },
  { id: "pdf", label: "PDF", icon: <FileDown className="h-4 w-4" />, needs: "pdf" },
  { id: "audio", label: "Audio", icon: <Headphones className="h-4 w-4" />, needs: "audio" },
  { id: "quiz", label: "Quiz", icon: <FileQuestion className="h-4 w-4" /> },
  { id: "notes", label: "Notes", icon: <StickyNote className="h-4 w-4" /> },
  { id: "ai", label: "AI Summary", icon: <Sparkles className="h-4 w-4" /> },
  { id: "discussion", label: "Discussion", icon: <MessageSquare className="h-4 w-4" /> },
  { id: "resources", label: "Resources", icon: <Download className="h-4 w-4" /> },
  { id: "references", label: "References", icon: <Link2 className="h-4 w-4" /> },
  { id: "related", label: "Related", icon: <Layers className="h-4 w-4" /> },
];

export default function PostPage() {
  const { slug } = useParams();
  const post = slug ? POST_BY_SLUG[slug] : undefined;
  const { isSaved, toggleSave, isLiked, toggleLike, markComplete, isCompleted, isAuthed, toast, isFollowing, toggleFollow } = useStore();
  const [tab, setTab] = React.useState<TabId>("overview");
  const [shareOpen, setShareOpen] = React.useState(false);
  const [reportOpen, setReportOpen] = React.useState(false);
  const [confetti, setConfetti] = React.useState(false);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <EmptyState icon={<FileQuestion className="text-muted" />} title="Post not found"
          description="This knowledge post may have been removed or the link is incorrect."
          action={<Link to="/explore"><Button>Explore instead</Button></Link>} />
      </div>
    );
  }

  const tabs = TAB_DEFS.filter((t) => !t.needs || (post as any)[t.needs]);
  const saved = isSaved(post.slug);
  const liked = isLiked(post.slug);

  const complete = () => {
    if (isCompleted(post.slug)) {
      toast("Already completed ✅", "info");
      return;
    }
    markComplete(post.slug);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 2600);
  };

  const related = post.relatedSlugs.map((s) => POSTS.find((p) => p.slug === s)).filter(Boolean) as Post[];
  const topic = TOPIC_MAPS.find((t) => t.postSlugs.includes(post.slug));
  const nextInPath = topic ? POSTS.find((p) => p.slug === topic.postSlugs[topic.postSlugs.indexOf(post.slug) + 1]) : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {confetti && <Confetti />}

      {/* BREADCRUMB */}
      <div className="mb-4 flex items-center gap-1.5 text-sm text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/category/${post.category.slug}`} className="hover:text-primary">{post.category.icon} {post.category.name}</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-foreground">{post.title.slice(0, 40)}…</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* MAIN */}
        <div className="min-w-0">
          {/* HERO */}
          <div className="overflow-hidden rounded-card border border-border">
            <div className="relative aspect-[21/9] w-full bg-surface-2">
              <img src={post.thumbnailUrl} alt={post.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                {post.contentTypes.map((t) => (
                  <button key={t} onClick={() => setTab(t as TabId)}
                    className="flex items-center gap-1 rounded-[4px] bg-black/55 px-2 py-1 text-xs font-medium text-white backdrop-blur hover:bg-black/70">
                    {t === "video" && <PlayCircle className="h-3.5 w-3.5" />}
                    {t === "article" && <FileText className="h-3.5 w-3.5" />}
                    {t === "pdf" && <FileDown className="h-3.5 w-3.5" />}
                    {t === "audio" && <Headphones className="h-3.5 w-3.5" />}
                    {t === "quiz" && <FileQuestion className="h-3.5 w-3.5" />}
                    {t === "image" && <ImageIcon className="h-3.5 w-3.5" />}
                    <span className="capitalize">{t}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="p-5">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge variant="primary" className="capitalize">{post.difficulty}</Badge>
                {post.isTrending && <Badge variant="secondary">🔥 Trending</Badge>}
                {post.isFeatured && <Badge variant="success">⭐ Featured</Badge>}
                <Badge variant="outline" className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.estimatedMinutes} min</Badge>
              </div>
              <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{post.title}</h1>
              <p className="mt-2 text-muted">{post.description}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <span className="flex items-center gap-1.5"><Eye className="h-4 w-4" /> {formatNumber(post.totalViews)} views</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success" /> {formatNumber(post.totalCompletions)} completed</span>
                <span className="flex items-center gap-1.5"><Bookmark className="h-4 w-4" /> {formatNumber(post.totalSaves)} saved</span>
                {post.quiz && <span className="flex items-center gap-1.5"><FileQuestion className="h-4 w-4 text-secondary" /> avg {post.avgQuizScore}%</span>}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.map((t) => (
                  <Link key={t} to={`/search?q=${t}`} className="rounded-[4px] bg-surface px-2 py-0.5 text-xs text-muted hover:text-primary">#{t}</Link>
                ))}
              </div>
            </div>
          </div>

          {/* TAB BAR */}
          <div className="sticky top-16 z-30 -mx-4 mt-4 border-b border-border bg-background/85 px-4 backdrop-blur">
            <Tabs tabs={tabs.map((t) => ({ id: t.id, label: t.label, icon: t.icon }))} active={tab} onChange={(t) => setTab(t as TabId)} layoutId="post-tabs" />
          </div>

          {/* TAB CONTENT */}
          <div className="py-6">
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                {tab === "overview" && <OverviewTab post={post} onTab={setTab} />}
                {tab === "video" && post.video && <VideoTab media={post.video} onComplete={complete} />}
                {tab === "images" && <ImagesTab images={post.images} />}
                {tab === "article" && <ArticleTab html={post.articleHtml} sections={post.articleSections} onComplete={complete} />}
                {tab === "pdf" && post.pdf && <PdfTab pdf={post.pdf} />}
                {tab === "audio" && post.audio && <AudioTab media={post.audio} onComplete={complete} />}
                {tab === "quiz" && post.quiz && <QuizTab quiz={post.quiz} onPass={complete} />}
                {tab === "notes" && <NotesTab slug={post.slug} />}
                {tab === "ai" && <AiTab post={post} />}
                {tab === "discussion" && <DiscussionTab post={post} />}
                {tab === "resources" && <ResourcesTab post={post} />}
                {tab === "references" && <ReferencesTab post={post} />}
                {tab === "related" && <RelatedTab post={post} related={related} topic={topic} nextInPath={nextInPath} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="lg:sticky lg:top-20 lg:h-fit">
          <div className="card p-5">
            <div className="flex items-center gap-3">
              <Link to={`/creator/${post.creator.username}`}>
                <Avatar src={post.creator.avatarUrl} size={52} ring={post.creator.isVerified} />
              </Link>
              <div className="min-w-0">
                <Link to={`/creator/${post.creator.username}`} className="flex items-center gap-1 font-semibold hover:text-primary">
                  {post.creator.displayName}
                  {post.creator.isVerified && <Badge variant="primary" className="px-1 py-0">✓</Badge>}
                </Link>
                <p className="text-xs text-muted">@{post.creator.username} · {formatNumber(post.creator.followerCount)} followers</p>
              </div>
            </div>
            {isAuthed && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button size="sm" variant={isFollowing(post.creator.id) ? "outline" : "primary"} onClick={() => toggleFollow(post.creator.id, post.creator.displayName)}>
                  {isFollowing(post.creator.id) ? "Following ✓" : "Follow"}
                </Button>
                <Link to={`/creator/${post.creator.username}`}><Button size="sm" variant="ghost" className="w-full">View</Button></Link>
              </div>
            )}

            <div className="my-4 h-px bg-border" />

            <div className="space-y-2">
              <div className="flex gap-2">
                <Button variant={saved ? "primary" : "outline"} size="sm" className="flex-1" onClick={() => toggleSave(post.slug)}>
                  <Bookmark className={cn("h-4 w-4", saved && "fill-current")} /> {saved ? "Saved" : "Save"}
                </Button>
                <Button variant={liked ? "danger" : "outline"} size="sm" className="flex-1" onClick={() => toggleLike(post.slug)}>
                  <Heart className={cn("h-4 w-4", liked && "fill-current")} /> {liked ? "Liked" : "Like"}
                </Button>
              </div>
              <Button variant="success" className="w-full" onClick={complete}>
                <CheckCircle2 className="h-4 w-4" /> Mark complete
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="ghost" size="sm" onClick={() => setShareOpen(true)}><Share2 className="h-4 w-4" /> Share</Button>
                <Button variant="ghost" size="sm" onClick={() => setReportOpen(true)}><Flag className="h-4 w-4" /> Report</Button>
              </div>
            </div>

            <div className="mt-4 rounded-card bg-surface p-3 text-sm">
              <p className="mb-1 font-medium">Learning path</p>
              {topic ? (
                <Link to={`/topics/${topic.slug}`} className="flex items-center justify-between text-primary hover:underline">
                  <span>{topic.title}</span><ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <p className="text-muted">Not part of a path yet.</p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* BECAUSE YOU COMPLETED / related rail */}
      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-bold">Keep learning</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
          </div>
        </div>
      )}

      {/* Share dialog */}
      <Dialog open={shareOpen} onClose={() => setShareOpen(false)} title="Share this post">
        <p className="mb-3 text-sm text-muted">Copy the link or share to your network.</p>
        <div className="flex gap-2">
          <input readOnly value={`https://igraph.app/post/${post.slug}`} className="input flex-1" />
          <Button onClick={() => { navigator.clipboard?.writeText(`https://igraph.app/post/${post.slug}`); toast("Link copied!", "success"); }}>Copy</Button>
        </div>
      </Dialog>

      {/* Report dialog */}
      <Dialog open={reportOpen} onClose={() => setReportOpen(false)} title="Report content">
        <div className="space-y-2">
          {["Spam", "Misinformation", "Harassment", "Copyright", "Other"].map((r) => (
            <button key={r} onClick={() => { toast("Report submitted. Our team will review.", "info"); setReportOpen(false); }}
              className="flex w-full items-center justify-between rounded-btn border border-border px-3 py-2.5 text-sm hover:bg-surface">
              {r} <ChevronRight className="h-4 w-4 text-muted" />
            </button>
          ))}
        </div>
      </Dialog>
    </div>
  );
}

/* ---------------------------------- OVERVIEW ---------------------------------- */
function OverviewTab({ post, onTab }: { post: Post; onTab: (t: TabId) => void }) {
  const firstContent = (["video", "article", "audio", "pdf", "images"] as TabId[]).find((t) => t === "video" && post.video || t === "article" || (t === "audio" && post.audio) || (t === "pdf" && post.pdf) || (t === "images" && post.images.length));
  return (
    <div className="space-y-5">
      <p className="text-lg leading-relaxed">{post.description}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Completion rate", value: Math.round((post.totalCompletions / Math.max(post.totalViews, 1)) * 100) + "%", icon: <CheckCircle2 className="h-5 w-5 text-success" /> },
          { label: "Quality score", value: post.contentQualityScore + "/100", icon: <Trophy className="h-5 w-5 text-secondary" /> },
          { label: "Avg quiz score", value: post.avgQuizScore + "%", icon: <FileQuestion className="h-5 w-5 text-primary" /> },
        ].map((s) => (
          <div key={s.label} className="card flex items-center gap-3 p-4">
            {s.icon}
            <div><p className="text-lg font-bold">{s.value}</p><p className="text-xs text-muted">{s.label}</p></div>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <h3 className="mb-3 font-semibold">What's inside this post</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {post.contentTypes.map((t) => (
            <button key={t} onClick={() => onTab(t as TabId)} className="flex items-center gap-3 rounded-btn border border-border p-3 text-left hover:border-primary/40 hover:bg-surface">
              {t === "video" && <PlayCircle className="h-5 w-5 text-primary" />}
              {t === "article" && <FileText className="h-5 w-5 text-primary" />}
              {t === "pdf" && <FileDown className="h-5 w-5 text-primary" />}
              {t === "audio" && <Headphones className="h-5 w-5 text-primary" />}
              {t === "quiz" && <FileQuestion className="h-5 w-5 text-primary" />}
              {t === "image" && <ImageIcon className="h-5 w-5 text-primary" />}
              <span className="capitalize font-medium">{t}</span>
              {t === "video" && post.video && <span className="ml-auto text-xs text-muted">{formatDuration(post.video.durationSeconds)}</span>}
            </button>
          ))}
        </div>
        <Button className="mt-4 w-full" onClick={() => onTab((firstContent as TabId) ?? "article")}>
          {post.contentTypesPrimary === "video" ? "▶ Start with video" : "Start learning"} <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

/* ---------------------------------- VIDEO ---------------------------------- */
function VideoTab({ media, onComplete }: { media: PostMedia; onComplete: () => void }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const [showTranscript, setShowTranscript] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);
  const [ended, setEnded] = React.useState(false);
  const [bookmarks, setBookmarks] = React.useState<number[]>([]);

  const toggle = () => {
    const v = ref.current; if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  const changeSpeed = (s: number) => { if (ref.current) ref.current.playbackRate = s; setSpeed(s); };
  const addBookmark = () => { if (ref.current) setBookmarks((b) => [...b, Math.floor(ref.current!.currentTime)]); };
  const onEnded = () => { setPlaying(false); setEnded(true); };

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-card bg-black">
        <video ref={ref} src={media.url} poster={media.thumbnailUrl} controls={false} onEnded={onEnded}
          onClick={toggle} className="aspect-video w-full cursor-pointer" />
        {!playing && (
          <button onClick={toggle} className="absolute inset-0 grid place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-primary/90 text-white shadow-lg">
              <PlayCircle className="h-9 w-9" />
            </span>
          </button>
        )}
        {ended && (
          <div className="absolute inset-0 grid place-items-center bg-black/70 backdrop-blur">
            <div className="text-center">
              <p className="text-2xl font-bold text-white">Great job! 🎉</p>
              <p className="mt-1 text-white/80">You finished the video. Test yourself with the quiz.</p>
              <Button variant="secondary" className="mt-4" onClick={onComplete}>Mark complete & take quiz</Button>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={toggle}>{playing ? <PauseCircle className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />} {playing ? "Pause" : "Play"}</Button>
        <Button variant="outline" size="sm" onClick={() => setShowTranscript((v) => !v)}><List className="h-4 w-4" /> Transcript</Button>
        <Button variant="outline" size="sm" onClick={addBookmark}><Bookmark className="h-4 w-4" /> Bookmark</Button>
        <div className="ml-auto flex items-center gap-1 rounded-btn border border-border p-0.5">
          {[0.75, 1, 1.25, 1.5, 2].map((s) => (
            <button key={s} onClick={() => changeSpeed(s)} className={cn("rounded px-2 py-1 text-xs font-medium", speed === s ? "bg-primary text-white" : "text-muted")}>{s}×</button>
          ))}
        </div>
      </div>

      {bookmarks.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {bookmarks.map((b, i) => (
            <button key={i} onClick={() => { if (ref.current) { ref.current.currentTime = b; ref.current.play(); setPlaying(true); } }}
              className="rounded-full bg-surface px-3 py-1 text-xs font-medium hover:bg-surface-2">⏱ {formatDuration(b)}</button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showTranscript && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden">
            <div className="card p-4 text-sm leading-relaxed text-muted">
              <p className="font-medium text-foreground">Auto-generated transcript</p>
              <p className="mt-2">Welcome to this lesson. In this video we walk through the core concepts step by step. Follow along, pause when needed, and use the bookmarks to revisit key moments. The accompanying article and quiz will help lock in what you learn here.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------- IMAGES ---------------------------------- */
function ImagesTab({ images }: { images: Post["images"] }) {
  const [open, setOpen] = React.useState<number | null>(null);
  if (!images.length) return <EmptyState icon={<ImageIcon />} title="No images" description="This post has no image gallery." />;
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((img, i) => (
          <button key={img.id} onClick={() => setOpen(i)} className="group relative aspect-square overflow-hidden rounded-card border border-border">
            <img src={img.url} alt={img.caption ?? ""} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4" onClick={() => setOpen(null)}>
            <button className="absolute right-4 top-4 text-white"><X className="h-8 w-8" /></button>
            <img src={images[open].url} alt="" className="max-h-[85vh] max-w-full rounded-card" onClick={(e) => e.stopPropagation()} />
            {images[open].caption && <p className="mt-3 text-center text-white/80">{images[open].caption}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------- ARTICLE ---------------------------------- */
function ArticleTab({ html, sections, onComplete }: { html: string; sections: Post["articleSections"]; onComplete: () => void }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.scrollHeight - window.innerHeight;
      const scrolled = -rect.top + 120;
      setProgress(Math.min(100, Math.max(0, (scrolled / Math.max(total, 1)) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <div className="hidden lg:block">
        <div className="card sticky top-20 p-4">
          <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold"><List className="h-4 w-4" /> Contents</p>
          <nav className="space-y-1 text-sm">
            {sections.map((s, i) => (
              <a key={i} href={`#sec-${i}`} className={cn("block rounded px-2 py-1 hover:bg-surface", s.level === 3 && "pl-4 text-muted")}>{s.heading}</a>
            ))}
          </nav>
          <div className="mt-3 border-t border-border pt-3">
            <Progress value={progress} />
            <p className="mt-1 text-xs text-muted">{Math.round(progress)}% read</p>
          </div>
        </div>
      </div>
      <article ref={containerRef} className="prose-igraph max-w-none">
        <div dangerouslySetInnerHTML={{ __html: html }} />
        <div className="mt-8 rounded-card bg-primary/5 p-5 text-center">
          <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-success" />
          <p className="font-semibold">Finished reading?</p>
          <Button className="mt-3" onClick={onComplete}>Mark as complete</Button>
        </div>
      </article>
    </div>
  );
}

/* ---------------------------------- PDF ---------------------------------- */
function PdfTab({ pdf }: { pdf: PostMedia }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">Embedded PDF viewer</p>
        <a href={pdf.url} download target="_blank" rel="noreferrer">
          <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Download</Button>
        </a>
      </div>
      <div className="h-[70vh] overflow-hidden rounded-card border border-border">
        <iframe src={`${pdf.url}#view=FitH`} title="PDF" className="h-full w-full" />
      </div>
    </div>
  );
}

/* ---------------------------------- AUDIO ---------------------------------- */
function AudioTab({ media, onComplete }: { media: PostMedia; onComplete: () => void }) {
  const ref = React.useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const [t, setT] = React.useState(0);
  const [dur, setDur] = React.useState(media.durationSeconds ?? 0);
  const [speed, setSpeed] = React.useState(1);

  const toggle = () => {
    const a = ref.current; if (!a) return;
    if (a.paused) { a.play(); setPlaying(true); } else { a.pause(); setPlaying(false); }
  };
  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value); if (ref.current) ref.current.currentTime = v; setT(v);
  };
  const bars = React.useMemo(() => Array.from({ length: 48 }, (_, i) => 20 + Math.abs(Math.sin(i * 1.3)) * 60), []);

  return (
    <div className="card p-6">
      <audio ref={ref} src={media.url} onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setDur(e.currentTarget.duration)} onEnded={() => { setPlaying(false); onComplete(); }} />
      <div className="flex items-center gap-4">
        <button onClick={toggle} className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary text-white shadow-lg shadow-primary/30">
          {playing ? <PauseCircle className="h-7 w-7" /> : <PlayCircle className="h-7 w-7" />}
        </button>
        <div className="flex-1">
          <div className="flex items-end gap-0.5">
            {bars.map((h, i) => (
              <span key={i} className={cn("w-full rounded-sm", i / bars.length < t / Math.max(dur, 1) ? "bg-primary" : "bg-surface-2")} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs text-muted">{formatDuration(t)}</span>
            <input type="range" min={0} max={Math.max(dur, 1)} value={t} onChange={seek} className="flex-1 accent-primary" />
            <span className="text-xs text-muted">{formatDuration(dur)}</span>
            <div className="ml-2 flex items-center gap-0.5 rounded-btn border border-border p-0.5">
              {[1, 1.25, 1.5, 2].map((s) => (
                <button key={s} onClick={() => { if (ref.current) ref.current.playbackRate = s; setSpeed(s); }} className={cn("rounded px-1.5 py-0.5 text-xs", speed === s ? "bg-primary text-white" : "text-muted")}>{s}×</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">🎧 Listen on the go. Transcript syncing available in the app.</p>
    </div>
  );
}

/* ---------------------------------- QUIZ ---------------------------------- */
function QuizTab({ quiz, onPass }: { quiz: Quiz; onPass: () => void }) {
  const [phase, setPhase] = React.useState<"start" | "playing" | "result">("start");
  const [idx, setIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [score, setScore] = React.useState(0);
  const [confetti, setConfetti] = React.useState(false);

  const choose = (qid: string, opt: string) => setAnswers((a) => ({ ...a, [qid]: opt }));
  const submit = () => {
    const correct = quiz.questions.filter((q) => answers[q.id] === q.correctAnswer).length;
    const s = Math.round((correct / quiz.questions.length) * 100);
    setScore(s);
    setPhase("result");
    if (s >= quiz.passingScore) { onPass(); setConfetti(true); setTimeout(() => setConfetti(false), 2600); }
  };
  const retry = () => { setAnswers({}); setIdx(0); setPhase("start"); setScore(0); };

  if (phase === "start") {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <FileQuestion className="mx-auto h-12 w-12 text-primary" />
        <h3 className="mt-3 text-xl font-bold">{quiz.title}</h3>
        <p className="mt-1 text-sm text-muted">{quiz.questionCount} questions · {quiz.difficulty} · pass {quiz.passingScore}%</p>
        {quiz.timeLimitMinutes && <p className="mt-1 text-sm text-muted">⏱ {quiz.timeLimitMinutes} min limit</p>}
        <div className="mt-6 flex justify-center gap-3">
          <Button onClick={() => setPhase("playing")}><PlayCircle className="h-4 w-4" /> Start quiz</Button>
          <Button variant="outline" onClick={retry}>Reset</Button>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const passed = score >= quiz.passingScore;
    return (
      <div className="mx-auto max-w-2xl">
        {confetti && <Confetti />}
        <div className={cn("card mb-6 p-8 text-center", passed ? "bg-success/5" : "bg-danger/5")}>
          <div className={cn("mx-auto grid h-20 w-20 place-items-center rounded-full text-3xl font-extrabold", passed ? "bg-success/15 text-success" : "bg-danger/15 text-danger")}>
            {score}%
          </div>
          <h3 className="mt-4 text-xl font-bold">{passed ? "🎉 You passed!" : "Almost there!"}</h3>
          <p className="mt-1 text-sm text-muted">
            {passed ? "Great work — this post is now marked complete." : `You need ${quiz.passingScore}% to pass. Review and try again.`}
          </p>
          <Button variant="outline" className="mt-4" onClick={retry}><RotateCcw className="h-4 w-4" /> Retry quiz</Button>
        </div>
        <div className="space-y-3">
          {quiz.questions.map((q, i) => {
            const correct = answers[q.id] === q.correctAnswer;
            return (
              <div key={q.id} className={cn("card p-4", correct ? "border-success/40" : "border-danger/40")}>
                <div className="flex items-start gap-2">
                  {correct ? <CheckCircle2 className="mt-0.5 h-5 w-5 text-success" /> : <X className="mt-0.5 h-5 w-5 text-danger" />}
                  <div>
                    <p className="font-medium">{i + 1}. {q.questionText}</p>
                    <p className="mt-1 text-sm text-muted">Your answer: <b className="text-foreground">{answers[q.id]}</b></p>
                    {!correct && <p className="text-sm text-success">Correct: {q.correctAnswer}</p>}
                    <p className="mt-2 flex gap-1.5 rounded-btn bg-surface p-2 text-xs text-muted"><Lightbulb className="h-4 w-4 shrink-0 text-secondary" /> {q.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q: QuizQuestion = quiz.questions[idx];
  const isLast = idx === quiz.questions.length - 1;
  const answered = !!answers[q.id];

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-muted">Question {idx + 1} of {quiz.questions.length}</span>
        <span className="font-mono text-sm font-semibold">{(idx / quiz.questions.length * 100).toFixed(0)}%</span>
      </div>
      <Progress value={(idx / quiz.questions.length) * 100} />
      <div className="card mt-4 p-6">
        <h3 className="text-lg font-semibold">{q.questionText}</h3>
        <div className="mt-4 space-y-2">
          {q.options.map((opt, i) => {
            const selected = answers[q.id] === opt;
            return (
              <button key={i} onClick={() => choose(q.id, opt)}
                className={cn("flex w-full items-center gap-3 rounded-btn border p-3 text-left transition-colors",
                  selected ? "border-primary bg-primary/10" : "border-border hover:bg-surface")}>
                <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold", selected ? "border-primary bg-primary text-white" : "border-border text-muted")}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="font-medium">{opt}</span>
                {selected && <CheckCircle2 className="ml-auto h-5 w-5 text-primary" />}
              </button>
            );
          })}
        </div>
        <div className="mt-5 flex justify-between">
          <Button variant="ghost" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>Back</Button>
          {isLast
            ? <Button onClick={submit} disabled={!answered}>Submit quiz</Button>
            : <Button onClick={() => setIdx((i) => i + 1)} disabled={!answered}>Next <ChevronRight className="h-4 w-4" /></Button>}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- NOTES ---------------------------------- */
function NotesTab({ slug }: { slug: string }) {
  const [notes, setNotes] = React.useState(() => localStorage.getItem(`igraph-notes-${slug}`) ?? "");
  const [saved, setSaved] = React.useState(true);
  const [editing, setEditing] = React.useState(false);
  const ref = React.useRef<HTMLTextAreaElement>(null);

  const save = () => { localStorage.setItem(`igraph-notes-${slug}`, notes); setSaved(true); setEditing(false); };
  const wrap = (before: string, after = before) => {
    const ta = ref.current; if (!ta) return;
    const { selectionStart: s, selectionEnd: e } = ta;
    const sel = notes.slice(s, e);
    const next = notes.slice(0, s) + before + sel + after + notes.slice(e);
    setNotes(next);
  };

  return (
    <div className="card p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-semibold"><StickyNote className="h-4 w-4 text-primary" /> Your private notes</h3>
        <span className="text-xs text-muted">{saved ? "✓ Saved automatically" : "Editing…"}</span>
      </div>
      {editing ? (
        <>
          <div className="mb-2 flex gap-1">
            {[["**", "B"], ["*", "I"], ["`", "Code"], ["- ", "List"]].map(([b, l]) => (
              <button key={l} onClick={() => wrap(b as string)} className="rounded border border-border px-2 py-1 text-xs font-medium hover:bg-surface">{l}</button>
            ))}
          </div>
          <textarea ref={ref} value={notes} onChange={(e) => { setNotes(e.target.value); setSaved(false); }}
            placeholder="Jot down key takeaways, code snippets, questions…" className="input min-h-[220px] font-mono text-sm" />
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>Cancel</Button>
            <Button size="sm" onClick={save}>Save notes</Button>
          </div>
        </>
      ) : (
        <div>
          {notes ? (
            <div className="prose-igraph max-w-none whitespace-pre-wrap text-sm" style={{ fontFamily: "var(--font-mono)" }}>{notes}</div>
          ) : (
            <p className="text-sm text-muted">No notes yet. Your notes are private and saved to your account.</p>
          )}
          <Button variant="outline" size="sm" className="mt-3" onClick={() => setEditing(true)}><StickyNote className="h-4 w-4" /> {notes ? "Edit notes" : "Add notes"}</Button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- AI SUMMARY ---------------------------------- */
function AiTab({ post }: { post: Post }) {
  const [editing, setEditing] = React.useState(false);
  const [summary, setSummary] = React.useState(post.aiSummary);
  const [flashOpen, setFlashOpen] = React.useState(false);
  return (
    <div className="space-y-4">
      <div className="card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold"><Sparkles className="h-4 w-4 text-primary" /> AI-generated summary</h3>
          {post.creator.username === "you" ? (
            <Button size="sm" variant="ghost" onClick={() => setEditing((v) => !v)}>{editing ? "Done" : "Edit"}</Button>
          ) : (
            <Badge variant="primary">Claude 3.5</Badge>
          )}
        </div>
        {editing ? (
          <>
            <textarea value={summary} onChange={(e) => setSummary(e.target.value)} className="input min-h-[160px]" />
            <p className="mt-2 text-xs text-muted">Creators can refine the AI summary for accuracy.</p>
          </>
        ) : (
          <p className="leading-relaxed text-muted">{summary}</p>
        )}
      </div>

      <div className="card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold"><Quote className="h-4 w-4 text-secondary" /> AI flashcards</h3>
          <Button size="sm" variant="outline" onClick={() => setFlashOpen((v) => !v)}>{flashOpen ? "Hide" : "Study"}</Button>
        </div>
        {flashOpen ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {post.flashcards.map((f) => <Flashcard key={f.id} front={f.front} back={f.back} />)}
          </div>
        ) : (
          <p className="text-sm text-muted">{post.flashcards.length} flashcards generated from this post. Tap “Study” to flip through them.</p>
        )}
      </div>
    </div>
  );
}

function Flashcard({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = React.useState(false);
  return (
    <button onClick={() => setFlipped((v) => !v)} className="h-28 rounded-card border border-border p-4 text-left transition-colors hover:border-primary/40">
      <p className="text-xs font-medium uppercase tracking-wide text-muted">{flipped ? "Answer" : "Question"}</p>
      <p className="mt-1 font-medium">{flipped ? back : front}</p>
    </button>
  );
}

/* ---------------------------------- DISCUSSION ---------------------------------- */
function DiscussionTab({ post }: { post: Post }) {
  const [comments, setComments] = React.useState<Comment[]>(post.comments);
  const [sort, setSort] = React.useState<"top" | "new" | "creator">("top");
  const [text, setText] = React.useState("");
  const { user, isAuthed } = useStore();

  const sorted = React.useMemo(() => {
    const arr = [...comments];
    if (sort === "new") return arr.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    if (sort === "creator") return arr.sort((a, b) => Number(b.isCreatorReply) - Number(a.isCreatorReply));
    return arr.sort((a, b) => b.likeCount - a.likeCount);
  }, [comments, sort]);

  const add = () => {
    if (!text.trim()) return;
    setComments((c) => [
      { id: `c${Date.now()}`, postId: post.id, userId: "me", userName: user?.displayName ?? "You", userAvatar: user?.avatarUrl ?? "", isCreatorReply: false, content: text, likeCount: 0, createdAt: new Date().toISOString(), replies: [] },
      ...c,
    ]);
    setText("");
  };

  return (
    <div className="space-y-4">
      {isAuthed && (
        <div className="card p-4">
          <div className="flex gap-3">
            <Avatar src={user?.avatarUrl} size={36} />
            <div className="flex-1">
              <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Share your thoughts or ask a question…" className="input min-h-[60px]" />
              <div className="mt-2 flex justify-end"><Button size="sm" onClick={add} disabled={!text.trim()}><Send className="h-4 w-4" /> Comment</Button></div>
            </div>
          </div>
        </div>
      )}
      <div className="flex gap-1 text-sm">
        {(["top", "new", "creator"] as const).map((s) => (
          <button key={s} onClick={() => setSort(s)} className={cn("rounded-btn px-3 py-1.5 font-medium capitalize", sort === s ? "bg-primary/10 text-primary" : "text-muted hover:bg-surface")}>
            {s === "creator" ? "Creator" : s}
          </button>
        ))}
        <span className="ml-auto self-center text-xs text-muted">{comments.length} comments</span>
      </div>

      <div className="space-y-3">
        {sorted.map((c) => (
          <div key={c.id} className="card p-4">
            <div className="flex gap-3">
              <Avatar src={c.userAvatar} size={36} ring={c.isCreatorReply} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{c.userName}</span>
                  {c.isCreatorReply && <Badge variant="primary">Creator</Badge>}
                  <span className="text-xs text-muted">{timeAgo(c.createdAt)}</span>
                </div>
                <p className="mt-1 text-sm">{c.content}</p>
                <div className="mt-2 flex items-center gap-4 text-xs text-muted">
                  <button className="flex items-center gap-1 hover:text-danger"><Heart className="h-3.5 w-3.5" /> {c.likeCount}</button>
                  <button className="flex items-center gap-1 hover:text-primary"><MessageSquare className="h-3.5 w-3.5" /> Reply</button>
                </div>
                {c.replies.length > 0 && (
                  <div className="mt-3 space-y-3 border-l-2 border-border pl-3">
                    {c.replies.map((r) => (
                      <div key={r.id} className="flex gap-2">
                        <Avatar src={r.userAvatar} size={28} ring={r.isCreatorReply} />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{r.userName}</span>
                            {r.isCreatorReply && <Badge variant="primary" className="px-1 py-0">Creator</Badge>}
                          </div>
                          <p className="text-sm text-muted">{r.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- RESOURCES ---------------------------------- */
function ResourcesTab({ post }: { post: Post }) {
  if (!post.resources.length) return <EmptyState icon={<Download />} title="No downloads" description="The creator hasn't attached any resources yet." />;
  return (
    <div className="space-y-3">
      {post.resources.map((r) => (
        <div key={r.id} className="card flex items-center gap-4 p-4">
          <span className="grid h-12 w-12 place-items-center rounded-card bg-primary/10 text-primary font-bold uppercase">
            {r.fileType === "pdf" ? <FileDown className="h-5 w-5" /> : r.fileType === "zip" ? "ZIP" : "XLS"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{r.title}</p>
            <p className="text-xs text-muted">{r.fileType.toUpperCase()} · {formatBytes(r.fileSizeBytes)} · {formatNumber(r.downloadCount)} downloads</p>
          </div>
          <a href={r.fileUrl} download target="_blank" rel="noreferrer"><Button size="sm" variant="outline"><Download className="h-4 w-4" /> Get</Button></a>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------- REFERENCES ---------------------------------- */
function ReferencesTab({ post }: { post: Post }) {
  if (!post.references.length) return <EmptyState icon={<Link2 />} title="No references" description="No external references linked." />;
  return (
    <div className="space-y-3">
      {post.references.map((r) => (
        <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="card flex items-center gap-3 p-4 transition-colors hover:border-primary/40">
          <span className="grid h-10 w-10 place-items-center rounded-card bg-surface text-muted">
            {r.sourceType === "book" ? <BookOpen className="h-5 w-5" /> : r.sourceType === "video" ? <PlayCircle className="h-5 w-5" /> : <Link2 className="h-5 w-5" />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{r.title}</p>
            <p className="truncate text-xs text-muted">{r.url}</p>
          </div>
          <Badge variant="outline" className="capitalize">{r.sourceType}</Badge>
        </a>
      ))}
    </div>
  );
}

/* ---------------------------------- RELATED / LEARNING PATH ---------------------------------- */
function RelatedTab({ post, related, topic, nextInPath }: { post: Post; related: Post[]; topic?: { title: string; postSlugs: string[] }; nextInPath?: Post }) {
  return (
    <div className="space-y-5">
      {topic && (
        <div className="card p-5">
          <h3 className="flex items-center gap-2 font-semibold"><Layers className="h-4 w-4 text-primary" /> {topic.title}</h3>
          <p className="mt-1 text-sm text-muted">{topic.postSlugs.indexOf(post.slug) + 1} of {topic.postSlugs.length} in this learning path</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {topic.postSlugs.map((s, i) => {
              const p = POSTS.find((x) => x.slug === s);
              if (!p) return null;
              const done = s === post.slug;
              return (
                <Link key={s} to={`/post/${s}`} className={cn("flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm", done ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-surface")}>
                  <span className={cn("grid h-5 w-5 place-items-center rounded-full text-xs", done ? "bg-primary text-white" : "bg-surface-2")}>{i + 1}</span>
                  {p.title.slice(0, 22)}…
                </Link>
              );
            })}
          </div>
          {nextInPath && (
            <Link to={`/post/${nextInPath.slug}`}>
              <Button className="mt-4 w-full">Next in path: {nextInPath.title.slice(0, 30)}… <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          )}
        </div>
      )}
      {related.length > 0 && (
        <div>
          <h3 className="mb-3 font-semibold">Related posts</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
          </div>
        </div>
      )}
    </div>
  );
}
