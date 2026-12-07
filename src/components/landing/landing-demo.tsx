"use client"

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"
import { MousePointer2, Pointer } from "lucide-react"
import { TextChunk } from "@/components/reading/text-chunk"
import { DEMO_LEVELS, demoPassage, phoneExcerpt, type DemoLanguage, type DemoLevel } from "@/lib/landing/demo-passages"
import type { DemoCopy } from "@/lib/landing/demo-copy"
import { recordLandingEvent } from "@/lib/landing-events"
import type { LanguageLearningPreferences, NativeLanguage } from "@/lib/storage/language-learning-preferences"

interface LandingDemoProps {
  language: DemoLanguage
  /** The reader's own language: an English passage is explained in it. */
  native: NativeLanguage
  /** The two language buttons (see demoLanguageOptions). */
  languageOptions: LanguageLearningPreferences[]
  onChangeLanguage: (prefs: LanguageLearningPreferences) => void
  /** Lifted to the landing page: it also orders the short-read picks under the composer. */
  level: DemoLevel
  onChangeLevel: (level: DemoLevel) => void
  copy: DemoCopy
}

const LANG_ATTR: Record<DemoLanguage, string> = { spanish: "es", french: "fr", english: "en" }

const capitalize = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1)

/**
 * First-visit demo: a short passage, already broken into phrases, that a visitor can hover (or
 * tap) before doing anything else -- so the first thing they see is the reader working, not an
 * empty textbox. Passages are stored (lib/landing/demo-passages.ts): instant, no AI call.
 *
 * Phrases are the reader's own TextChunk, so the tooltip looks and behaves exactly like it does
 * on a real reading page (hover on desktop, touch on a phone). On desktop one phrase starts with
 * its tooltip open so the idea lands even for someone who never moves the mouse. On a phone a
 * tooltip nobody tapped for reads as a glitch, so that phrase pulses instead and the first
 * tooltip opens on the visitor's own tap. After the first hover or touch the passage behaves like
 * the reader (a tooltip only while on a phrase / while the finger is down).
 */
export function LandingDemo({
  language,
  native,
  languageOptions,
  onChangeLanguage,
  level,
  onChangeLevel,
  copy,
}: LandingDemoProps) {
  // Phones get one sentence in larger type rather than the whole passage in small type.
  const isPhone = useMediaQuery(PHONE_QUERY)
  const fullPassage = demoPassage(language, native, level)
  const passage = isPhone ? phoneExcerpt(fullPassage) : fullPassage
  // The showcase phrase stays open until the visitor first touches the passage, and a new
  // language or level reopens that passage's own showcase phrase.
  const passageKey = `${language}-${native}-${level}`
  const [touchedKey, setTouchedKey] = useState<string | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null)
  const isCoarsePointer = useCoarsePointer()
  // The walkthrough below is playing (it drives `hovered` itself meanwhile).
  const [ghostOn, setGhostOn] = useState(false)
  // ...or is about to: until it starts (or is skipped) the desktop showcase tooltip stays shut,
  // so it doesn't open on one phrase and then jump to the walkthrough's first one.
  const [ghostPending, setGhostPending] = useState(true)
  const showcasePending = touchedKey !== passageKey
  const active = hovered ?? (showcasePending && !isCoarsePointer && !ghostOn && !ghostPending ? passage.initial : null)
  const nudged = showcasePending && isCoarsePointer ? passage.initial : null

  // Pointer tracking lives here, on the passage, the way the reader does it (read-mode.tsx):
  // the open tooltip follows the pointer with no easing, and moving across the gap between two
  // phrases keeps the current tooltip up instead of closing and reopening it -- otherwise each
  // phrase opened its own tooltip and slid it to the pointer, which read as a bounce.
  const track = (clientX: number, clientY: number) => {
    if (!ghostStopped.current) stopGhost()
    const el = document.elementFromPoint(clientX, clientY)?.closest(".landing-demo [data-chunk-id]")
    const id = el?.getAttribute("data-chunk-id")
    if (id == null) return
    recordLandingEvent("demo_touched")
    setTouchedKey(passageKey)
    setHovered(Number(id))
    setPointer({ x: clientX, y: clientY })
  }
  const release = () => {
    setHovered(null)
    setPointer(null)
  }

  // Walkthrough: a moment after the page settles, a hand (a mouse cursor on desktop) slides
  // across the two phrases before the showcase one and onto it, opening each tooltip on the
  // way -- so a visitor sees the gesture happen instead of reading about it. Plays once, and the
  // visitor's own touch or mouse over the passage stops it at once. On desktop the showcase
  // tooltip it ends on stays open afterwards, as it did before.
  const passageRef = useRef<HTMLParagraphElement>(null)
  const handRef = useRef<HTMLSpanElement>(null)
  const ghostStopped = useRef(false)
  const passageKeyRef = useRef(passageKey)
  useEffect(() => {
    passageKeyRef.current = passageKey
  }, [passageKey])
  const stopGhost = () => {
    ghostStopped.current = true
    setGhostOn(false)
    setGhostPending(false)
  }
  const ghostChunks = passage.chunks.length
  const ghostTarget = passage.initial
  useEffect(() => {
    if (ghostStopped.current) return
    // Plays even with the OS "reduce motion" setting on (Johnny's call, 2026-12-07): it's one
    // slow glide that teaches the page's only gesture, and many visitors have that setting on
    // without knowing it, which hid the walkthrough from them entirely.
    let raf = 0
    const start = window.setTimeout(() => {
      const root = passageRef.current
      const hand = handRef.current
      if (!root || !hand || ghostStopped.current) return stopGhost()
      const ids = [ghostTarget - 2, ghostTarget - 1, ghostTarget].filter((i) => i >= 0 && i < ghostChunks)
      const points = ids.flatMap((id) => {
        const el = root.querySelector(`[data-chunk-id="${id}"]`)
        const r = el?.getClientRects()[0]
        return r ? [{ id, x: r.left + Math.min(r.width / 2, 60), y: r.top + r.height * 0.55 }] : []
      })
      if (points.length === 0) return stopGhost()
      const startKey = passageKeyRef.current
      // Enter from just below the first phrase, then dwell on each phrase and glide to the next.
      const ENTER = 500
      const MOVE = 550
      const DWELL = 1000
      const LAST_DWELL = 1900
      const path = [{ x: points[0].x + 24, y: points[0].y + 70, id: -1 }, ...points]
      const total = ENTER + (points.length - 1) * (DWELL + MOVE) + LAST_DWELL
      const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
      const t0 = performance.now()
      setGhostOn(true)
      const frame = (now: number) => {
        if (ghostStopped.current) return
        const t = now - t0
        if (t >= total) {
          stopGhost()
          release()
          return
        }
        let x: number, y: number, over: number | null
        if (t < ENTER) {
          const k = ease(t / ENTER)
          x = path[0].x + (path[1].x - path[0].x) * k
          y = path[0].y + (path[1].y - path[0].y) * k
          over = null
        } else {
          const u = t - ENTER
          const seg = Math.floor(u / (DWELL + MOVE))
          const inSeg = u - seg * (DWELL + MOVE)
          const a = points[Math.min(seg, points.length - 1)]
          const b = points[Math.min(seg + 1, points.length - 1)]
          const k = inSeg < DWELL ? 0 : ease((inSeg - DWELL) / MOVE)
          x = a.x + (b.x - a.x) * k
          y = a.y + (b.y - a.y) * k
          over = k < 0.5 ? a.id : b.id
        }
        if (passageKeyRef.current !== startKey) {
          stopGhost()
          release()
          return
        }
        const box = (hand.offsetParent ?? root).getBoundingClientRect()
        hand.style.transform = `translate(${x - box.left}px, ${y - box.top}px)`
        if (over == null) release()
        else {
          setHovered(over)
          setPointer({ x, y })
        }
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
    }, 1200)
    return () => {
      window.clearTimeout(start)
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per page: plays when the demo first shows
  }, [])
  // After a touch, phones fire emulated mouse events at the same spot (mousemove etc.), and no
  // mouseleave ever follows -- left alone those reopen the tooltip the finger just lifted off
  // and leave it stuck. Ignore mouse input for a moment after any touch.
  const lastTouchAt = useRef(0)
  const fromTouch = () => {
    lastTouchAt.current = Date.now()
  }
  const isEmulatedMouse = () => Date.now() - lastTouchAt.current < 1000

  const controls = (
    <div className="landing-demo__controls">
      <div className="landing-demo__segmented" role="group" aria-label={copy.languageGroup}>
        {languageOptions.map((opt) => (
          <button
            key={opt.learning}
            type="button"
            aria-pressed={language === opt.learning}
            className="landing-demo__segment"
            onClick={() => onChangeLanguage(opt)}
          >
            {capitalize(copy.languageName[opt.learning])}
          </button>
        ))}
      </div>
      <div className="landing-demo__segmented landing-demo__levels" role="group" aria-label={copy.levelGroup}>
        {DEMO_LEVELS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={level === opt.id}
            className="landing-demo__segment"
            onClick={() => onChangeLevel(opt.id)}
          >
            {copy.levels[opt.id]}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <section className="landing-demo" aria-label={copy.tryIt} lang={copy.lang}>
      {/* On a phone the switches sit in the card's own header, so they don't read as one more
          pill stacked under the "Free" one. On desktop they stay above the card: there the
          showcase tooltip opens on its own above a second-line phrase and would cover them. */}
      {!isPhone && controls}
      <div className="landing-demo__card">
        {/* Desktop only: on a phone the headline right above already says it, and the
            switches take this spot. */}
        {isPhone ? (
          controls
        ) : (
          <p className="landing-demo__hint">
            <span className="landing-tagline-verb--hover">{copy.hoverVerb}</span>
            <span className="landing-tagline-verb--touch">{copy.tapVerb}</span>
          </p>
        )}
        {(
          // Clipped to the card: the hand is translated around, and loose it would stretch the
          // hero's scroll box (and with it, clip the card it's meant to show off).
          <span className="landing-demo__hand-layer" aria-hidden="true">
            <span
              ref={handRef}
              className={`landing-demo__hand${isCoarsePointer ? "" : " landing-demo__hand--cursor"}${ghostOn ? " landing-demo__hand--on" : ""}`}
            >
              {isCoarsePointer ? (
                <>
                  <span className="landing-demo__hand-dot" />
                  <Pointer size={40} strokeWidth={1.6} />
                </>
              ) : (
                <MousePointer2 size={26} strokeWidth={1.6} />
              )}
            </span>
          </span>
        )}
        <p
          ref={passageRef}
          translate="no"
          className="landing-demo__passage"
          lang={LANG_ATTR[language]}
          onMouseMove={(e) => !isEmulatedMouse() && track(e.clientX, e.clientY)}
          onMouseLeave={() => !isEmulatedMouse() && release()}
          // Touch: whichever phrase is under the finger shows its tooltip while the finger is
          // down, and it goes away when the finger lifts (or the touch is cancelled, e.g. a scroll).
          onTouchStart={(e) => {
            fromTouch()
            if (e.touches[0]) track(e.touches[0].clientX, e.touches[0].clientY)
          }}
          onTouchMove={(e) => {
            fromTouch()
            if (e.touches[0]) track(e.touches[0].clientX, e.touches[0].clientY)
          }}
          onTouchEnd={() => {
            fromTouch()
            release()
          }}
          onTouchCancel={() => {
            fromTouch()
            release()
          }}
        >
          {passage.chunks.map((c, i) => (
            <span key={`${passageKey}-${i}`} className={nudged === i ? "landing-demo__nudge" : undefined}>
              <TextChunk
                chunk={{ id: i, text: c.text, meaning: c.meaning, literal: c.literal, grammar: c.note }}
                popupChunkId={active}
                isTouchHighlight={active === i}
                isPinned={false}
                onActivate={() => {}}
                onDeactivate={() => {}}
                variant="read"
                isCoarsePointer={isCoarsePointer}
                delegatePointerHover
                followPointerClient={active === i ? pointer : null}
              />
              {c.after ?? " "}
            </span>
          ))}
        </p>
      </div>

    </section>
  )
}

/** Phone/tablet (coarse pointer): the reader places tooltips above the finger. */
const COARSE_QUERY = "(pointer: coarse)"
/** Matches the CSS phone breakpoint (max-width: 767px). */
const PHONE_QUERY = "(max-width: 767px)"
function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (typeof window.matchMedia !== "function") return () => {}
      const mq = window.matchMedia(query)
      mq.addEventListener("change", onChange)
      return () => mq.removeEventListener("change", onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => typeof window.matchMedia === "function" && window.matchMedia(query).matches,
    () => false,
  )
}
function useCoarsePointer(): boolean {
  return useMediaQuery(COARSE_QUERY)
}

