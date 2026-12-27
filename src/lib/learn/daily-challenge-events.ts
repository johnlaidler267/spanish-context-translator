/**
 * Records that a reader opened or finished a day's challenge, one row per day (migration 0044),
 * to see whether people use it and come back for it. Best-effort: a failure is never shown.
 */
import { supabase } from "@/lib/supabase"

export function recordChallengeEvent(event: "opened" | "finished", now: Date, right?: number): void {
  void write(event, now, right).catch(() => {})
}

async function write(event: "opened" | "finished", now: Date, right?: number) {
  const { data } = await supabase.auth.getSession()
  const userId = data.session?.user.id
  if (!userId) return
  const pad = (n: number) => String(n).padStart(2, "0")
  const day = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
  await supabase
    .from("daily_challenge_events")
    .upsert(
      { user_id: userId, day, event, right_count: right ?? null },
      { onConflict: "user_id,day,event", ignoreDuplicates: true },
    )
}
