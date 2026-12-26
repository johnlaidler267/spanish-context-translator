-- =============================================================================
-- Migration: 0042_open_ventanilla_and_platero_to_guests
-- Description: Lets signed-out visitors read "Ventanilla 3" and "Platero y yo".
--
-- Why: Ventanilla 3 is Discover's featured read and Platero y yo appears in an ad,
-- so both are the first thing a new visitor is likely to tap, and both stopped at
-- the sign-in wall. Same flag and same limits as 0033 (free page cap still applies).
-- =============================================================================

update public.discover_items
set open_to_guests = true
where id in (
  'b0000001-0000-4000-8000-000000000010', -- Ventanilla 3
  'c0000001-0000-4000-8000-000000000003'  -- Platero y yo
);
