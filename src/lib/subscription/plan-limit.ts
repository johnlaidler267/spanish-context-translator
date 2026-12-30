/**
 * What the plan-limit popup says and offers. Each limit gets its own words: what ran out, when it
 * comes back, and the most useful next step for this reader (see PlanLimitModal).
 */
import { formatPrice, getTier } from "@/lib/subscription/tiers"
import { PER_SUBMISSION_LIMIT_METRICS, type UsageMetric } from "@/lib/subscription/usage"

export type PlanLimit =
  /** The day's pasted texts are used up. */
  | { kind: "daily-texts" }
  /** A pasted text is over the free length. */
  | { kind: "text-length"; chars?: number }
  /** A Discover article is over the free length. */
  | { kind: "article-length"; chars: number }
  /** The free pages of a book end here. */
  | { kind: "book-pages" }
  /** Pro's fair-use caps. */
  | { kind: "fair-use-day" }
  | { kind: "fair-use-month" }
  | { kind: "other" }

/** lapsed: had Pro before, so the new-subscriber trial doesn't apply. */
export type LimitAudience = "guest" | "free" | "lapsed" | "pro"

export type LimitAction = "upgrade" | "sign-in" | "read-first-part" | "discover" | "close"

/** empty: Gil's bowl has run dry. long: a paper that won't end. cliff: he hangs off the bottom edge. */
export type LimitArt = "empty" | "long" | "cliff"

export function planLimitArt(limit: PlanLimit): LimitArt {
  if (limit.kind === "text-length" || limit.kind === "article-length") return "long"
  return limit.kind === "book-pages" ? "cliff" : "empty"
}

export interface PlanLimitCopy {
  title: string
  body: string
  primary: { label: string; action: LimitAction }
  secondary?: { label: string; action: LimitAction }
  /** Price line under the buttons, when the main button leads to Pro. */
  finePrint?: string
}

/** The limit to explain when a usage check blocks on these metrics: the one that lasts longest. */
export function planLimitFromMetrics(blocked: UsageMetric[]): PlanLimit {
  if (blocked.includes("chars_processed_period")) return { kind: "fair-use-month" }
  if (blocked.includes("chars_processed_today")) return { kind: "fair-use-day" }
  if (blocked.includes("texts_submitted_today")) return { kind: "daily-texts" }
  if (blocked.length > 0 && blocked.every((m) => PER_SUBMISSION_LIMIT_METRICS.has(m))) return { kind: "text-length" }
  return { kind: "other" }
}

/** Daily counts start over at midnight UTC; this is that moment on the reader's own clock. */
export function dailyResetTime(now: Date, timeZone?: string): string {
  const reset = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1))
  return reset.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone })
}

/** The start of `text` that fits in `max` characters, ending on a whole sentence when it can. */
export function firstPartOf(text: string, max: number): string {
  if (text.length <= max) return text
  const head = text.slice(0, max)
  const sentenceEnds = [...head.matchAll(/[.!?…]+["'»”’)]*(?=\s)/g)]
  const last = sentenceEnds[sentenceEnds.length - 1]
  if (last) return head.slice(0, last.index + last[0].length)
  const space = head.search(/\s\S*$/)
  return space > 0 ? head.slice(0, space) : head
}

export function planLimitCopy(
  limit: PlanLimit,
  audience: LimitAudience,
  now: Date = new Date(),
  timeZone?: string,
): PlanLimitCopy {
  const free = getTier("free").limits
  const pro = getTier("pro")
  const texts = free.textsPerDay
  const chars = free.charsPerSubmission?.toLocaleString("en-US")
  const price = `${formatPrice(pro.pricing.monthly.amountCents)} a month`

  const toPro = {
    primary: { label: audience === "lapsed" ? "Get Pro back" : "Try Pro", action: "upgrade" as const },
    finePrint:
      audience === "lapsed" || pro.trialDays === 0
        ? `${price}. Cancel anytime.`
        : `New subscribers get ${pro.trialDays} days free, then ${price}. Cancel anytime.`,
  }
  const ok = { primary: { label: "OK", action: "close" as const } }

  switch (limit.kind) {
    case "daily-texts": {
      const title = `That's your ${texts} free texts for today`
      const reset = dailyResetTime(now, timeZone)
      if (audience === "guest") {
        return {
          title,
          body: `You can paste more at ${reset}. Or make a free account, which comes with its own ${texts} a day.`,
          primary: { label: "Create a free account", action: "sign-in" },
          secondary: { label: "See what Pro adds", action: "upgrade" },
        }
      }
      return {
        title,
        body: `You get ${texts} more at ${reset}. With Pro, you can paste as much as you want. Books don't count toward your ${texts}, so you can keep reading those.`,
        ...toPro,
        secondary: { label: "Read a book instead", action: "discover" },
      }
    }
    case "text-length":
      return {
        title: "This text is too long for the free plan",
        body:
          (limit.chars ? `It's ${limit.chars.toLocaleString("en-US")} characters. ` : "") +
          `Free texts can be up to ${chars}, about a paragraph. With Pro, you can read all of it.`,
        ...toPro,
        secondary: { label: "Read the first part free", action: "read-first-part" },
      }
    case "article-length":
      return {
        title: "This one is too long for the free plan",
        body: `It's ${limit.chars.toLocaleString("en-US")} characters, and free articles can be up to ${chars}. With Pro, you can read all of it.`,
        ...toPro,
        secondary: { label: "Pick something else", action: "discover" },
      }
    case "book-pages":
      return {
        title: "The free pages end here",
        body: `The first ${free.freeReadingPagesPerBook} pages of every book are free. With Pro, you can read this one to the end, and any other.`,
        ...toPro,
        secondary: { label: "Not now", action: "close" },
      }
    case "fair-use-day":
      return {
        title: "That's a lot of reading for one day",
        body: `You've reached Pro's daily fair-use limit. It starts over at ${dailyResetTime(now, timeZone)}, and your place is saved.`,
        ...ok,
      }
    case "fair-use-month":
      return {
        title: "You've reached this month's reading limit",
        body: "That's Pro's monthly fair-use limit. It starts over when your plan renews. If this looks wrong, write to lexalensapp@gmail.com.",
        ...ok,
      }
    case "other":
      return audience === "pro"
        ? { title: "You've reached a limit on your plan", body: "Try again a little later.", ...ok }
        : {
            title: "You've reached a limit on the free plan",
            body: "With Pro, you can keep going.",
            ...toPro,
            secondary: { label: "Not now", action: "close" },
          }
  }
}
