import * as React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Plus, ArrowRight } from "lucide-react";
import { STORIES, USERS } from "@/lib/data";
import type { StoryReel } from "@/lib/data";
import { Avatar } from "./ui";
import { cn } from "@/utils/cn";

const userById = (id: string) => USERS.find((u) => u.id === id)!;

export function StoriesBar() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(null);
  const [seen, setSeen] = React.useState<Set<string>>(
    new Set(STORIES.filter((s) => s.seen).map((s) => s.id))
  );

  const markSeen = (id: string) => setSeen((s) => new Set(s).add(id));

  return (
    <div className="mb-8">
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 py-2">
        {/* Your story / add */}
        <button
          onClick={() => setOpenIdx(0)}
          className="flex shrink-0 flex-col items-center gap-1.5"
        >
          <span className="relative grid h-[68px] w-[68px] place-items-center rounded-full">
            <span className={cn("grid h-full w-full place-items-center rounded-full p-[3px]", seen.has(STORIES[0].id) ? "bg-border" : "bg-gradient-to-tr from-primary via-primary-400 to-secondary")}>
              <span className="grid h-full w-full place-items-center rounded-full bg-background p-[2px]">
                <Avatar src={userById("me").avatarUrl} size={56} />
              </span>
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 grid h-6 w-6 place-items-center rounded-full border-2 border-background bg-primary text-white">
              <Plus className="h-3.5 w-3.5" />
            </span>
          </span>
          <span className="w-16 truncate text-center text-xs text-muted">Your story</span>
        </button>

        {STORIES.slice(1).map((reel, i) => {
          const u = userById(reel.userId);
          const isSeen = seen.has(reel.id);
          return (
            <button
              key={reel.id}
              onClick={() => setOpenIdx(i + 1)}
              className="flex shrink-0 flex-col items-center gap-1.5"
            >
              <span className={cn("grid h-[68px] w-[68px] place-items-center rounded-full p-[3px] transition-transform hover:scale-105", isSeen ? "bg-border" : "bg-gradient-to-tr from-primary via-primary-400 to-secondary")}>
                <span className="grid h-full w-full place-items-center rounded-full bg-background p-[2px]">
                  <Avatar src={u.avatarUrl} size={56} />
                </span>
              </span>
              <span className="w-16 truncate text-center text-xs text-muted">{u.displayName.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {openIdx !== null && (
          <StoryViewer
            startIndex={openIdx}
            reels={STORIES}
            onSeen={markSeen}
            onClose={() => setOpenIdx(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function StoryViewer({
  startIndex,
  reels,
  onSeen,
  onClose,
}: {
  startIndex: number;
  reels: StoryReel[];
  onSeen: (id: string) => void;
  onClose: () => void;
}) {
  const [reelIdx, setReelIdx] = React.useState(startIndex);
  const [itemIdx, setItemIdx] = React.useState(0);
  const [progress, setProgress] = React.useState(0);
  const reel = reels[reelIdx];
  const item = reel.items[itemIdx];
  const u = userById(reel.userId);
  const DURATION = 5000;

  React.useEffect(() => {
    onSeen(reel.id);
    setProgress(0);
    const start = Date.now();
    const timer = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / DURATION) * 100);
      setProgress(p);
      if (p >= 100) next();
    }, 40);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reelIdx, itemIdx]);

  const next = () => {
    if (itemIdx < reel.items.length - 1) setItemIdx((i) => i + 1);
    else if (reelIdx < reels.length - 1) { setReelIdx((r) => r + 1); setItemIdx(0); }
    else onClose();
  };
  const prev = () => {
    if (itemIdx > 0) setItemIdx((i) => i - 1);
    else if (reelIdx > 0) { setReelIdx((r) => r - 1); setItemIdx(0); }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] grid place-items-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex aspect-[9/16] max-h-[88vh] w-full max-w-sm flex-col overflow-hidden rounded-3xl shadow-2xl"
        style={{ background: item.bg }}
      >
        {/* progress bars */}
        <div className="absolute inset-x-3 top-3 z-20 flex gap-1">
          {reel.items.map((_, i) => (
            <div key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30">
              <div className="h-full rounded-full bg-white" style={{ width: i < itemIdx ? "100%" : i === itemIdx ? `${progress}%` : "0%" }} />
            </div>
          ))}
        </div>

        {/* header */}
        <div className="absolute inset-x-3 top-6 z-20 flex items-center gap-2">
          <Avatar src={u.avatarUrl} size={34} className="ring-2 ring-white/60" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-white drop-shadow">{u.displayName}</p>
            <p className="text-[11px] text-white/70">{reel.userId === "me" ? "Your story" : "Knowledge burst"}</p>
          </div>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full text-white hover:bg-white/15">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="flex flex-1 flex-col items-center justify-center px-7 text-center text-white"
          >
            <span className="mb-4 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur">
              {item.kind}
            </span>
            <h2 className="text-2xl font-extrabold leading-tight drop-shadow">{item.title}</h2>
            <p className="mt-3 text-white/90">{item.body}</p>
            {item.cta && (
              <Link
                to={item.cta.to}
                onClick={onClose}
                className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black shadow-lg transition-transform hover:scale-105"
              >
                {item.cta.label} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </motion.div>
        </AnimatePresence>

        {/* tap zones */}
        <button onClick={prev} className="absolute inset-y-0 left-0 z-10 w-1/3" aria-label="Previous" />
        <button onClick={next} className="absolute inset-y-0 right-0 z-10 w-1/3" aria-label="Next" />

        {/* desktop arrows */}
        <button onClick={prev} className="absolute left-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/15 p-1.5 text-white hover:bg-white/25 sm:block">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={next} className="absolute right-2 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/15 p-1.5 text-white hover:bg-white/25 sm:block">
          <ChevronRight className="h-5 w-5" />
        </button>
      </motion.div>
    </motion.div>
  );
}
