-- =============================================================================
-- Migration: 0037_lock_active_subscriptions_view
-- Description: Stop the active_subscriptions view from leaking every user's
--              subscription row to anyone holding the public (anon) key.
--
-- Why: a Postgres view runs with its owner's rights unless security_invoker is
-- set, so row level security on user_subscriptions never applied to it. Supabase
-- also grants new public-schema views to anon and authenticated by default.
-- Together that let a signed-out visitor read all rows (user ids, Stripe customer
-- and subscription ids, status) through /rest/v1/active_subscriptions. Supabase's
-- security advisor flagged it as "Security Definer View" (ERROR).
--
-- Nothing in the app or the Edge Functions reads this view, so the client roles
-- lose access entirely; service_role keeps it. security_invoker is set too, so
-- any future grant would still respect user_subscriptions' RLS.
--
-- Idempotent: safe to re-run.
-- =============================================================================

alter view public.active_subscriptions set (security_invoker = on);
revoke all on public.active_subscriptions from anon, authenticated;
