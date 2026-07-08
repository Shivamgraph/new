import * as React from "react";
import { motion } from "framer-motion";
import {
  Crown, CheckCircle2, Zap, ShieldCheck, Sparkles, Wand2, DollarSign,
  Users, Award, HelpCircle, Check, Copy,
  Smartphone, CreditCard, Lock, FileText, Upload, Download, CheckCheck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { Button, Card, Badge, Dialog } from "@/components/ui";
import { cn } from "@/utils/cn";
import { formatNumber } from "@/lib/data";
import type { PlanTier } from "@/lib/types";

export function PricingExperience() {
  const {
    user,
    paymentSettings,
    submitUpiPayment,
    upgradePlan,
    invoices,
    toast,
  } = useStore();

  const currentPlan = user?.planType ?? "free";
  const [billingTab, setBillingTab] = React.useState<"monthly" | "yearly" | "lifetime">("yearly");
  const [selectedPlan, setSelectedPlan] = React.useState<{
    id: PlanTier;
    name: string;
    price: number;
    periodText: string;
  } | null>(null);

  // Payment Modal States
  const [paymentStep, setPaymentStep] = React.useState<"select" | "upi_form" | "razorpay_sim" | "success" | "failure">("select");
  const [utrNumber, setUtrNumber] = React.useState("");
  const [screenshotFile, setScreenshotFile] = React.useState<string>("upi_screenshot_receipt.png");
  const [copiedUpi, setCopiedUpi] = React.useState(false);
  const [showInvoicesModal, setShowInvoicesModal] = React.useState(false);

  // Open payment modal
  const handleStartUpgrade = (planId: PlanTier, name: string, price: number, periodText: string) => {
    setSelectedPlan({ id: planId, name, price, periodText });
    if (paymentSettings.paymentMode === "razorpay") {
      setPaymentStep("razorpay_sim");
    } else {
      setPaymentStep("select");
    }
  };

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(paymentSettings.upiId);
    setCopiedUpi(true);
    toast("UPI ID क्लिपबोर्ड पर कॉपी हो गया! 📋", "success");
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleOpenUpiApp = () => {
    const upiUrl = `upi://pay?pa=${paymentSettings.upiId}&pn=IGRAPH%20Labs&am=${selectedPlan?.price}&cu=INR&tn=IGRAPH%20${selectedPlan?.name}`;
    window.location.href = upiUrl;
    toast("UPI ऐप (PhonePe / GPay / Paytm) खोला जा रहा है... 📲", "info");
  };

  const handleSubmitUpiVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!utrNumber.trim() || utrNumber.length < 8) {
      toast("कृपया 12-अंकीय वैध UTR या ट्रांजेक्शन ID दर्ज करें!", "error");
      return;
    }
    if (!selectedPlan || !user) return;

    submitUpiPayment({
      userId: user.id,
      userName: user.displayName,
      userEmail: `${user.username}@igraph.app`,
      planId: selectedPlan.id,
      period: billingTab,
      amount: selectedPlan.price,
      utrTransactionId: utrNumber.trim(),
      upiIdUsed: paymentSettings.upiId,
      screenshotName: screenshotFile || "upi_receipt.png",
      rejectionReason: "",
    });

    setPaymentStep("success");
  };

  const handleRazorpayInstantPay = () => {
    if (!selectedPlan || !user) return;
    toast("Razorpay सिक्योर गेटवे द्वारा सत्यापन जारी... ⚡", "info");
    setTimeout(() => {
      upgradePlan(selectedPlan.id, `Razorpay (${billingTab.toUpperCase()})`, selectedPlan.price);
      setPaymentStep("success");
    }, 1200);
  };

  // Pricing pricing calculator
  const getPrice = (plan: "learner" | "creator" | "organization") => {
    if (plan === "learner") return { amt: 0, text: "नि:शुल्क आजीवन" };
    if (plan === "creator") {
      if (billingTab === "monthly") return { amt: 299, text: "/ महीना (मासिक)" };
      if (billingTab === "yearly") return { amt: 2999, text: "/ वर्ष (₹249/माह - 2 महीने फ्री!)" };
      return { amt: 7999, text: "एक बार भुगतान (आजीवन उपयोग!)" };
    }
    // Organization
    if (billingTab === "monthly") return { amt: 999, text: "/ महीना (मासिक)" };
    if (billingTab === "yearly") return { amt: 9999, text: "/ वर्ष (₹833/माह - 2 महीने फ्री!)" };
    return { amt: 24999, text: "एक बार भुगतान (आजीवन उपयोग!)" };
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-foreground">
      {/* SECTION 1: VALUE PROPOSITION HERO (REQ 2 & 13) */}
      <div className="mb-14 text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
          <Sparkles className="h-4 w-4 animate-pulse" /> भारत का नंबर #1 ज्ञान एवं क्रिएटर प्लेटफॉर्म
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
          ज्ञान ही शक्ति है — अब अपनी विशेषज्ञता से <span className="gradient-text">आजीवन नियमित आय</span> कमाएं
        </h1>
        <p className="mx-auto max-w-3xl text-base sm:text-lg text-muted leading-relaxed">
          पारंपरिक विज्ञापनों (Ads) के चंद पैसों को अलविदा कहें। IGRAPH पर आप 1 संपूर्ण पोस्ट में वीडियो, आर्टिकल, PDF और क्विज़ प्रकाशित करते हैं, और लर्नर्स के सीधे सब्सक्रिप्शन से <strong className="text-foreground">85% राजस्व (Net Revenue Share)</strong> आपके सीधे बैंक खाते में आता है।
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setShowInvoicesModal(true)} className="border-primary/40 font-semibold">
            <FileText className="h-4 w-4 text-primary" /> मेरे बिल एवं GST इनवॉइस देखें
          </Button>
        </div>
      </div>

      {/* SECTION 2: SOCIAL PROOF STATISTICS (REQ 3) */}
      <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "सक्रिय लर्नर्स (Active Learners)", val: "2.4M+", desc: "प्रतिदिन ज्ञान अर्जित करने वाले युवा", icon: <Users className="h-6 w-6 text-primary" /> },
          { label: "सत्यापित क्रिएटर्स (Verified Creators)", val: "1,800+", desc: "देश के शीर्ष शिक्षक, वैज्ञानिक व इंजीनियर्स", icon: <Crown className="h-6 w-6 text-secondary" /> },
          { label: "मासिक क्रिएटर पेआउट (Monthly Payouts)", val: "₹48.2L+", desc: "इस महीने क्रिएटर्स को वितरित राशि", icon: <DollarSign className="h-6 w-6 text-success" /> },
          { label: "क्रिएटर राजस्व हिस्सा (Net Creator Share)", val: "85%", desc: "उद्योग में सबसे अधिक पारदर्शी भुगतान", icon: <Award className="h-6 w-6 text-secondary" /> },
        ].map((s, i) => (
          <Card key={i} className="p-6 relative overflow-hidden bg-gradient-to-br from-card via-surface/40 to-card border-border hover:border-primary/40 transition-all">
            <div className="flex justify-between items-start">
              <span className="text-3xl font-extrabold text-foreground">{s.val}</span>
              <div className="p-2.5 rounded-card bg-surface">{s.icon}</div>
            </div>
            <p className="mt-2 font-bold text-sm text-primary">{s.label}</p>
            <p className="mt-1 text-xs text-muted">{s.desc}</p>
          </Card>
        ))}
      </div>

      {/* SECTION 3: BILLING TABS (REQ 6 - MONTHLY / YEARLY / LIFETIME) */}
      <div className="mb-10 flex flex-col items-center">
        <p className="text-xs font-bold uppercase tracking-wider text-muted mb-3">अपनी आवश्यकतानुसार अवधि चुनें</p>
        <div className="inline-flex rounded-full bg-surface p-1.5 border border-border shadow-inner">
          {[
            { id: "monthly", label: "मासिक (Monthly)" },
            { id: "yearly", label: "वार्षिक (Yearly - 2 महीने फ्री!)", badge: "बचत 20%" },
            { id: "lifetime", label: "आजीवन (Lifetime Plan)", badge: "सर्वश्रेष्ठ मूल्य" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setBillingTab(t.id as any)}
              className={cn(
                "relative flex items-center gap-1.5 rounded-full px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-bold transition-all",
                billingTab === t.id
                  ? "bg-primary text-white shadow-md scale-[1.02]"
                  : "text-muted hover:text-foreground"
              )}
            >
              <span>{t.label}</span>
              {t.badge && (
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-extrabold", billingTab === t.id ? "bg-secondary text-black" : "bg-primary/20 text-primary")}>
                  {t.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 4: RENAMED PRICING PLANS CARDS (REQ 1, 8, 9) */}
      <div className="mb-20 grid gap-8 lg:grid-cols-3 items-stretch">
        {/* PLAN 1: LEARNER (FREE) */}
        {(() => {
          const p = getPrice("learner");
          return (
            <div className="rounded-card border border-border bg-card p-8 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-xs font-bold uppercase tracking-wider">लर्नर्स (Learner)</Badge>
                  <Users className="h-5 w-5 text-muted" />
                </div>
                <h3 className="text-2xl font-extrabold text-foreground">लर्नर्स प्लान (Free)</h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  जिज्ञासु छात्रों व नए ज्ञान-साधकों के लिए नि:शुल्क आजीवन सीखने का अवसर।
                </p>
                <div className="mt-6 border-y border-border py-6">
                  <span className="text-4xl font-extrabold text-foreground">₹0</span>
                  <span className="text-sm text-muted ml-2">{p.text}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    "12,000+ ज्ञान पोस्ट (Knowledge Posts) पढ़ें व देखें",
                    "बेसिक क्विज़ (Quizzes) व नोट्स सेव करें",
                    "कम्युनिटी चर्चा (Discussions) में भाग लें",
                    "1 ड्राफ्ट पोस्ट बनाकर अभ्यास करें",
                    "मानक ईमेल व कम्युनिटी सहायता",
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-muted">
                      <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Button variant="outline" className="w-full font-bold py-3" disabled={currentPlan === "free" || currentPlan === "learner"}>
                  {currentPlan === "free" || currentPlan === "learner" ? "वर्तमान सक्रिय प्लान ✓" : "नि:शुल्क प्रारंभ करें"}
                </Button>
              </div>
            </div>
          );
        })()}

        {/* PLAN 2: CREATOR (PRO) - HIGHLIGHTED */}
        {(() => {
          const p = getPrice("creator");
          const isCurrent = currentPlan === "pro" || currentPlan === "creator";
          return (
            <div className="rounded-card border-2 border-primary bg-gradient-to-b from-primary/10 via-card to-card p-8 flex flex-col justify-between relative shadow-xl ring-2 ring-primary/20 hover:ring-primary/40 transition-all scale-[1.03] z-10">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-black uppercase tracking-wider text-white shadow-md">
                ⭐ सर्वाधिक लोकप्रिय (Most Popular)
              </span>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="primary" className="text-xs font-extrabold uppercase tracking-wider bg-primary text-white">क्रिएटर (Creator)</Badge>
                  <Crown className="h-6 w-6 text-secondary animate-bounce" />
                </div>
                <h3 className="text-2xl font-extrabold text-foreground">क्रिएटर प्लान (Pro)</h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  शिक्षकों, विशेषज्ञों व डिजिटल क्रिएटर्स के लिए असीमित प्रकाशन, AI टूल्स और सीधे 85% राजस्व कमाई।
                </p>
                <div className="mt-6 border-y border-border py-6">
                  <span className="text-5xl font-black text-primary">₹{formatNumber(p.amt)}</span>
                  <span className="text-sm text-muted ml-2 font-medium">{p.text}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    "लर्नर्स प्लान की सभी सुविधाएं शामिल",
                    "असीमित ज्ञान पोस्ट (Unlimited Posts) प्रकाशित करें",
                    "85% डायरेक्ट सब्सक्रिप्शन राजस्व (Stripe / Razorpay)",
                    "क्लाउड 3.5 सॉनेट द्वारा AI क्विज़ व समरी निर्माण",
                    "क्रिएटर स्टूडियो व रियल-टाइम पेआउट लेजर",
                    "कस्टम डिजिटल सर्टिफिकेट व वेरिफिकेशन बैज ✓",
                    "प्राथमिकता व्हाट्सएप व ईमेल सपोर्ट",
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 font-medium text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Button
                  size="lg"
                  className="w-full font-extrabold py-4 shadow-lg shadow-primary/30 text-base"
                  disabled={isCurrent && billingTab === "monthly"}
                  onClick={() => handleStartUpgrade("creator", "क्रिएटर प्लान (Creator Plan)", p.amt, p.text)}
                >
                  {isCurrent ? "प्लान की अवधि बढ़ाएं / अपग्रेड करें ⚡" : "क्रिएटर प्लान सब्सक्राइब करें 🚀"}
                </Button>
              </div>
            </div>
          );
        })()}

        {/* PLAN 3: ORGANIZATION (ENTERPRISE) */}
        {(() => {
          const p = getPrice("organization");
          const isCurrent = currentPlan === "enterprise" || currentPlan === "organization";
          return (
            <div className="rounded-card border border-border bg-card p-8 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="text-xs font-bold uppercase tracking-wider">ऑर्गनाइजेशन (Organization)</Badge>
                  <ShieldCheck className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="text-2xl font-extrabold text-foreground">ऑर्गनाइजेशन प्लान</h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  कोचिंग संस्थानों, विश्वविद्यालयों, व कॉर्पोरेट टीम वर्कस्पेस के लिए वाइट-लेबल ज्ञान नेटवर्क।
                </p>
                <div className="mt-6 border-y border-border py-6">
                  <span className="text-4xl font-extrabold text-foreground">₹{formatNumber(p.amt)}</span>
                  <span className="text-sm text-muted ml-2">{p.text}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    "क्रिएटर प्लान की सभी सुविधाएं शामिल",
                    "50+ सह-शिक्षक (Co-creators) व टीम वर्कस्पेस",
                    "वाइट-लेबल ब्रांडिंग व कस्टम डोमेन (API)",
                    "संस्थान के लिए कस्टम पेआउट व इनवॉइसिंग",
                    "डेडिकेटेड अकाउंट मैनेजर व 24/7 फोन सपोर्ट",
                    "डेटा एक्सपोर्ट व कस्टम LMS इंटीग्रेशन",
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-muted">
                      <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full font-bold py-3 border-secondary/50 hover:bg-secondary/10 hover:text-secondary"
                  disabled={isCurrent}
                  onClick={() => handleStartUpgrade("organization", "ऑर्गनाइजेशन प्लान (Organization)", p.amt, p.text)}
                >
                  {isCurrent ? "वर्तमान सक्रिय प्लान ✓" : "संस्थान के लिए सब्सक्राइब करें"}
                </Button>
              </div>
            </div>
          );
        })()}
      </div>

      {/* SECTION 5: CREATOR MONETIZATION BENEFITS & EARNINGS MATH (REQ 4 & 15) */}
      <div className="mb-20 rounded-card border border-primary/30 bg-gradient-to-br from-surface via-card to-surface p-8 sm:p-12 shadow-lg">
        <div className="max-w-3xl mb-8">
          <Badge variant="success" className="mb-3 font-mono">85% Net Revenue Share</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug">
            आपकी कमाई का गणित — IGRAPH पर क्रिएटर मोनेटाइजेशन कैसे काम करता है?
          </h2>
          <p className="text-sm text-muted mt-2 leading-relaxed">
            जब कोई लर्नर आपकी प्रीमियम पोस्ट, कोर्स या मेंटरशिप के लिए सब्सक्राइब करता है, तो हम केवल 15% प्लेटफार्म व पेमेंट गेटवे शुल्क (Stripe / Razorpay Processing Fee) लेते हैं। शेष <strong className="text-foreground">85% शुद्ध राजस्व सीधे आपके बैंक खाते या UPI में हर महीने की 1 तारीख को</strong> स्वचालित रूप से ट्रांसफर हो जाता है।
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="p-6 bg-card/80 border-primary/20 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">उदाहरण 1: शुरुआत (Starter)</span>
            <p className="text-3xl font-extrabold text-primary">₹25,415 <span className="text-xs text-muted font-normal">/ महीना</span></p>
            <p className="text-xs text-muted pt-2 border-t border-border">
              यदि 100 लर्नर्स ₹299/माह सब्सक्राइब करते हैं (₹29,900 कुल) → 85% आपको।
            </p>
          </Card>

          <Card className="p-6 bg-card/80 border-primary/40 space-y-2 ring-1 ring-primary/30">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">उदाहरण 2: लोकप्रिय (Established)</span>
            <p className="text-3xl font-extrabold text-success">₹1,27,075 <span className="text-xs text-muted font-normal">/ महीना</span></p>
            <p className="text-xs text-muted pt-2 border-t border-border">
              यदि 500 लर्नर्स आपके ज्ञान से जुड़ते हैं → साल का <strong className="text-foreground">₹15 लाख+</strong> स्थिर राजस्व।
            </p>
          </Card>

          <Card className="p-6 bg-card/80 border-primary/20 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">उदाहरण 3: मास्टरक्लास (Expert)</span>
            <p className="text-3xl font-extrabold text-secondary">₹5,08,300+ <span className="text-xs text-muted font-normal">/ महीना</span></p>
            <p className="text-xs text-muted pt-2 border-t border-border">
              2,000+ सक्रिय छात्र व डिजिटल कोर्स बिक्री → भारत का शीर्ष शैक्षिक ब्रांड।
            </p>
          </Card>
        </div>
      </div>

      {/* SECTION 6: AI FEATURES SECTION (REQ 5) */}
      <div className="mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <Badge variant="primary" className="gap-1"><Wand2 className="h-3.5 w-3.5" /> Claude 3.5 Sonnet Powered</Badge>
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            AI क्रिएटर टूल्स जो आपके काम के घंटों को मिनटों में बदल दें
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            क्रिएटर प्लान सब्सक्राइब करते ही आपको आधुनिकतम आर्टिफिशियल इंटेलिजेंस टूल्स मिलते हैं जो वीडियो ट्रांसक्रिप्ट से स्वतः शिक्षण सामग्री तैयार करते हैं।
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { icon: <Wand2 className="h-6 w-6 text-primary" />, title: "स्वत: 8 MCQ क्विज़ निर्माण", desc: "वीडियो या ऑडियो ट्रांसक्रिप्ट अपलोड करें। हमारा AI 8 उच्च-स्तरीय बहुविकल्पीय प्रश्न (MCQs) उत्तर और व्याख्या के साथ तुरंत बना देता है।" },
            { icon: <Sparkles className="h-6 w-6 text-secondary" />, title: "इंस्टेंट लेसन समरी (AI Summaries)", desc: "लर्नर्स के रिवीजन के लिए लंबी वीडियो का सटीक, बिंदुवार (Bullet Points) सारांश स्वतः तैयार होता है, जिससे कंप्लीशन रेट 3 गुना बढ़ जाता है।" },
            { icon: <Zap className="h-6 w-6 text-success" />, title: "सिमेंटिक pgvector खोज", desc: "आपका ज्ञान पोस्ट सामान्य कीवर्ड्स से परे, सिमेंटिक अर्थ (Meaning) के आधार पर लाखों लर्नर्स को सर्च में सबसे ऊपर दिखाई देता है।" },
          ].map((f, i) => (
            <Card key={i} className="p-6 space-y-3 border-border hover:border-primary/40 transition-all">
              <div className="grid h-12 w-12 place-items-center rounded-card bg-surface">{f.icon}</div>
              <h3 className="text-lg font-bold text-foreground">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* SECTION 7: TRUST BADGES & RAZORPAY / UPI CONFIDENCE (REQ 11 & 12) */}
      <div className="mb-20 rounded-card border border-border bg-card p-8 sm:p-12 text-center space-y-8">
        <div className="max-w-2xl mx-auto space-y-2">
          <Badge variant="outline" className="gap-1.5 border-success/40 text-success bg-success/5">
            <ShieldCheck className="h-4 w-4" /> 100% सुरक्षित भारतीय भुगतान प्रणाली
          </Badge>
          <h2 className="text-2xl font-bold">Razorpay, Stripe एवं NPCI BHIM UPI द्वारा सुरक्षित</h2>
          <p className="text-sm text-muted">
            हम आपके लेनदेन के लिए बैंक-ग्रेड 256-bit SSL एन्क्रिप्शन का उपयोग करते हैं। आप भारत के किसी भी पसंदीदा भुगतान माध्यम से सुरक्षित सदस्यता ले सकते हैं।
          </p>
        </div>

        {/* Payment Gateway Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-4 opacity-90">
          {[
            { name: "BHIM UPI", color: "border-orange-500/40 text-orange-500 bg-orange-500/5" },
            { name: "Google Pay", color: "border-blue-500/40 text-blue-500 bg-blue-500/5" },
            { name: "PhonePe", color: "border-purple-500/40 text-purple-500 bg-purple-500/5" },
            { name: "Paytm UPI", color: "border-cyan-500/40 text-cyan-500 bg-cyan-500/5" },
            { name: "RuPay Card", color: "border-emerald-500/40 text-emerald-500 bg-emerald-500/5" },
            { name: "Razorpay Route", color: "border-indigo-500/40 text-indigo-500 bg-indigo-500/5" },
            { name: "Visa / Mastercard", color: "border-slate-500/40 text-slate-400 bg-slate-500/5" },
          ].map((badge, i) => (
            <span key={i} className={cn("rounded-full border px-4 py-2 text-xs font-extrabold tracking-wide shadow-sm flex items-center gap-1.5", badge.color)}>
              <CheckCircle2 className="h-3.5 w-3.5" /> {badge.name}
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 8: FAQ ACCORDION IN HINDI (REQ 10) */}
      <div className="mb-16 max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
        <div className="space-y-4">
          {[
            { q: "क्या मैं कभी भी अपना प्लान बदल या रद्द (Cancel) कर सकता हूँ?", a: "हाँ, बिल्कुल! आप अपनी प्रोफाइल सेटिंग्स से जब चाहें मासिक या वार्षिक प्लान को अपग्रेड, डाउनग्रेड या रद्द कर सकते हैं। रद्द करने पर भी आपकी वैधता अवधि समाप्त होने तक सभी क्रिएटर सुविधाएं चालू रहेंगी।" },
            { q: "85% क्रिएटर राजस्व (Revenue Share) कैसे और कब मिलता है?", a: "आपके सब्सक्राइबर्स से प्राप्त राशि में से केवल 15% प्लेटफार्म व गेटवे प्रोसेसिंग शुल्क काटा जाता है। शेष 85% शुद्ध राशि हर महीने की 1 तारीख को आपके पंजीकृत बैंक खाते या UPI ID में Razorpay/Stripe द्वारा स्वतः भेज दी जाती है।" },
            { q: "मैन्युअल UPI (Manual UPI) भुगतान और Razorpay में क्या अंतर है?", a: "हम भारत के सभी उपयोगकर्ताओं को सहज भुगतान देने के लिए मैन्युअल UPI (PhonePe, GPay, Paytm) और Razorpay दोनों माध्यम प्रदान करते हैं। आप UPI से भुगतान करके 12-अंकीय UTR नंबर दर्ज करते हैं, जिसे हमारी टीम 30 मिनट के भीतर सत्यापित कर देती है।" },
            { q: "आजीवन प्लान (Lifetime Plan) लेने के बाद क्या कोई अतिरिक्त शुल्क देना होगा?", a: "नहीं! आजीवन प्लान (Lifetime Plan) एक बार का भुगतान (One-time payment) है। इसे लेने के बाद आपको कभी भी मासिक या वार्षिक शुल्क नहीं देना होगा और भविष्य में आने वाले सभी AI अपडेट्स नि:शुल्क मिलेंगे।" },
            { q: "क्या मैं अपने संस्थान या कोचिंग के लिए कस्टम वाइट-लेबल डोमेन ले सकता हूँ?", a: "हाँ, हमारा ऑर्गनाइजेशन प्लान (Organization Plan) विशेष रूप से कोचिंग संस्थानों व कॉर्पोरेट टीम्स के लिए बनाया गया है, जिसमें आपको 50+ सह-शिक्षक वर्कस्पेस और कस्टम ब्रांडिंग मिलती है।" },
          ].map((faq, i) => (
            <Card key={i} className="p-6 border-border bg-card hover:border-primary/30 transition-colors">
              <h3 className="font-extrabold text-base sm:text-lg flex items-start gap-2.5 text-foreground">
                <HelpCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed pl-7">{faq.a}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 9: PAYMENT MODAL (MANUAL UPI QR / RAZORPAY SIMULATION - REQ 11) */}
      {/* ========================================================================= */}
      <Dialog
        open={paymentStep !== "select" && selectedPlan !== null}
        onClose={() => setPaymentStep("select")}
        title={paymentStep === "success" ? "भुगतान संपन्न (Payment Successful)" : `सदस्यता अपग्रेड: ${selectedPlan?.name}`}
        className="max-w-md sm:max-w-lg"
      >
        {selectedPlan && (
          <div className="space-y-6 pt-2">
            {/* Payment Mode Selector / Header */}
            {paymentStep !== "success" && (
              <div className="flex items-center justify-between rounded-card bg-surface p-3 text-xs sm:text-sm border border-border">
                <div>
                  <p className="font-bold text-foreground">{selectedPlan.name}</p>
                  <p className="text-xs text-muted">{selectedPlan.periodText}</p>
                </div>
                <span className="text-xl font-black text-primary">₹{formatNumber(selectedPlan.price)}</span>
              </div>
            )}

            {/* STEP: MANUAL UPI FORM & QR CODE */}
            {paymentStep === "select" || paymentStep === "upi_form" ? (
              <div className="space-y-6">
                {/* Gateway switcher info */}
                <div className="flex items-center justify-between text-xs text-muted bg-primary/5 p-2.5 rounded border border-primary/20">
                  <span className="flex items-center gap-1.5 font-bold text-primary">
                    <Smartphone className="h-4 w-4" /> मैनुअल UPI भुगतान (100% सुरक्षित)
                  </span>
                  {paymentSettings.paymentMode === "razorpay" && (
                    <button onClick={() => setPaymentStep("razorpay_sim")} className="text-xs font-bold text-secondary hover:underline">
                      Razorpay से करें →
                    </button>
                  )}
                </div>

                {/* UPI QR Code Box */}
                <div className="flex flex-col items-center justify-center rounded-card border-2 border-dashed border-primary/40 bg-surface/40 p-6 text-center space-y-4">
                  <div className="relative rounded-2xl bg-white p-3 shadow-md border border-border">
                    {/* Simulated Authentic ICICI/UPI QR Canvas SVG */}
                    <svg width="180" height="180" viewBox="0 0 100 100" className="mx-auto">
                      <rect width="100" height="100" fill="white" />
                      {/* Outer positioning squares */}
                      <path d="M10 10 h25 v25 h-25 z M15 15 h15 v15 h-15 z M20 20 h5 v5 h-5 z" fill="#000" />
                      <path d="M65 10 h25 v25 h-25 z M70 15 h15 v15 h-15 z M75 20 h5 v5 h-5 z" fill="#000" />
                      <path d="M10 65 h25 v25 h-25 z M15 70 h15 v15 h-15 z M20 75 h5 v5 h-5 z" fill="#000" />
                      {/* Simulated QR data blocks */}
                      <rect x="40" y="10" width="5" height="15" fill="#000" />
                      <rect x="50" y="15" width="10" height="5" fill="#000" />
                      <rect x="42" y="30" width="15" height="5" fill="#000" />
                      <rect x="15" y="45" width="20" height="5" fill="#000" />
                      <rect x="45" y="45" width="10" height="10" fill="#000" />
                      <rect x="65" y="45" width="25" height="5" fill="#000" />
                      <rect x="70" y="55" width="15" height="10" fill="#000" />
                      <rect x="40" y="65" width="15" height="15" fill="#000" />
                      <rect x="65" y="75" width="20" height="15" fill="#000" />
                      <rect x="85" y="65" width="5" height="10" fill="#000" />
                      {/* Center IGRAPH Logo overlay */}
                      <circle cx="50" cy="50" r="10" fill="#6C3CE1" />
                      <path d="M47 50 l3 3 l5 -5" stroke="white" strokeWidth="2" fill="none" />
                    </svg>
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-orange-500 px-2.5 py-0.5 text-[9px] font-black text-white shadow uppercase tracking-wider">
                      BHIM / GPay / PhonePe
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted">किसी भी UPI ऐप से QR कोड स्कैन करें या नीचे दिए गए UPI ID पर भेजें:</p>
                    <div className="flex items-center justify-center gap-2 pt-1">
                      <code className="rounded bg-background px-3 py-1 text-xs sm:text-sm font-bold text-primary border border-border">
                        {paymentSettings.upiId}
                      </code>
                      <Button size="sm" variant={copiedUpi ? "success" : "outline"} onClick={handleCopyUpi} className="h-8 px-2.5">
                        {copiedUpi ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      </Button>
                    </div>
                  </div>

                  <div className="w-full pt-2">
                    <Button onClick={handleOpenUpiApp} variant="secondary" className="w-full font-bold shadow-sm">
                      <Smartphone className="h-4 w-4" /> सीधे UPI ऐप (PhonePe / GPay) में खोलें
                    </Button>
                  </div>
                </div>

                {/* Transaction ID Submission Form */}
                <form onSubmit={handleSubmitUpiVerification} className="space-y-4 border-t border-border pt-4">
                  <p className="text-xs font-bold text-foreground">भुगतान करने के बाद नीचे 12-अंकीय UTR / ट्रांजेक्शन ID दर्ज करें:</p>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-muted">12-अंकीय UTR / Transaction ID *</label>
                    <input
                      required
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      placeholder="e.g. 432198765432"
                      maxLength={16}
                      className="input font-mono text-sm uppercase"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-muted">पेमेंट स्क्रीनशॉट (वैकल्पिक प्रमाण)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={screenshotFile}
                        className="input text-xs bg-surface-2 text-muted flex-1 font-mono"
                      />
                      <label className="btn bg-surface border border-border text-xs px-3 py-2 rounded-btn cursor-pointer hover:bg-surface-2 shrink-0">
                        <Upload className="h-3.5 w-3.5 inline mr-1" /> अपलोड
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                          if (e.target.files?.[0]) {
                            setScreenshotFile(e.target.files[0].name);
                            toast("स्क्रीनशॉट संलग्न हो गया! 📸", "success");
                          }
                        }} />
                      </label>
                    </div>
                  </div>
                  <Button type="submit" size="lg" className="w-full font-extrabold shadow-md shadow-primary/30">
                    <CheckCircle2 className="h-4 w-4" /> भुगतान सत्यापित करें (Submit UTR)
                  </Button>
                </form>
              </div>
            ) : null}

            {/* STEP: RAZORPAY GATEWAY SIMULATION */}
            {paymentStep === "razorpay_sim" && (
              <div className="space-y-6">
                <div className="rounded-card border-2 border-indigo-500/40 bg-indigo-500/5 p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3">
                    <span className="font-extrabold text-indigo-500 flex items-center gap-1.5 text-sm">
                      <ShieldCheck className="h-5 w-5" /> Razorpay Secure Gateway
                    </span>
                    <Badge variant="outline" className="font-mono text-[10px]">256-Bit SSL</Badge>
                  </div>
                  <div className="space-y-2 text-xs text-muted">
                    <div className="flex justify-between">
                      <span>मर्चेंट आईडी (Merchant):</span>
                      <strong className="text-foreground">IGRAPH Labs India Pvt Ltd</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>गेटवे की (Gateway Key):</span>
                      <code className="font-mono text-[11px] text-primary">{paymentSettings.razorpayKeyId}</code>
                    </div>
                    <div className="flex justify-between border-t border-indigo-500/10 pt-2">
                      <span className="font-bold text-foreground">कुल देय राशि (Total Amount):</span>
                      <strong className="text-base text-primary font-mono">₹{formatNumber(selectedPlan.price)}</strong>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">भुगतान माध्यम चुनें (Select Payment Method)</p>
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between p-3 rounded-btn border border-primary bg-primary/10 text-sm font-semibold text-primary">
                      <span className="flex items-center gap-2"><Smartphone className="h-4 w-4" /> UPI (GPay, PhonePe, Paytm, BHIM)</span>
                      <Check className="h-4 w-4" />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-btn border border-border bg-surface text-sm text-muted">
                      <span className="flex items-center gap-2"><CreditCard className="h-4 w-4" /> Credit / Debit Card (Visa, RuPay, Mastercard)</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-btn border border-border bg-surface text-sm text-muted">
                      <span className="flex items-center gap-2"><Lock className="h-4 w-4" /> NetBanking (ICICI, HDFC, SBI, Axis)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <Button onClick={handleRazorpayInstantPay} size="lg" className="w-full font-black text-base shadow-lg shadow-primary/30 bg-primary">
                    ₹{formatNumber(selectedPlan.price)} भुगतान संपन्न करें (Pay Now) ⚡
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setPaymentStep("select")} className="text-xs text-muted">
                    ← वापस मैनुअल UPI पर जाएं
                  </Button>
                </div>
              </div>
            )}

            {/* STEP: SUCCESS SCREEN */}
            {paymentStep === "success" && (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-6 text-center space-y-4">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/20 text-success shadow-lg">
                  <CheckCheck className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-black text-foreground">बधाई हो! आपका अनुरोध सफल रहा 🎉</h3>
                <p className="text-sm text-muted leading-relaxed max-w-sm mx-auto">
                  {paymentSettings.paymentMode === "razorpay" || !utrNumber
                    ? `आपका ${selectedPlan.name} तुरंत सक्रिय कर दिया गया है। आप असीमित प्रकाशन और AI टूल्स का आनंद ले सकते हैं!`
                    : `आपका 12-अंकीय UTR (${utrNumber || "सत्यापित"}) हमारी व्यवस्थापक टीम (Admin Team) को भेज दिया गया है। 30 मिनट के भीतर सत्यापन होते ही क्रिएटर प्लान सक्रिय हो जाएगा!`}
                </p>
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={() => setPaymentStep("select")} className="font-bold">
                    समझ गया (Done) ✓
                  </Button>
                  <Button variant="outline" onClick={() => { setPaymentStep("select"); setShowInvoicesModal(true); }}>
                    <FileText className="h-4 w-4" /> इनवॉइस देखें
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </Dialog>

      {/* ========================================================================= */}
      {/* SECTION 10: INVOICE GENERATION & VIEW MODAL (REQ 17) */}
      {/* ========================================================================= */}
      <Dialog
        open={showInvoicesModal}
        onClose={() => setShowInvoicesModal(false)}
        title="मेरे बिल और इनवॉइस (My Invoices & GST Receipts)"
        className="max-w-2xl"
      >
        <div className="space-y-4 pt-2">
          <p className="text-xs text-muted">
            यहाँ आपकी सभी पुरानी सदस्यताओं और भुगतान इतिहास के आधिकारिक GST-रेडी बिल उपलब्ध हैं। आप इन्हें PDF के रूप में डाउनलोड कर सकते हैं।
          </p>
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {invoices.map((inv) => (
              <Card key={inv.invoiceId} className="p-4 border-border bg-surface/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground font-mono">{inv.invoiceId}</span>
                    <Badge variant={inv.status === "paid" ? "success" : "secondary"} className="text-[10px] uppercase">
                      {inv.status === "paid" ? "भुगतान पूर्ण (Paid)" : "लंबित (Pending)"}
                    </Badge>
                  </div>
                  <p className="font-semibold text-primary">{inv.planName} · {inv.period}</p>
                  <p className="text-muted font-mono">{inv.date} · {inv.paymentMode}</p>
                  <p className="text-[10px] text-muted">Ref: {inv.transactionRef} | GST (15%): ₹{inv.gstAmount}</p>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0">
                  <span className="text-base font-extrabold text-foreground font-mono">₹{formatNumber(inv.totalAmount)}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toast(`इनवॉइस ${inv.invoiceId}.pdf डाउनलोड हो रहा है... 📄`, "success")}
                    className="h-8 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5 mr-1" /> PDF डाउनलोड
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <div className="border-t border-border pt-3 flex justify-end">
            <Button variant="ghost" onClick={() => setShowInvoicesModal(false)}>बंद करें (Close)</Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
