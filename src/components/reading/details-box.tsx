"use client"

/**
 * DetailsBox — fixed bottom sheet for grammar details (no dimmed backdrop).
 *
 * Portals to `document.body` so `position:fixed` isn’t warped by a transformed
 * ancestor. Dismiss: X button, tap/click outside (`[data-details-box]` in parents),
 * or (touch) dragging the sheet down past a threshold — same effect as `onClose`.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { GiBrain } from "react-icons/gi"
import { X, BookOpen, UserRound, Bookmark, BookmarkCheck, Loader2, ChevronRight } from "lucide-react"
import { chunkTextForWordDisplay } from "@/lib/translate/chunk-text"
import { cn } from "@/lib/utils"
import { helpRemember, type MemoryHelp } from "@/lib/memory-help"
import { OriginText } from "@/components/origin-text"
import { LiteralText } from "@/components/literal-text"
import { TrickText } from "@/components/trick-text"
import { getStoredLanguageLearningPreferences } from "@/lib/storage/language-learning-preferences"
import { type DetailState } from "@/hooks/use-chunk-details"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useSavedWords } from "@/hooks/use-saved-words"
import { useAuth } from "@/contexts/auth-context"
import { markName, type AutoCharacterCard, type Mention } from "@/lib/characters/auto-characters"
import type { CharacterCard } from "@/lib/characters/character-cards"
import type { SavedWordDraft } from "@/lib/saved-words"

/** Deceleration — quick start, soft settle (supplementary UI, not a drawer). */
const EASE_OUT_DECEL: [number, number, number, number] = [0.22, 1, 0.36, 1]
/** Ease-in — dismiss feels like “throw away” vs “set down”. */
const EASE_IN_DISMISS: [number, number, number, number] = [0.42, 0, 1, 1]

const DURATION_IN_S = 0.24
const DURATION_OUT_S = 0.18
const SLIDE_IN_PX = 14
const SLIDE_OUT_PX = 12

/** Drag-down-to-dismiss (touch only) — distance past which lifting the finger closes the sheet. */
const DRAG_DISMISS_DISTANCE_PX = 90
/** Real-device jitter during a still tap can register a few px of touchmove — ignore below this. */
const DRAG_TAP_SLOP_PX = 8

export interface DetailsBoxProps {
  activeChunk: string | null
  detail:      DetailState | null
  loading:     boolean
  error:       string | null
  onClose:     () => void
  className?:  string
  /** Desktop sidebar rail width (px), so the sheet centers in the remaining content area. */
  sidebarInsetPx?: number
  /** Gloss + sentence for the word being looked at; enables the Save button. */
  saveDraft?: SavedWordDraft | null
  /** Swap an automatic character card, which can be wrong about a word, for the normal explanation. */
  onExplainWord?: () => void
  /** Open the page (0-based) of an earlier mention of the character on the card. */
  onOpenMention?: (page: number, name: string) => void
}

export function DetailsBox({
  activeChunk,
  detail,
  loading,
  error,
  onClose,
  className,
  sidebarInsetPx = 0,
  saveDraft = null,
  onExplainWord,
  onOpenMention,
}: DetailsBoxProps) {
  const open = Boolean(activeChunk?.trim())
  const card = detail?.type === "character" ? detail.card : null
  const headerWord =
    card?.name ??
    (activeChunk != null && activeChunk.trim() ? chunkTextForWordDisplay(activeChunk) : "")
  const reduceMotion = useReducedMotion()
  const isMdUp = useMediaQuery("(min-width: 768px)")
  const fixedInset =
    isMdUp && sidebarInsetPx > 0
      ? { left: sidebarInsetPx, right: 0, width: "auto" as const }
      : undefined

  const enter =
    reduceMotion
      ? { duration: 0 }
      : { duration: DURATION_IN_S, ease: EASE_OUT_DECEL }
  const exitMotion =
    reduceMotion
      ? { duration: 0 }
      : { duration: DURATION_OUT_S, ease: EASE_IN_DISMISS }

  // Keep the latest onClose without re-attaching touch listeners every render.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const sheetRef = useRef<HTMLDivElement>(null)

  /**
   * Touch drag-down-to-dismiss: past `DRAG_DISMISS_DISTANCE_PX`, lifting the finger has the
   * same effect as `onClose` (X button / tap outside). Manipulates `transform` imperatively
   * (not React state) so touchmove doesn't re-render on every frame; native listeners (not
   * React's passive synthetic ones) so touchmove can `preventDefault` while dragging.
   */
  useLayoutEffect(() => {
    if (!open) return
    const el = sheetRef.current
    if (!el) return

    let startY: number | null = null
    let dragging = false

    const setOffset = (y: number) => {
      el.style.transform = y > 0 ? `translateY(${y}px)` : ""
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      // A list scrolled partway down scrolls; the sheet only drags once it's back at the top.
      const scroller = (e.target as Element).closest("[data-sheet-scroll]")
      if (scroller && scroller.scrollTop > 0) return
      startY = e.touches[0]!.clientY
      dragging = false
      el.style.transition = "none"
    }

    const onTouchMove = (e: TouchEvent) => {
      if (startY == null || e.touches.length !== 1) return
      const delta = e.touches[0]!.clientY - startY
      if (!dragging && Math.abs(delta) < DRAG_TAP_SLOP_PX) return
      if (!dragging && delta < 0 && (e.target as Element).closest("[data-sheet-scroll]")) {
        startY = null // scrolling the list, not dragging the sheet
        el.style.transition = ""
        return
      }
      dragging = true
      if (delta <= 0) {
        setOffset(0)
        return
      }
      // Dragging the sheet, not scrolling the page behind it.
      e.preventDefault()
      setOffset(delta)
    }

    const endDrag = (dismiss: boolean) => {
      if (startY == null) return
      const wasDragging = dragging
      startY = null
      dragging = false
      el.style.transition = ""
      // When dismissing via drag past threshold, do NOT reset the transform.
      // Let framer-motion animate the exit from the current drag position.
      // Only snap back (reset transform) if the drag was released before threshold.
      if (!dismiss) setOffset(0)
      if (wasDragging && dismiss) onCloseRef.current()
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (startY == null) return
      const t = e.changedTouches[0]
      const delta = t ? t.clientY - startY : 0
      endDrag(delta > DRAG_DISMISS_DISTANCE_PX)
    }

    const onTouchCancel = () => endDrag(false)

    el.addEventListener("touchstart", onTouchStart, { passive: true })
    el.addEventListener("touchmove", onTouchMove, { passive: false })
    el.addEventListener("touchend", onTouchEnd)
    el.addEventListener("touchcancel", onTouchCancel)

    return () => {
      el.removeEventListener("touchstart", onTouchStart)
      el.removeEventListener("touchmove", onTouchMove)
      el.removeEventListener("touchend", onTouchEnd)
      el.removeEventListener("touchcancel", onTouchCancel)
      el.style.transform = ""
      el.style.transition = ""
    }
  }, [open])

  if (typeof document === "undefined") return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="details-overlay"
          data-details-box
          className={cn(
            "fixed bottom-0 left-0 right-0 z-[70] flex justify-center px-0",
            "pointer-events-none",
            className,
          )}
          style={fixedInset}
          initial={{ y: SLIDE_IN_PX, opacity: 0 }}
          animate={{ y: 0, opacity: 1, transition: enter }}
          exit={{
            y: SLIDE_OUT_PX,
            opacity: 0,
            transition: exitMotion,
          }}
        >
          <div
            ref={sheetRef}
            className={cn(
              "pointer-events-auto w-full max-w-[700px] rounded-t-xl touch-none",
              "bg-reading-surface",
              "border border-b-0 border-[rgba(201,122,90,0.22)] dark:border-[rgba(201,122,90,0.15)]",
              "shadow-[0_-4px_24px_rgba(0,0,0,0.10)]",
            )}
          >
            <div className={cn("flex items-center gap-3 px-5 pt-4", card ? "pb-1" : "pb-3")}>
              {card ? (
                <UserRound className="h-5 w-5 shrink-0 text-reading-warm block" aria-hidden />
              ) : (
                <BookOpen className="h-4 w-4 shrink-0 text-reading-warm opacity-80 block" aria-hidden />
              )}
              <span
                className={cn(
                  "flex-1 min-w-0 font-serif text-foreground truncate",
                  card ? "text-2xl font-medium leading-tight" : "text-lg leading-snug -translate-y-[3px]",
                )}
                title={headerWord}
              >
                {headerWord}
              </span>
              {saveDraft && !card && <SaveWordButton draft={saveDraft} />}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="shrink-0 rounded-full p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <X className="h-4 w-4 block" />
              </button>
            </div>

            <div
              className={cn(
                "px-5",
                detail && !card && !loading && !error
                  ? "pb-3"
                  : "pb-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]",
              )}
            >
              {loading && (
                <div className="flex min-h-[3.5rem] items-center gap-2 text-muted-foreground text-sm font-sans">
                  <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden />
                  <span>Looking up…</span>
                </div>
              )}

              {error && !loading && (
                <p className="text-sm font-sans text-muted-foreground italic">{error}</p>
              )}

              {detail && !loading && !error && (
                <DetailContent detail={detail} onExplainWord={onExplainWord} onOpenMention={onOpenMention} />
              )}
            </div>

            {/* For words, not people. */}
            {detail && !card && !loading && !error && (
              <DetailsFooter headerWord={headerWord} meaning={saveDraft?.meaning ?? null} />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

// ─── Detail content renderers ─────────────────────────────────────────────────

function CharacterCardContent({ card }: { card: CharacterCard }) {
  return (
    <div className="space-y-3" data-testid="character-card">
      {card.alsoCalled.length > 0 && (
        <p className="text-xs font-sans text-muted-foreground leading-snug">
          Also called{" "}
          <span lang="es" className="font-serif text-editorial-ink dark:text-reading-warm">
            {card.alsoCalled.join(", ")}
          </span>
        </p>
      )}
      <p className="text-sm font-sans text-foreground/85 leading-relaxed">{card.who}</p>
      {card.soFar.length > 0 && (
        <div>
          <p className="mb-1.5 text-label-2xs uppercase text-muted-foreground font-sans leading-snug">
            So far in your reading
          </p>
          <ul className="max-h-[32dvh] list-disc space-y-1 overflow-y-auto pl-4 text-sm font-sans text-foreground/85 leading-relaxed marker:text-reading-warm/60">
            {card.soFar.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/** One stop on the timeline: a dot, a label and the line from the book. Tapping it opens the page. */
function MentionStop({
  label,
  mention,
  name,
  minor = false,
  onOpen,
}: {
  label?: string
  mention: Mention
  name: string
  minor?: boolean
  onOpen?: (page: number, name: string) => void
}) {
  const { page } = mention
  const pageLabel = page != null ? `page ${page + 1}` : ""
  const canOpen = onOpen != null && page != null
  const content = (
    <>
      <span
        className={cn(
          "absolute rounded-full ring-[3px] ring-reading-surface",
          minor
            ? "-left-[25px] top-1.5 h-1.5 w-1.5 bg-[#dfa78f] dark:bg-[#8a5a45]"
            : "-left-[27px] top-1 h-2.5 w-2.5 bg-reading-warm",
        )}
        aria-hidden
      />
      <span className="flex items-center gap-0.5 text-xs font-sans font-semibold text-editorial-ink dark:text-reading-warm leading-snug">
        {label ? [label, pageLabel].filter(Boolean).join(", ") : pageLabel.replace("page", "Page")}
        {canOpen && <ChevronRight className="h-3.5 w-3.5 opacity-70" aria-hidden />}
      </span>
      <span className="mt-0.5 block font-reading text-lg leading-[1.45] text-foreground" translate="no">
        {markName(mention.quote, name).map(({ text, isName }, i) =>
          isName ? <strong key={i} className="font-bold">{text}</strong> : text,
        )}
      </span>
    </>
  )
  if (!canOpen) return <div className="relative">{content}</div>
  return (
    <button
      type="button"
      onClick={() => onOpen(page, name)}
      className="relative block w-full rounded-sm text-left transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {content}
    </button>
  )
}

/**
 * A card worked out from an uploaded book's own text: a timeline from where the reader met
 * this person to where they last saw them, in the book's own lines.
 */
function AutoCharacterCardContent({
  card,
  onExplainWord,
  onOpenMention,
}: {
  card: AutoCharacterCard
  onExplainWord?: () => void
  onOpenMention?: (page: number, name: string) => void
}) {
  const [showAll, setShowAll] = useState(false)
  const first = card.timeline[card.first]
  const latest = card.timeline[card.latest]
  const between = latest ? card.latest - card.first - 1 : 0
  const toggleClass =
    "flex items-center gap-1 py-1 text-xs font-sans text-muted-foreground underline decoration-muted-foreground/40 underline-offset-[3px] hover:text-foreground"
  return (
    <div
      className={cn("space-y-4 overflow-y-auto overscroll-contain", showAll ? "max-h-[62dvh]" : "max-h-[50dvh]")}
      data-sheet-scroll
      data-testid="character-card"
    >
      {(card.calledAs.length > 0 || card.oftenWith.length > 0) && (
        <div className="space-y-0.5 text-sm font-sans text-muted-foreground leading-relaxed">
          {card.calledAs.length > 0 && (
            <p>
              Called{" "}
              {card.calledAs.map(({ phrase, gloss }, i) => (
                <span key={phrase}>
                  {i > 0 && ", "}
                  <span className="font-serif text-base italic text-foreground" translate="no">{phrase}</span> ({gloss})
                </span>
              ))}
            </p>
          )}
          {card.oftenWith.length > 0 && (
            <p>
              Often with{" "}
              {card.oftenWith.map((other, i) => (
                <span key={other}>
                  {i > 0 && (i === card.oftenWith.length - 1 ? " and " : ", ")}
                  <span className="font-serif text-base italic text-foreground" translate="no">{other}</span>
                </span>
              ))}
            </p>
          )}
        </div>
      )}
      {first ? (
        // The line runs under the person icon; the text lines up with the name.
        <div className="relative ml-[9.5px] space-y-3 pl-[22.5px]">
          <span className="absolute bottom-1 left-0 top-2 w-px bg-reading-warm/50" aria-hidden />
          {showAll ? (
            <>
              <button type="button" onClick={() => setShowAll(false)} className={toggleClass}>
                Show less
              </button>
              {card.timeline.map((mention) => (
                <MentionStop key={mention.at} mention={mention} name={card.name} minor onOpen={onOpenMention} />
              ))}
            </>
          ) : (
            <>
              <MentionStop label="First mention" mention={first} name={card.name} onOpen={onOpenMention} />
              {between > 0 && (
                <button type="button" onClick={() => setShowAll(true)} className={toggleClass}>
                  {between} {between === 1 ? "mention" : "mentions"} in between
                </button>
              )}
              {latest && (
                <MentionStop label="Latest mention" mention={latest} name={card.name} onOpen={onOpenMention} />
              )}
            </>
          )}
        </div>
      ) : (
        <p className="text-sm font-sans text-foreground/85">
          {card.mentions > 1 ? `Mentioned ${card.mentions} times so far.` : "This is their first mention."}
        </p>
      )}
      {onExplainWord && (
        <button
          type="button"
          onClick={onExplainWord}
          className="block py-1 text-xs font-sans text-muted-foreground underline decoration-muted-foreground/40 underline-offset-[3px] hover:text-foreground"
        >
          Explain the word instead
        </button>
      )}
    </div>
  )
}

function DetailContent({
  detail,
  onExplainWord,
  onOpenMention,
}: {
  detail: DetailState
  onExplainWord?: () => void
  onOpenMention?: (page: number, name: string) => void
}) {
  if (detail.type === "character") {
    return "auto" in detail.card ? (
      <AutoCharacterCardContent
        key={`${detail.card.name} ${detail.card.mentions}`}
        card={detail.card}
        onExplainWord={onExplainWord}
        onOpenMention={onOpenMention}
      />
    ) : (
      <CharacterCardContent card={detail.card} />
    )
  }

  if (detail.type === "llm_verb") {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          <span className="text-label-2xs uppercase text-muted-foreground font-sans leading-snug">
            verb
          </span>
          <span className="text-ui-2xs text-[rgba(201,122,90,0.6)] font-sans leading-snug" aria-hidden>
            ·
          </span>
          <span className="text-xs font-serif font-semibold text-editorial-ink dark:text-reading-warm leading-snug -translate-y-[2px]">
            {detail.infinitive}
          </span>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm font-sans">
          <span className="text-foreground/85 leading-snug">{detail.tense}</span>
          {detail.person !== "—" && (
            <>
              <span className="text-muted-foreground text-ui-2xs">·</span>
              <span className="text-muted-foreground text-xs">{detail.person}</span>
            </>
          )}
        </div>
        {detail.contextNote && (
          <p className="text-sm font-sans text-foreground/85 leading-relaxed pt-0.5">
            {detail.contextNote}
          </p>
        )}
      </div>
    )
  }

  return (
    <p className="text-sm font-sans text-foreground/85 leading-relaxed">
      {detail.text}
    </p>
  )
}

/** Save / unsave the word to the reader's Words list; signed-out readers are offered sign-in. */
function SaveWordButton({ draft }: { draft: SavedWordDraft }) {
  const { openAuthModal } = useAuth()
  const { canSave, findSaved, save, remove } = useSavedWords()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const saved = findSaved(draft.word)

  const onClick = async () => {
    // Saving/removing flips the icon instantly (optimistic store); just ignore taps until the
    // request settles rather than greying the button out mid-tap.
    if (busy) return
    if (!canSave) {
      openAuthModal()
      return
    }
    setBusy(true)
    setError(null)
    const result = saved ? await remove(saved.id) : await save(draft)
    setBusy(false)
    setError(result.error)
  }

  const label = saved ? "Remove from saved words" : "Save word"
  return (
    <button
      type="button"
      onClick={() => void onClick()}
      aria-busy={busy || undefined}
      aria-label={label}
      aria-pressed={Boolean(saved)}
      title={error ?? label}
      className={cn(
        "shrink-0 rounded-full p-1.5 transition-colors hover:bg-secondary",
        saved ? "text-reading-warm" : "text-muted-foreground hover:text-foreground",
        error && "text-destructive",
      )}
    >
      {saved ? <BookmarkCheck className="h-4 w-4 block" /> : <Bookmark className="h-4 w-4 block" />}
    </button>
  )
}

const HELP_LABEL: Record<MemoryHelp["kind"], string> = {
  literal: "Word for word",
  trick: "Memory trick",
  origin: "Word origin",
}

function DetailsFooter({ headerWord, meaning }: { headerWord: string; meaning: string | null }) {
  const [state, setState] = useState<"idle" | "loading" | "none" | "error" | MemoryHelp>("idle")

  // Reset during render (not in an effect) when the word changes, so the previous word's
  // help is never painted under the new word for a frame.
  const [helpWord, setHelpWord] = useState(headerWord)
  if (helpWord !== headerWord) {
    setHelpWord(headerWord)
    setState("idle")
  }
  /** Which word was asked about last: a slow answer must not land under another word. */
  const askedRef = useRef<string | null>(null)
  useEffect(() => {
    askedRef.current = null
  }, [headerWord])

  const handleHelp = useCallback(async () => {
    askedRef.current = headerWord
    setState("loading")
    let next: typeof state
    try {
      next = (await helpRemember(headerWord, meaning, getStoredLanguageLearningPreferences().learning)) ?? "none"
    } catch (e) {
      console.error("[DetailsFooter] memory help", e)
      next = "error"
    }
    if (askedRef.current === headerWord) setState(next)
  }, [headerWord, meaning])
  const loading = state === "loading"

  return (
    <div className="flex flex-col gap-3 border-t border-[rgba(201,122,90,0.12)] dark:border-[rgba(201,122,90,0.1)] px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
      {state !== "idle" && (
        <div className="details-memory-bubble-in">
          <div
            className={cn(
              "rounded-r-lg border border-l-[2.5px] py-3 px-4",
              "border-reading-note-border border-l-reading-warn bg-reading-note",
              "dark:border-reading-warm/20",
            )}
          >
            <div
              className={cn(
                "mb-1.5 font-sans text-label-2xs font-medium uppercase text-reading-warn-ink",
              )}
            >
              {typeof state === "object" ? HELP_LABEL[state.kind] : "Memory help"}
            </div>
            <div className="font-serif text-sm leading-[1.72] text-reading-note-ink dark:text-foreground/90">
              {loading && (
                <span className="inline-flex items-center gap-1" aria-live="polite">
                  <span className="details-memory-dot inline-block" />
                  <span className="details-memory-dot inline-block" />
                  <span className="details-memory-dot inline-block" />
                </span>
              )}
              {state === "error" && (
                <p className="font-sans text-sm text-muted-foreground">Couldn&apos;t load this. Try again?</p>
              )}
              {state === "none" && (
                <p className="font-sans text-sm text-muted-foreground">We don&apos;t have a good way to remember this one yet.</p>
              )}
              {typeof state === "object" && state.kind === "literal" && <LiteralText literal={state.literal} link={state.link} />}
              {typeof state === "object" && state.kind === "trick" && <TrickText trick={state.trick} />}
              {typeof state === "object" && state.kind === "origin" && <OriginText origin={state.origin} />}
            </div>
          </div>
        </div>
      )}

      {(state === "idle" || state === "loading" || state === "error") && (
      <button
        type="button"
        onClick={handleHelp}
        disabled={loading}
        aria-expanded={state !== "idle"}
        className={cn(
          "group w-full inline-flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors",
          "border-reading-warm/[0.22] bg-reading-raised text-foreground shadow-[0_1px_0_rgba(0,0,0,0.03)]",
          "hover:border-reading-warm/35 hover:bg-reading-raised-hover",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
          "dark:border-reading-warm/[0.18]",
          loading && "pointer-events-none opacity-50",
        )}
      >
        <span className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-md",
              "bg-reading-warm/10 text-editorial",
              "dark:bg-reading-warm/15",
            )}
            aria-hidden
          >
            <GiBrain className="h-[18px] w-[18px]" />
          </span>
          <span className="min-w-0">
            <span className="block font-sans text-label-2xs font-medium uppercase text-muted-foreground">
              Memory help
            </span>
            <span className="block font-serif text-sm leading-snug truncate">
              How do I remember this?
            </span>
          </span>
        </span>
        <ChevronRight
          className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:opacity-80"
          aria-hidden
        />
      </button>
      )}
    </div>
  )
}
