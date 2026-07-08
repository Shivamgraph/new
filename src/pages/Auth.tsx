import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Fingerprint,
  ArrowRight,
  Check,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { Button, Input } from "@/components/ui";
import { cn } from "@/utils/cn";

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
    <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1.8 1.7 2.6 1.2.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.6 18 4.9 18 4.9c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
  </svg>
);

type Mode = "login" | "register";

const INTERESTS = [
  "Python", "AI & ML", "Web Dev", "UPSC", "Fitness", "Neuroscience",
  "Design", "Finance", "Career", "History", "Nutrition", "Productivity",
];

const OAUTH = [
  { name: "Google", icon: "G", color: "border-border" },
  { name: "GitHub", icon: <GitHubIcon />, color: "border-border" },
];

export default function Auth() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [mode, setMode] = React.useState<Mode>("login");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [username, setUsername] = React.useState("");
  const [selected, setSelected] = React.useState<string[]>(["Python", "AI & ML"]);
  const [sent, setSent] = React.useState(false);

  const toggleInterest = (t: string) =>
    setSelected((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  const doLogin = () => {
    login();
    navigate("/dashboard");
  };
  const doRegister = () => {
    login(username || "you");
    navigate("/dashboard");
  };
  const magicLink = () => {
    setSent(true);
    setTimeout(() => { login(); navigate("/dashboard"); }, 900);
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl grid-cols-1 lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-primary p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />
        <Link to="/" className="relative flex items-center gap-2 text-xl font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-card bg-white/15">
            <svg width={18} height={18} viewBox="0 0 32 32" fill="none">
              <path d="M9 22V10l14 12V10" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="22" r="2.6" fill="#F59E0B" /><circle cx="23" cy="10" r="2.6" fill="#10B981" />
            </svg>
          </span>
          IGRAPH
        </Link>
        <div className="relative">
          <h2 className="text-3xl font-extrabold leading-tight">
            One post.<br />Complete understanding.
          </h2>
          <p className="mt-4 max-w-sm text-white/80">
            Join 2.4M learners getting video + article + quiz + discussion in a
            single, beautifully structured post.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {[
              { icon: <Zap className="h-4 w-4" />, t: "Learn at your pace with streaks & XP" },
              { icon: <ShieldCheck className="h-4 w-4" />, t: "Passkeys & 2FA keep your account safe" },
              { icon: <Sparkles className="h-4 w-4" />, t: "AI summaries, flashcards & quizzes" },
            ].map((f) => (
              <li key={f.t} className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-card bg-white/15">{f.icon}</span>
                {f.t}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-white/60">© {new Date().getFullYear()} IGRAPH Labs</p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col justify-center px-5 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-6 flex rounded-full bg-surface p-1">
            {(["login", "register"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={cn("relative flex-1 rounded-full py-2 text-sm font-semibold capitalize transition-colors", mode === m ? "text-white" : "text-muted")}
              >
                {mode === m && <motion.span layoutId="auth-tab" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{m}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              {mode === "login" ? (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Email</label>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Password</label>
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                  </div>
                  <Button className="w-full" onClick={doLogin}>Log in <ArrowRight className="h-4 w-4" /></Button>

                  <button onClick={magicLink} className="flex w-full items-center justify-center gap-2 rounded-btn border border-border py-2.5 text-sm font-medium hover:bg-surface">
                    <Mail className="h-4 w-4" /> {sent ? "Sending magic link…" : "Email me a magic link"}
                  </button>

                  <div className="flex items-center gap-3 py-1 text-xs text-muted">
                    <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {OAUTH.map((o) => (
                      <button key={o.name} onClick={doLogin} className={cn("flex items-center justify-center gap-2 rounded-btn border py-2.5 text-sm font-medium hover:bg-surface", o.color)}>
                        {typeof o.icon === "string" ? <span className="font-bold">{o.icon}</span> : o.icon} {o.name}
                      </button>
                    ))}
                  </div>
                  <button onClick={doLogin} className="flex w-full items-center justify-center gap-2 rounded-btn border border-border py-2.5 text-sm font-medium hover:bg-surface">
                    <Fingerprint className="h-4 w-4 text-primary" /> Continue with passkey
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Username</label>
                    <Input value={username} onChange={(e) => setUsername(e.target.value.replace(/\s/g, ""))} placeholder="e.g. curious_raj" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Email</label>
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Password</label>
                    <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">What do you want to learn? <span className="text-muted">(select all that apply)</span></label>
                    <div className="flex flex-wrap gap-2">
                      {INTERESTS.map((t) => (
                        <button key={t} type="button" onClick={() => toggleInterest(t)}
                          className={cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                            selected.includes(t) ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-surface")}>
                          {selected.includes(t) && <Check className="mr-1 inline h-3 w-3" />}{t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full" onClick={doRegister}>Create account <ArrowRight className="h-4 w-4" /></Button>
                  <p className="text-center text-xs text-muted">
                    By signing up you agree to our Terms & Privacy (DPDP compliant)
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="mt-6 text-center text-sm text-muted">
            {mode === "login" ? "New to IGRAPH? " : "Already have an account? "}
            <button onClick={() => setMode(mode === "login" ? "register" : "login")} className="font-semibold text-primary hover:underline">
              {mode === "login" ? "Create an account" : "Log in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
