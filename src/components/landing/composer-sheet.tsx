"use client"

import { useEffect, useState, type FormEvent, type ReactNode, type RefObject } from "react"
import { ArrowUp, X } from "lucide-react"
import { Dialog, DialogPortal, DialogTitle } from "@/components/ui/dialog"
import * as DialogPrimitive from "@radix-ui/react-dialog"

/**
 * Screens where an on-screen keyboard leaves no room for a box in the page: phones upright, and
 * phones on their side (wide, but very short).
 */
export const COMPOSER_SHEET_MQ = "(max-width: 767px), (pointer: coarse) and (max-height: 500px)"

/** Smaller changes in height than this are browser bars moving, not a keyboard. */
const KEYBOARD_MIN_PX = 120

/** The part of the screen the keyboard isn't covering. iOS draws the keyboard over the page
 *  without resizing it, so CSS units (dvh) can't see it; only `visualViewport` can. */
function useVisibleArea(active: boolean) {
  const [area, setArea] = useState<{ top: number; height: number; keyboard: boolean } | null>(null)
  useEffect(() => {
    const vv = window.visualViewport
    if (!active || !vv) return
    const sync = () =>
      setArea({
        top: vv.offsetTop,
        height: vv.height,
        keyboard: window.innerHeight - vv.height > KEYBOARD_MIN_PX,
      })
    sync()
    vv.addEventListener("resize", sync)
    vv.addEventListener("scroll", sync)
    return () => {
      vv.removeEventListener("resize", sync)
      vv.removeEventListener("scroll", sync)
    }
  }, [active])
  return active ? area : null
}

interface ComposerSheetProps {
  open: boolean
  onClose: () => void
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  text: string
  onTextChange: (text: string) => void
  fieldRef: RefObject<HTMLTextAreaElement | null>
  placeholder: string
  disabled: boolean
  /** Random / Learn / mic / character count. */
  tools: ReactNode
}

/**
 * The phone version of the home page's text box: a full-screen page with the buttons and text at
 * the top, so the keyboard has the bottom to itself and the home page behind never moves.
 *
 * The caller focuses `fieldRef` itself, inside the tap that opens this: iOS only brings up the
 * keyboard for a focus() that happens during a tap.
 */
export function ComposerSheet({
  open,
  onClose,
  onSubmit,
  text,
  onTextChange,
  fieldRef,
  placeholder,
  disabled,
  tools,
}: ComposerSheetProps) {
  const area = useVisibleArea(open)
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPortal>
        <DialogPrimitive.Content
          className="composer-sheet"
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <form
            className={`composer-sheet__body${area?.keyboard ? " composer-sheet__body--keyboard" : ""}`}
            style={area ? { top: area.top, height: area.height } : undefined}
            onSubmit={onSubmit}
          >
            <DialogTitle className="sr-only">Your text</DialogTitle>
            <div className="composer-sheet__bar">
              <button type="button" className="composer-sheet__close" aria-label="Close" onClick={onClose}>
                <X size={22} strokeWidth={1.75} aria-hidden />
              </button>
              <button
                type="submit"
                className="submit-arrow-btn composer-sheet__submit"
                aria-label="Start reading"
                disabled={!text.trim() || disabled}
              >
                <span className="composer-sheet__submit-label" aria-hidden>
                  Translate
                </span>
                <ArrowUp size={16} strokeWidth={2.2} aria-hidden />
              </button>
            </div>
            <div className="composer-sheet__tools">{tools}</div>
            <textarea
              ref={fieldRef}
              aria-label="Your text"
              value={text}
              onChange={(e) => onTextChange(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              className="composer-sheet__field"
            />
          </form>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
