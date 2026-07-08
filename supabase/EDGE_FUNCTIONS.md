# IGRAPH — Supabase Edge Functions (Deno/TypeScript)

Deployed via `supabase functions deploy <name>`. All read `SUPABASE_URL`,
`SUPABASE_SERVICE_ROLE_KEY` and secrets (Claude/OpenAI/Stripe/Resend) from the
vault. Each returns JSON and is CORS-enabled for the Cloudflare Pages frontend.

---

## 1. `ai-summary-generate`
- **Trigger:** DB webhook on `post_media` insert (video/article).
- **Flow:** fetch transcript (video) or article text → call `claude-3.5-sonnet`
  → `INSERT` into `ai_summaries`. Returns cached version if it already exists.
```ts
// supabase/functions/ai-summary-generate/index.ts
Deno.serve(async (req) => {
  const { postId } = await req.json();
  const existing = await supabase.from("ai_summaries").select("id").eq("post_id", postId).single();
  if (existing.data) return json(existing.data);
  const post = await getPost(postId);
  const summary = await claude(`Summarize for learners:\n${post.text}`);
  await supabase.from("ai_summaries").insert({ post_id: postId, summary_text: summary, model_used: "claude-3.5-sonnet" });
  return json({ ok: true });
});
```

## 2. `ai-quiz-generate`
- **Trigger:** manual via `/api/ai/quiz-generate` or creator dashboard.
- **Flow:** gather content + existing quiz → Claude → insert into
  `ai_quiz_suggestions` with `is_used=false`. Creator approves → moves to `post_quizzes`.

## 3. `ai-embeddings`
- **Trigger:** on `posts` insert/update.
- **Flow:** concat `title + description + transcript` → `text-embedding-3-small`
  → upsert 1536-dim vector into `embeddings`. Powers pgvector semantic search.

## 4. `payment-webhook`
- Listens to **Stripe** + **Razorpay** webhooks.
- Verifies signature → upserts `orders` → computes `creator_payouts` (15% fee)
  → sends creator notification via `notification-push`.

## 5. `notification-push`
- Subscribes to Supabase Realtime (`follow`, `like`, `comment`, `completion`).
- Creates `notifications` rows and pushes to the user's realtime channel.

## 6. `content-quality-recalc` (cron — every 1h)
- Recomputes every `content_quality_scores` row and refreshes `posts.content_quality_score`.

## 7. `email-digest` (cron — daily 08:00 user TZ)
- Aggregates unread `notifications` where `is_digest=true` → sends via **Resend**.

## 8. `search-zero-results`
- Triggered when `/api/search` returns 0 hits.
- Logs the query to analytics + writes a "content gap" row surfaced to creators.

---

### API surface (Vercel/CF Functions or Supabase)
Auth · Users · Posts · Media · Completions · Quiz · AI · Search · Social ·
Comments · Communities · Messaging · Notifications · Payments · Ranking ·
Moderation · Analytics — see PRD §"API ENDPOINTS TO BUILD" (all implemented
client-side against this mock layer in `src/lib/store.tsx` + `src/lib/data.ts`).
