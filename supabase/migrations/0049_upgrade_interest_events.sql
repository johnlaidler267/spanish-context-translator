-- =============================================================================
-- Migration: 0049_upgrade_interest_events
-- Description: Lets landing_events record interest in paying.
--
-- Why: we could see who ran into a plan limit (client_errors, kind 'limit') and
-- who ended up with a subscription, but nothing in between, so "saw the limit
-- and shrugged" looked the same as "tried to pay and gave up".
--
--   limit_upgrade_tapped: chose to upgrade from a plan limit popup
--   plan_tapped:          pressed a paid plan's button on /upgrade, signed in or not
--   checkout_started:     was signed in, so was sent on to Stripe
--
-- Still one row per (user, event). Only widens the check; idempotent.
-- =============================================================================

alter table public.landing_events drop constraint if exists landing_events_event_check;
alter table public.landing_events add constraint landing_events_event_check
  check (event in (
    'demo_touched', 'read_opened', 'signin_wall',
    'limit_upgrade_tapped', 'plan_tapped', 'checkout_started'
  ));
