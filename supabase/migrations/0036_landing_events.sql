-- =============================================================================
-- Migration: 0036_landing_events
-- Description: Records what a visitor did on the landing page, once per step.
--
-- Why: the HQ funnel builds every step from rows that only exist after someone
-- has actually read something (reading_progress, saved_words, usage_records),
-- so the ~95% of visitors who leave from the landing page left no trace of
-- what they did first. This logs three landing steps -- tried the demo, opened
-- a short read, hit a sign-in wall -- so the funnel can show where they stop.
--
-- One row per (user, event): the client dedupes per browser and the primary key
-- makes a repeat insert a no-op. Users include guest (anonymous) sessions.
-- Idempotent (if not exists / drop policy if exists) so a re-run is harmless.
-- =============================================================================

create table if not exists public.landing_events (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  event      text not null check (event in ('demo_touched', 'read_opened', 'signin_wall')),
  created_at timestamptz not null default now(),
  primary key (user_id, event)
);

alter table public.landing_events enable row level security;

-- Users can record and read only their own events. No update/delete.
drop policy if exists "landing_events_insert_own" on public.landing_events;
create policy "landing_events_insert_own"
  on public.landing_events for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "landing_events_select_own" on public.landing_events;
create policy "landing_events_select_own"
  on public.landing_events for select
  to authenticated
  using (user_id = auth.uid());

create index if not exists idx_landing_events_event on public.landing_events (event, created_at);
