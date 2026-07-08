// ============================================================
// IGRAPH — Core domain types (mirror Supabase schema)
// ============================================================

export type ContentType =
  | "video"
  | "article"
  | "pdf"
  | "audio"
  | "quiz"
  | "image";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  language: string;
  postCount: number;
}

export interface Profile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  expertiseTags: string[];
  followerCount: number;
  followingCount: number;
  isVerified: boolean;
  streakCount: number;
  totalLearningMinutes: number;
  planType: "free" | "pro" | "enterprise" | "learner" | "creator" | "organization";
  publicTranscriptEnabled: boolean;
  joinedAt: string;
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  questionType: "mcq" | "true_false" | "fill_blank";
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface Quiz {
  id: string;
  title: string;
  passingScore: number;
  timeLimitMinutes: number | null;
  questionCount: number;
  difficulty: "easy" | "medium" | "hard";
  questions: QuizQuestion[];
}

export interface ArticleSection {
  heading: string;
  level: number;
  html: string;
}

export interface PostMedia {
  id: string;
  mediaType: "video" | "image" | "audio" | "pdf";
  url: string;
  thumbnailUrl: string;
  durationSeconds?: number;
  isPrimary?: boolean;
  caption?: string;
}

export interface Resource {
  id: string;
  title: string;
  fileUrl: string;
  fileType: "pdf" | "xlsx" | "zip" | "code";
  fileSizeBytes: number;
  downloadCount: number;
}

export interface Reference {
  id: string;
  title: string;
  url: string;
  sourceType: "book" | "paper" | "website" | "video";
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  isCreatorReply: boolean;
  content: string;
  likeCount: number;
  createdAt: string;
  replies: Comment[];
}

export interface Post {
  id: string;
  creatorId: string;
  categoryId: string;
  title: string;
  slug: string;
  description: string;
  thumbnailUrl: string;
  contentTypes: ContentType[];
  contentTypesPrimary: ContentType;
  tags: string[];
  difficulty: Difficulty;
  estimatedMinutes: number;
  totalViews: number;
  totalCompletions: number;
  totalSaves: number;
  totalLikes: number;
  avgQuizScore: number;
  contentQualityScore: number;
  isFeatured: boolean;
  isTrending: boolean;
  publishedAt: string;
  // enriched
  creator: Profile;
  category: Category;
  video?: PostMedia;
  images: PostMedia[];
  audio?: PostMedia;
  pdf?: PostMedia;
  articleHtml: string;
  articleSections: ArticleSection[];
  quiz?: Quiz;
  resources: Resource[];
  references: Reference[];
  aiSummary: string;
  flashcards: { id: string; front: string; back: string }[];
  comments: Comment[];
  relatedSlugs: string[];
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  coverUrl: string;
  memberCount: number;
  postCount: number;
  isPublic: boolean;
  creatorName: string;
  tags: string[];
}

export interface TopicMap {
  id: string;
  slug: string;
  title: string;
  description: string;
  creatorName: string;
  postSlugs: string[];
  isPublic: boolean;
}

export interface Notification {
  id: string;
  type: "follow" | "like" | "comment" | "quiz_result" | "streak" | "payment" | "completion";
  title: string;
  body: string;
  link: string;
  isRead: boolean;
  createdAt: string;
}

export interface Achievement {
  id: string;
  type: string;
  label: string;
  description: string;
  icon: string;
  earnedAt: string;
}

export interface Conversation {
  id: string;
  name: string;
  avatar?: string;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
  online: boolean;
  messages: {
    id: string;
    senderId: string;
    senderName: string;
    content: string;
    createdAt: string;
    isRead: boolean;
  }[];
}

export interface ReportItem {
  id: string;
  targetType: "post" | "comment" | "user";
  targetTitle: string;
  reporterName: string;
  reason: string;
  description: string;
  status: "pending" | "reviewed" | "resolved" | "dismissed";
  createdAt: string;
}

export interface OrderItem {
  id: string;
  buyerName: string;
  productTitle: string;
  amountCents: number;
  currency: string;
  status: "pending" | "completed" | "failed" | "refunded";
  createdAt: string;
}

export interface PayoutItem {
  id: string;
  creatorName: string;
  amountCents: number;
  feeCents: number;
  netCents: number;
  status: "pending" | "paid" | "failed";
  periodStart: string;
  periodEnd: string;
}

export interface RankingWeight {
  key: string;
  label: string;
  weight: number;
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  avatar: string;
  xp: number;
  streak: number;
}

export type PlanTier = "learner" | "creator" | "organization";
export type BillingPeriod = "monthly" | "yearly" | "lifetime";

export interface PaymentSettings {
  upiId: string;
  razorpayKeyId: string;
  razorpaySecret: string;
  paymentMode: "manual_upi" | "razorpay";
}

export interface PaymentVerification {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planId: PlanTier;
  period: BillingPeriod;
  amount: number;
  utrTransactionId: string;
  upiIdUsed: string;
  screenshotName: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  verifiedAt?: string;
  rejectionReason?: string;
}

export interface MembershipHistoryItem {
  id: string;
  userId: string;
  userName: string;
  action: "activated" | "renewed" | "upgraded" | "cancelled" | "rejected";
  planBefore: string;
  planAfter: string;
  amount: number;
  paymentMode: string;
  timestamp: string;
}

export interface CreatorWallet {
  creatorId: string;
  creatorName: string;
  availableBalance: number;
  pendingBalance: number;
  totalEarned: number;
  revenueSharePct: number; // 85%
  recentTransactions: {
    id: string;
    description: string;
    amount: number;
    type: "credit" | "payout";
    date: string;
  }[];
}

export interface InvoiceItem {
  invoiceId: string;
  date: string;
  userName: string;
  planName: string;
  period: string;
  amount: number;
  gstAmount: number;
  totalAmount: number;
  paymentMode: string;
  transactionRef: string;
  status: "paid" | "pending";
}
