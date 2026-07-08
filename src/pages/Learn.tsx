import * as React from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Flame, Clock, CheckCircle2, Trophy, Award, ArrowRight,
  Plus, Save, Sparkles, TrendingUp, Download, Eye, Bookmark, Crown,
  BarChart3, Zap, Wand2, Trash2, Pencil,
  X, DollarSign, PlayCircle, FileText, Headphones, FileDown, ChevronRight,
  ListChecks, Image as ImageIcon, Upload, Link as LinkIcon, AlertCircle, ExternalLink, Video,
} from "lucide-react";
import { ACHIEVEMENTS, LEADERBOARD, POSTS, formatNumber } from "@/lib/data";
import type { Post } from "@/lib/types";
import { useStore } from "@/lib/store";
import { PostCard } from "@/components/post-card";
import { Avatar, Badge, Button, Card, Progress, Select } from "@/components/ui";
import { cn } from "@/utils/cn";

export default function Learn() {
  const { pathname } = useLocation();
  if (pathname === "/editor") return <Editor />;
  if (pathname === "/creator/dashboard" || pathname.startsWith("/creator/dashboard")) return <CreatorDashboard />;
  return <Dashboard />;
}

/* ============================== DASHBOARD ============================== */
function Dashboard() {
  const { isAuthed, user, completed } = useStore();
  const [lbMode, setLbMode] = React.useState<"friends" | "all">("friends");
  const [freezes, setFreezes] = React.useState(user?.streakCount ? 2 : 0);

  if (!isAuthed) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <Flame className="mx-auto mb-4 h-14 w-14 text-secondary" />
        <h1 className="text-2xl font-bold">Your learning dashboard</h1>
        <p className="mt-2 text-muted">Track streaks, completions and XP. Log in to continue.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/login"><Button variant="outline">Log in</Button></Link>
          <Link to="/register"><Button>Sign up free</Button></Link>
        </div>
      </div>
    );
  }

  const donePosts = POSTS.filter((p) => completed.has(p.slug));
  const week = [35, 42, 28, 55, 48, 62, 40];
  const todayMin = 38;
  const maxWeek = Math.max(...week);
  const lb = lbMode === "all" ? [...LEADERBOARD].sort((a, b) => b.xp - a.xp) : LEADERBOARD.filter((l) => l.id !== "me" && l.rank <= 5);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-extrabold tracking-tight">Welcome back, {user!.displayName.split(" ")[0]} 👋</h1>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Streak */}
        <Card className="relative overflow-hidden">
          <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-secondary/20 blur-2xl" />
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Current streak</p>
            <Flame className="h-5 w-5 text-secondary" />
          </div>
          <p className="mt-1 text-4xl font-extrabold">{user!.streakCount} <span className="text-lg text-muted">days</span></p>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-muted">Freezes:</span>
            {[0, 1].map((i) => (
              <button key={i} disabled={i >= freezes} onClick={() => setFreezes((f) => Math.max(0, f - 1))}
                className={cn("grid h-7 w-7 place-items-center rounded-full text-sm", i < freezes ? "bg-secondary/20 text-secondary" : "bg-surface-2 text-muted")}>
                <Flame className="h-4 w-4" />
              </button>
            ))}
            <span className="ml-auto text-xs text-muted">resets monthly</span>
          </div>
        </Card>

        {/* Today */}
        <Card>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Today's progress</p>
            <Clock className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-1 text-4xl font-extrabold">{todayMin}<span className="text-lg text-muted"> min</span></p>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span>{donePosts.length} posts completed</span>
          </div>
        </Card>

        {/* XP */}
        <Card>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted">Total XP</p>
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-1 text-4xl font-extrabold">3,240</p>
          <div className="mt-3">
            <Progress value={64} color="bg-primary" />
            <p className="mt-1 text-xs text-muted">640 XP to Level 7</p>
          </div>
        </Card>
      </div>

      {/* Weekly graph */}
      <Card className="mt-4">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold"><BarChart3 className="h-4 w-4 text-primary" /> Weekly activity</h3>
          <span className="text-sm text-muted">{week.reduce((a, b) => a + b, 0)} min this week</span>
        </div>
        <div className="flex items-end justify-between gap-2 sm:gap-4">
          {week.map((v, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <motion.div
                initial={{ height: 0 }} animate={{ height: `${(v / maxWeek) * 120}px` }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="w-full max-w-[40px] rounded-t-card bg-gradient-to-t from-primary to-primary-400"
              />
              <span className="text-xs text-muted">{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Continue learning */}
      <div className="mt-8">
        <h2 className="mb-4 text-xl font-bold">Continue learning</h2>
        {donePosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {donePosts.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
          </div>
        ) : (
          <Card className="text-center text-muted">
            <p>You haven't completed anything yet. Start a post to build your streak!</p>
            <Link to="/explore"><Button className="mt-3">Explore posts</Button></Link>
          </Card>
        )}
      </div>

      {/* Achievements + Leaderboard */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 flex items-center gap-2 font-semibold"><Award className="h-4 w-4 text-secondary" /> Achievements</h3>
          <div className="grid grid-cols-3 gap-3">
            {ACHIEVEMENTS.map((a) => (
              <div key={a.id} className="flex flex-col items-center rounded-card bg-surface p-3 text-center">
                <span className="text-3xl">{a.icon}</span>
                <p className="mt-1 text-xs font-semibold">{a.label}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-semibold"><Trophy className="h-4 w-4 text-secondary" /> Leaderboard</h3>
            <div className="flex gap-1 rounded-full bg-surface p-0.5 text-xs">
              {(["friends", "all"] as const).map((m) => (
                <button key={m} onClick={() => setLbMode(m)} className={cn("rounded-full px-3 py-1 font-medium capitalize", lbMode === m ? "bg-primary text-white" : "text-muted")}>{m}</button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {lb.map((l) => (
              <div key={l.id} className={cn("flex items-center gap-3 rounded-btn p-2", l.id === "me" && "bg-primary/5")}>
                <span className={cn("grid h-7 w-7 place-items-center rounded-full text-sm font-bold", l.rank === 1 ? "bg-secondary text-black" : l.rank === 2 ? "bg-surface-2" : l.rank === 3 ? "bg-primary/20 text-primary" : "bg-surface-2 text-muted")}>{l.rank}</span>
                <Avatar src={l.avatar} size={32} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{l.name}{l.id === "me" && " (you)"}</p>
                  <p className="text-xs text-muted flex items-center gap-1"><Flame className="h-3 w-3 text-secondary" /> {l.streak} day streak</p>
                </div>
                <span className="text-sm font-semibold">{formatNumber(l.xp)} XP</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ============================== EDITOR (MULTI-MEDIA & MATERIALS HUB) ============================== */
interface UploadedMediaItem {
  id: string;
  category: "video" | "image" | "pdf" | "audio";
  source: "device" | "youtube" | "etsy" | "link";
  url: string;
  name: string;
  size?: string;
  thumbnail?: string;
}

const STEPS = ["1. Basic Info", "2. Multi-Media & Materials (0-10)", "3. Interactive Quiz (AI)", "4. Preview & Publish"];

function Editor() {
  const { isAuthed, toast } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = React.useState(0);
  const [saved, setSaved] = React.useState(true);
  
  // Basic info form
  const [form, setForm] = React.useState({
    title: "", category: "Technology", difficulty: "beginner", description: "", tags: "python, tutorial, beginner",
    quizMode: "ai" as "ai" | "manual",
  });
  
  // Multi-Media lists (0 to 10 each)
  const [activeMediaTab, setActiveMediaTab] = React.useState<"video" | "pdf" | "image" | "audio" | "article">("video");
  const [videos, setVideos] = React.useState<UploadedMediaItem[]>([
    {
      id: "v-def-1",
      category: "video",
      source: "youtube",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      name: "Introductory Video Lesson (YouTube Embed)",
      size: "Stream HD",
      thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    }
  ]);
  const [images, setImages] = React.useState<UploadedMediaItem[]>([
    {
      id: "i-def-1",
      category: "image",
      source: "device",
      url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
      name: "lesson-architecture-diagram.png",
      size: "1.4 MB",
      thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    }
  ]);
  const [pdfs, setPdfs] = React.useState<UploadedMediaItem[]>([
    {
      id: "p-def-1",
      category: "pdf",
      source: "etsy",
      url: "https://www.etsy.com/shop/example-printable-guide",
      name: "Complete Printable Cheat Sheet & Study Guide (Etsy)",
      size: "Etsy Printable",
    }
  ]);
  const [audios, setAudios] = React.useState<UploadedMediaItem[]>([]);
  const [article, setArticle] = React.useState("## Welcome to this topic\nHere you can write your detailed lesson notes, explanations, code snippets, or diagrams.\n\n### Why this approach works\n- Visual learning through video & photos\n- Reference sheets via Etsy / PDF downloads\n- Interactive quiz for retention");

  // Input states for external linking
  const [youtubeInput, setYoutubeInput] = React.useState("");
  const [etsyInput, setEtsyInput] = React.useState("");
  const [etsyNameInput, setEtsyNameInput] = React.useState("");
  const [linkInput, setLinkInput] = React.useState("");
  const [linkNameInput, setLinkNameInput] = React.useState("");
  const [uploading, setUploading] = React.useState(false);

  const [coauthors, setCoauthors] = React.useState<string[]>([]);
  const [coInput, setCoInput] = React.useState("");

  React.useEffect(() => {
    const t = setInterval(() => { setSaved(true); }, 30000);
    return () => clearInterval(t);
  }, []);

  if (!isAuthed) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <Plus className="mx-auto mb-4 h-12 w-12 text-primary" />
        <h1 className="text-2xl font-bold">Create a knowledge post</h1>
        <p className="mt-2 text-muted">Share one topic, completely covered. Log in to start.</p>
        <Link to="/login" className="mt-6 inline-block"><Button>Log in</Button></Link>
      </div>
    );
  }

  const update = (k: keyof typeof form, v: any) => { setForm((f) => ({ ...f, [k]: v })); setSaved(false); };
  const addCo = () => { if (coInput && !coauthors.includes(coInput)) { setCoauthors((c) => [...c, coInput]); setCoInput(""); } };

  const totalItems = videos.length + images.length + pdfs.length + audios.length + (article.trim() ? 1 : 0);

  // Helper: Remove media item
  const removeItem = (cat: string, id: string) => {
    if (cat === "video") setVideos((list) => list.filter((x) => x.id !== id));
    if (cat === "image") setImages((list) => list.filter((x) => x.id !== id));
    if (cat === "pdf") setPdfs((list) => list.filter((x) => x.id !== id));
    if (cat === "audio") setAudios((list) => list.filter((x) => x.id !== id));
    toast("Item removed from post", "info");
  };

  // Helper: Device file upload simulation
  const handleDeviceUpload = (e: React.ChangeEvent<HTMLInputElement>, cat: "video" | "image" | "pdf" | "audio") => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Enforce 0-10 limit
    const currentList = cat === "video" ? videos : cat === "image" ? images : cat === "pdf" ? pdfs : audios;
    if (currentList.length >= 10) {
      toast("Maximum 10 items allowed for this category!", "error");
      return;
    }

    setUploading(true);
    toast("Uploading file to Cloudflare R2 Edge Storage... ⚡", "info");
    
    setTimeout(() => {
      const objUrl = URL.createObjectURL(file);
      const sizeStr = (file.size / (1024 * 1024)).toFixed(1) + " MB";
      const newItem: UploadedMediaItem = {
        id: `${cat}-${Date.now()}`,
        category: cat,
        source: "device",
        url: objUrl,
        name: file.name,
        size: sizeStr,
        thumbnail: cat === "image" ? objUrl : undefined,
      };

      if (cat === "video") setVideos((list) => [...list, newItem]);
      if (cat === "image") setImages((list) => [...list, newItem]);
      if (cat === "pdf") setPdfs((list) => [...list, newItem]);
      if (cat === "audio") setAudios((list) => [...list, newItem]);

      setUploading(false);
      setSaved(false);
      toast(`Successfully added: ${file.name} 🎉`, "success");
    }, 800);
  };

  // Helper: Add YouTube link
  const handleAddYoutube = () => {
    if (!youtubeInput.trim()) {
      toast("Please enter a valid YouTube or video URL", "error");
      return;
    }
    if (videos.length >= 10) {
      toast("Maximum 10 videos allowed!", "error");
      return;
    }

    // Attempt to extract video ID for thumbnail
    let thumb = "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80";
    const ytMatch = youtubeInput.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (ytMatch && ytMatch[1]) {
      thumb = `https://img.youtube.com/vi/${ytMatch[1]}/maxresdefault.jpg`;
    }

    const newItem: UploadedMediaItem = {
      id: `v-yt-${Date.now()}`,
      category: "video",
      source: "youtube",
      url: youtubeInput.trim(),
      name: `YouTube Video: ${youtubeInput.slice(0, 32)}...`,
      size: "YouTube HD",
      thumbnail: thumb,
    };
    setVideos((list) => [...list, newItem]);
    setYoutubeInput("");
    setSaved(false);
    toast("YouTube video linked and thumbnail generated! 📺", "success");
  };

  // Helper: Add Etsy or external doc link
  const handleAddEtsy = () => {
    if (!etsyInput.trim()) {
      toast("Please enter an Etsy shop link, Google Drive, or document URL", "error");
      return;
    }
    if (pdfs.length >= 10) {
      toast("Maximum 10 documents/resources allowed!", "error");
      return;
    }

    const sourceName = etsyInput.toLowerCase().includes("etsy.com") ? "etsy" : "link";
    const newItem: UploadedMediaItem = {
      id: `p-doc-${Date.now()}`,
      category: "pdf",
      source: sourceName,
      url: etsyInput.trim(),
      name: etsyNameInput.trim() || (sourceName === "etsy" ? "Etsy Printable Study Sheet / Template" : "External PDF / Study Guide Link"),
      size: sourceName === "etsy" ? "Etsy Shop Link" : "Web Guide",
    };
    setPdfs((list) => [...list, newItem]);
    setEtsyInput("");
    setEtsyNameInput("");
    setSaved(false);
    toast("Document / Etsy study resource added! 📚", "success");
  };

  // Helper: Add direct web link (image/audio)
  const handleAddDirectLink = (cat: "image" | "audio" | "video") => {
    if (!linkInput.trim()) {
      toast("Please enter a direct web URL", "error");
      return;
    }
    const currentList = cat === "video" ? videos : cat === "image" ? images : audios;
    if (currentList.length >= 10) {
      toast("Maximum 10 items allowed for this section!", "error");
      return;
    }

    const newItem: UploadedMediaItem = {
      id: `${cat}-web-${Date.now()}`,
      category: cat,
      source: "link",
      url: linkInput.trim(),
      name: linkNameInput.trim() || `Linked ${cat.toUpperCase()}: ${linkInput.slice(0, 28)}...`,
      size: "Web Stream",
      thumbnail: cat === "image" ? linkInput.trim() : undefined,
    };

    if (cat === "video") setVideos((l) => [...l, newItem]);
    if (cat === "image") setImages((l) => [...l, newItem]);
    if (cat === "audio") setAudios((l) => [...l, newItem]);
    
    setLinkInput("");
    setLinkNameInput("");
    setSaved(false);
    toast(`Web ${cat} link connected successfully! ✨`, "success");
  };

  const handlePublish = () => {
    if (totalItems === 0) {
      toast("⚠️ Please add at least 1 item (a video, photo, PDF/Etsy doc, audio, or text note) to publish!", "error");
      return;
    }
    toast("🎉 Post published to the global knowledge grid!", "success");
    navigate("/dashboard");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Creator Multi-Media Studio</h1>
          <p className="text-xs text-muted">Upload 0-10 items per category. Publish with just 1 item or rich combinations!</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">
          <Save className="h-3.5 w-3.5" /> {saved ? "Draft saved" : "Saving…"}
        </span>
      </div>

      {/* Stepper */}
      <div className="mb-6 flex overflow-x-auto no-scrollbar border-b border-border pb-2">
        {STEPS.map((s, i) => (
          <button key={s} onClick={() => setStep(i)} className="flex shrink-0 items-center gap-2 px-3 py-2">
            <span className={cn("grid h-7 w-7 place-items-center rounded-full text-xs font-bold transition-transform", step >= i ? "bg-primary text-white scale-105 shadow-sm" : "bg-surface-2 text-muted")}>{i + 1}</span>
            <span className={cn("whitespace-nowrap text-sm font-semibold", step === i ? "text-foreground" : "text-muted")}>{s}</span>
            {i < STEPS.length - 1 && <ChevronRight className="h-4 w-4 text-border" />}
          </button>
        ))}
      </div>

      <Card className="p-6 sm:p-8">
        {/* Step 1: Basic info */}
        {step === 0 && (
          <div className="space-y-5">
            <div className="border-b border-border pb-3">
              <h2 className="text-lg font-bold">Step 1: Topic Overview & Metadata</h2>
              <p className="text-xs text-muted">Define the fundamental topic of your learning experience.</p>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Post Title *</label>
              <input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Python for Absolute Beginners: Write Your First Script" className="input text-base font-semibold" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Category</label>
                <Select value={form.category} onChange={(e) => update("category", e.target.value)}>
                  {["Technology", "Science", "Education", "Career", "Health", "Fitness", "Design", "History", "Finance"].map((c) => <option key={c}>{c}</option>)}
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Difficulty Level</label>
                <Select value={form.difficulty} onChange={(e) => update("difficulty", e.target.value)}>
                  {["beginner", "intermediate", "advanced"].map((d) => <option key={d} className="capitalize">{d}</option>)}
                </Select>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Learning Outcome & Description *</label>
              <textarea value={form.description} onChange={(e) => update("description", e.target.value)} maxLength={500} className="input min-h-[90px] resize-y" placeholder="A concise 1-2 sentence overview of what learners will understand after completing this post." />
              <p className="mt-1 text-right text-xs text-muted font-mono">{form.description.length}/500 chars</p>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Expertise Tags (comma separated)</label>
              <input value={form.tags} onChange={(e) => update("tags", e.target.value)} placeholder="python, beginner, programming, automation" className="input font-mono text-sm" />
            </div>
          </div>
        )}

        {/* Step 2: Multi-Media & Materials (0-10) */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="rounded-card bg-primary/10 border border-primary/30 p-4 text-xs sm:text-sm text-foreground space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-primary">
                <Sparkles className="h-4 w-4 shrink-0" /> Total Freedom Publishing (0 to 10 Items per Category)
              </p>
              <p className="text-muted leading-relaxed">
                You can publish your post with <strong className="text-foreground">just 1 item</strong> (e.g. only 1 photo, or only 1 video, or only 1 Etsy PDF), OR combine multiple videos, Etsy study guides, photos, and audio all together! Total media items added: <strong className="text-primary font-mono font-bold text-base">{totalItems}</strong>.
              </p>
            </div>

            {/* Sub-tab pills */}
            <div className="flex flex-wrap gap-1.5 border-b border-border pb-3">
              {[
                { id: "video", label: `Videos (${videos.length}/10)`, icon: <PlayCircle className="h-4 w-4 text-primary" /> },
                { id: "pdf", label: `PDFs & Etsy (${pdfs.length}/10)`, icon: <FileDown className="h-4 w-4 text-success" /> },
                { id: "image", label: `Photos (${images.length}/10)`, icon: <ImageIcon className="h-4 w-4 text-secondary" /> },
                { id: "audio", label: `Audio (${audios.length}/10)`, icon: <Headphones className="h-4 w-4 text-primary" /> },
                { id: "article", label: `Article / Note (${article.trim() ? 1 : 0})`, icon: <FileText className="h-4 w-4 text-muted" /> },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveMediaTab(t.id as any)}
                  className={cn("flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all", activeMediaTab === t.id ? "bg-primary text-white shadow-md scale-105" : "bg-surface text-muted hover:text-foreground")}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </div>

            {/* TAB 1: VIDEOS (Device Upload or YouTube) */}
            {activeMediaTab === "video" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Device Video Upload */}
                  <div className="rounded-card border-2 border-dashed border-primary/40 bg-surface/40 p-5 text-center space-y-3 relative hover:border-primary transition-colors">
                    <Upload className="mx-auto h-8 w-8 text-primary animate-bounce" />
                    <div>
                      <p className="font-bold text-sm">Upload Video from Device</p>
                      <p className="text-xs text-muted mt-0.5">MP4, MOV, WebM (up to 2 GB via Cloudflare R2)</p>
                    </div>
                    <label className="btn bg-primary text-white text-xs px-4 py-2 rounded-btn cursor-pointer inline-block shadow-sm">
                      {uploading ? "Uploading..." : "Select Device Video"}
                      <input type="file" accept="video/*" className="hidden" onChange={(e) => handleDeviceUpload(e, "video")} disabled={uploading || videos.length >= 10} />
                    </label>
                  </div>

                  {/* YouTube Embed Link */}
                  <div className="rounded-card border border-border bg-surface/30 p-5 space-y-3 flex flex-col justify-between">
                    <div>
                      <p className="font-bold text-sm flex items-center gap-1.5">
                        <Video className="h-4 w-4 text-danger" /> Link YouTube Video / Stream
                      </p>
                      <p className="text-xs text-muted mt-0.5">Paste any YouTube URL or Vimeo link</p>
                    </div>
                    <div className="space-y-2">
                      <input value={youtubeInput} onChange={(e) => setYoutubeInput(e.target.value)} placeholder="https://youtube.com/watch?v=..." className="input text-xs font-mono w-full" />
                      <Button onClick={handleAddYoutube} disabled={videos.length >= 10} size="sm" className="w-full">
                        <LinkIcon className="h-3.5 w-3.5" /> Embed YouTube Video
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Added Videos List */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-muted uppercase tracking-wider">
                    <span>Added Videos ({videos.length} of 10 max)</span>
                    {videos.length >= 10 && <Badge variant="danger">Limit Reached</Badge>}
                  </div>
                  {videos.length === 0 ? (
                    <p className="text-xs text-muted italic p-4 rounded-btn border border-dashed text-center">No videos added yet. You can upload from your phone/computer or paste a YouTube link above.</p>
                  ) : (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {videos.map((v) => (
                        <div key={v.id} className="flex items-center gap-3 rounded-card border border-border bg-card p-3 shadow-sm">
                          {v.thumbnail && <img src={v.thumbnail} alt="" className="h-12 w-16 rounded object-cover shrink-0 bg-surface-2" />}
                          <div className="min-w-0 flex-1 text-xs">
                            <p className="font-bold truncate" title={v.name}>{v.name}</p>
                            <p className="text-[10px] text-muted flex items-center gap-1 mt-0.5">
                              <Badge variant={v.source === "youtube" ? "danger" : "primary"} className="text-[9px] px-1.5 py-0 uppercase">{v.source}</Badge>
                              <span>{v.size}</span>
                            </p>
                          </div>
                          <button onClick={() => removeItem("video", v.id)} className="p-1.5 text-muted hover:text-danger rounded hover:bg-danger/10 transition-colors" title="Delete video">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: PDFs & ETSY DOCS */}
            {activeMediaTab === "pdf" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Device PDF Upload */}
                  <div className="rounded-card border-2 border-dashed border-success/40 bg-surface/40 p-5 text-center space-y-3 relative hover:border-success transition-colors">
                    <Upload className="mx-auto h-8 w-8 text-success animate-bounce" />
                    <div>
                      <p className="font-bold text-sm">Upload PDF / Study Guide from Device</p>
                      <p className="text-xs text-muted mt-0.5">PDF, DOCX, ZIP, XLSX (up to 100 MB)</p>
                    </div>
                    <label className="btn bg-success text-white text-xs px-4 py-2 rounded-btn cursor-pointer inline-block shadow-sm">
                      {uploading ? "Uploading..." : "Select Device Document"}
                      <input type="file" accept=".pdf,.doc,.docx,.zip,.xlsx" className="hidden" onChange={(e) => handleDeviceUpload(e, "pdf")} disabled={uploading || pdfs.length >= 10} />
                    </label>
                  </div>

                  {/* Etsy / Drive Link */}
                  <div className="rounded-card border border-border bg-surface/30 p-5 space-y-3 flex flex-col justify-between">
                    <div>
                      <p className="font-bold text-sm flex items-center gap-1.5">
                        <ExternalLink className="h-4 w-4 text-secondary" /> Link Etsy Shop or Google Drive
                      </p>
                      <p className="text-xs text-muted mt-0.5">Connect Etsy printable study sheets, Drive guides, or Canva links</p>
                    </div>
                    <div className="space-y-2">
                      <input value={etsyNameInput} onChange={(e) => setEtsyNameInput(e.target.value)} placeholder="Resource title (e.g. Etsy Printable Physics Cheat Sheet)" className="input text-xs w-full" />
                      <input value={etsyInput} onChange={(e) => setEtsyInput(e.target.value)} placeholder="https://www.etsy.com/shop/... or Drive link" className="input text-xs font-mono w-full" />
                      <Button onClick={handleAddEtsy} disabled={pdfs.length >= 10} size="sm" variant="secondary" className="w-full">
                        <LinkIcon className="h-3.5 w-3.5" /> Attach Etsy / Doc Link
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Added PDFs List */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-muted uppercase tracking-wider">
                    <span>Attached Study Guides & PDFs ({pdfs.length} of 10 max)</span>
                    {pdfs.length >= 10 && <Badge variant="danger">Limit Reached</Badge>}
                  </div>
                  {pdfs.length === 0 ? (
                    <p className="text-xs text-muted italic p-4 rounded-btn border border-dashed text-center">No PDFs or Etsy links added yet. Upload from device or link an Etsy/Drive resource above.</p>
                  ) : (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {pdfs.map((p) => (
                        <div key={p.id} className="flex items-center gap-3 rounded-card border border-border bg-card p-3 shadow-sm">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-success/10 text-success font-bold text-xs uppercase">
                            {p.source === "etsy" ? "ETSY" : "PDF"}
                          </span>
                          <div className="min-w-0 flex-1 text-xs">
                            <p className="font-bold truncate" title={p.name}>{p.name}</p>
                            <p className="text-[10px] text-muted flex items-center gap-1 mt-0.5">
                              <Badge variant={p.source === "etsy" ? "secondary" : "outline"} className="text-[9px] px-1.5 py-0 uppercase">{p.source}</Badge>
                              <span className="truncate max-w-[140px] font-mono">{p.url}</span>
                            </p>
                          </div>
                          <button onClick={() => removeItem("pdf", p.id)} className="p-1.5 text-muted hover:text-danger rounded hover:bg-danger/10 transition-colors" title="Delete document">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: PHOTOS & DIAGRAMS */}
            {activeMediaTab === "image" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Device Image Upload */}
                  <div className="rounded-card border-2 border-dashed border-secondary/50 bg-surface/40 p-5 text-center space-y-3 relative hover:border-secondary transition-colors">
                    <Upload className="mx-auto h-8 w-8 text-secondary animate-bounce" />
                    <div>
                      <p className="font-bold text-sm">Upload Photo / Diagram from Device</p>
                      <p className="text-xs text-muted mt-0.5">JPG, PNG, WEBP, SVG (up to 20 MB each)</p>
                    </div>
                    <label className="btn bg-secondary text-black font-bold text-xs px-4 py-2 rounded-btn cursor-pointer inline-block shadow-sm">
                      {uploading ? "Uploading..." : "Select Device Photo"}
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleDeviceUpload(e, "image")} disabled={uploading || images.length >= 10} />
                    </label>
                  </div>

                  {/* Web URL Link */}
                  <div className="rounded-card border border-border bg-surface/30 p-5 space-y-3 flex flex-col justify-between">
                    <div>
                      <p className="font-bold text-sm flex items-center gap-1.5">
                        <ImageIcon className="h-4 w-4 text-primary" /> Link Web Image or Unsplash URL
                      </p>
                      <p className="text-xs text-muted mt-0.5">Paste a direct image URL from anywhere</p>
                    </div>
                    <div className="space-y-2">
                      <input value={linkNameInput} onChange={(e) => setLinkNameInput(e.target.value)} placeholder="Image caption (e.g. Brain Hippocampus Structure)" className="input text-xs w-full" />
                      <input value={linkInput} onChange={(e) => setLinkInput(e.target.value)} placeholder="https://images.unsplash.com/..." className="input text-xs font-mono w-full" />
                      <Button onClick={() => handleAddDirectLink("image")} disabled={images.length >= 10} size="sm" variant="outline" className="w-full">
                        <LinkIcon className="h-3.5 w-3.5" /> Connect Image URL
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Added Photos List */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-muted uppercase tracking-wider">
                    <span>Attached Photos & Diagrams ({images.length} of 10 max)</span>
                    {images.length >= 10 && <Badge variant="danger">Limit Reached</Badge>}
                  </div>
                  {images.length === 0 ? (
                    <p className="text-xs text-muted italic p-4 rounded-btn border border-dashed text-center">No images added yet. Upload from device or paste an image link above.</p>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-3">
                      {images.map((img) => (
                        <div key={img.id} className="relative group rounded-card border border-border overflow-hidden bg-card shadow-sm aspect-video flex items-center justify-center">
                          <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2 text-white text-[11px]">
                            <p className="truncate font-semibold">{img.name}</p>
                            <div className="flex justify-between items-center">
                              <Badge variant="primary" className="text-[9px] px-1 py-0 uppercase">{img.source}</Badge>
                              <button onClick={() => removeItem("image", img.id)} className="p-1 bg-danger/80 rounded hover:bg-danger text-white">
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: AUDIO NARRATION */}
            {activeMediaTab === "audio" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-card border-2 border-dashed border-primary/40 bg-surface/40 p-5 text-center space-y-3 relative hover:border-primary transition-colors">
                    <Upload className="mx-auto h-8 w-8 text-primary animate-bounce" />
                    <div>
                      <p className="font-bold text-sm">Upload Audio Narration / Podcast from Device</p>
                      <p className="text-xs text-muted mt-0.5">MP3, WAV, M4A, OGG (up to 100 MB)</p>
                    </div>
                    <label className="btn bg-primary text-white text-xs px-4 py-2 rounded-btn cursor-pointer inline-block shadow-sm">
                      {uploading ? "Uploading..." : "Select Device Audio"}
                      <input type="file" accept="audio/*" className="hidden" onChange={(e) => handleDeviceUpload(e, "audio")} disabled={uploading || audios.length >= 10} />
                    </label>
                  </div>

                  <div className="rounded-card border border-border bg-surface/30 p-5 space-y-3 flex flex-col justify-between">
                    <div>
                      <p className="font-bold text-sm flex items-center gap-1.5">
                        <Headphones className="h-4 w-4 text-primary" /> Link External Audio Stream / Podcast URL
                      </p>
                      <p className="text-xs text-muted mt-0.5">Paste a SoundCloud or direct MP3 audio link</p>
                    </div>
                    <div className="space-y-2">
                      <input value={linkNameInput} onChange={(e) => setLinkNameInput(e.target.value)} placeholder="Audio track title (e.g. 10-Minute Morning Focus Audio)" className="input text-xs w-full" />
                      <input value={linkInput} onChange={(e) => setLinkInput(e.target.value)} placeholder="https://example.com/podcast-track.mp3" className="input text-xs font-mono w-full" />
                      <Button onClick={() => handleAddDirectLink("audio")} disabled={audios.length >= 10} size="sm" variant="outline" className="w-full">
                        <LinkIcon className="h-3.5 w-3.5" /> Connect Audio Link
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-muted uppercase tracking-wider">
                    <span>Attached Audio Tracks ({audios.length} of 10 max)</span>
                    {audios.length >= 10 && <Badge variant="danger">Limit Reached</Badge>}
                  </div>
                  {audios.length === 0 ? (
                    <p className="text-xs text-muted italic p-4 rounded-btn border border-dashed text-center">No audio added yet. Great for learners who prefer listening while commuting!</p>
                  ) : (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {audios.map((a) => (
                        <div key={a.id} className="flex items-center gap-3 rounded-card border border-border bg-card p-3 shadow-sm">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-primary/10 text-primary font-bold">
                            <Headphones className="h-5 w-5" />
                          </span>
                          <div className="min-w-0 flex-1 text-xs">
                            <p className="font-bold truncate" title={a.name}>{a.name}</p>
                            <p className="text-[10px] text-muted flex items-center gap-1 mt-0.5">
                              <Badge variant="outline" className="text-[9px] px-1.5 py-0 uppercase">{a.source}</Badge>
                              <span>{a.size}</span>
                            </p>
                          </div>
                          <button onClick={() => removeItem("audio", a.id)} className="p-1.5 text-muted hover:text-danger rounded hover:bg-danger/10 transition-colors" title="Delete audio">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 5: ARTICLE / TEXT NOTE */}
            {activeMediaTab === "article" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold flex items-center gap-1.5">
                    <FileText className="h-4 w-4 text-primary" /> Rich Markdown Article / Lesson Explanations
                  </label>
                  <span className="text-xs text-muted font-mono">{article.length} characters</span>
                </div>
                <p className="text-xs text-muted">You can write headers (`##`), bullet points, code blocks, or embed study tables here.</p>
                <textarea
                  value={article}
                  onChange={(e) => { setArticle(e.target.value); setSaved(false); }}
                  className="input min-h-[260px] font-mono text-sm leading-relaxed p-4 bg-card"
                  placeholder="## Section 1: Introduction&#10;Write your deep dive explanation here..."
                />
              </div>
            )}
          </div>
        )}

        {/* Step 3: Interactive Quiz (AI) */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="border-b border-border pb-3">
              <h2 className="text-lg font-bold">Step 3: Active Learning & Quiz</h2>
              <p className="text-xs text-muted">Every IGRAPH post reinforces retention through interactive testing.</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => update("quizMode", "ai")} className={cn("flex flex-1 items-center justify-center gap-2 rounded-btn border py-3 text-sm font-bold transition-all", form.quizMode === "ai" ? "border-primary bg-primary/10 text-primary shadow-sm" : "border-border hover:bg-surface")}>
                <Wand2 className="h-4 w-4" /> AI Generate 8 Quizzes (Recommended)
              </button>
              <button onClick={() => update("quizMode", "manual")} className={cn("flex flex-1 items-center justify-center gap-2 rounded-btn border py-3 text-sm font-bold transition-all", form.quizMode === "manual" ? "border-primary bg-primary/10 text-primary shadow-sm" : "border-border hover:bg-surface")}>
                <ListChecks className="h-4 w-4" /> Manual Question Creator
              </button>
            </div>
            {form.quizMode === "ai" ? (
              <div className="rounded-card bg-primary/5 border border-primary/20 p-6 text-center space-y-3">
                <Sparkles className="mx-auto h-10 w-10 text-primary animate-pulse" />
                <h3 className="font-extrabold text-base">Claude 3.5 Sonnet Instant Quiz Builder</h3>
                <p className="text-xs text-muted max-w-md mx-auto leading-relaxed">
                  Our AI scans your uploaded videos, Etsy printables, and markdown text to automatically draft 8 multiple-choice questions with answer explanations.
                </p>
                <div className="pt-2">
                  <Button onClick={() => toast("AI quiz generated! 8 multiple-choice questions drafted & ready 🎯", "success")}>
                    <Wand2 className="h-4 w-4" /> Generate Quiz Now
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 rounded-card border border-dashed p-6 text-center text-muted">
                <p className="text-sm font-semibold">Manual Question Builder</p>
                <p className="text-xs">Add custom multiple-choice, true/false, or fill-in-the-blank questions.</p>
                <Button variant="outline" size="sm" onClick={() => toast("Custom question row added!", "info")}><Plus className="h-4 w-4" /> Add New Question</Button>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Preview & Publish */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="border-b border-border pb-3">
              <h2 className="text-lg font-bold">Step 4: Final Verification & Publish</h2>
              <p className="text-xs text-muted">Review all your connected media and publish to our 2.4M learner network.</p>
            </div>

            {/* Post Summary Card */}
            <div className="rounded-card border-2 border-primary/30 bg-surface/40 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="primary" className="text-xs font-bold uppercase tracking-wider">{form.category}</Badge>
                <Badge variant="outline" className="capitalize text-xs font-semibold">{form.difficulty} Level</Badge>
              </div>
              <h3 className="text-xl font-extrabold leading-snug">{form.title || "Untitled Knowledge Post"}</h3>
              <p className="text-sm text-muted leading-relaxed">{form.description || "No description provided yet."}</p>
              
              {/* Media breakdown pills */}
              <div className="border-t border-border pt-3 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Included Learning Materials ({totalItems} total):</p>
                <div className="flex flex-wrap gap-2">
                  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", videos.length > 0 ? "bg-primary/15 text-primary" : "bg-surface-2 text-muted")}>
                    🎬 {videos.length} Video{videos.length !== 1 ? "s" : ""}
                  </span>
                  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", pdfs.length > 0 ? "bg-success/15 text-success" : "bg-surface-2 text-muted")}>
                    📄 {pdfs.length} PDF / Etsy Doc{pdfs.length !== 1 ? "s" : ""}
                  </span>
                  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", images.length > 0 ? "bg-secondary/15 text-secondary" : "bg-surface-2 text-muted")}>
                    🖼️ {images.length} Photo{images.length !== 1 ? "s" : ""}
                  </span>
                  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", audios.length > 0 ? "bg-primary/15 text-primary" : "bg-surface-2 text-muted")}>
                    🎧 {audios.length} Audio
                  </span>
                  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", article.trim() ? "bg-primary/15 text-primary" : "bg-surface-2 text-muted")}>
                    📝 {article.trim() ? "Rich Article Added" : "No Article"}
                  </span>
                </div>
              </div>

              {totalItems === 0 && (
                <div className="rounded bg-danger/10 border border-danger/30 p-3 text-xs text-danger flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>You currently have 0 items added. Please go back to Step 2 and add at least 1 video, photo, PDF/Etsy link, audio, or text note to publish.</span>
                </div>
              )}
            </div>

            {/* Co-author invite box */}
            <div className="rounded-card border border-border p-4 space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-muted">Invite Co-Authors / Peer Educators</label>
              <div className="flex gap-2">
                <input value={coInput} onChange={(e) => setCoInput(e.target.value)} placeholder="@username (e.g. @dr.neha)" className="input text-xs" />
                <Button variant="outline" size="sm" onClick={addCo}><Plus className="h-3.5 w-3.5" /> Invite</Button>
              </div>
              {coauthors.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {coauthors.map((c) => (
                    <span key={c} className="flex items-center gap-1 rounded-full bg-primary/10 text-primary px-3 py-0.5 text-xs font-semibold">
                      {c} <button onClick={() => setCoauthors((a) => a.filter((x) => x !== c))}><X className="h-3 w-3 hover:text-danger" /></button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
          <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>
              Next Step <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handlePublish} size="lg" className="px-8 font-extrabold shadow-lg shadow-primary/30">
              <CheckCircle2 className="h-5 w-5" /> Publish to Knowledge Grid
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

/* ============================== CREATOR DASHBOARD ============================== */
function CreatorDashboard() {
  const { isAuthed, user } = useStore();
  const myPosts: Post[] = POSTS.slice(0, 5);
  const revenue = 124500;
  const stats = [
    { label: "Views", value: "2.4M", icon: <Eye className="h-4 w-4 text-primary" />, delta: "+12%" },
    { label: "Completions", value: "1.1M", icon: <CheckCircle2 className="h-4 w-4 text-success" />, delta: "+8%" },
    { label: "Saves", value: "342K", icon: <Bookmark className="h-4 w-4 text-secondary" />, delta: "+15%" },
    { label: "Quiz pass", value: "76%", icon: <Trophy className="h-4 w-4 text-secondary" />, delta: "+3%" },
  ];
  const orders = [
    { id: "o1", who: "Priya Nair", what: "Pro Plan", amt: "₹299", status: "completed" },
    { id: "o2", who: "Arjun Rao", what: "Python Masterclass", amt: "₹1,499", status: "completed" },
    { id: "o3", who: "Meera Iyer", what: "Pro Plan", amt: "₹299", status: "refunded" },
  ];

  if (!isAuthed) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <Crown className="mx-auto mb-4 h-12 w-12 text-secondary" />
        <h1 className="text-2xl font-bold">Creator Studio</h1>
        <p className="mt-2 text-muted">Track revenue, audience and content. Log in to continue.</p>
        <Link to="/login" className="mt-6 inline-block"><Button>Log in</Button></Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Creator Studio</h1>
          <p className="text-sm text-muted">Welcome, {user!.displayName.split(" ")[0]}</p>
        </div>
        <Link to="/editor"><Button><Plus className="h-4 w-4" /> New post</Button></Link>
      </div>

      {/* Revenue + stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card className="relative overflow-hidden lg:col-span-1">
          <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-success/20 blur-2xl" />
          <p className="text-sm text-muted">This month</p>
          <p className="mt-1 text-3xl font-extrabold">₹{formatNumber(revenue)}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-success"><TrendingUp className="h-3 w-3" /> +18% vs last</p>
        </Card>
        {stats.map((s) => (
          <Card key={s.label}>
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted">{s.label}</p>
              {s.icon}
            </div>
            <p className="mt-1 text-2xl font-extrabold">{s.value}</p>
            <p className="text-xs text-success">{s.delta}</p>
          </Card>
        ))}
      </div>

      {/* AI tools */}
      <Card className="mt-4 flex flex-wrap items-center gap-3 bg-gradient-to-r from-primary/5 to-secondary/5">
        <Wand2 className="h-5 w-5 text-primary" />
        <div className="mr-auto">
          <p className="font-semibold">AI Creator Tools</p>
          <p className="text-sm text-muted">Let AI do the heavy lifting</p>
        </div>
        <Button variant="outline" size="sm"><Sparkles className="h-4 w-4" /> Generate quiz</Button>
        <Button variant="outline" size="sm"><Sparkles className="h-4 w-4" /> Summarize</Button>
        <Button variant="outline" size="sm"><Sparkles className="h-4 w-4" /> Flashcards</Button>
      </Card>

      {/* Posts list */}
      <div className="mt-6">
        <h2 className="mb-3 text-lg font-bold">Your posts</h2>
        <Card className="p-0">
          <div className="divide-y divide-border">
            {myPosts.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-3">
                <img src={p.thumbnailUrl} alt="" className="h-12 w-16 rounded-card object-cover" />
                <div className="min-w-0 flex-1">
                  <Link to={`/post/${p.slug}`} className="block truncate font-medium hover:text-primary">{p.title}</Link>
                  <p className="text-xs text-muted">{formatNumber(p.totalViews)} views · {formatNumber(p.totalCompletions)} completions</p>
                </div>
                <Badge variant={p.isTrending ? "secondary" : "outline"}>{p.isTrending ? "Trending" : "Live"}</Badge>
                <div className="flex gap-1">
                  <button className="grid h-8 w-8 place-items-center rounded-btn hover:bg-surface"><Pencil className="h-4 w-4" /></button>
                  <button className="grid h-8 w-8 place-items-center rounded-btn hover:bg-danger/10 hover:text-danger"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Orders + payouts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-3 flex items-center gap-2 font-semibold"><DollarSign className="h-4 w-4 text-success" /> Recent orders</h3>
          <div className="space-y-2">
            {orders.map((o) => (
              <div key={o.id} className="flex items-center gap-3 rounded-btn border border-border p-2.5">
                <div className="flex-1">
                  <p className="text-sm font-medium">{o.what}</p>
                  <p className="text-xs text-muted">{o.who}</p>
                </div>
                <span className="text-sm font-semibold">{o.amt}</span>
                <Badge variant={o.status === "completed" ? "success" : "danger"} className="capitalize">{o.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 flex items-center gap-2 font-semibold"><Download className="h-4 w-4 text-primary" /> Payout ledger</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-btn bg-surface p-3">
              <div><p className="text-sm font-medium">Nov 2024 payout</p><p className="text-xs text-muted">Net after 15% fee</p></div>
              <span className="font-semibold text-success">₹{formatNumber(Math.round(revenue * 0.85))}</span>
            </div>
            <p className="text-xs text-muted">Payouts are processed on the 1st of each month via Stripe/Razorpay to your linked bank account.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
