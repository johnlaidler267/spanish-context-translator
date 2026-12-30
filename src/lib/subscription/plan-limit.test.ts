import { describe, it, expect } from "vitest"
import { dailyResetTime, firstPartOf, planLimitCopy, planLimitFromMetrics } from "@/lib/subscription/plan-limit"

const NOW = new Date("2026-12-30T21:16:00Z")

describe("planLimitFromMetrics", () => {
  it("names the limit that blocked", () => {
    expect(planLimitFromMetrics(["texts_submitted_today"]).kind).toBe("daily-texts")
    expect(planLimitFromMetrics(["chars_processed"]).kind).toBe("text-length")
    expect(planLimitFromMetrics([]).kind).toBe("other")
  })

  it("explains the longest-lasting limit when several block at once", () => {
    expect(planLimitFromMetrics(["chars_processed_today", "chars_processed_period"]).kind).toBe("fair-use-month")
    expect(planLimitFromMetrics(["chars_processed", "texts_submitted_today"]).kind).toBe("daily-texts")
  })
})

describe("dailyResetTime", () => {
  it("gives midnight UTC on the reader's clock", () => {
    expect(dailyResetTime(NOW, "America/New_York")).toMatch(/^7:00\sPM$/)
    expect(dailyResetTime(NOW, "Europe/Madrid")).toMatch(/^1:00\sAM$/)
  })
})

describe("firstPartOf", () => {
  it("leaves a text that fits alone", () => {
    expect(firstPartOf("Hola. Adiós.", 600)).toBe("Hola. Adiós.")
  })
  it("ends on a whole sentence", () => {
    expect(firstPartOf("Llovía. «¿Vienes?» No contestó nadie.", 24)).toBe("Llovía. «¿Vienes?»")
  })
  it("falls back to a whole word, then a hard cut", () => {
    expect(firstPartOf("la niña miró el mar", 13)).toBe("la niña miró")
    expect(firstPartOf("aaaaaaaaaa", 4)).toBe("aaaa")
  })
})

describe("planLimitCopy", () => {
  const daily = (audience: "guest" | "free" | "lapsed") =>
    planLimitCopy({ kind: "daily-texts" }, audience, NOW, "America/New_York")

  it("points guests to an account and free readers to Pro", () => {
    expect(daily("guest").primary.action).toBe("sign-in")
    expect(daily("free").primary.action).toBe("upgrade")
  })

  it("promises the trial only to someone who hasn't had Pro", () => {
    expect(daily("free").finePrint).toContain("7 days free")
    expect(daily("lapsed").finePrint).not.toContain("free")
  })

  it("never tries to sell Pro to a Pro reader", () => {
    for (const kind of ["fair-use-day", "fair-use-month", "other"] as const) {
      expect(planLimitCopy({ kind }, "pro", NOW).primary.action).toBe("close")
    }
  })
})
