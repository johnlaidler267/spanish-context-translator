"use client"

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { ArrowLeft, Check, Loader2, Lightbulb, Sparkles, X } from "lucide-react"
import { useLandingShellNewChat } from "@/components/landing/landing-shell-layout"
import { Button } from "@/components/ui/button"
import { Confetti } from "@/components/words/confetti"
import { useAuth } from "@/contexts/auth-context"
import { useSavedWords } from "@/hooks/use-saved-words"
import { fetchMemoryTrickViaEdge } from "@/lib/groq-edge"
import {
  answerText,
  cacheReviewStates,
  checkAnswer,
  isDue,
  loadReviewStates,
  makeCloze,
  NEW_REVIEW_STATE,
  pickRound,
  saveReviewState,
  scheduleReview,
  type AnswerMatch,
  type Outcome,
  type PracticeWord,
  type ReviewState,
} from "@/lib/practice"
import { compareAnswer, type AnswerComparison } from "@/lib/practice-ai"
import {
  getStoredLanguageLearningPreferences,
  LEARNING_LANGUAGE_LABEL,
  WORDS_EYEBROW,
  type LearningLanguage,
} from "@/lib/storage/language-learning-preferences"
import { cn } from "@/lib/utils"

const INPUT_LANG: Record<LearningLanguage, string> = { spanish: "es", french: "fr", english: "en" }

// Letters most keyboards make awkward to type. Lowercase only -- answers are checked
// case-insensitively, and ¿/¡ are ignored by the checker so they aren't offered.
const ACCENT_KEYS: Record<LearningLanguage, string[]> = {
  spanish: ["á", "é", "í", "ó", "ú", "ñ", "ü"],
  french: ["é", "è", "ê", "à", "â", "ç", "ë", "î", "ï", "ô", "û", "ù", "œ"],
  english: [],
}

type Card = { word: PracticeWord; retry: boolean }
type Result = { word: PracticeWord; outcome: Outcome }
// `overridden`: marked wrong, but the reader said they knew it (a slip of the keyboard).
type Feedback = { match: AnswerMatch; outcome: Outcome; answer: string; overridden?: boolean }

/** Fill-in-the-blank practice over the reader's saved words, in rounds of ten. */
export default function WordsPracticePage() {
  const navigate = useNavigate()
  const { registerNewChat } = useLandingShellNewChat()
  const { user, openAuthModal } = useAuth()
  const userId = user?.id
  const { words, loaded, loading, error, canSave, language } = useSavedWords()
  const languageLabel = LEARNING_LANGUAGE_LABEL[language]
  // "Practice these" on the Words page limits the rounds to one book/article's words.
  const source = useSearchParams()[0].get("source")

  useLayoutEffect(() => {
    document.documentElement.classList.add("mobile-scroll-discover")
    return () => document.documentElement.classList.remove("mobile-scroll-discover")
  }, [])
  useLayoutEffect(() => {
    registerNewChat(() => navigate("/"))
    return () => registerNewChat(null)
  }, [navigate, registerNewChat])

  // Review state per word id; null until loaded for this language.
  const [reviews, setReviews] = useState<{ language: string; states: Map<string, ReviewState>; saves: boolean } | null>(
    null,
  )
  useEffect(() => {
    if (!loaded) return
    let cancelled = false
    void loadReviewStates(language).then((r) => {
      if (!cancelled) setReviews({ language, ...r })
    })
    return () => {
      cancelled = true
    }
  }, [loaded, language])

  // Keep the Words page's saved copy current, so going back there shows this round's progress.
  useEffect(() => {
    if (userId && reviews?.saves) cacheReviewStates(userId, reviews.language, reviews.states)
  }, [userId, reviews])

  const practiceWords = useMemo<PracticeWord[]>(() => {
    if (!reviews || reviews.language !== language) return []
    return (
      words
        .filter((w) => source == null || w.source_title?.trim() === source)
        .map((w) => ({ ...w, review: reviews.states.get(w.id) ?? NEW_REVIEW_STATE }))
        // Needs something to cue the answer: the sentence to blank it in, or its meaning.
        .filter((w) => makeCloze(w.sentence, w.word) || w.meaning)
    )
  }, [words, reviews, language, source])

  const [queue, setQueue] = useState<Card[] | null>(null)
  const [results, setResults] = useState<Result[]>([])
  const [roundSize, setRoundSize] = useState(0)

  const startRound = () => {
    const round = pickRound(practiceWords, new Date())
    setQueue(round.map((word) => ({ word, retry: false })))
    setResults([])
    setRoundSize(round.length)
  }

  // Start the first round as soon as the words and their review state are in.
  const ready = reviews != null && reviews.language === language
  const startedRef = useRef(false)
  useEffect(() => {
    if (!ready || startedRef.current || practiceWords.length === 0) return
    startedRef.current = true
    startRound()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only the first round starts on its own
  }, [ready, practiceWords.length])

  // `replace`: the reader overrode a wrong mark, so the card's result is swapped rather than
  // added. The schedule is recomputed from the review state the round started with.
  const record = (card: Card, outcome: Outcome, replace = false) => {
    if (card.retry) return
    const next = scheduleReview(card.word.review, outcome, new Date())
    setResults((r) =>
      replace ? r.map((x) => (x.word.id === card.word.id ? { ...x, outcome } : x)) : [...r, { word: card.word, outcome }],
    )
    setReviews((prev) => {
      if (!prev) return prev
      const states = new Map(prev.states)
      states.set(card.word.id, next)
      return { ...prev, states }
    })
    if (reviews?.saves) void saveReviewState(card.word.id, next)
  }

  const advance = (card: Card, missed: boolean) => {
    setQueue((q) => {
      if (!q) return q
      const rest = q.slice(1)
      // A missed word comes back once at the end of the round -- recalling it again a few
      // minutes later is what starts to fix it in memory.
      return missed && !card.retry ? [...rest, { word: card.word, retry: true }] : rest
    })
  }

  let body: React.ReactNode
  if (!canSave) {
    body = (
      <div className="rounded-xl border border-border bg-card p-6 text-center">
        <p className="text-sm text-muted-foreground mb-4">Sign in to save words while you read and practice them here.</p>
        <Button type="button" onClick={() => openAuthModal()}>
          Sign in
        </Button>
      </div>
    )
  } else if (error) {
    body = <p className="text-sm text-muted-foreground">{error}</p>
  } else if ((loading && !loaded) || !ready) {
    body = (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading your words…
      </div>
    )
  } else if (practiceWords.length === 0) {
    body = (
      <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
        No saved {languageLabel} words to practice yet. Save words while you read and they&apos;ll show up here.
      </div>
    )
  } else if (queue && queue.length > 0) {
    const card = queue[0]
    // Counted from the queue (which still holds this card until Continue), not from results,
    // so the counter doesn't jump ahead while the answer's feedback is showing.
    const position = roundSize - queue.filter((c) => !c.retry).length + 1
    body = (
      <PracticeCard
        key={`${card.word.id}-${card.retry}`}
        card={card}
        languageLabel={languageLabel}
        lang={INPUT_LANG[language]}
        learning={language}
        accentKeys={ACCENT_KEYS[language]}
        progress={card.retry ? "Once more" : `${position} of ${roundSize}`}
        progressValue={card.retry ? 1 : (position - 1) / Math.max(roundSize, 1)}
        onAnswered={(outcome) => record(card, outcome)}
        onOverride={(outcome) => record(card, outcome, true)}
        onContinue={(outcome) => advance(card, outcome === "missed")}
      />
    )
  } else if (queue) {
    const now = new Date()
    const dueLeft = practiceWords.filter((w) => isDue(w, now)).length
    body = (
      <RoundSummary
        results={results}
        dueLeft={dueLeft}
        saves={reviews?.saves ?? false}
        onNewRound={startRound}
        onDone={() => navigate("/words")}
      />
    )
  }

  return (
    <div className="discover-scroll-surface flex min-h-0 flex-1 touch-pan-y flex-col overflow-y-auto overflow-x-hidden [-webkit-overflow-scrolling:touch] font-sans">
      <main className="animate-fade-in-up mx-auto w-full max-w-2xl px-4 pb-16 pt-3 sm:px-6 sm:pt-6 md:pt-10 lg:px-8 lg:pt-12">
        <Link
          to="/words"
          className="mb-3 inline-flex items-center gap-1.5 sm:mb-8 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Words
        </Link>
        {/* Hidden on phones mid-round so the sentence and answer box fit above the keyboard. */}
        <header className={cn("discover-masthead !mb-8", queue && queue.length > 0 && "max-sm:hidden")}>
          <div className="min-w-0 flex-1">
            <p className="discover-masthead__eyebrow">{WORDS_EYEBROW[language]}</p>
            <h1 className="discover-masthead__title">Practice</h1>
            {source && <p className="discover-masthead__lede">Words from {source}</p>}
          </div>
        </header>
        {body}
      </main>
    </div>
  )
}

function PracticeCard({
  card,
  languageLabel,
  lang,
  learning,
  accentKeys,
  progress,
  progressValue,
  onAnswered,
  onOverride,
  onContinue,
}: {
  card: Card
  languageLabel: string
  lang: string
  learning: LearningLanguage
  accentKeys: string[]
  progress: string
  progressValue: number
  onAnswered: (outcome: Outcome) => void
  onOverride: (outcome: Outcome) => void
  onContinue: (outcome: Outcome) => void
}) {
  const { word } = card
  const cloze = useMemo(() => makeCloze(word.sentence, word.word), [word.sentence, word.word])
  const answer = cloze?.answer ?? answerText(word.word)
  const [typed, setTyped] = useState("")
  const [hinted, setHinted] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!feedback) inputRef.current?.focus()
  }, [feedback])

  // Once the answer is showing, Enter anywhere on the page moves on -- even after clicking
  // Explain or the page. (Continue isn't focused for this: its focus ring, in the button's own
  // blue, made it look bigger than the buttons beside it.) A focused button or link keeps Enter.
  useEffect(() => {
    if (!feedback) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || e.repeat || e.isComposing || e.defaultPrevented) return
      if (e.target instanceof Element && e.target.closest("button, a, input, textarea, select")) return
      e.preventDefault()
      onContinue(feedback.outcome)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [feedback, onContinue])

  const finish = (match: AnswerMatch) => {
    const outcome: Outcome = match === "wrong" ? "missed" : hinted ? "hinted" : "correct"
    setFeedback({ match, outcome, answer })
    onAnswered(outcome)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (feedback) return
    if (!typed.trim()) return
    finish(checkAnswer(typed, [answer, answerText(word.word)]))
  }

  // Enter (or the phone keyboard's Done key) in an empty box gives up and shows the answer.
  // Check is disabled then, so the form wouldn't submit on its own.
  const onAnswerKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || e.repeat || e.nativeEvent.isComposing || feedback || typed.trim()) return
    e.preventDefault()
    finish("wrong")
  }

  // Puts the letter where the caret is (replacing any selection) and keeps the caret after it.
  const insertLetter = (letter: string) => {
    const input = inputRef.current
    const start = input?.selectionStart ?? typed.length
    const end = input?.selectionEnd ?? typed.length
    // Render now, not next frame: setting the value moves the caret to the end, so a key pressed
    // before the caret was put back landed at the end of the word.
    flushSync(() => setTyped(typed.slice(0, start) + letter + typed.slice(end)))
    input?.focus()
    input?.setSelectionRange(start + letter.length, start + letter.length)
  }

  const { state: explanation, explain } = useExplanation(answerText(word.word), learning, () =>
    // Nothing typed means there's nothing of theirs to explain, only the word itself.
    typed.trim() ? { ...(cloze ?? { before: "", answer, after: "" }), meaning: word.meaning, typed } : null,
  )

  const markRight = () => {
    if (!feedback) return
    const outcome: Outcome = hinted ? "hinted" : "correct"
    setFeedback({ ...feedback, outcome, overridden: true })
    onOverride(outcome)
  }

  const right = feedback != null && (feedback.match !== "wrong" || feedback.overridden === true)

  // The answer box sits in the blank itself. On phones the keyboard scrolls the focused box
  // to the middle of what's left of the screen; with the box inside the sentence, the words
  // around the blank stay in view instead of being pushed off the top.
  const answerInput = (className: string, style?: React.CSSProperties) => (
    <input
      id="practice-answer"
      ref={inputRef}
      aria-label="Your answer"
      value={typed}
      onChange={(e) => setTyped(e.target.value)}
      onKeyDown={onAnswerKeyDown}
      placeholder={hinted ? answer[0] : undefined}
      autoComplete="off"
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      enterKeyHint="done"
      lang={lang}
      className={cn(
        "border-0 border-b-2 border-foreground/40 bg-transparent px-1 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none",
        className,
      )}
      style={style}
    />
  )
  const revealed = (
    <span
      translate="no"
      className={cn(
        "rounded px-1 font-semibold",
        right ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-red-500/10 text-red-700 dark:text-red-300",
      )}
    >
      {answer}
    </span>
  )

  return (
    <form onSubmit={submit}>
      <div className="mb-2 flex items-center justify-between text-xs sm:mb-3 text-muted-foreground">
        <span>{progress}</span>
        {card.retry && <span>You missed this one earlier</span>}
      </div>
      <div className="mb-4 h-1 w-full sm:mb-6 overflow-hidden rounded-full bg-secondary">
        <div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${progressValue * 100}%` }} />
      </div>

      <div className="rounded-xl border border-border bg-card p-4 sm:p-7">
        {word.meaning && (
          <p className="mb-3 text-sm text-foreground/90">
            <span className="text-muted-foreground">{cloze ? "Missing word: " : `The ${languageLabel} for `}</span>
            <span data-testid="practice-meaning">&ldquo;{word.meaning}&rdquo;</span>
          </p>
        )}
        {cloze ? (
          <p translate="no" className="font-serif text-lg leading-relaxed text-foreground sm:text-2xl" data-testid="practice-sentence">
            {cloze.before}
            {feedback
              ? revealed
              : answerInput("inline-block max-w-full text-center font-serif leading-tight", {
                  width: `${Math.max(answer.length, 4) + 2}ch`,
                  fontSize: "inherit",
                })}
            {cloze.after}
          </p>
        ) : (
          <p className="font-serif text-lg text-foreground sm:text-2xl">
            {feedback ? revealed : answerInput("block w-full font-serif", { fontSize: "inherit" })}
          </p>
        )}
        {word.source_title && (
          <p className="mt-3 text-xs text-muted-foreground">
            From <span className="italic">{word.source_title}</span>
          </p>
        )}
      </div>

      {!feedback && accentKeys.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Insert accented letter">
          {accentKeys.map((letter) => (
            <button
              key={letter}
              type="button"
              tabIndex={-1}
              // Stop the tap from taking focus off the answer box, which would close the phone keyboard.
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => insertLetter(letter)}
              className="h-9 min-w-[2.25rem] rounded-md border border-border bg-card px-2 font-serif text-lg leading-none text-foreground transition-colors hover:bg-secondary active:bg-secondary"
            >
              {letter}
            </button>
          ))}
        </div>
      )}

      {feedback ? (
        <div className="mt-4">
          <p
            role="status"
            className={cn(
              "flex items-start gap-2 text-sm",
              right ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300",
            )}
          >
            {right ? <Check className="mt-0.5 h-4 w-4 shrink-0" /> : <X className="mt-0.5 h-4 w-4 shrink-0" />}
            <span>
              {feedback.match === "exact" && "Correct!"}
              {feedback.match === "accent" && <>Right — watch the accents: <strong>{feedback.answer}</strong></>}
              {feedback.match === "typo" && <>Almost — it&apos;s spelled <strong>{feedback.answer}</strong></>}
              {feedback.overridden && <>Marked as right. The answer is <strong>{feedback.answer}</strong>.</>}
              {feedback.match === "wrong" && !feedback.overridden && (
                <>
                  {typed.trim() && <>You wrote &ldquo;{typed.trim()}&rdquo;. </>}
                  The answer was <strong>{feedback.answer}</strong>. It&apos;ll come back at the end of the round.
                </>
              )}
            </span>
          </p>
          {explanation.status === "done" && (
            <>
              {explanation.comparison && (
                <YoursAndTheBooks comparison={explanation.comparison} typed={typed.trim()} lang={lang} />
              )}
              {explanation.trick && <MemoryTrick text={explanation.trick} />}
            </>
          )}
          {explanation.status === "error" && (
            <p className="mt-3 text-sm text-muted-foreground">Couldn&apos;t load an explanation. Try again?</p>
          )}
          {/* Same shape as the row before answering: primary action, a helper, and a quiet override on the right. */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button type="button" onClick={() => onContinue(feedback.outcome)}>
              Continue
            </Button>
            {feedback.match === "wrong" && explanation.status !== "done" && (
              <Button type="button" variant="ghost" disabled={explanation.status === "loading"} onClick={() => void explain()}>
                {explanation.status === "loading" ? (
                  <Loader2 className="mr-1.5 h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <Sparkles className="mr-1.5 h-4 w-4" aria-hidden />
                )}
                Explain
              </Button>
            )}
            {feedback.match === "wrong" && !feedback.overridden && typed.trim() && (
              <Button type="button" variant="ghost" className="ml-auto text-muted-foreground" onClick={markRight}>
                I was right
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button type="submit" disabled={!typed.trim()}>
            Check
          </Button>
          {!hinted && answer.length > 1 && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setHinted(true)
                inputRef.current?.focus()
              }}
            >
              <Lightbulb className="mr-1.5 h-4 w-4" aria-hidden /> Hint
            </Button>
          )}
          <Button type="button" variant="ghost" className="ml-auto text-muted-foreground" onClick={() => finish("wrong")}>
            Show answer
          </Button>
        </div>
      )}
    </form>
  )
}

type ExplainState =
  | { status: "idle" | "loading" | "error" }
  | { status: "done"; comparison: AnswerComparison | null; trick: string }

/**
 * "Explain" for a missed word: how the reader's answer compares with the right one in this
 * sentence, and a short memory hook (origin, root, or the logic behind it) for the word.
 */
function useExplanation(
  word: string,
  learning: LearningLanguage,
  attempt: () => Parameters<typeof compareAnswer>[0] | null,
) {
  const [state, setState] = useState<ExplainState>({ status: "idle" })
  const explain = async () => {
    setState({ status: "loading" })
    const { native } = getStoredLanguageLearningPreferences()
    const asked = attempt()
    const report = (e: unknown) => {
      console.error("[WordsPractice] explain", e)
      return null
    }
    // Either one is worth showing without the other.
    const [comparison, trick] = await Promise.all([
      asked && compareAnswer(asked, { learning, native }).catch(report),
      fetchTrick({ word, learning, native }).catch(report),
    ])
    setState(comparison || trick ? { status: "done", comparison, trick: trick ?? "" } : { status: "error" })
  }
  return { state, explain }
}

async function fetchTrick(body: Parameters<typeof fetchMemoryTrickViaEdge>[0]): Promise<string> {
  const res = await fetchMemoryTrickViaEdge(body)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const trick = (((await res.json()) as { trick?: string }).trick ?? "").trim()
  if (!trick) throw new Error("Empty trick")
  return trick
}

/** Why the reader's answer was wrong here, or how it differs from the book's when it wasn't. */
function YoursAndTheBooks({ comparison, typed, lang }: { comparison: AnswerComparison; typed: string; lang: string }) {
  return (
    <div className="details-memory-bubble-in mt-4 rounded-xl bg-card px-5 py-4" data-testid="practice-comparison">
      <p className="font-semibold text-foreground">
        {comparison.fits ? (
          "Yours works here too"
        ) : (
          <>
            Why not{" "}
            <span lang={lang} translate="no" className="break-words font-reading text-[1.1em] font-medium italic">
              {typed}
            </span>
            ?
          </>
        )}
      </p>
      <p className="mt-1 text-[0.95rem] text-foreground">{comparison.text}</p>
    </div>
  )
}

function MemoryTrick({ text }: { text: string }) {
  return (
    <div className="details-memory-bubble-in mt-4 rounded-r-lg border border-l-[2.5px] border-reading-note-border border-l-reading-warn bg-reading-note px-4 py-3 dark:border-reading-warm/20">
      <div className="mb-1.5 font-sans text-label-2xs font-medium uppercase text-reading-warn-ink">memory trick</div>
      <p
        className="whitespace-pre-wrap font-serif text-sm leading-[1.72] text-reading-note-ink dark:text-foreground/90"
        data-testid="practice-explanation"
      >
        {text}
      </p>
    </div>
  )
}

function RoundSummary({
  results,
  dueLeft,
  saves,
  onNewRound,
  onDone,
}: {
  results: Result[]
  dueLeft: number
  saves: boolean
  onNewRound: () => void
  onDone: () => void
}) {
  const firstTry = results.filter((r) => r.outcome === "correct").length
  return (
    <div>
      <Confetti />
      <div className="rounded-xl border border-border bg-card p-5 sm:p-7">
        <p className="font-serif text-2xl text-foreground">Round complete</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {firstTry} of {results.length} right on the first try.{" "}
          {dueLeft > 0
            ? `${dueLeft} more ${dueLeft === 1 ? "word is" : "words are"} ready to review.`
            : "You're caught up — anything more now is extra practice."}
        </p>
        <ul className="mt-5 divide-y divide-border">
          {results.map(({ word, outcome }) => (
            <li key={word.id} className="flex items-center gap-3 py-2">
              {outcome === "missed" ? (
                <X className="h-4 w-4 shrink-0 text-red-600 dark:text-red-300" aria-label="Missed" />
              ) : (
                <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" aria-label="Right" />
              )}
              <span translate="no" className="font-serif text-lg text-foreground">{answerText(word.word)}</span>
              {word.meaning && <span className="min-w-0 truncate text-sm text-muted-foreground">{word.meaning}</span>}
            </li>
          ))}
        </ul>
        {!saves && (
          <p className="mt-4 text-xs text-muted-foreground">Your practice progress couldn&apos;t be saved this time.</p>
        )}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button type="button" onClick={onNewRound}>
          Start a new round
        </Button>
        <Button type="button" variant="ghost" onClick={onDone}>
          Done
        </Button>
      </div>
    </div>
  )
}
