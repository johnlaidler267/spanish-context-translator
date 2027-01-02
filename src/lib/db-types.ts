/**
 * TypeScript types mirroring the Supabase database schema.
 * Keep in sync with supabase/migrations (e.g. 0001_subscription_management.sql, 0012_discover_catalog.sql, 0016_reading_progress.sql, 0022_reading_progress_sentence_index.sql, 0024_reading_progress_recap.sql, 0026_shared_translation_cache.sql, 0043_user_epub_translations.sql, 0027_saved_words.sql, 0028_saved_words_practice.sql, 0035_signup_sources.sql, 0036_landing_events.sql, 0044_daily_challenge_events.sql, 0045_client_errors.sql, 0046_written_sentences.sql, 0047_common_word_reviews.sql, 0048_common_word_gave_other.sql, 0049_upgrade_interest_events.sql).
 *
 * Usage with the Supabase client:
 *   import { createClient } from '@supabase/supabase-js'
 *   import type { Database } from '@/lib/db-types'
 *   const supabase = createClient<Database>(url, key)
 *
 *   // Fully typed queries:
 *   const { data } = await supabase
 *     .from('user_subscriptions')
 *     .select('*')
 *     .eq('user_id', userId)
 *     .is('archived_at', null)
 *     .single()
 *   // data is UserSubscriptionRow | null
 */

import type { LandingEvent } from "@/lib/landing-events"
import type { TierId } from "@/lib/subscription/tiers"

// ─── Enum mirrors ─────────────────────────────────────────

/** Mirrors the `billing_interval` SQL enum. */
export type DbBillingInterval = "monthly" | "annual"

/** Mirrors the `subscription_status` SQL enum. */
export type SubscriptionStatus =
  | "trialing"
  | "active"
  | "past_due"
  | "paused"
  | "canceled"
  | "incomplete"
  | "incomplete_expired"
  | "unpaid"

/** Mirrors the `invoice_status` SQL enum. */
export type InvoiceStatus = "draft" | "open" | "paid" | "void" | "uncollectible"

/** Mirrors `discover_content_type` (see supabase/migrations/0012_discover_catalog.sql). */
export type DiscoverContentType = "book" | "article" | "song" | "poem"

/** Mirrors `discover_difficulty`. */
export type DiscoverDifficulty = "beginner" | "intermediate" | "advanced"

// ─── Row types ───────────────────────────────────────────────

/**
 * Full database row from `public.user_subscriptions`.
 *
 * NB: `type`, not `interface` — postgrest-js's GenericTable/GenericView
 * constraints require each Row/Insert/Update to structurally satisfy
 * `Record<string, unknown>`, which a plain `interface` does not do in a
 * conditional-type `extends` check (TS quirk: interfaces don't get an
 * implicit index signature there, even identically-shaped `type` aliases
 * do). Using `interface` here silently collapsed every query's inferred
 * row type to `never`. This is also why `supabase gen types typescript`
 * always emits `type`, never `interface`.
 */
export type UserSubscriptionRow = {
  id: string
  user_id: string
  plan_id: TierId
  billing_interval: DbBillingInterval
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  status: SubscriptionStatus
  current_period_start: string | null   // ISO 8601 timestamptz
  current_period_end: string | null     // ISO 8601 timestamptz — aka next_billing_date
  trial_start: string | null
  trial_end: string | null
  cancel_at_period_end: boolean
  canceled_at: string | null
  cancellation_reason: string | null
  /** Set when status becomes past_due; grace-period start (added in 0007_error_handling). */
  past_due_since: string | null
  archived_at: string | null
  created_at: string
  updated_at: string
}

/** Full database row from `public.usage_records`. See UserSubscriptionRow for why `type`, not `interface`. */
export type UsageRecordRow = {
  id: string
  user_id: string
  subscription_id: string
  period_start: string                  // ISO 8601 timestamptz
  period_end: string                    // ISO 8601 timestamptz
  texts_processed: number
  chunks_returned: number
  pages_processed: number
  chars_processed: number
  api_calls: number
  voice_requests: number
  created_at: string
  updated_at: string
}

/** Full database row from `public.billing_invoices`. See UserSubscriptionRow for why `type`, not `interface`. */
export type BillingInvoiceRow = {
  id: string
  user_id: string
  subscription_id: string | null
  stripe_invoice_id: string
  stripe_charge_id: string | null
  stripe_payment_intent_id: string | null
  amount_due_cents: number
  amount_paid_cents: number
  amount_remaining_cents: number
  currency: string
  status: InvoiceStatus
  billing_reason: string | null
  collection_method: string | null
  invoice_date: string | null
  due_date: string | null
  paid_at: string | null
  voided_at: string | null
  period_start: string | null
  period_end: string | null
  invoice_pdf_url: string | null
  hosted_invoice_url: string | null
  stripe_payload: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

/** Full database row from `public.discover_curators` — an allowlist gating discover_items writes (see 0023_restore_discover_curators.sql). Read-only from the client: RLS only lets a user see their own row. */
export type DiscoverCuratorRow = {
  user_id: string
}

/** Full database row from `public.discover_items`. See UserSubscriptionRow for why `type`, not `interface`. */
export type DiscoverItemRow = {
  id: string
  title: string
  author: string
  type: DiscoverContentType
  difficulty: DiscoverDifficulty
  word_count: number
  language: string
  cover_image: string
  tags: string[]
  preview: string
  estimated_time: string
  body_text: string
  /** Visible only to discover_curators -- see 0030_discover_private_items.sql. */
  is_private: boolean
  /** Signed-out visitors can open it even though it's a book -- see 0033_discover_open_to_guests.sql. */
  open_to_guests: boolean
  created_at: string
  updated_at: string
}

/**
 * Full database row from `public.reading_progress` (see
 * supabase/migrations/0016_reading_progress.sql). See UserSubscriptionRow for why `type`, not
 * `interface`.
 */
export type ReadingProgressRow = {
  id: string
  user_id: string
  content_id: string
  page_index: number
  total_pages: number | null
  /** Viewport-independent resume anchor -- 0-based index into the content's sentence array
   *  (see splitSourceIntoSentences). Null for rows written before this column existed -- see
   *  supabase/migrations/0022_reading_progress_sentence_index.sql. */
  sentence_index: number | null
  /** One-sentence LLM recap of the page just before the resume point, so it survives a new
   *  browser/device along with the position -- see
   *  supabase/migrations/0024_reading_progress_recap.sql and src/lib/translate/page-recap.ts.
   *  Null when none has been generated yet (no recap note is shown). */
  recap_summary: string | null
  /** Page `recap_summary` is of -- device-specific, only the fallback staleness check. */
  recap_for_page_index: number | null
  /** Device-independent anchor for that same page (same space as `sentence_index`). */
  recap_for_sentence_index: number | null
  /** When `recap_summary` was last written -- distinct from `updated_at`, which page turns bump. */
  recap_updated_at: string | null
  created_at: string
  updated_at: string
}

/**
 * Full database row from `public.user_epubs` (see
 * supabase/migrations/0017_user_epub_library.sql). See UserSubscriptionRow for why `type`, not
 * `interface`.
 */
export type UserEpubRow = {
  id: string
  user_id: string
  title: string
  file_name: string
  body_text: string
  char_count: number
  created_at: string
  updated_at: string
  /** `data:` URL of the book's cover, or null if it has none -- see
   *  supabase/migrations/0018_user_epub_cover_image.sql. */
  cover_image: string | null
  /** Author from the EPUB's OPF `<dc:creator>`, or null when parse-epub.ts couldn't find one --
   *  see supabase/migrations/0019_user_epub_author.sql. */
  author: string | null
  /** Synopsis from the EPUB's OPF `<dc:description>`, or null when parse-epub.ts couldn't find
   *  one -- see supabase/migrations/0020_user_epub_description.sql. */
  description: string | null
  /** Character offset into `body_text` where the story actually starts, as detected by
   *  parse-epub.ts's `detectStoryStartIndex` (`0` = no front matter detected, or a row from
   *  before this column existed) -- see
   *  supabase/migrations/0021_user_epub_story_start_offset.sql. */
  story_start_offset: number
  /** Language the book is written in, or null when unknown -- see
   *  supabase/migrations/0034_user_epub_language.sql. */
  language: "spanish" | "french" | "english" | null
}

/**
 * Full database row from `public.beta_pro_grants` — emails comped to Pro tier,
 * keyed by email since a pre-signup person has no user_id yet (see
 * supabase/migrations/0025_beta_pro_grants.sql). Only readable/writable by
 * curators (same allowlist as DiscoverCuratorRow) under RLS.
 */
export type BetaProGrantRow = {
  email: string
  granted_by: string | null
  note: string | null
  created_at: string
  /** Null while still pending a signup; set once activated. */
  claimed_at: string | null
  claimed_by: string | null
}

/**
 * Full database row from `public.translation_cache` — the cross-user translation cache for
 * Discover content (see supabase/migrations/0026_shared_translation_cache.sql and
 * src/lib/translate/shared-translation-cache.ts).
 */
export type TranslationCacheRow = {
  id: string
  discover_item_id: string
  /** SHA-256 hex of the translation batch's exact source text. */
  source_hash: string
  target_lang: string
  model_version: string
  status: "pending" | "ready"
  /** `ReconciledItem[]` once ready; null while pending. */
  chunks: unknown[] | null
  source_char_len: number
  created_by: string
  created_at: string
  updated_at: string
}

/**
 * Full database row from `public.user_epub_translations` — a reader's saved translations of
 * their own uploaded books (see supabase/migrations/0043_user_epub_translations.sql and
 * src/lib/translate/private-translation-cache.ts).
 */
export type UserEpubTranslationRow = {
  user_id: string
  epub_id: string
  source_hash: string
  target_lang: string
  model_version: string
  /** `ReconciledItem[]`. */
  chunks: unknown[]
  created_at: string
}

// ─── Insert types (omit server-generated fields) ────────────────────────────

export type UserSubscriptionInsert = Omit<
  UserSubscriptionRow,
  "id" | "created_at" | "updated_at"
>

export type UsageRecordInsert = Omit<
  UsageRecordRow,
  "id" | "created_at" | "updated_at"
>

export type BillingInvoiceInsert = Omit<
  BillingInvoiceRow,
  "id" | "created_at" | "updated_at"
>

export type DiscoverItemInsert = Omit<
  DiscoverItemRow,
  "id" | "created_at" | "updated_at" | "is_private" | "open_to_guests"
> & { id?: string; is_private?: boolean; open_to_guests?: boolean }

/** `updated_at` is left settable (not server-generated) — the client stamps it on every upsert. */
/** The `recap_*` columns are written on their own (see pushPageRecap in
 *  reading-progress-sync.ts), so a plain position upsert never has to name them. */
export type ReadingProgressInsert = Omit<
  ReadingProgressRow,
  | "id"
  | "created_at"
  | "updated_at"
  | "recap_summary"
  | "recap_for_page_index"
  | "recap_for_sentence_index"
  | "recap_updated_at"
> & {
  id?: string
  updated_at?: string
  recap_summary?: string | null
  recap_for_page_index?: number | null
  recap_for_sentence_index?: number | null
  recap_updated_at?: string | null
}

export type UserEpubInsert = Omit<
  UserEpubRow,
  "id" | "created_at" | "updated_at" | "language"
> & { id?: string; language?: UserEpubRow["language"] }

// ─── Update types (all fields optional except id) ──────────────────────────

export type UserSubscriptionUpdate = Partial<UserSubscriptionInsert>
export type UsageRecordUpdate      = Partial<UsageRecordInsert>
export type BillingInvoiceUpdate   = Partial<BillingInvoiceInsert>
export type DiscoverItemUpdate     = Partial<Omit<DiscoverItemInsert, "id">>
export type ReadingProgressUpdate  = Partial<Omit<ReadingProgressInsert, "id">>
export type UserEpubUpdate         = Partial<Omit<UserEpubInsert, "id">>

/** Row from `public.landing_events` (supabase/migrations/0036_landing_events.sql); see src/lib/landing-events.ts. */
export type LandingEventRow = {
  user_id: string
  event: LandingEvent
  created_at: string
}

/** An error a visitor ran into; see src/lib/client-errors.ts. */
export type ClientErrorRow = {
  id: number
  user_id: string
  kind: "shown" | "limit" | "crash" | "script"
  title: string
  message: string
  detail: string | null
  path: string
  /** Window size, e.g. "390x750". */
  screen: string
  created_at: string
}

/** A "Write it" sentence a reader has done; see src/lib/learn/written-sync.ts. */
export type WrittenSentenceRow = {
  user_id: string
  sentence_id: string
  /** The last time they did it. */
  written_at: string
}

/** One reader's step in one day's challenge on the home page. */
export type DailyChallengeEventRow = {
  user_id: string
  /** The reader's own calendar date, YYYY-MM-DD. */
  day: string
  event: "opened" | "finished"
  /** How many of the three they got right; only on "finished". */
  right_count: number | null
  created_at: string
}

/** Row from `public.signup_sources` (supabase/migrations/0035_signup_sources.sql); see src/lib/signup-source.ts. */
export type SignupSourceRow = {
  user_id:       string
  source:        string
  utm_medium:    string | null
  utm_campaign:  string | null
  landing_path:  string | null
  referrer:      string | null
  first_seen_at: string | null
  created_at:    string
}

/** Row from `public.saved_words` (supabase/migrations/0027_saved_words.sql). */
export type SavedWordRow = {
  id: string
  user_id: string
  language: string
  word: string
  meaning: string | null
  literal: string | null
  sentence: string | null
  source_title: string | null
  created_at: string
}

/** Spaced-repetition columns on `public.saved_words` (0028_saved_words_practice.sql); see src/lib/practice.ts. */
export type SavedWordReviewRow = {
  id: string
  review_stage: number
  due_at: string | null
  last_reviewed_at: string | null
  review_count: number
  lapse_count: number
}

/** Row from `public.common_word_reviews` (0047_common_word_reviews.sql); see src/lib/common-words.ts. */
export type CommonWordReviewRow = Omit<SavedWordReviewRow, "id"> & {
  user_id: string
  language: string
  word_id: string
  was_known: boolean
  gave_other: boolean
}

export type SavedWordInsert = Omit<SavedWordRow, "id" | "user_id" | "created_at"> & {
  user_id?: string
} & Partial<Omit<SavedWordReviewRow, "id">>

// ─── Supabase Database shape (pass to createClient<Database>) ─────────────────

export interface Database {
  public: {
    Tables: {
      user_subscriptions: {
        Row:    UserSubscriptionRow
        Insert: UserSubscriptionInsert
        Update: UserSubscriptionUpdate
        Relationships: []
      }
      usage_records: {
        Row:    UsageRecordRow
        Insert: UsageRecordInsert
        Update: UsageRecordUpdate
        Relationships: []
      }
      billing_invoices: {
        Row:    BillingInvoiceRow
        Insert: BillingInvoiceInsert
        Update: BillingInvoiceUpdate
        Relationships: []
      }
      discover_curators: {
        Row:    DiscoverCuratorRow
        Insert: DiscoverCuratorRow
        Update: Partial<DiscoverCuratorRow>
        Relationships: []
      }
      discover_items: {
        Row:    DiscoverItemRow
        Insert: DiscoverItemInsert
        Update: DiscoverItemUpdate
        Relationships: []
      }
      reading_progress: {
        Row:    ReadingProgressRow
        Insert: ReadingProgressInsert
        Update: ReadingProgressUpdate
        Relationships: []
      }
      user_epubs: {
        Row:    UserEpubRow
        Insert: UserEpubInsert
        Update: UserEpubUpdate
        Relationships: []
      }
      translation_cache: {
        Row:    TranslationCacheRow
        Insert: Omit<TranslationCacheRow, "id" | "created_at" | "updated_at">
        Update: Partial<Omit<TranslationCacheRow, "id" | "created_at" | "updated_at">>
        Relationships: []
      }
      user_epub_translations: {
        Row:    UserEpubTranslationRow
        Insert: Omit<UserEpubTranslationRow, "user_id" | "created_at">
        Update: never
        Relationships: []
      }
      saved_words: {
        Row:    SavedWordRow & Omit<SavedWordReviewRow, "id">
        Insert: SavedWordInsert
        Update: Partial<SavedWordInsert>
        Relationships: []
      }
      signup_sources: {
        Row:    SignupSourceRow
        Insert: Omit<SignupSourceRow, "created_at"> & { created_at?: string }
        Update: Partial<Omit<SignupSourceRow, "user_id" | "created_at">>
        Relationships: []
      }
      landing_events: {
        Row:    LandingEventRow
        Insert: Omit<LandingEventRow, "created_at"> & { created_at?: string }
        Update: Partial<Omit<LandingEventRow, "user_id" | "event">>
        Relationships: []
      }
      client_errors: {
        Row:    ClientErrorRow
        Insert: Omit<ClientErrorRow, "id" | "created_at">
        Update: never
        Relationships: []
      }
      written_sentences: {
        Row:    WrittenSentenceRow
        Insert: WrittenSentenceRow
        Update: Partial<WrittenSentenceRow>
        Relationships: []
      }
      common_word_reviews: {
        Row:    CommonWordReviewRow
        Insert: CommonWordReviewRow
        Update: Partial<CommonWordReviewRow>
        Relationships: []
      }
      daily_challenge_events: {
        Row:    DailyChallengeEventRow
        Insert: Omit<DailyChallengeEventRow, "created_at" | "right_count"> & { right_count?: number | null; created_at?: string }
        Update: Partial<Omit<DailyChallengeEventRow, "user_id" | "day" | "event">>
        Relationships: []
      }
      beta_pro_grants: {
        Row:    BetaProGrantRow
        Insert: Omit<BetaProGrantRow, "created_at" | "claimed_at" | "claimed_by"> & {
          created_at?: string
          claimed_at?: string | null
          claimed_by?: string | null
        }
        Update: Partial<BetaProGrantRow>
        Relationships: []
      }
    }
    Views: {
      active_subscriptions: {
        Row: UserSubscriptionRow   // same shape — archived_at is always null here
        Relationships: []
      }
    }
    // The frontend never calls .rpc() — Postgres functions (increment_usage,
    // get_current_usage, …) are only invoked server-side from Edge Functions.
    Functions: Record<string, never>
    Enums: {
      plan_id:                 TierId
      billing_interval:        DbBillingInterval
      subscription_status:     SubscriptionStatus
      invoice_status:          InvoiceStatus
      discover_content_type:   DiscoverContentType
      discover_difficulty:     DiscoverDifficulty
    }
  }
}

// ─── Helpers ───────────────────────────────────────────────

/** True when the subscription grants active access (not past-due, canceled, etc.). */
export function isAccessActive(status: SubscriptionStatus): boolean {
  return status === "active" || status === "trialing"
}

/** True when the row has been soft-deleted (archived). */
export function isArchived(row: Pick<UserSubscriptionRow, "archived_at">): boolean {
  return row.archived_at !== null
}

/** True when the subscription will auto-cancel at the end of the current period. */
export function isCancelingAtPeriodEnd(
  row: Pick<UserSubscriptionRow, "cancel_at_period_end">,
): boolean {
  return row.cancel_at_period_end
}

/** Returns the next billing date as a Date, or null if not set. */
export function nextBillingDate(
  row: Pick<UserSubscriptionRow, "current_period_end">,
): Date | null {
  return row.current_period_end ? new Date(row.current_period_end) : null
}
