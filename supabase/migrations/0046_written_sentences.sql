-- =============================================================================
-- Migration: 0046_written_sentences
-- Description: Which "Write it" sentences a reader has done, shared by their devices.
--
-- Until now the list lived only in each browser, so a second device started
-- over with sentences already done. localStorage stays as the fast local copy
-- and the only one for guests; see src/lib/learn/written-sync.ts.
--
-- One row per sentence; doing it again moves `written_at`. Rows are capped per
-- person, well above the number of sentences there are. Idempotent.
-- =============================================================================

create table if not exists public.written_sentences (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- WriteSentence.id in src/lib/learn/write-sentences.ts.
  sentence_id text not null check (char_length(sentence_id) between 1 and 80),
  written_at  timestamptz not null default now(),
  primary key (user_id, sentence_id)
);

alter table public.written_sentences enable row level security;

drop policy if exists "written_sentences_select_own" on public.written_sentences;
create policy "written_sentences_select_own"
  on public.written_sentences for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "written_sentences_insert_own" on public.written_sentences;
create policy "written_sentences_insert_own"
  on public.written_sentences for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and (select count(*) from public.written_sentences w where w.user_id = auth.uid()) < 5000
  );

drop policy if exists "written_sentences_update_own" on public.written_sentences;
create policy "written_sentences_update_own"
  on public.written_sentences for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
