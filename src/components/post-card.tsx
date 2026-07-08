import * as React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bookmark,
  Heart,
  Eye,
  CheckCircle2,
  Clock,
  PlayCircle,
  FileText,
  Headphones,
  FileImage,
} from "lucide-react";
import type { ContentType, Post } from "@/lib/types";
import { Avatar, Badge } from "./ui";
import { useStore } from "@/lib/store";
import { formatNumber, formatDuration } from "@/lib/data";
import { cn } from "@/utils/cn";

const typeIcon: Record<ContentType, React.ReactNode> = {
  video: <PlayCircle className="h-3.5 w-3.5" />,
  article: <FileText className="h-3.5 w-3.5" />,
  audio: <Headphones className="h-3.5 w-3.5" />,
  pdf: <FileText className="h-3.5 w-3.5" />,
  image: <FileImage className="h-3.5 w-3.5" />,
  quiz: <CheckCircle2 className="h-3.5 w-3.5" />,
};

const diffColor: Record<string, string> = {
  beginner: "success",
  intermediate: "secondary",
  advanced: "danger",
} as Record<string, string>;

export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const { isSaved, toggleSave, isLiked, toggleLike, isCompleted } = useStore();
  const saved = isSaved(post.slug);
  const liked = isLiked(post.slug);
  const done = isCompleted(post.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      whileHover={{ y: -4 }}
      className="group card flex flex-col overflow-hidden"
    >
      <Link to={`/post/${post.slug}`} className="relative block aspect-video overflow-hidden">
        <img
          src={post.thumbnailUrl}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1">
          {post.contentTypes.slice(0, 4).map((t) => (
            <span key={t} className="rounded-[4px] bg-black/55 p-1 text-white backdrop-blur">
              {typeIcon[t]}
            </span>
          ))}
        </div>
        {post.isTrending && (
          <span className="absolute right-3 top-3 rounded-[4px] bg-secondary px-2 py-0.5 text-[11px] font-bold text-black">
            🔥 Trending
          </span>
        )}
        {post.contentTypesPrimary === "video" && post.video && (
          <span className="absolute bottom-3 right-3 rounded-[4px] bg-black/65 px-1.5 py-0.5 text-[11px] font-medium text-white">
            {formatDuration(post.video.durationSeconds)}
          </span>
        )}
        {done && (
          <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-[4px] bg-success px-1.5 py-0.5 text-[11px] font-bold text-white">
            <CheckCircle2 className="h-3 w-3" /> Done
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2 text-xs text-muted">
          <Badge variant={diffColor[post.difficulty] as any}>{post.difficulty}</Badge>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.estimatedMinutes}m</span>
        </div>
        <Link to={`/post/${post.slug}`} className="line-clamp-2 font-semibold leading-snug hover:text-primary">
          {post.title}
        </Link>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted">{post.description}</p>

        <div className="mt-3 flex items-center gap-2">
          <Link to={`/creator/${post.creator.username}`}>
            <Avatar src={post.creator.avatarUrl} size={26} ring={post.creator.isVerified} />
          </Link>
          <Link to={`/creator/${post.creator.username}`} className="flex min-w-0 items-center gap-1 text-sm">
            <span className="truncate font-medium hover:text-primary">{post.creator.displayName}</span>
            {post.creator.isVerified && <Badge variant="primary" className="px-1 py-0">✓</Badge>}
          </Link>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="flex items-center gap-1" title="Views"><Eye className="h-3.5 w-3.5" /> {formatNumber(post.totalViews)}</span>
            <span className="flex items-center gap-1" title="Completions"><CheckCircle2 className="h-3.5 w-3.5" /> {formatNumber(post.totalCompletions)}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => toggleLike(post.slug)}
              className={cn("grid h-8 w-8 place-items-center rounded-btn hover:bg-surface", liked ? "text-danger" : "text-muted")}
              aria-label="Like"
            >
              <Heart className={cn("h-4 w-4", liked && "fill-current")} />
            </button>
            <button
              onClick={() => toggleSave(post.slug)}
              className={cn("grid h-8 w-8 place-items-center rounded-btn hover:bg-surface", saved ? "text-primary" : "text-muted")}
              aria-label="Save"
            >
              <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
