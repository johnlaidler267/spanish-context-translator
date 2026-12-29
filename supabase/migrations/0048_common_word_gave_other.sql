-- =============================================================================
-- Migration: 0048_common_word_gave_other
-- Description: Remembers that a common word was last answered with a different one.
--
-- "escuchar" is right where the card is for "hacer caso", but it doesn't show the
-- reader can come up with "hacer caso". `gave_other` makes the card's next
-- appearance ask for that one in particular (src/lib/common-words.ts).
--
-- Until now such an answer was stored as known (`was_known`) at a stage below the
-- one known words start on, so those rows can be told apart and marked. Idempotent.
-- =============================================================================

alter table public.common_word_reviews
  add column if not exists gave_other boolean not null default false;

update public.common_word_reviews
  set gave_other = true
  where was_known and review_stage between 1 and 4 and not gave_other
    and last_reviewed_at < timestamptz '2026-12-30';
