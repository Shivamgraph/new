import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  USERS,
  NOTIFICATIONS,
  DEFAULT_PAYMENT_SETTINGS,
  INITIAL_PAYMENT_VERIFICATIONS,
  INITIAL_MEMBERSHIP_HISTORY,
  INITIAL_CREATOR_WALLET,
  INITIAL_INVOICES,
} from "./data";
import type {
  Notification,
  Profile,
  PaymentSettings,
  PaymentVerification,
  MembershipHistoryItem,
  CreatorWallet,
  InvoiceItem,
  PlanTier,
} from "./types";

interface Toast {
  id: number;
  message: string;
  type: "success" | "info" | "error";
}

interface StoreValue {
  theme: "dark" | "light";
  toggleTheme: () => void;
  user: Profile | null;
  isAuthed: boolean;
  login: (username?: string) => void;
  logout: () => void;
  saved: Set<string>;
  toggleSave: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  liked: Set<string>;
  toggleLike: (slug: string) => void;
  isLiked: (slug: string) => boolean;
  completed: Set<string>;
  markComplete: (slug: string) => void;
  isCompleted: (slug: string) => boolean;
  following: Set<string>;
  toggleFollow: (userId: string, name?: string) => void;
  isFollowing: (userId: string) => boolean;
  notifications: Notification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
  toast: (message: string, type?: Toast["type"]) => void;
  paymentSettings: PaymentSettings;
  updatePaymentSettings: (settings: Partial<PaymentSettings>) => void;
  paymentVerifications: PaymentVerification[];
  submitUpiPayment: (verification: Omit<PaymentVerification, "id" | "status" | "submittedAt">) => void;
  approvePayment: (verificationId: string) => void;
  rejectPayment: (verificationId: string, reason: string) => void;
  membershipHistory: MembershipHistoryItem[];
  creatorWallet: CreatorWallet;
  requestCreatorWithdrawal: (amount: number, dest: string) => void;
  invoices: InvoiceItem[];
  upgradePlan: (newPlan: PlanTier, mode: string, amount: number) => void;
}

const StoreCtx = React.createContext<StoreValue | null>(null);

export function useStore() {
  const ctx = React.useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<"dark" | "light">(
    (localStorage.getItem("igraph-theme") as "dark" | "light") || "dark"
  );
  const [user, setUser] = React.useState<Profile | null>(USERS.find((u) => u.id === "me")!);
  const [saved, setSaved] = React.useState<Set<string>>(new Set(["how-brain-forms-memories"]));
  const [liked, setLiked] = React.useState<Set<string>>(new Set(["ml-intuition"]));
  const [completed, setCompleted] = React.useState<Set<string>>(
    new Set(["how-brain-forms-memories"])
  );
  const [following, setFollowing] = React.useState<Set<string>>(new Set(["u2"]));
  const [notifications, setNotifications] = React.useState<Notification[]>(NOTIFICATIONS);
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const [paymentSettings, setPaymentSettings] = React.useState<PaymentSettings>(DEFAULT_PAYMENT_SETTINGS);
  const [paymentVerifications, setPaymentVerifications] = React.useState<PaymentVerification[]>(INITIAL_PAYMENT_VERIFICATIONS);
  const [membershipHistory, setMembershipHistory] = React.useState<MembershipHistoryItem[]>(INITIAL_MEMBERSHIP_HISTORY);
  const [creatorWallet, setCreatorWallet] = React.useState<CreatorWallet>(INITIAL_CREATOR_WALLET);
  const [invoices, setInvoices] = React.useState<InvoiceItem[]>(INITIAL_INVOICES);

  const updatePaymentSettings = (settings: Partial<PaymentSettings>) => {
    setPaymentSettings((prev) => ({ ...prev, ...settings }));
    pushToast("Payment Architecture settings updated! ⚡", "success");
  };

  const submitUpiPayment = (verification: Omit<PaymentVerification, "id" | "status" | "submittedAt">) => {
    const newVer: PaymentVerification = {
      ...verification,
      id: `pv-${Date.now()}`,
      status: "pending",
      submittedAt: new Date().toISOString(),
    };
    setPaymentVerifications((prev) => [newVer, ...prev]);
    pushToast("UPI Verification submitted! Admin will verify UTR within 30 mins. 🚀", "success");
  };

  const approvePayment = (verificationId: string) => {
    const ver = paymentVerifications.find((v) => v.id === verificationId);
    if (!ver) return;
    setPaymentVerifications((prev) =>
      prev.map((v) => (v.id === verificationId ? { ...v, status: "approved", verifiedAt: new Date().toISOString() } : v))
    );
    const histItem: MembershipHistoryItem = {
      id: `mh-${Date.now()}`,
      userId: ver.userId,
      userName: ver.userName,
      action: "activated",
      planBefore: "learner",
      planAfter: ver.planId,
      amount: ver.amount,
      paymentMode: `Manual UPI (${ver.upiIdUsed})`,
      timestamp: new Date().toISOString(),
    };
    setMembershipHistory((prev) => [histItem, ...prev]);
    if (user && user.id === ver.userId) {
      setUser({ ...user, planType: ver.planId });
    }
    pushToast(`Payment Approved! ${ver.userName} is now on ${ver.planId.toUpperCase()} plan. 🎉`, "success");
  };

  const rejectPayment = (verificationId: string, reason: string) => {
    setPaymentVerifications((prev) =>
      prev.map((v) => (v.id === verificationId ? { ...v, status: "rejected", rejectionReason: reason, verifiedAt: new Date().toISOString() } : v))
    );
    pushToast("Payment rejected. Notification sent to learner.", "info");
  };

  const upgradePlan = (newPlan: PlanTier, mode: string, amount: number) => {
    if (user) {
      const histItem: MembershipHistoryItem = {
        id: `mh-${Date.now()}`,
        userId: user.id,
        userName: user.displayName,
        action: "upgraded",
        planBefore: user.planType,
        planAfter: newPlan,
        amount,
        paymentMode: mode,
        timestamp: new Date().toISOString(),
      };
      setMembershipHistory((prev) => [histItem, ...prev]);
      setUser({ ...user, planType: newPlan });
      
      const newInv: InvoiceItem = {
        invoiceId: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" }),
        userName: user.displayName,
        planName: newPlan === "creator" ? "Creator Plan (क्रिएटर)" : "Organization Plan (ऑर्गनाइजेशन)",
        period: mode.includes("Yearly") ? "Yearly (वार्षिक)" : mode.includes("Lifetime") ? "Lifetime (आजीवन)" : "Monthly (मासिक)",
        amount: Math.round(amount * 0.85),
        gstAmount: Math.round(amount * 0.15),
        totalAmount: amount,
        paymentMode: mode,
        transactionRef: `PAY-${Date.now().toString().slice(-8)}`,
        status: "paid",
      };
      setInvoices((prev) => [newInv, ...prev]);
    }
  };

  const requestCreatorWithdrawal = (amount: number, dest: string) => {
    if (amount > creatorWallet.availableBalance) {
      pushToast("Insufficient available balance for withdrawal!", "error");
      return;
    }
    setCreatorWallet((prev) => ({
      ...prev,
      availableBalance: prev.availableBalance - amount,
      pendingBalance: prev.pendingBalance + amount,
      recentTransactions: [
        {
          id: `tx-${Date.now()}`,
          description: `Withdrawal Request to ${dest} (UPI/Bank Wire)`,
          amount,
          type: "payout",
          date: new Date().toISOString().slice(0, 10),
        },
        ...prev.recentTransactions,
      ],
    }));
    pushToast(`₹${amount} withdrawal requested to ${dest}! Processing within 24h. 💸`, "success");
  };

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("igraph-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const login = (username = "you") => {
    const u = USERS.find((x) => x.username === username) || USERS.find((x) => x.id === "me")!;
    setUser(u);
    pushToast(`Welcome back, ${u.displayName.split(" ")[0]}! 👋`, "success");
  };
  const logout = () => {
    setUser(null);
    pushToast("Logged out. See you soon!", "info");
  };

  const toggleSave = (slug: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
        pushToast("Removed from bookmarks", "info");
      } else {
        next.add(slug);
        pushToast("Saved to bookmarks 🔖", "success");
      }
      return next;
    });
  };
  const toggleLike = (slug: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };
  const markComplete = (slug: string) => {
    setCompleted((prev) => {
      if (prev.has(slug)) return prev;
      const next = new Set(prev);
      next.add(slug);
      pushToast("Completed! +10 XP 🎉", "success");
      return next;
    });
  };

  const toggleFollow = (userId: string, name?: string) => {
    setFollowing((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
        pushToast(`Unfollowed${name ? " " + name : ""}`, "info");
      } else {
        next.add(userId);
        pushToast(`Following${name ? " " + name : ""} ✨`, "success");
      }
      return next;
    });
  };

  const markRead = (id: string) =>
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  let toastId = 0;
  const pushToast = (message: string, type: Toast["type"] = "success") => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200);
  };

  const value: StoreValue = {
    theme,
    toggleTheme,
    user,
    isAuthed: !!user,
    login,
    logout,
    saved,
    toggleSave,
    isSaved: (s) => saved.has(s),
    liked,
    toggleLike,
    isLiked: (s) => liked.has(s),
    completed,
    markComplete,
    isCompleted: (s) => completed.has(s),
    following,
    toggleFollow,
    isFollowing: (id) => following.has(id),
    notifications,
    unreadCount,
    markRead,
    markAllRead,
    toast: pushToast,
    paymentSettings,
    updatePaymentSettings,
    paymentVerifications,
    submitUpiPayment,
    approvePayment,
    rejectPayment,
    membershipHistory,
    creatorWallet,
    requestCreatorWithdrawal,
    invoices,
    upgradePlan,
  };

  return (
    <StoreCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-4 left-1/2 z-[300] flex -translate-x-1/2 flex-col items-center gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className={cn(
                "pointer-events-auto rounded-btn px-4 py-2.5 text-sm font-medium shadow-lg backdrop-blur",
                t.type === "success" && "bg-success/90 text-white",
                t.type === "error" && "bg-danger/90 text-white",
                t.type === "info" && "bg-card/90 text-foreground border border-border"
              )}
            >
              {t.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </StoreCtx.Provider>
  );
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
