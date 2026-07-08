import * as React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Crown, DollarSign, Sparkles, TrendingUp, Video, CheckCircle2,
  ArrowRight, Share2, Copy, Check, Users, Calculator, Zap, ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button, Card, Input, Badge } from "@/components/ui";
import { useStore } from "@/lib/store";
import { formatNumber } from "@/lib/data";

// ============================================================================
// Next.js App Router compatible metadata exports
// ============================================================================
export const becomeCreatorMetadata = {
  title: "Become a Creator | Teach on IGRAPH",
  description: "Share your expertise, publish complete learning experiences, and earn 85% of subscription revenue on the knowledge grid.",
};
export const earnMoneyMetadata = {
  title: "Earn Money on IGRAPH | Monetization & Payouts",
  description: "Explore multiple revenue streams: Pro subscriptions, paid digital courses, partner funds, and recurring affiliate payouts.",
};
export const affiliateMetadata = {
  title: "Affiliate Program | Earn 30% Recurring Commission",
  description: "Partner with IGRAPH and earn 30% recurring monthly commission for every Pro or Enterprise learner you refer.",
};

// ============================================================================
// 1. BECOME A CREATOR (/become-a-creator)
// ============================================================================
export function BecomeACreator() {
  const steps = [
    { num: "01", title: "Create Your Profile", desc: "Sign up, select your expertise tags (e.g. Python, UPSC, Neuroscience), and apply for verified educator badge." },
    { num: "02", title: "Build Your First Post", desc: "Use our progressive 6-step editor. Upload your video to Cloudflare R2, write your markdown article, and attach study PDFs." },
    { num: "03", title: "Let AI Generate Your Quizzes", desc: "Tap 'Generate Quiz with AI' to instantly draft 8 multiple-choice questions from your audio/video transcript." },
    { num: "04", title: "Publish & Get Paid", desc: "Share with our 2.4M learner network. You earn 85% of subscription revenues disbursed monthly via bank transfer or Stripe." },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        badge="Join 1,800+ Verified Educators"
        title="Turn Your Expertise Into a Thriving Knowledge Business"
        description={becomeCreatorMetadata.description}
        icon={<Crown className="h-7 w-7 text-secondary" />}
        breadcrumbs={[{ label: "Create" }, { label: "Become a Creator" }]}
      />

      {/* Hero Marketing Banner */}
      <div className="gradient-primary relative mb-16 overflow-hidden rounded-card p-8 text-white shadow-2xl sm:p-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative max-w-3xl space-y-4">
          <Badge variant="outline" className="border-white/40 text-white">Why IGRAPH?</Badge>
          <h2 className="text-3xl font-extrabold sm:text-5xl leading-tight">
            Stop giving your best tutorials away for ad pennies on YouTube.
          </h2>
          <p className="text-lg text-white/90 leading-relaxed">
            When learners want to truly understand a topic, ads and algorithmic distractions get in the way. On IGRAPH, learners subscribe for deep understanding, and we give you 85% of that subscription revenue.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <Link to="/editor">
              <Button variant="secondary" size="lg" className="font-bold">
                Start Creating Free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/earn-money">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/15">
                Calculate Earnings
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Creator Tool Suite */}
      <div className="mb-16">
        <h3 className="mb-8 text-2xl font-bold tracking-tight">The Ultimate All-in-One Creator Suite</h3>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { icon: <Video className="h-6 w-6 text-primary" />, title: "Zero-Latency Stream & R2", desc: "Host videos and audio without external ads. Cloudflare R2 edge caching ensures instant playback globally." },
            { icon: <Sparkles className="h-6 w-6 text-secondary" />, title: "AI Quiz & Summary Assistant", desc: "Never spend hours writing multiple-choice tests again. Claude 3.5 Sonnet drafts them for you in seconds." },
            { icon: <TrendingUp className="h-6 w-6 text-success" />, title: "Transparent Payout Ledger", desc: "Real-time analytics on completion rates, quiz pass percentages, and your net monthly Stripe/Razorpay payouts." },
          ].map((f, i) => (
            <Card key={i} className="p-6 space-y-3">
              <div className="grid h-12 w-12 place-items-center rounded-card bg-surface">{f.icon}</div>
              <h4 className="text-lg font-bold">{f.title}</h4>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* 4 Step Guide */}
      <div className="mb-16">
        <h3 className="mb-8 text-2xl font-bold tracking-tight">How It Works</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Card key={i} className="p-6 relative overflow-hidden border-primary/20">
              <span className="absolute -right-2 -bottom-4 text-6xl font-black text-primary/10 select-none">{s.num}</span>
              <span className="inline-block rounded bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary mb-3">Step {s.num}</span>
              <h4 className="text-lg font-bold">{s.title}</h4>
              <p className="mt-2 text-xs text-muted leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="rounded-card border border-border bg-surface p-8 text-center">
        <h3 className="text-2xl font-bold">Ready to publish your first post?</h3>
        <p className="mt-2 text-sm text-muted max-w-xl mx-auto">
          It takes less than 5 minutes to set up your creator profile and explore our progressive post editor.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link to="/editor">
            <Button size="lg">Open Creator Editor</Button>
          </Link>
          <Link to="/creator/dashboard">
            <Button variant="outline" size="lg">View Creator Studio</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. EARN MONEY (/earn-money)
// ============================================================================
export function EarnMoney() {
  const [subs, setSubs] = React.useState(250);
  const [price, setPrice] = React.useState(299);
  const grossMonthly = subs * price;
  const netMonthly = Math.round(grossMonthly * 0.85); // 85% creator share
  const netYearly = netMonthly * 12;

  const streams = [
    { title: "Pro Subscription Share", pct: "85% Net Share", desc: "When learners subscribe to Pro (₹299/mo) to unlock your premium posts or certificates, you earn 85% of net proceeds after payment processing fees." },
    { title: "Standalone Courses & eBooks", pct: "100% Price Control", desc: "Sell comprehensive digital courses, downloadable Figma systems, or code templates. Set your own price from ₹99 to ₹9,999." },
    { title: "Partner Learning Fund", pct: "Monthly Bonus Pool", desc: "High-retention free posts are rewarded from our monthly ₹25,00,000 Partner Learning Fund based on learner completion rates and quiz performance." },
    { title: "Referral & Affiliate Revenue", pct: "30% Recurring", desc: "Invite peer educators or students to IGRAPH using your unique link and earn 30% recurring monthly commission for life." },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        badge="Transparent Monetization"
        title="Earn Money Doing What You Love"
        description={earnMoneyMetadata.description}
        icon={<DollarSign className="h-7 w-7 text-success" />}
        breadcrumbs={[{ label: "Create" }, { label: "Earn Money" }]}
      />

      {/* Interactive Revenue Calculator */}
      <Card className="mb-16 p-6 sm:p-10 border-primary/30 bg-gradient-to-br from-card via-surface/50 to-card">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Calculator className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-bold">Creator Revenue Calculator</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Adjust the sliders below to see your potential monthly and annual payouts based on our industry-leading <strong className="text-foreground">85% net revenue share</strong>.
            </p>

            <div className="space-y-4 pt-2">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span>Active Subscribers / Paying Learners</span>
                  <span className="text-primary font-mono">{formatNumber(subs)} learners</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={5000}
                  step={10}
                  value={subs}
                  onChange={(e) => setSubs(Number(e.target.value))}
                  className="w-full accent-primary h-2 bg-surface-2 rounded-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span>Average Monthly Plan or Product Price</span>
                  <span className="text-primary font-mono">₹{price} / month</span>
                </div>
                <input
                  type="range"
                  min={99}
                  max={1999}
                  step={50}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full accent-primary h-2 bg-surface-2 rounded-full cursor-pointer"
                />
              </div>
            </div>
          </div>

          <Card className="p-8 bg-surface border-2 border-primary/20 text-center space-y-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted font-bold">Estimated Monthly Take-Home</p>
              <p className="text-4xl sm:text-5xl font-extrabold text-success mt-2">
                ₹{formatNumber(netMonthly)}
              </p>
              <p className="text-xs text-muted mt-1">(After 15% platform fee & payment processing)</p>
            </div>
            <div className="border-t border-border pt-6">
              <p className="text-xs uppercase tracking-wider text-muted font-bold">Annual Payout Potential</p>
              <p className="text-2xl font-bold text-foreground mt-1">₹{formatNumber(netYearly)} / year</p>
            </div>
            <Link to="/editor" className="block pt-2">
              <Button className="w-full font-bold">Start Building Your Stream</Button>
            </Link>
          </Card>
        </div>
      </Card>

      {/* 4 Revenue Streams */}
      <div className="mb-16">
        <h3 className="mb-8 text-2xl font-bold tracking-tight">Four Powerful Ways to Monetize</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          {streams.map((s, i) => (
            <Card key={i} className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="success" className="font-mono">{s.pct}</Badge>
                <Zap className="h-5 w-5 text-secondary" />
              </div>
              <h4 className="text-xl font-bold">{s.title}</h4>
              <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Payout Security */}
      <Card className="p-8 bg-surface/50 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h4 className="text-lg font-bold flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" /> Automated Monthly Payouts
          </h4>
          <p className="text-sm text-muted max-w-2xl">
            We partner with Stripe Connect and Razorpay Route. Earnings are automatically wired to your bank account or UPI ID on the 1st of every month with zero minimum withdrawal thresholds.
          </p>
        </div>
        <Link to="/creator/dashboard">
          <Button variant="outline" className="shrink-0">View Payout Ledger</Button>
        </Link>
      </Card>
    </div>
  );
}

// ============================================================================
// 3. AFFILIATE PROGRAM (/affiliate-program)
// ============================================================================
export function AffiliateProgram() {
  const { toast, user } = useStore();
  const refCode = user ? `${user.username}-2026` : "curious_learner-2026";
  const refLink = `https://igraph.app/join?ref=${refCode}`;
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(refLink);
    setCopied(true);
    toast("Affiliate referral link copied to clipboard! 🚀", "success");
    setTimeout(() => setCopied(false), 2500);
  };

  const tiers = [
    { referrals: "1 - 10 Referrals", commission: "30% Recurring", monthlyEarn: "₹897 - ₹8,970 / mo" },
    { referrals: "11 - 50 Referrals", commission: "35% Recurring", monthlyEarn: "₹11,515 - ₹52,325 / mo" },
    { referrals: "51+ Referrals (Partner)", commission: "40% Recurring + VIP Support", monthlyEarn: "₹59,800+ / mo" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageHeader
        badge="30% Lifetime Recurring"
        title="IGRAPH Partner & Affiliate Program"
        description={affiliateMetadata.description}
        icon={<Share2 className="h-7 w-7 text-primary" />}
        breadcrumbs={[{ label: "Create" }, { label: "Affiliate Program" }]}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_420px] mb-16">
        <div className="space-y-6">
          <h2 className="text-3xl font-extrabold leading-tight">
            Earn passive income by sharing the knowledge network.
          </h2>
          <p className="text-muted leading-relaxed">
            Whether you are a creator, student, tech blogger, or community leader, you can monetize your audience by introducing them to IGRAPH. When someone registers using your referral link and upgrades to a Pro or Enterprise plan, you earn <strong className="text-foreground">30% recurring monthly commission for as long as they remain subscribed</strong>.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 pt-2">
            <Card className="p-4 space-y-1">
              <CheckCircle2 className="h-5 w-5 text-success mb-1" />
              <h4 className="font-bold">90-Day Cookie Window</h4>
              <p className="text-xs text-muted">Even if your referred user upgrades 3 months later, you still get 100% credit.</p>
            </Card>
            <Card className="p-4 space-y-1">
              <DollarSign className="h-5 w-5 text-success mb-1" />
              <h4 className="font-bold">Lifetime Residuals</h4>
              <p className="text-xs text-muted">No caps or time limits. Earn month after month as long as the subscription is active.</p>
            </Card>
          </div>
        </div>

        {/* Link Generator Card */}
        <Card className="p-6 sm:p-8 bg-surface/50 border-2 border-primary/20 space-y-6">
          <div>
            <Badge variant="primary" className="mb-2">Your Instant Referral Link</Badge>
            <h3 className="text-xl font-bold">Start Sharing Today</h3>
            <p className="text-xs text-muted mt-1">Copy your personalized link and share it in your video descriptions or newsletters.</p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted">Referral URL</label>
            <div className="flex gap-2">
              <Input readOnly value={refLink} className="font-mono text-xs bg-card" />
              <Button onClick={handleCopy} variant={copied ? "success" : "primary"} className="shrink-0">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
          </div>

          <div className="border-t border-border pt-4 text-xs text-muted space-y-2">
            <p className="flex items-center gap-1.5 font-semibold text-foreground">
              <Users className="h-4 w-4 text-primary" /> Current Stats for @{user?.username || "learner"}:
            </p>
            <div className="flex justify-between">
              <span>Active Referred Learners:</span>
              <span className="font-mono font-bold text-foreground">14</span>
            </div>
            <div className="flex justify-between">
              <span>Monthly Affiliate Residual:</span>
              <span className="font-mono font-bold text-success">₹1,256 / mo</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Commission Tiers */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold mb-6">Affiliate Commission Tiers</h3>
        <div className="grid gap-6 sm:grid-cols-3">
          {tiers.map((t, i) => (
            <Card key={i} className={`p-6 space-y-3 ${i === 2 ? "border-primary bg-primary/5" : ""}`}>
              {i === 2 && <Badge variant="primary">Top Tier</Badge>}
              <h4 className="text-lg font-bold">{t.referrals}</h4>
              <p className="text-2xl font-extrabold text-primary">{t.commission}</p>
              <p className="text-xs text-muted pt-2 border-t border-border">
                Estimated take-home: <strong className="text-foreground">{t.monthlyEarn}</strong>
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Default routing dispatcher for clean SPA route integration
// ============================================================================
export default function CreatorPages() {
  const { pathname } = useLocation();
  if (pathname === "/become-a-creator") return <BecomeACreator />;
  if (pathname === "/earn-money") return <EarnMoney />;
  if (pathname === "/affiliate-program") return <AffiliateProgram />;
  return null;
}
