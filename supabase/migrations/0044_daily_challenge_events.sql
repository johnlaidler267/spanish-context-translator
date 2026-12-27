-- =============================================================================
-- Migration: 0044_daily_challenge_events
-- Description: Records who opens and finishes the home page's daily challenge.
--
-- Why: the challenge exists to bring readers back, and nothing else would show
-- whether it does. landing_events keeps one row per person ever, which can't
-- tell a one-time try from a daily habit, so this keeps one per person per day.
--
-- `day` is the reader's own calendar date. The client's upsert ignores repeats.
-- Users include guest (anonymous) sessions. Idempotent, so a re-run is harmless.
-- =============================================================================

create table if not exists public.daily_challenge_events (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day         date not null,
  event       text not null check (event in ('opened', 'finished')),
  right_count smallint check (right_count between 0 and 3),
  created_at  timestamptz not null default now(),
  primary key (user_id, day, event)
);

alter table public.daily_challenge_events enable row level security;

-- Users can record and read only their own rows. No update/delete.
drop policy if exists "daily_challenge_events_insert_own" on public.daily_challenge_events;
create policy "daily_challenge_events_insert_own"
  on public.daily_challenge_events for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "daily_challenge_events_select_own" on public.daily_challenge_events;
create policy "daily_challenge_events_select_own"
  on public.daily_challenge_events for select
  to authenticated
  using (user_id = auth.uid());
