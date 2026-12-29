-- =============================================================================
-- Migration: 0047_common_word_reviews
-- Description: Practice progress on the common words mixed into Words practice.
--
-- Saved words keep their schedule on their own row (0028). Common words come from
-- a list in the app (src/lib/common-words-data.ts), so a reader has a row here only
-- for the ones they've been asked. Same schedule columns as saved_words, plus
-- `was_known`: whether they had it the first time, which decides how rare the next
-- new words are (src/lib/common-words.ts). Rows are capped per person, well above
-- the number of words there are. Idempotent.
-- =============================================================================

create table if not exists public.common_word_reviews (
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  language         text not null check (char_length(language) between 1 and 32),
  -- CommonWord.id in src/lib/common-words.ts: the word itself.
  word_id          text not null check (char_length(word_id) between 1 and 80),
  was_known        boolean not null,
  review_stage     smallint not null default 0 check (review_stage between 0 and 20),
  due_at           timestamptz,
  last_reviewed_at timestamptz,
  review_count     integer not null default 0 check (review_count >= 0),
  lapse_count      integer not null default 0 check (lapse_count >= 0),
  primary key (user_id, language, word_id)
);

alter table public.common_word_reviews enable row level security;

drop policy if exists "common_word_reviews_select_own" on public.common_word_reviews;
create policy "common_word_reviews_select_own"
  on public.common_word_reviews for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "common_word_reviews_insert_own" on public.common_word_reviews;
create policy "common_word_reviews_insert_own"
  on public.common_word_reviews for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and (select count(*) from public.common_word_reviews r where r.user_id = auth.uid()) < 5000
  );

drop policy if exists "common_word_reviews_update_own" on public.common_word_reviews;
create policy "common_word_reviews_update_own"
  on public.common_word_reviews for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
