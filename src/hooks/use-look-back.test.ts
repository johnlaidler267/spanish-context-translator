// @vitest-environment jsdom
import { act, createElement } from "react"
import { createRoot } from "react-dom/client"
import { describe, expect, it } from "vitest"
import { useLookBack } from "@/hooks/use-look-back"

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

type Props = { id: string | null; page: number }

function setup(page = 44) {
  const result = {} as { current: ReturnType<typeof useLookBack> }
  function Reader({ id, page }: Props) {
    const value = useLookBack(id, page)
    Object.assign(result, { current: value })
    return null
  }
  const root = createRoot(document.createElement("div"))
  const rerender = (props: Props) => act(() => root.render(createElement(Reader, props)))
  rerender({ id: "book", page })
  return { result, rerender }
}

describe("useLookBack", () => {
  it("keeps the real place until the reader is back on it", () => {
    const { result, rerender } = setup()
    act(() => result.current.start(2, "Marta", null))
    expect(result.current.isRealPlace).toBe(true) // still there while the page is being fetched
    rerender({ id: "book", page: 2 })
    expect(result.current).toMatchObject({ isRealPlace: false, highlightName: "Marta" })
    expect(result.current.lookBack).toMatchObject({ from: 44, leaving: null })

    rerender({ id: "book", page: 3 }) // turning pages while looking back
    expect(result.current).toMatchObject({ isRealPlace: false, highlightName: null })
    rerender({ id: "book", page: 44 })
    expect(result.current).toMatchObject({ isRealPlace: true, lookBack: null })
  })

  it("still returns to the original place after hopping between mentions", () => {
    const { result, rerender } = setup()
    act(() => result.current.start(20, "Marta", 5))
    rerender({ id: "book", page: 20 })
    act(() => result.current.start(2, "Marta", null))
    rerender({ id: "book", page: 2 })
    expect(result.current.lookBack).toMatchObject({ from: 44, readStep: 5 })
  })

  it("makes this the real place when the reader stays, and forgets everything with the book", () => {
    const { result, rerender } = setup()
    act(() => result.current.start(2, "Marta", null))
    rerender({ id: "book", page: 2 })
    act(() => result.current.stayHere())
    expect(result.current).toMatchObject({ isRealPlace: true, lookBack: null })
    act(() => result.current.start(1, "Marta", null))
    rerender({ id: null, page: 0 })
    expect(result.current.lookBack).toBeNull()
  })
})
