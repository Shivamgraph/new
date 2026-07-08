import * as React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Building2, Users, Target, Mail, MapPin, Briefcase, Award, Sparkles,
  ArrowRight, Globe, Clock, Search, Send, Download,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button, Card, Input, Badge, Dialog } from "@/components/ui";
import { useStore } from "@/lib/store";

// ============================================================================
// Next.js App Router compatible metadata exports
// ============================================================================
export const aboutMetadata = {
  title: "About Us | IGRAPH",
  description: "We are building the future of knowledge-first social networking where one post equals one complete learning experience.",
};
export const contactMetadata = {
  title: "Contact Us | IGRAPH",
  description: "Get in touch with the IGRAPH team for support, partnerships, or inquiries. Our team is ready to help.",
};
export const careersMetadata = {
  title: "Careers | IGRAPH",
  description: "Join our mission to democratize learning. Explore remote-friendly roles in engineering, product, design, and creator growth.",
};
export const blogMetadata = {
  title: "IGRAPH Blog | Insights & Platform Updates",
  description: "Read the latest engineering deep dives, creator spotlights, and product updates from the IGRAPH team.",
};
export const pressMetadata = {
  title: "Press & Media Kit | IGRAPH",
  description: "Download official IGRAPH logos, brand assets, executive bios, and review recent media coverage.",
};

// ============================================================================
// 1. ABOUT PAGE (/about)
// ============================================================================
export function About() {
  const stats = [
    { label: "Active Learners", value: "2.4M+", desc: "Across 140+ countries learning daily" },
    { label: "Knowledge Posts", value: "12,000+", desc: "Complete multi-format learning experiences" },
    { label: "Verified Creators", value: "1,800+", desc: "Educators, scientists, engineers, and mentors" },
    { label: "Completion Rate", value: "68%", desc: "3x higher than traditional online courses" },
  ];

  const timeline = [
    { year: "2023", title: "The Idea", desc: "Frustrated by fragmented tutorials across YouTube, Medium, and PDFs, our founders envisioned a platform where one link contains everything needed to master a topic." },
    { year: "2024", title: "Public Launch", desc: "Launched IGRAPH with our core multi-tab post format. Reached 100,000 users in the first 60 days fueled by organic creator adoption." },
    { year: "2025", title: "AI & Monetization", desc: "Introduced Claude-powered AI quiz generation and direct creator monetization via Stripe and Razorpay subscriptions." },
    { year: "2026", title: "Global Knowledge Grid", desc: "Now serving over 2.4 million learners globally with semantic search and adaptive learning paths." },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        badge="Our Mission"
        title="We are building the knowledge grid"
        description={aboutMetadata.description}
        icon={<Building2 className="h-7 w-7" />}
        breadcrumbs={[{ label: "Company" }, { label: "About Us" }]}
      />

      {/* Hero Mission Section */}
      <div className="gradient-primary relative mb-16 overflow-hidden rounded-card p-8 text-white shadow-xl sm:p-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative max-w-3xl space-y-4">
          <Badge variant="outline" className="border-white/40 text-white">One Post = One Topic</Badge>
          <h2 className="text-3xl font-extrabold sm:text-4xl leading-tight">
            Why fragment knowledge across five tabs when it belongs in one?
          </h2>
          <p className="text-lg text-white/90 leading-relaxed">
            On traditional platforms, learning a single concept requires watching a video on YouTube, searching for code snippets on GitHub, reading an article on Medium, and taking notes in Notion. At IGRAPH, we unified these layers into a single, beautifully structured knowledge post.
          </p>
          <div className="pt-4 flex flex-wrap gap-3">
            <Link to="/explore">
              <Button variant="secondary" className="font-bold">Explore Knowledge Posts</Button>
            </Link>
            <Link to="/become-a-creator">
              <Button variant="outline" className="border-white text-white hover:bg-white/15">Become a Creator</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div className="mb-16">
        <h3 className="mb-6 text-2xl font-bold tracking-tight">Our Global Impact</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Card key={i} className="p-6 transition-all hover:-translate-y-1">
              <p className="text-3xl font-extrabold text-primary">{s.value}</p>
              <p className="mt-1 font-semibold text-foreground">{s.label}</p>
              <p className="mt-1 text-xs text-muted leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Our Values */}
      <div className="mb-16 grid gap-8 lg:grid-cols-3">
        {[
          { icon: <Target className="h-6 w-6 text-primary" />, title: "Depth over clickbait", desc: "We prioritize deep understanding and thorough explanations over algorithmic clickbait or superficial soundbites." },
          { icon: <Users className="h-6 w-6 text-secondary" />, title: "Creator-first economy", desc: "Educators and subject matter experts deserve direct compensation. We pass 85% of all subscription revenue directly to creators." },
          { icon: <Sparkles className="h-6 w-6 text-success" />, title: "Active learning by default", desc: "Passive consumption leads to rapid forgetting. Every post integrates quizzes, flashcards, and retrieval practice." },
        ].map((v, i) => (
          <Card key={i} className="p-6 space-y-3">
            <div className="grid h-12 w-12 place-items-center rounded-card bg-surface">{v.icon}</div>
            <h4 className="text-lg font-bold">{v.title}</h4>
            <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
          </Card>
        ))}
      </div>

      {/* Timeline */}
      <div className="mb-16">
        <h3 className="mb-8 text-2xl font-bold tracking-tight">Our Journey</h3>
        <div className="relative border-l-2 border-primary/30 pl-6 space-y-10 ml-3">
          {timeline.map((t, i) => (
            <div key={i} className="relative">
              <span className="absolute -left-[31px] top-1 grid h-4 w-4 place-items-center rounded-full bg-primary ring-4 ring-background" />
              <span className="inline-block rounded bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary mb-1">{t.year}</span>
              <h4 className="text-lg font-bold">{t.title}</h4>
              <p className="mt-1 text-sm text-muted max-w-2xl leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. CONTACT PAGE (/contact)
// ============================================================================
export function Contact() {
  const { toast } = useStore();
  const [form, setForm] = React.useState({ name: "", email: "", subject: "support", message: "" });
  const [sending, setSending] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast("Please fill out all required fields", "error");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast("Message sent successfully! Our team will respond within 24 hours.", "success");
      setForm({ name: "", email: "", subject: "support", message: "" });
    }, 1000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        badge="24/7 Support"
        title="We're here to help you grow"
        description={contactMetadata.description}
        icon={<Mail className="h-7 w-7" />}
        breadcrumbs={[{ label: "Company" }, { label: "Contact Us" }]}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
        {/* Contact Form */}
        <Card className="p-6 sm:p-8">
          <h3 className="text-xl font-bold mb-4">Send us a message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Your Name *</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Aravind Menon"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Email Address *</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">Inquiry Topic</label>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="input w-full"
              >
                <option value="support">Learner & Account Support</option>
                <option value="creator">Creator Studio & Monetization</option>
                <option value="enterprise">Team & Enterprise Workspaces</option>
                <option value="press">Press & Media Relations</option>
                <option value="other">General Feedback / Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">Message *</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                placeholder="How can we assist you today? Please include any relevant post URLs or account details."
                className="input w-full resize-y"
                required
              />
            </div>

            <Button type="submit" disabled={sending} className="w-full sm:w-auto px-8">
              <Send className="h-4 w-4" /> {sending ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </Card>

        {/* Office Locations & Direct Info */}
        <div className="space-y-6">
          <Card className="p-6 space-y-4 bg-surface/50">
            <h4 className="font-bold flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" /> India Headquarters
            </h4>
            <p className="text-sm text-muted leading-relaxed">
              IGRAPH Labs India Pvt. Ltd.<br />
              3rd Floor, Innovation Tower, 100 Feet Road<br />
              Indiranagar, Bengaluru, Karnataka 560038
            </p>
          </Card>

          <Card className="p-6 space-y-4 bg-surface/50">
            <h4 className="font-bold flex items-center gap-2">
              <Globe className="h-5 w-5 text-secondary" /> Global Office
            </h4>
            <p className="text-sm text-muted leading-relaxed">
              IGRAPH Inc.<br />
              548 Market Street, Suite 4200<br />
              San Francisco, CA 94104, USA
            </p>
          </Card>

          <Card className="p-6 space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-muted">Direct Channels</h4>
            <div className="space-y-2 text-sm">
              <p><strong className="text-foreground">Support:</strong> support@igraph.app</p>
              <p><strong className="text-foreground">Creators:</strong> creators@igraph.app</p>
              <p><strong className="text-foreground">Press:</strong> press@igraph.app</p>
              <p><strong className="text-foreground">Privacy DPO:</strong> dpo@igraph.app</p>
            </div>
            <div className="pt-2">
              <Link to="/privacy-policy" className="text-xs text-primary hover:underline flex items-center gap-1">
                View Privacy & Data Protection FAQs <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. CAREERS PAGE (/careers)
// ============================================================================
export function Careers() {
  const { toast } = useStore();
  const [dept, setDept] = React.useState("All");
  const [selectedJob, setSelectedJob] = React.useState<any | null>(null);

  const jobs = [
    { id: "j1", title: "Senior Full-Stack Engineer (React + Supabase)", dept: "Engineering", loc: "Bengaluru / Remote", type: "Full-time", exp: "4+ years" },
    { id: "j2", title: "Staff Search & AI Engineer (pgvector + Meilisearch)", dept: "Engineering", loc: "Remote", type: "Full-time", exp: "6+ years" },
    { id: "j3", title: "Creator Growth Lead (India & APAC)", dept: "Marketing", loc: "Bengaluru", type: "Full-time", exp: "3+ years" },
    { id: "j4", title: "Product Designer (Design Systems & Education UX)", dept: "Design", loc: "Remote", type: "Full-time", exp: "3+ years" },
    { id: "j5", title: "Content Quality Moderator (Science & Tech)", dept: "Product", loc: "Remote", type: "Full-time", exp: "2+ years" },
    { id: "j6", title: "DevOps & Cloudflare Platform Engineer", dept: "Engineering", loc: "Remote", type: "Full-time", exp: "5+ years" },
  ];

  const filtered = dept === "All" ? jobs : jobs.filter((j) => j.dept === dept);

  const handleApply = (title: string) => {
    toast(`Application started for ${title}. Please email resume to careers@igraph.app!`, "success");
    setSelectedJob(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        badge="We are hiring!"
        title="Build the future of learning with us"
        description={careersMetadata.description}
        icon={<Briefcase className="h-7 w-7" />}
        breadcrumbs={[{ label: "Company" }, { label: "Careers" }]}
      />

      {/* Culture Benefits */}
      <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: "🌍", title: "Remote-First", desc: "Work from anywhere in India or global time zones with flexible hours." },
          { icon: "📚", title: "₹1,00,000 Learning Budget", desc: "Annual stipend for courses, books, conferences, and equipment." },
          { icon: "🏥", title: "100% Health Coverage", desc: "Comprehensive medical insurance for you and your immediate family." },
          { icon: "🚀", title: "Generous Equity", desc: "Everyone owns a piece of the knowledge grid with early-stage stock options." },
        ].map((b, i) => (
          <Card key={i} className="p-5">
            <span className="text-3xl">{b.icon}</span>
            <h4 className="mt-3 font-bold">{b.title}</h4>
            <p className="mt-1 text-xs text-muted leading-relaxed">{b.desc}</p>
          </Card>
        ))}
      </div>

      {/* Open Roles Section */}
      <div className="mb-12">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-2xl font-bold tracking-tight">Open Positions ({filtered.length})</h3>
          <div className="flex flex-wrap gap-1.5">
            {["All", "Engineering", "Product", "Design", "Marketing"].map((d) => (
              <button
                key={d}
                onClick={() => setDept(d)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  dept === d ? "bg-primary text-white" : "bg-surface text-muted hover:text-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((j) => (
            <Card key={j.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 gap-4 hover:border-primary/40 transition-colors">
              <div>
                <Badge variant="primary" className="mb-2">{j.dept}</Badge>
                <h4 className="text-lg font-bold">{j.title}</h4>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {j.loc}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {j.type}</span>
                  <span className="flex items-center gap-1"><Award className="h-3.5 w-3.5" /> {j.exp}</span>
                </div>
              </div>
              <Button onClick={() => setSelectedJob(j)} className="sm:shrink-0">
                Apply Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      <Dialog open={!!selectedJob} onClose={() => setSelectedJob(null)} title={`Apply: ${selectedJob?.title}`}>
        <p className="text-sm text-muted mb-4">
          To ensure a fast and fair evaluation, please send your resume and GitHub / portfolio link directly to our hiring team.
        </p>
        <div className="space-y-3 bg-surface p-4 rounded-btn text-sm">
          <p><strong className="text-foreground">Email:</strong> careers@igraph.app</p>
          <p><strong className="text-foreground">Subject Line:</strong> Application - {selectedJob?.title}</p>
          <p><strong className="text-foreground">Include:</strong> Resume PDF, links to 2 projects or posts you are proud of.</p>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setSelectedJob(null)}>Cancel</Button>
          <Button onClick={() => handleApply(selectedJob?.title)}>Copy Email & Confirm</Button>
        </div>
      </Dialog>
    </div>
  );
}

// ============================================================================
// 4. BLOG PAGE (/blog)
// ============================================================================
export function Blog() {
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState("All");

  const posts = [
    { id: "b1", slug: "announcing-igraph-ai-quiz-studio", title: "How We Use Claude 3.5 Sonnet to Generate Quizzes from Video Transcripts", cat: "Engineering", date: "Nov 20, 2024", read: "6 min read", author: "Aravind Menon", avatar: "https://i.pravatar.cc/200?img=12", excerpt: "An architectural deep-dive into our Supabase Edge Functions pipeline that parses Whisper transcriptions and generates high-retention MCQs." },
    { id: "b2", slug: "creator-monetization-milestone-85-percent", title: "Why We Pay 85% of Subscription Revenue to Creators (And How It Scales)", cat: "Creator Economy", date: "Nov 14, 2024", read: "8 min read", author: "Vikram Singh", avatar: "https://i.pravatar.cc/200?img=60", excerpt: "Traditional ad-share models pay creators fractions of a cent per view. Here is why our knowledge-first subscription model results in 10x higher creator earnings." },
    { id: "b3", slug: "semantic-search-pgvector-meilisearch", title: "Building Sub-200ms Hybrid Search with Hosted Meilisearch and pgvector", cat: "Engineering", date: "Nov 02, 2024", read: "10 min read", author: "Raj Patel", avatar: "https://i.pravatar.cc/200?img=33", excerpt: "When exact keyword matching fails, semantic vector embeddings take over. How we index 12,000+ posts across title, markdown, and audio transcripts." },
    { id: "b4", slug: "spaced-repetition-algorithm-igraph", title: "The Neuroscience of Learning Streaks: How We Designed Our Retention Rail", cat: "Product", date: "Oct 25, 2024", read: "5 min read", author: "Dr. Neha Sharma", avatar: "https://i.pravatar.cc/200?img=45", excerpt: "Why 2 monthly streak freezes prevent learner burnout, and how our adaptive algorithm surfaces revision prompts at the exact moment of memory decay." },
  ];

  const filtered = posts
    .filter((p) => cat === "All" || p.cat === cat)
    .filter((p) => !q || p.title.toLowerCase().includes(q.toLowerCase()) || p.excerpt.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        badge="Platform Insights"
        title="IGRAPH Blog & Engineering Notes"
        description={blogMetadata.description}
        icon={<Sparkles className="h-7 w-7" />}
        breadcrumbs={[{ label: "Learn", to: "/explore" }, { label: "IGRAPH Blog" }]}
      />

      {/* Featured Banner */}
      <div className="mb-12 overflow-hidden rounded-card border border-border bg-gradient-to-br from-surface to-surface-2 p-6 sm:p-8">
        <Badge variant="primary" className="mb-3">Featured Read</Badge>
        <h2 className="text-2xl font-bold sm:text-3xl max-w-3xl leading-snug">
          {posts[0].title}
        </h2>
        <p className="mt-3 text-muted max-w-3xl leading-relaxed">{posts[0].excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <div className="flex items-center gap-3">
            <img src={posts[0].avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
            <div>
              <p className="text-sm font-semibold">{posts[0].author}</p>
              <p className="text-xs text-muted">{posts[0].date} · {posts[0].read}</p>
            </div>
          </div>
          <Button variant="secondary" onClick={() => alert(`Reading article: ${posts[0].title}`)}>
            Read Full Article <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {["All", "Engineering", "Creator Economy", "Product"].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                cat === c ? "bg-primary text-white" : "bg-surface text-muted hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search blog posts..."
            className="input pl-9 w-full text-sm"
          />
        </div>
      </div>

      {/* Blog Post Grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {filtered.map((p) => (
          <Card key={p.id} className="flex flex-col justify-between p-6 hover:border-primary/40 transition-all">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <Badge variant="outline">{p.cat}</Badge>
                <span className="text-xs text-muted">{p.read}</span>
              </div>
              <h3 className="text-xl font-bold leading-snug hover:text-primary cursor-pointer" onClick={() => alert(`Opening post: ${p.title}`)}>
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3">{p.excerpt}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <div className="flex items-center gap-2.5">
                <img src={p.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-semibold">{p.author}</p>
                  <p className="text-[11px] text-muted">{p.date}</p>
                </div>
              </div>
              <button
                onClick={() => alert(`Opening post: ${p.title}`)}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                Read <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 5. PRESS PAGE (/press)
// ============================================================================
export function Press() {
  const { toast } = useStore();

  const handleDownload = (asset: string) => {
    toast(`Downloading ${asset}... (Official ZIP bundle)`, "success");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        badge="Media Resources"
        title="Press & Brand Media Kit"
        description={pressMetadata.description}
        icon={<Globe className="h-7 w-7" />}
        breadcrumbs={[{ label: "Company" }, { label: "Press" }]}
      />

      {/* Brand Overview & Boilerplate */}
      <Card className="p-8 mb-12 bg-surface/40">
        <h3 className="text-xl font-bold mb-3">Official Boilerplate</h3>
        <p className="text-muted leading-relaxed mb-4">
          <strong className="text-foreground">About IGRAPH:</strong> Founded in 2023, IGRAPH is a knowledge-first social network designed to eliminate tutorial fragmentation. Unlike traditional platforms where videos, documentation, code repositories, and discussions live across disconnected sites, IGRAPH unifies video, rich markdown articles, embedded PDFs, audio narration, interactive quizzes, and threaded discussions into a single learning post. Backed by organic creator adoption across India, US, and APAC, IGRAPH currently serves over 2.4 million learners.
        </p>
        <div className="flex flex-wrap gap-4 text-xs font-medium text-muted">
          <span>📍 Founded: 2023</span>
          <span>👥 Team: 45+ employees (Remote & Bengaluru)</span>
          <span>💼 Type: Privately Held</span>
          <span>📧 Press Contact: press@igraph.app</span>
        </div>
      </Card>

      {/* Brand Assets & Colors */}
      <h3 className="text-2xl font-bold mb-6">Brand Assets & Color Palette</h3>
      <div className="grid gap-6 sm:grid-cols-3 mb-12">
        {[
          { name: "Primary Purple", hex: "#6C3CE1", desc: "Represents knowledge, wisdom, and deep focus", bg: "bg-[#6C3CE1] text-white" },
          { name: "Secondary Amber", hex: "#F59E0B", desc: "Used for streaks, trending tags, and highlights", bg: "bg-[#F59E0B] text-black" },
          { name: "Success Green", hex: "#10B981", desc: "Represents course completions and passing quizzes", bg: "bg-[#10B981] text-white" },
        ].map((c, i) => (
          <Card key={i} className="overflow-hidden p-0">
            <div className={`h-28 flex items-end p-4 font-mono font-bold ${c.bg}`}>
              {c.hex}
            </div>
            <div className="p-4">
              <h4 className="font-bold">{c.name}</h4>
              <p className="text-xs text-muted mt-1">{c.desc}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Downloadable Assets */}
      <h3 className="text-2xl font-bold mb-6">Download Logo Kits</h3>
      <div className="grid gap-6 sm:grid-cols-2 mb-12">
        <Card className="p-6 flex items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-lg">Vector Logo Pack (SVG + EPS)</h4>
            <p className="text-xs text-muted mt-1">Includes primary logo, monochrome icons, and app glyphs.</p>
          </div>
          <Button onClick={() => handleDownload("Vector_Logo_Pack.zip")} variant="outline" className="shrink-0">
            <Download className="h-4 w-4" /> Download ZIP
          </Button>
        </Card>

        <Card className="p-6 flex items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-lg">High-Res Brand Guidelines PDF</h4>
            <p className="text-xs text-muted mt-1">Full typography rules, spacing grid, and UI mockups.</p>
          </div>
          <Button onClick={() => handleDownload("IGRAPH_Brand_Guidelines_2026.pdf")} variant="outline" className="shrink-0">
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </Card>
      </div>

      {/* Media Inquiries CTA */}
      <div className="rounded-card border border-border bg-surface p-8 text-center">
        <h3 className="text-xl font-bold">Writing a story or conducting an interview?</h3>
        <p className="mt-2 text-sm text-muted max-w-xl mx-auto">
          Our founders and creator relations team are available for press interviews, podcasts, and industry commentary.
        </p>
        <div className="mt-6">
          <Link to="/contact">
            <Button className="px-8">Contact Press Team</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Default routing dispatcher for clean SPA route integration
// ============================================================================
export default function CompanyPages() {
  const { pathname } = useLocation();
  if (pathname === "/about") return <About />;
  if (pathname === "/contact") return <Contact />;
  if (pathname === "/careers") return <Careers />;
  if (pathname === "/blog" || pathname.startsWith("/blog")) return <Blog />;
  if (pathname === "/press") return <Press />;
  return null;
}
