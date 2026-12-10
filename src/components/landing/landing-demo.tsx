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
  // Someone who already saw the walkthrough (or finished the phrase hunt) and came back, say
  // from Discover, gets the demo in its finished state: no replay, no score.
  const [seenBefore] = useState(readDemoSeen)
  const [ghostPending, setGhostPending] = useState(!seenBefore)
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
    discover(Number(id))
  }
  const release = () => {
    setHovered(null)
    setPointer(null)
  }

  // Phone phrase hunt: the phrases whose literal reading differs from what they mean are
  // "hidden meanings". The showcase one starts found, its reveal card already open in the space
  // under the passage (the punchline up front); each one the visitor slides onto pops into that
  // card and bumps the score. Finding them all lights up the "Try a short read" button.
  const targets = passage.chunks.flatMap((c, i) => (c.literal ? [i] : []))
  const [hunt, setHunt] = useState({ key: passageKey, found: [passage.initial], last: passage.initial })
  const current = hunt.key === passageKey ? hunt : { key: passageKey, found: [passage.initial], last: passage.initial }
  const discover = (id: number) => {
    if (!passage.chunks[id]?.literal) return
    setHunt({ key: passageKey, found: current.found.includes(id) ? current.found : [...current.found, id], last: id })
  }
  const foundCount = current.found.filter((i) => targets.includes(i)).length
  const huntOn = isPhone && !seenBefore && targets.length > 1
  const huntComplete = huntOn && foundCount >= targets.length
  useEffect(() => {
    if (huntComplete) markDemoSeen()
  }, [huntComplete])
  const reveal = passage.chunks[current.last]
  // How much of the reveal card fits the spare height (see .landing-demo__gap in index.css).
  // Written straight onto the element: it only changes on a resize, and React needn't re-render.
  const gapRef = useRef<HTMLDivElement>(null)
  const showGap = isPhone && !!reveal?.literal
  useEffect(() => {
    const gap = gapRef.current
    if (!gap || typeof ResizeObserver !== "function") return
    const fit = () => {
      const h = gap.clientHeight - 12 // less the gap's own padding
      gap.dataset.fit = h >= 122 ? "4" : h >= 90 ? "3" : h >= 58 ? "2" : h >= 22 ? "1" : "0"
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(gap)
    return () => ro.disconnect()
  }, [showGap])

  // Walkthrough: a moment after the page settles, a hand (a mouse cursor on desktop) slides
  // across the two phrases before the showcase one and onto it, opening each tooltip on the
  // way -- so a visitor sees the gesture happen instead of reading about it. Plays once, and the
  // visitor's own touch or mouse over the passage stops it at once. On desktop the showcase
  // tooltip it ends on stays open afterwards, as it did before.
  const passageRef = useRef<HTMLParagraphElement>(null)
  const handRef = useRef<HTMLSpanElement>(null)
  const ghostStopped = useRef(false)
  // Cancels a playing walkthrough (its animation and pending phrase switches).
  const ghostCancel = useRef<(() => void) | null>(null)
  const stopGhost = () => {
    ghostStopped.current = true
    ghostCancel.current?.()
    ghostCancel.current = null
    setGhostOn(false)
    setGhostPending(false)
  }
  // A new language or level swaps the passage out from under the hand: stop it there.
  useEffect(() => {
    if (ghostCancel.current) {
      stopGhost()
      release()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on a passage change
  }, [passageKey])
  const ghostChunks = passage.chunks.length
  const ghostTarget = passage.initial
  useEffect(() => {
    if (seenBefore) {
      ghostStopped.current = true
      return
    }
    if (ghostStopped.current) return
    // Plays even with the OS "reduce motion" setting on (Johnny's call, 2026-12-07): it's one
    // slow glide that teaches the page's only gesture, and many visitors have that setting on
    // without knowing it, which hid the walkthrough from them entirely.
    //
    // The glide is a Web Animation on `transform`, so the browser's compositor moves the hand
    // on its own, off the main thread. It used to be a requestAnimationFrame loop that set React
    // state (hovered phrase + pointer) and measured the card on every frame, which re-rendered
    // the whole passage ~60 times a second and stuttered on phones. Now React only hears about
    // the 3-4 moments a different phrase's tooltip opens.
    const timers: number[] = []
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
      if (points.length === 0 || typeof hand.animate !== "function") return stopGhost()
      // Enter from just below the first phrase, then dwell on each phrase and glide to the next.
      const ENTER = 500
      const MOVE = 550
      const DWELL = 1000
      const LAST_DWELL = 1900
      const total = ENTER + (points.length - 1) * (DWELL + MOVE) + LAST_DWELL
      const box = (hand.offsetParent ?? root).getBoundingClientRect()
      const at = (x: number, y: number) => `translate3d(${x - box.left}px, ${y - box.top}px, 0)`
      // easeInOutQuad, the curve the old frame loop used.
      const GLIDE = "cubic-bezier(0.45, 0, 0.55, 1)"
      const keyframes: Keyframe[] = [{ offset: 0, transform: at(points[0].x + 24, points[0].y + 70), easing: GLIDE }]
      points.forEach((p, i) => {
        const arrive = ENTER + i * (DWELL + MOVE)
        keyframes.push({ offset: arrive / total, transform: at(p.x, p.y), easing: "linear" })
        if (i < points.length - 1) keyframes.push({ offset: (arrive + DWELL) / total, transform: at(p.x, p.y), easing: GLIDE })
      })
      keyframes.push({ offset: 1, transform: at(points[points.length - 1].x, points[points.length - 1].y) })
      const anim = hand.animate(keyframes, { duration: total, fill: "forwards" })
      // Each phrase's tooltip opens as the hand reaches it (the first on arrival, the rest
      // halfway through the glide, where a real pointer would cross into the next phrase) and
      // stays put at the phrase's resting point rather than chasing the hand.
      const showPhrase = (p: { id: number; x: number; y: number }) => {
        setHovered(p.id)
        setPointer({ x: p.x, y: p.y })
      }
      timers.push(window.setTimeout(() => showPhrase(points[0]), ENTER))
      points.slice(1).forEach((p, i) => {
        timers.push(window.setTimeout(() => showPhrase(p), ENTER + i * (DWELL + MOVE) + DWELL + MOVE / 2))
      })
      timers.push(
        window.setTimeout(() => {
          stopGhost()
          release()
        }, total),
      )
      ghostCancel.current = () => {
        timers.forEach((t) => window.clearTimeout(t))
        // Keep the hand where it is while it fades out, instead of snapping to the corner.
        try {
          anim.commitStyles()
        } catch {
          // Not rendered (already unmounted): nothing to keep.
        }
        anim.cancel()
      }
      setGhostOn(true)
      markDemoSeen()
    }, 1200)
    return () => {
      window.clearTimeout(start)
      ghostCancel.current?.()
      ghostCancel.current = null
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
    <section
      className={`landing-demo${huntComplete ? " landing-demo--complete" : ""}`}
      aria-label={copy.tryIt}
      lang={copy.lang}
    >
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
            <span
              key={`${passageKey}-${i}`}
              className={
                nudged === i ? "landing-demo__nudge" : huntOn && current.found.includes(i) ? "landing-demo__found" : undefined
              }
            >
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
      {/* Phone: fills the spare height between the card and the short-read button. It's a size
          container, so on a short screen (Instagram's browser) its rows drop out one by one
          instead of pushing the page into a scroll (see .landing-demo__gap in index.css). */}
      {showGap && (
        <div ref={gapRef} className="landing-demo__gap" data-fit="0">
          <div className="landing-demo__reveal">
            <div key={`${passageKey}-${current.last}`} className="landing-demo__reveal-body" lang={LANG_ATTR[language]}>
              <p className="landing-demo__reveal-phrase" translate="no">
                {reveal.text}
              </p>
              <p className="landing-demo__reveal-literal" lang={copy.lang}>
                <span className="landing-demo__reveal-label">{copy.literally}</span>
                <span className="landing-demo__reveal-dot">·</span>“{reveal.literal}”
              </p>
              <p className="landing-demo__reveal-meaning" lang={copy.lang}>
                <span className="landing-demo__reveal-label">{copy.really}</span>
                <span className="landing-demo__reveal-dot">·</span>
                <span className="landing-demo__reveal-arrow" aria-hidden="true">→</span>
                {reveal.meaning}
              </p>
            </div>
            {huntOn && (
              <p className="landing-demo__score" aria-live="polite">
                <span className="landing-demo__score-dots" aria-hidden="true">
                  {targets.map((t, i) => (
                    <span key={t} className={i < foundCount ? "landing-demo__score-dot is-found" : "landing-demo__score-dot"} />
                  ))}
                </span>
                <span key={foundCount} className="landing-demo__score-text">
                  {huntComplete ? copy.allFound(targets.length) : copy.found(foundCount, targets.length)}
                </span>
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

/** Set once the walkthrough has played (or the phrase hunt is done): later visits skip both. */
const DEMO_SEEN_KEY = "lexalens.landingDemoSeen.v1"
function readDemoSeen(): boolean {
  try {
    return localStorage.getItem(DEMO_SEEN_KEY) === "1"
  } catch {
    return false
  }
}
function markDemoSeen() {
  try {
    localStorage.setItem(DEMO_SEEN_KEY, "1")
  } catch {
    // Storage blocked: the walkthrough just plays again next time.
  }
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

