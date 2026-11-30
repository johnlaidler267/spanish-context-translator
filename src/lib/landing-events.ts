/**
 * Landing-page funnel steps ("what did this visitor do before leaving?").
 *
 * The HQ funnel's steps all come from rows written after someone has read something, so a
 * visitor who tried the demo and left looks the same as one who bounced instantly. These three
 * steps fill that gap. Each is written at most once per browser to `landing_events`
 * (migration 0036) under the current Supabase session, guest or real account.
 *
 * Best-effort like signup-source.ts: storage or network failures never affect the app.
 */
import { supabase } from "@/lib/supabase"

export type LandingEvent = "demo_touched" | "read_opened" | "signin_wall"

const RECORDED_KEY = "lexalens.landingEvents.v1"

/** Events already written this page load, so repeated calls don't each hit the network. */
const inFlight = new Set<LandingEvent>()

function getRecorded(): LandingEvent[] {
  try {
    const raw = localStorage.getItem(RECORDED_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as LandingEvent[]) : []
  } catch {
    return []
  }
}

function markRecorded(event: LandingEvent): void {
  try {
    const recorded = getRecorded()
    if (!recorded.includes(event)) localStorage.setItem(RECORDED_KEY, JSON.stringify([...recorded, event]))
  } catch {
    // Storage blocked -- the primary key still keeps the table to one row per user/event.
  }
}

/** Fire-and-forget. Safe to call on every interaction: only the first call per browser writes. */
export function recordLandingEvent(event: LandingEvent): void {
  if (inFlight.has(event) || getRecorded().includes(event)) return
  inFlight.add(event)
  void write(event)
}

async function write(event: LandingEvent): Promise<void> {
  try {
    const { data } = await supabase.auth.getSession()
    const userId = data.session?.user.id
    if (!userId) {
      inFlight.delete(event) // No session yet (guest session still starting) -- next call retries.
      return
    }
    const { error } = await supabase
      .from("landing_events")
      .upsert({ user_id: userId, event }, { onConflict: "user_id,event", ignoreDuplicates: true })
    if (error) {
      inFlight.delete(event)
      return
    }
    markRecorded(event)
  } catch {
    inFlight.delete(event)
  }
}
