import * as React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Heart, UserPlus, FileText, Trophy, MessageSquare } from "lucide-react";
import { ACTIVITY, POST_BY_SLUG, USERS, timeAgo } from "@/lib/data";
import type { ActivityItem } from "@/lib/data";
import { Avatar } from "./ui";

const userById = (id: string) => USERS.find((u) => u.id === id)!;

const verb: Record<ActivityItem["action"], { icon: React.ReactNode; text: (a: ActivityItem) => React.ReactNode; color: string }> = {
  completed: { icon: <CheckCircle2 className="h-3.5 w-3.5" />, color: "text-success", text: (a) => <>completed <b>{POST_BY_SLUG[a.targetSlug!]?.title.slice(0, 34)}…</b></> },
  liked: { icon: <Heart className="h-3.5 w-3.5" />, color: "text-danger", text: (a) => <>liked <b>{POST_BY_SLUG[a.targetSlug!]?.title.slice(0, 34)}…</b></> },
  followed: { icon: <UserPlus className="h-3.5 w-3.5" />, color: "text-primary", text: (a) => <>started following <b>{a.targetName}</b></> },
  published: { icon: <FileText className="h-3.5 w-3.5" />, color: "text-primary", text: (a) => <>published <b>{POST_BY_SLUG[a.targetSlug!]?.title.slice(0, 34)}…</b></> },
  achieved: { icon: <Trophy className="h-3.5 w-3.5" />, color: "text-secondary", text: (a) => <>earned <b>{a.targetName}</b></> },
  commented: { icon: <MessageSquare className="h-3.5 w-3.5" />, color: "text-primary", text: (a) => <>commented on <b>{POST_BY_SLUG[a.targetSlug!]?.title.slice(0, 30)}…</b></> },
};

export function ActivityFeed({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-1.5">
      {ACTIVITY.slice(0, compact ? 6 : ACTIVITY.length).map((a, i) => {
        const u = userById(a.userId);
        const v = verb[a.action];
        const to = a.targetSlug ? `/post/${a.targetSlug}` : `/creator/${u.username}`;
        return (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
          >
            <Link to={to} className="group flex items-center gap-3 rounded-btn p-2 transition-colors hover:bg-surface">
              <div className="relative">
                <Avatar src={u.avatarUrl} size={38} ring={u.isVerified} />
                <span className={`absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full border-2 border-card bg-card ${v.color}`}>
                  {v.icon}
                </span>
              </div>
              <div className="min-w-0 flex-1 text-sm leading-tight">
                <p className="truncate">
                  <Link to={`/creator/${u.username}`} className="font-semibold hover:text-primary">{u.displayName}</Link>{" "}
                  <span className="text-muted">{v.text(a)}</span>
                </p>
                <p className="text-xs text-muted">{timeAgo(a.createdAt)}</p>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
