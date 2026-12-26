-- =============================================================================
-- Migration: 0043_user_epub_translations
-- Saves the translations of a reader's own uploaded books to their account.
--
-- Until now those were kept only in the browser that made them, so a page read on
-- a phone was translated from scratch when the book was opened on a computer.
-- Discover books don't have this problem (see 0026_shared_translation_cache.sql),
-- but uploads are private and must not go in that shared table.
--
-- Same keying as translation_cache: a hash of a fixed-size, screen-independent
-- piece of the text (src/lib/translate/translation-batches.ts), so every device
-- finds the same rows however it splits pages. Rows are visible only to their
-- owner and go away with the book. See src/lib/translate/private-translation-cache.ts.
-- =============================================================================

create table public.user_epub_translations (
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  epub_id        uuid not null references public.user_epubs (id) on delete cascade,
  source_hash    text not null check (source_hash ~ '^[0-9a-f]{64}$'),
  target_lang    text not null check (char_length(target_lang) <= 20),
  model_version  text not null check (char_length(model_version) <= 200),
  chunks         jsonb not null check (jsonb_typeof(chunks) = 'array' and pg_column_size(chunks) <= 262144),
  created_at     timestamptz not null default now(),
  primary key (epub_id, source_hash, target_lang, model_version)
);

create index idx_user_epub_translations_user on public.user_epub_translations (user_id);

alter table public.user_epub_translations enable row level security;

create policy "Readers can see their own book translations"
  on public.user_epub_translations
  for select
  to authenticated
  using (user_id = (select auth.uid()));

-- The user_epubs lookup runs under that table's own RLS, so it only finds the reader's books.
create policy "Readers can save translations of their own books"
  on public.user_epub_translations
  for insert
  to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.user_epubs e where e.id = epub_id and e.user_id = (select auth.uid()))
  );

comment on table public.user_epub_translations is
  'Translations of a reader''s own uploaded books, so a page translated on one device is ready on their others. Private to the owner.';
