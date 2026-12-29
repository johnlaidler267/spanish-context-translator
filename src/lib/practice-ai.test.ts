import { describe, expect, it } from "vitest"
import { parseComparison } from "@/lib/practice-ai"

const reply = (over: Record<string, unknown>) =>
  JSON.stringify({ means: "joined", same: true, slip: "", fixed: "", problem: "", difference: "Hardly any.", ...over })

describe("parseComparison", () => {
  it("says theirs fits only with the same meaning and nothing wrong", () => {
    expect(parseComparison(reply({}))).toEqual({ fits: true, text: "Hardly any." })
    expect(parseComparison(reply({ problem: "It needs se in front." }))).toEqual({ fits: false, text: "It needs se in front." })
    expect(parseComparison(reply({ same: false }))).toBeNull()
  })

  it("never hides a slip behind the difference", () => {
    expect(parseComparison(reply({ slip: "Casa is feminine, so linda." }))).toEqual({
      fits: false,
      text: "Casa is feminine, so linda.",
    })
    expect(parseComparison(reply({ fixed: "linda" }), "lindo")).toEqual({
      fits: false,
      text: "Close, but here it has to be linda.",
    })
    expect(parseComparison(reply({ fixed: "Linda" }), " linda ")?.fits).toBe(true)
  })

  it("reads a fenced reply and drops markdown stars", () => {
    expect(parseComparison("```json\n" + reply({ problem: "Use **se**." }) + "\n```")?.text).toBe("Use se.")
  })

  it("has nothing to show for a garbled or empty reply", () => {
    expect(parseComparison("Sorry, no.")).toBeNull()
    expect(parseComparison('{"problem": ')).toBeNull()
    expect(parseComparison(reply({ difference: " " }))).toBeNull()
  })
})
