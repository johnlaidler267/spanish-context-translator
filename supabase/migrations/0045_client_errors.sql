-- =============================================================================
-- Migration: 0045_client_errors
-- Description: Records the errors real visitors run into.
--
-- Why: guests on large screens got "Translation failed" on every book, and
-- nobody could tell, because nothing about it left a trace. HQ lists these.
--
-- `kind`: shown = an error message on screen; limit = a plan or rate limit
-- message; crash = the whole page broke; script = an error in the page's code
-- the visitor may not have noticed.
--
-- Inserts are capped per person per day, so a loop or a prankster can't fill
-- the table. Users include guest (anonymous) sessions. Idempotent.
-- =============================================================================

create table if not exists public.client_errors (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind       text not null check (kind in ('shown', 'limit', 'crash', 'script')),
  title      text not null check (char_length(title) <= 200),
  message    text not null check (char_length(message) <= 500),
  -- What went wrong underneath, when the message shown to the visitor is a friendlier version.
  detail     text check (char_length(detail) <= 500),
  path       text not null check (char_length(path) <= 200),
  screen     text not null check (char_length(screen) <= 20),
  created_at timestamptz not null default now()
);

create index if not exists idx_client_errors_user on public.client_errors (user_id, created_at);

alter table public.client_errors enable row level security;

-- Users can record and read only their own errors. No update/delete.
drop policy if exists "client_errors_select_own" on public.client_errors;
create policy "client_errors_select_own"
  on public.client_errors for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "client_errors_insert_own" on public.client_errors;
create policy "client_errors_insert_own"
  on public.client_errors for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and (
      select count(*) from public.client_errors e
      where e.user_id = auth.uid() and e.created_at > now() - interval '1 day'
    ) < 50
  );
