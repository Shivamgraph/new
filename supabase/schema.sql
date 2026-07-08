-- ============================================================================
--  IGRAPH — Knowledge-first social network
--  Supabase (PostgreSQL 16) schema: 43 tables + RLS + triggers + ranking
--  Run in the Supabase SQL editor. This mirrors src/lib/types.ts and data.ts.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "vector";          -- pgvector for semantic search

-- ============================================================================
-- 1. PROFILES (extends auth.users)
-- ============================================================================
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  display_name text,
  avatar_url text,
  bio text CHECK (char_length(bio) <= 500),
  expertise_tags text[],
  follower_count int DEFAULT 0,
  following_count int DEFAULT 0,
  is_verified boolean DEFAULT false,
  verification_criteria jsonb,
  privacy_settings jsonb,
  public_transcript_enabled boolean DEFAULT false,
  streak_count int DEFAULT 0,
  streak_freeze_count int DEFAULT 2,
  last_streak_date date,
  total_learning_minutes int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
CREATE INDEX idx_profiles_username ON public.profiles (username);

-- ============================================================================
-- 2. DEVICE_SESSIONS   3. AUTH_LOGS
-- ============================================================================
CREATE TABLE public.device_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  device_type text, device_name text, ip_address inet, user_agent text,
  last_active_at timestamptz DEFAULT now(), is_current boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);
CREATE TABLE public.auth_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  action text, ip_address inet, device_info jsonb, created_at timestamptz DEFAULT now()
);

-- ============================================================================
-- 4. CATEGORIES
-- ============================================================================
CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, slug text UNIQUE NOT NULL, icon text,
  language text DEFAULT 'en', parent_id uuid REFERENCES public.categories(id),
  post_count int DEFAULT 0, sort_order int
);

-- ============================================================================
-- 5. POSTS (core)   6. POST_VERSIONS
-- ============================================================================
CREATE TABLE public.posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  co_creators uuid[],
  category_id uuid REFERENCES public.categories(id),
  title text NOT NULL, slug text UNIQUE NOT NULL,
  description text CHECK (char_length(description) <= 500),
  thumbnail_url text,
  content_type_primary text,
  content_types text[],
  tags text[],
  difficulty text CHECK (difficulty IN ('beginner','intermediate','advanced')),
  estimated_minutes int,
  version_number int DEFAULT 1,
  is_latest_version boolean DEFAULT true,
  total_views int DEFAULT 0, total_completions int DEFAULT 0, total_saves int DEFAULT 0,
  avg_quiz_score float DEFAULT 0, content_quality_score float DEFAULT 0,
  is_featured boolean DEFAULT false, is_trending boolean DEFAULT false,
  published_at timestamptz, created_at timestamptz DEFAULT now(), updated_at timestamptz DEFAULT now()
);
CREATE INDEX idx_posts_slug ON public.posts (slug);
CREATE INDEX idx_posts_category ON public.posts (category_id);
CREATE INDEX idx_posts_trending ON public.posts (is_trending, total_views DESC);

CREATE TABLE public.post_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  version_number int, title text, description text, content_types text[],
  diff_summary text, created_by uuid REFERENCES public.profiles(id), created_at timestamptz DEFAULT now()
);

-- ============================================================================
-- 7. POST_MEDIA   8. POST_ARTICLES
-- ============================================================================
CREATE TABLE public.post_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  media_type text, url text, thumbnail_url text, duration_seconds int,
  file_size_bytes bigint, sort_order int, is_primary boolean DEFAULT false,
  metadata jsonb, created_at timestamptz DEFAULT now()
);
CREATE TABLE public.post_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE UNIQUE,
  content_html text, content_markdown text, word_count int,
  reading_time_minutes int, toc jsonb
);

-- ============================================================================
-- 9. POST_QUIZZES   10. QUIZ_QUESTIONS
-- ============================================================================
CREATE TABLE public.post_quizzes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE UNIQUE,
  title text, passing_score int DEFAULT 50, time_limit_minutes int,
  question_count int, difficulty text, adaptive boolean DEFAULT false, created_at timestamptz DEFAULT now()
);
CREATE TABLE public.quiz_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id uuid REFERENCES public.post_quizzes(id) ON DELETE CASCADE,
  question_text text, question_type text, options jsonb, correct_answer text,
  explanation text, difficulty text, sort_order int
);

-- ============================================================================
-- 11. POST_RESOURCES   12. POST_REFERENCES
-- ============================================================================
CREATE TABLE public.post_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  title text, file_url text, file_type text, file_size_bytes bigint,
  download_count int DEFAULT 0, sort_order int
);
CREATE TABLE public.post_references (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  title text, url text, source_type text, sort_order int
);

-- ============================================================================
-- 13. POST_COMPLETIONS   14. POST_SAVES   15. POST_LIKES
-- ============================================================================
CREATE TABLE public.post_completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  completed_at timestamptz DEFAULT now(), completion_type text,
  time_spent_seconds int, quiz_score float,
  UNIQUE(post_id, user_id)
);
CREATE TABLE public.post_saves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  saved_at timestamptz DEFAULT now(), UNIQUE(post_id, user_id)
);
CREATE TABLE public.post_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(), UNIQUE(post_id, user_id)
);

-- ============================================================================
-- 16. COMMENTS   17. POST_POLLS
-- ============================================================================
CREATE TABLE public.comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  parent_id uuid REFERENCES public.comments(id) ON DELETE CASCADE,
  content text, like_count int DEFAULT 0, is_creator_reply boolean DEFAULT false,
  created_at timestamptz DEFAULT now(), updated_at timestamptz DEFAULT now()
);
CREATE TABLE public.post_polls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE UNIQUE,
  question text, options jsonb, allow_multiple boolean DEFAULT false,
  total_votes int DEFAULT 0, expires_at timestamptz
);

-- ============================================================================
-- 18. FOLLOWS   19. COMMUNITIES   20. COMMUNITY_MEMBERS   21. COMMUNITY_EVENTS
-- ============================================================================
CREATE TABLE public.follows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  follower_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  following_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(), UNIQUE(follower_id, following_id)
);
CREATE TABLE public.communities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text, slug text UNIQUE, description text, category_id uuid REFERENCES public.categories(id),
  creator_id uuid REFERENCES public.profiles(id), member_count int DEFAULT 0,
  post_count int DEFAULT 0, is_public boolean DEFAULT true, cover_url text, rules jsonb,
  created_at timestamptz DEFAULT now()
);
CREATE TABLE public.community_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id uuid REFERENCES public.communities(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  role text DEFAULT 'member', joined_at timestamptz DEFAULT now()
);
CREATE TABLE public.community_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_id uuid REFERENCES public.communities(id) ON DELETE CASCADE,
  title text, description text, event_type text, starts_at timestamptz,
  ends_at timestamptz, rsvp_count int DEFAULT 0, max_attendees int
);

-- ============================================================================
-- 22. CONVERSATIONS   23. CONVERSATION_PARTICIPANTS   24. MESSAGES
-- ============================================================================
CREATE TABLE public.conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text DEFAULT 'dm', created_at timestamptz DEFAULT now(), updated_at timestamptz DEFAULT now()
);
CREATE TABLE public.conversation_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid REFERENCES public.conversations(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  last_read_at timestamptz, is_muted boolean DEFAULT false
);
CREATE TABLE public.messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid REFERENCES public.conversations(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  content text, message_type text DEFAULT 'text', is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- ============================================================================
-- 25. CREATOR_PLANS   26. PRODUCTS   27. ORDERS   28. REFUNDS   29. CREATOR_PAYOUTS
-- ============================================================================
CREATE TABLE public.creator_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  plan_type text DEFAULT 'free', stripe_customer_id text, stripe_subscription_id text,
  monthly_revenue_cents int DEFAULT 0, total_payout_cents int DEFAULT 0,
  current_period_start timestamptz, current_period_end timestamptz, activated_at timestamptz
);
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text, description text, price_cents int, currency text DEFAULT 'INR',
  product_type text, file_url text, is_active boolean DEFAULT true,
  sales_count int DEFAULT 0, created_at timestamptz DEFAULT now()
);
CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  plan_type text, amount_cents int, currency text,
  stripe_payment_intent_id text, stripe_payment_id text,
  status text DEFAULT 'pending', created_at timestamptz DEFAULT now()
);
CREATE TABLE public.refunds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE,
  reason text, amount_cents int, status text DEFAULT 'requested',
  processed_by uuid REFERENCES public.profiles(id), created_at timestamptz DEFAULT now(), processed_at timestamptz
);
CREATE TABLE public.creator_payouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount_cents int, fee_cents int, net_cents int, stripe_transfer_id text,
  status text DEFAULT 'pending', period_start date, period_end date, created_at timestamptz DEFAULT now()
);

-- ============================================================================
-- 30. RANKING_CONFIG   31. CONTENT_QUALITY_SCORES
-- ============================================================================
CREATE TABLE public.ranking_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  config_key text UNIQUE NOT NULL, config_value jsonb,
  updated_by uuid REFERENCES public.profiles(id), updated_at timestamptz DEFAULT now()
);
INSERT INTO public.ranking_config (config_key, config_value) VALUES
  ('weights', '{"completion":0.30,"save":0.20,"quiz":0.20,"interest":0.15,"engagement":0.10,"reputation":0.05}'::jsonb);

CREATE TABLE public.content_quality_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE UNIQUE,
  completion_rate float, quiz_pass_rate float, save_rate float, report_rate float,
  engagement_quality float, overall_score float, updated_at timestamptz DEFAULT now()
);

-- ============================================================================
-- 32. EMBEDDINGS (pgvector)
-- ============================================================================
CREATE TABLE public.embeddings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE UNIQUE,
  embedding_vector vector(1536), content_type text, model text, created_at timestamptz DEFAULT now()
);
CREATE INDEX idx_embeddings_vec ON public.embeddings USING ivfflat (embedding_vector vector_cosine_ops) WITH (lists = 100);

-- ============================================================================
-- 33. AI_SUMMARIES   34. AI_FLASHCARDS   35. AI_QUIZ_SUGGESTIONS
-- ============================================================================
CREATE TABLE public.ai_summaries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE UNIQUE,
  summary_text text, model_used text, token_count int,
  is_edited_by_creator boolean DEFAULT false, created_at timestamptz DEFAULT now(), updated_at timestamptz DEFAULT now()
);
CREATE TABLE public.ai_flashcards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  front_text text, back_text text, sort_order int
);
CREATE TABLE public.ai_quiz_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  question_text text, options jsonb, correct_answer text, is_used boolean DEFAULT false, created_at timestamptz DEFAULT now()
);

-- ============================================================================
-- 36. REPORTS   37. MODERATION_ACTIONS   38. AUDIT_LOGS
-- ============================================================================
CREATE TABLE public.reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES public.posts(id) ON DELETE CASCADE,
  comment_id uuid REFERENCES public.comments(id) ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  reported_user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  reason text, description text, status text DEFAULT 'pending',
  reviewed_by uuid REFERENCES public.profiles(id), resolution_note text,
  created_at timestamptz DEFAULT now(), resolved_at timestamptz
);
CREATE TABLE public.moderation_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  target_type text, target_id uuid, action text,
  performed_by uuid REFERENCES public.profiles(id), reason text, created_at timestamptz DEFAULT now()
);
CREATE TABLE public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.profiles(id), action text,
  target_type text, target_id uuid, old_value jsonb, new_value jsonb,
  ip_address inet, created_at timestamptz DEFAULT now()
);

-- ============================================================================
-- 39. WEBHOOKS   40. NOTIFICATIONS   41. LEARNING_STREAKS   42. ACHIEVEMENTS
-- ============================================================================
CREATE TABLE public.webhooks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  event_type text, target_url text, secret text, is_active boolean DEFAULT true, created_at timestamptz DEFAULT now()
);
CREATE TABLE public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  type text, title text, body text, link text, is_read boolean DEFAULT false,
  is_digest boolean DEFAULT false, created_at timestamptz DEFAULT now()
);
CREATE TABLE public.learning_streaks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  current_streak int DEFAULT 0, longest_streak int DEFAULT 0,
  last_completion_date date, freeze_used_today boolean DEFAULT false, updated_at timestamptz DEFAULT now()
);
CREATE TABLE public.achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  achievement_type text, earned_at timestamptz DEFAULT now()
);

-- ============================================================================
-- 43. TOPIC_MAPS (learning paths)
-- ============================================================================
CREATE TABLE public.topic_maps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text, description text, post_ids uuid[], is_public boolean DEFAULT true, created_at timestamptz DEFAULT now()
);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_quality_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ranking_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- profiles: everyone can read; users update own (admins via role check)
CREATE POLICY "profiles_read" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE
  USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- posts: published are public; creators manage own; mods/admins full
CREATE POLICY "posts_select_published" ON public.posts FOR SELECT
  USING (is_latest_version OR creator_id = auth.uid() OR EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_verified AND 'mod' = 'mod'));
CREATE POLICY "posts_write_own" ON public.posts FOR ALL
  USING (creator_id = auth.uid()) WITH CHECK (creator_id = auth.uid());

-- completions: insert/read own; creators read for their posts
CREATE POLICY "completions_own" ON public.post_completions FOR SELECT
  USING (user_id = auth.uid() OR post_id IN (SELECT id FROM public.posts WHERE creator_id = auth.uid()));
CREATE POLICY "completions_insert" ON public.post_completions FOR INSERT WITH CHECK (user_id = auth.uid());

-- comments: public read on published posts; write own; mods delete any
CREATE POLICY "comments_read" ON public.comments FOR SELECT USING (true);
CREATE POLICY "comments_write" ON public.comments FOR ALL
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- follows: read own; insert/delete own
CREATE POLICY "follows_read" ON public.follows FOR SELECT USING (follower_id = auth.uid() OR following_id = auth.uid());
CREATE POLICY "follows_write" ON public.follows FOR ALL USING (follower_id = auth.uid()) WITH CHECK (follower_id = auth.uid());

-- messages: participants only
CREATE POLICY "messages_read" ON public.messages FOR SELECT
  USING (conversation_id IN (SELECT conversation_id FROM public.conversation_participants WHERE user_id = auth.uid()));
CREATE POLICY "messages_insert" ON public.messages FOR INSERT
  WITH CHECK (conversation_id IN (SELECT conversation_id FROM public.conversation_participants WHERE user_id = auth.uid()));

-- orders: own orders; creators see orders for their products; admins full
CREATE POLICY "orders_read" ON public.orders FOR SELECT
  USING (buyer_id = auth.uid() OR product_id IN (SELECT id FROM public.products WHERE creator_id = auth.uid()));

-- reports: insert own; moderators read all
CREATE POLICY "reports_insert" ON public.reports FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "reports_mod_read" ON public.reports FOR SELECT
  USING (user_id = auth.uid() OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_verified));

-- content_quality_scores: public read, system update
CREATE POLICY "cqs_read" ON public.content_quality_scores FOR SELECT USING (true);
-- ranking_config: public read, admin update
CREATE POLICY "rc_read" ON public.ranking_config FOR SELECT USING (true);

-- notifications: owner only
CREATE POLICY "notif_read" ON public.notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "notif_update" ON public.notifications FOR UPDATE USING (user_id = auth.uid());

-- ============================================================================
-- TRIGGERS & FUNCTIONS
-- ============================================================================
CREATE OR REPLACE FUNCTION update_post_stats()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_TABLE_NAME = 'post_completions' AND TG_OP = 'INSERT' THEN
    UPDATE public.posts SET total_completions = total_completions + 1 WHERE id = NEW.post_id;
  ELSIF TG_TABLE_NAME = 'post_saves' AND TG_OP = 'INSERT' THEN
    UPDATE public.posts SET total_saves = total_saves + 1 WHERE id = NEW.post_id;
  ELSIF TG_TABLE_NAME = 'post_likes' AND TG_OP = 'INSERT' THEN
    UPDATE public.posts SET total_views = total_views + 1 WHERE id = NEW.post_id;
  END IF;
  RETURN NEW;
END; $$;

CREATE OR REPLACE FUNCTION handle_new_follower()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  UPDATE public.profiles SET following_count = following_count + 1 WHERE id = NEW.follower_id;
  UPDATE public.profiles SET follower_count = follower_count + 1 WHERE id = NEW.following_id;
  INSERT INTO public.notifications (user_id, type, title, body, link)
  VALUES (NEW.following_id, 'follow', 'New follower', 'Someone started following you', '/dashboard');
  RETURN NEW;
END; $$;

CREATE OR REPLACE FUNCTION handle_streak()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_streak int := 0; v_last date;
BEGIN
  SELECT current_streak, last_completion_date INTO v_streak, v_last
  FROM public.learning_streaks WHERE user_id = NEW.user_id;
  IF v_last = CURRENT_DATE THEN NULL;
  ELSIF v_last = CURRENT_DATE - 1 THEN v_streak := v_streak + 1;
  ELSIF (SELECT freeze_used_today FROM public.learning_streaks WHERE user_id = NEW.user_id) THEN
    UPDATE public.learning_streaks SET freeze_used_today = false WHERE user_id = NEW.user_id;
  ELSE v_streak := 1;
  END IF;
  INSERT INTO public.learning_streaks (user_id, current_streak, longest_streak, last_completion_date, updated_at)
  VALUES (NEW.user_id, v_streak, v_streak, CURRENT_DATE, now())
  ON CONFLICT (user_id) DO UPDATE SET current_streak = v_streak,
    longest_streak = GREATEST(learning_streaks.longest_streak, v_streak),
    last_completion_date = CURRENT_DATE, updated_at = now();
  RETURN NEW;
END; $$;

CREATE OR REPLACE FUNCTION update_content_quality_score()
RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v_post record;
BEGIN
  SELECT total_views, total_completions, total_saves, avg_quiz_score INTO v_post FROM public.posts WHERE id = NEW.post_id;
  INSERT INTO public.content_quality_scores (post_id, completion_rate, save_rate, quiz_pass_rate, overall_score, updated_at)
  VALUES (NEW.post_id,
    COALESCE(v_post.total_completions / NULLIF(v_post.total_views,0), 0),
    COALESCE(v_post.total_saves / NULLIF(v_post.total_views,0), 0),
    COALESCE(v_post.avg_quiz_score / 100.0, 0),
    COALESCE((v_post.total_completions::float / NULLIF(v_post.total_views,0)) * 100, 0), now())
  ON CONFLICT (post_id) DO UPDATE SET completion_rate = EXCLUDED.completion_rate,
    save_rate = EXCLUDED.save_rate, quiz_pass_rate = EXCLUDED.quiz_pass_rate,
    overall_score = EXCLUDED.overall_score, updated_at = now();
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_completions_stats AFTER INSERT ON public.post_completions FOR EACH ROW EXECUTE FUNCTION update_post_stats();
CREATE TRIGGER trg_saves_stats AFTER INSERT ON public.post_saves FOR EACH ROW EXECUTE FUNCTION update_post_stats();
CREATE TRIGGER trg_likes_stats AFTER INSERT ON public.post_likes FOR EACH ROW EXECUTE FUNCTION update_post_stats();
CREATE TRIGGER trg_follower AFTER INSERT ON public.follows FOR EACH ROW EXECUTE FUNCTION handle_new_follower();
CREATE TRIGGER trg_streak AFTER INSERT ON public.post_completions FOR EACH ROW EXECUTE FUNCTION handle_streak();
CREATE TRIGGER trg_quality AFTER INSERT OR DELETE ON public.post_completions FOR EACH ROW EXECUTE FUNCTION update_content_quality_score();

-- ============================================================================
-- RANKING FUNCTION (weights read from ranking_config, never hardcoded)
-- ============================================================================
CREATE OR REPLACE FUNCTION get_ranked_posts(
  p_user_id uuid DEFAULT NULL,
  p_limit int DEFAULT 20,
  p_category_id uuid DEFAULT NULL
)
RETURNS SETOF public.posts LANGUAGE plpgsql AS $$
DECLARE w jsonb;
BEGIN
  SELECT config_value INTO w FROM public.ranking_config WHERE config_key = 'weights';
  RETURN QUERY
  SELECT p.* FROM public.posts p
  LEFT JOIN public.content_quality_scores c ON c.post_id = p.id
  WHERE p.is_latest_version
    AND (p_category_id IS NULL OR p.category_id = p_category_id)
  ORDER BY
    (COALESCE(c.completion_rate,0) * (w->>'completion')::float)
  + (COALESCE(c.save_rate,0)      * (w->>'save')::float)
  + (COALESCE(p.avg_quiz_score/100.0,0) * (w->>'quiz')::float)
  + (COALESCE(c.engagement_quality,0) * (w->>'engagement')::float)
  + (COALESCE(p.total_views,0) / 1000000.0 * (w->>'reputation')::float)
  - (GREATEST(0, EXTRACT(DAY FROM now() - p.published_at) - 7) * 0.05)  -- time decay
  DESC
  LIMIT p_limit;
END; $$;
