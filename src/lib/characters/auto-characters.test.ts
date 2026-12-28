import { describe, expect, it } from "vitest"
import { findAutoCharacterCard, markName, scanForPeople } from "@/lib/characters/auto-characters"

const BOOK = [
  "Su hermana Marta llegó tarde a Sevilla. —¿Dónde estabas, Marta? —preguntó Octavio Nébel desde la puerta.",
  "Marta no contestó. En Sevilla llovía, y Octavio Nébel cerró la ventana. Después dijo Octavio que tenía frío.",
  "Entonces Marta se sentó junto a Octavio. Entonces el señor Ruiz entró. —Buenas noches, señor Ruiz —dijo Marta.",
  "Nébel miró a Marta. Volvieron a Sevilla con Octavio Nébel, y Ruiz abrió la carta. Entonces Marta mató a Ruiz.",
].join("\n")

function people(text = BOOK) {
  const scan = scanForPeople(text)
  let step = scan.next()
  while (!step.done) step = scan.next()
  return step.value
}

/** The card for the nth time `name` appears in the book. */
function cardAt(name: string, nth = 0, book = BOOK) {
  let at = book.indexOf(name)
  for (let i = 0; i < nth; i++) at = book.indexOf(name, at + 1)
  return findAutoCharacterCard(people(book), name, book.slice(0, at), book.slice(at + name.length))
}

describe("scanForPeople", () => {
  it("keeps people, not places or words that open a sentence", () => {
    expect([...people()].sort()).toEqual(["Marta", "Nébel", "Octavio", "Ruiz"])
  })

  it("reads French too", () => {
    const text =
      "Le docteur Lupin entra dans Rouen. —Bonjour, Lupin! Alors Lupin sourit. Il quitta Rouen avec Lupin, vers Rouen."
    expect([...people(text)]).toEqual(["Lupin"])
  })
})

describe("markName", () => {
  const bold = (quote: string, name: string) =>
    markName(quote, name).filter((p) => p.isName).map((p) => p.text)

  it("marks whole names only, full or partial, and keeps the quote intact", () => {
    const quote = "—¿Marta? —dijo Octavio Nébel a Martaza; Nébel rió."
    expect(bold(quote, "Marta")).toEqual(["Marta"])
    expect(bold(quote, "Octavio Nébel")).toEqual(["Octavio", "Nébel", "Nébel"])
    expect(markName(quote, "Marta").map((p) => p.text).join("")).toBe(quote)
  })
})

describe("findAutoCharacterCard", () => {
  it("uses only what has been read so far", () => {
    const first = cardAt("Marta")!
    expect(first).toMatchObject({ mentions: 1, timeline: [], first: -1, latest: -1, oftenWith: [] })
    expect(first.calledAs).toEqual([{ phrase: "su hermana", gloss: "his/her sister" }])

    const later = cardAt("Marta", 3)!
    expect(later.mentions).toBe(4)
    expect(later.timeline[later.first]!.quote).toBe("Su hermana Marta llegó tarde a Sevilla.")
    expect(later.timeline[later.latest]!.quote).toBe("Marta no contestó.")
    // Every sentence that names her, in order, and none from later on.
    expect(later.timeline.map((m) => m.quote)).toEqual([
      "Su hermana Marta llegó tarde a Sevilla.",
      "—¿Dónde estabas, Marta? —preguntó Octavio Nébel desde la puerta.",
      "Marta no contestó.",
    ])
    expect(JSON.stringify(later)).not.toContain("mató")
  })

  it("joins a surname to its full name once the book has, but not before", () => {
    expect(cardAt("Nébel", 2)!.name).toBe("Octavio Nébel")
    expect(findAutoCharacterCard(people(), "Nébel", "Llegó ", " tarde.")!.name).toBe("Nébel")
  })

  it("doesn't pin a shared surname on one member of the family", () => {
    const text = `${BOOK}\nLuego vino la señora Nébel.`
    const at = text.lastIndexOf("Nébel")
    expect(findAutoCharacterCard(people(), "Nébel", text.slice(0, at), ".")!.name).toBe("Nébel")
  })

  it("completes a name split across chunks and drops a leading preposition", () => {
    expect(findAutoCharacterCard(people(), "Octavio", "Vio a ", " Nébel.")!.name).toBe("Octavio Nébel")
    expect(findAutoCharacterCard(people(), "a Marta,", "Vio ", " y salió.")!.name).toBe("Marta")
  })

  it("leaves everything else to the normal explanation", () => {
    for (const chunk of ["Sevilla", "Entonces", "la carta", "dijo Marta", "marta"]) {
      expect(findAutoCharacterCard(people(), chunk, BOOK)).toBeNull()
    }
  })
})
