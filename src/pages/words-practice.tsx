"use client"

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { ArrowLeft, Check, Loader2, Lightbulb, Sparkles, X } from "lucide-react"
import { useLandingShellNewChat } from "@/components/landing/landing-shell-layout"
import { Button } from "@/components/ui/button"
import { Confetti } from "@/components/words/confetti"
import { WordFish } from "@/components/words/word-fish"
import { useAuth } from "@/contexts/auth-context"
import { useEnterForNextRound } from "@/hooks/use-enter-for-next-round"
import { useSavedWords } from "@/hooks/use-saved-words"
import {
  checkCommonAnswer,
  commonLabel,
  differenceFrom,
  firstLetters,
  COMMON_WORDS,
  hasCommonWords,
  loadCommonReviews,
  loadPracticeMode,
  pickNewCommon,
  saveCommonReview,
  savePracticeMode,
  scheduleCommon,
  toPracticeWord,
  type CommonReview,
  type PracticeMode,
} from "@/lib/common-words"
import {
  answerText,
  cacheReviewStates,
  checkAnswer,
  isDue,
  loadReviewStates,
  makeCloze,
  NEW_REVIEW_STATE,
  pickRound,
  ROUND_SIZE,
  saveReviewState,
  scheduleReview,
  type AnswerMatch,
  type Outcome,
  type PracticeWord,
  type ReviewState,
} from "@/lib/practice"
import { savedWordKey } from "@/lib/saved-words"
import { compareAnswer, type AnswerComparison } from "@/lib/practice-ai"
import { helpRemember, type MemoryHelp } from "@/lib/memory-help"
import { OriginText } from "@/components/origin-text"
import { LiteralText } from "@/components/literal-text"
import { TrickText } from "@/components/trick-text"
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

// `fresh`: a common word they haven't been asked before. Swapped as the round goes, see `record`.
type Card = { word: PracticeWord; retry: boolean; fresh?: boolean }
// `gaveOther`: right, but with a different word from the card's, so it still has to be asked for.
type Result = { word: PracticeWord; outcome: Outcome; gaveOther?: boolean }
// `overridden`: marked wrong, but the reader said they knew it (a slip of the keyboard).
type Feedback = { match: AnswerMatch; outcome: Outcome; answer: string; overridden?: boolean }

const MODES: { mode: PracticeMode; label: string }[] = [
  { mode: "both", label: "Both" },
  { mode: "common", label: "Common words" },
  { mode: "books", label: "Your books" },
]

const NO_COMMON: Map<string, CommonReview> = new Map()

/** Fill-in-the-blank practice over the reader's saved words and common spoken ones, in rounds of ten. */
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

  // Progress on common words, by word; null until loaded. One book's words are practiced on their own.
  const offersCommon = hasCommonWords(language) && source == null
  const [common, setCommon] = useState<{ states: Map<string, CommonReview>; saves: boolean } | null>(null)
  useEffect(() => {
    if (!offersCommon || !canSave || !userId) return
    let cancelled = false
    void loadCommonReviews(userId, language).then((r) => {
      if (!cancelled) setCommon(r)
    })
    return () => {
      cancelled = true
    }
  }, [offersCommon, canSave, userId, language])
  const commonStates = common?.states ?? NO_COMMON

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

  const [chosenMode, setChosenMode] = useState(loadPracticeMode)
  const mode: PracticeMode = !offersCommon ? "books" : practiceWords.length === 0 ? "common" : chosenMode
  // A common word they saved from a book is already practiced with the book's sentence.
  const savedKeys = useMemo(() => new Set(words.map((w) => savedWordKey(w.word))), [words])
  // Common progress as it was when the round began, which an overridden mark is worked out from again.
  const commonAtStart = useRef<Map<string, CommonReview>>(NO_COMMON)

  const startRound = (inMode: PracticeMode = mode) => {
    const now = new Date()
    const books =
      inMode === "common" ? [] : pickRound(practiceWords, now, inMode === "both" ? ROUND_SIZE / 2 : ROUND_SIZE)
    const cards: Card[] = books.map((word) => ({ word, retry: false }))
    if (inMode !== "books") {
      const size = ROUND_SIZE - cards.length
      const asked = COMMON_WORDS.filter((w) => commonStates.has(w.id)).map((w) => toPracticeWord(w, commonStates))
      const due = asked.filter((w) => isDue(w, now))
      // Always leaves room for something new, however much is due.
      const reviews = due.length > 0 ? pickRound(due, now, size - 1) : []
      const fresh = pickNewCommon(commonStates, savedKeys, size - reviews.length).map((w) => toPracticeWord(w, commonStates))
      const short = size - reviews.length - fresh.length
      const more = short > 0 ? pickRound(asked.filter((w) => !reviews.includes(w)), now, short) : []
      const commons: Card[] = [
        ...reviews.map((word) => ({ word, retry: false })),
        ...fresh.map((word) => ({ word, retry: false, fresh: true })),
        ...more.map((word) => ({ word, retry: false })),
      ]
      // Alternate with the book words for as long as there are some.
      commons.forEach((c, i) => cards.splice(Math.min(i * 2, cards.length), 0, c))
    }
    commonAtStart.current = commonStates
    setQueue(cards)
    setResults([])
    setRoundSize(cards.length)
  }

  // Start the first round as soon as the words and their review state are in.
  const ready = reviews != null && reviews.language === language && (!offersCommon || common != null)
  const startedRef = useRef(false)
  useEffect(() => {
    if (!ready || startedRef.current || (practiceWords.length === 0 && mode === "books")) return
    startedRef.current = true
    startRound()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only the first round starts on its own
  }, [ready, practiceWords.length, mode])

  // `replace`: the reader overrode a wrong mark, so the card's result is swapped rather than
  // added. The schedule is recomputed from the review state the round started with.
  const record = (card: Card, outcome: Outcome, match: AnswerMatch, replace = false) => {
    if (card.retry) return
    setResults((r) =>
      replace ? r.map((x) => (x.word.id === card.word.id ? { ...x, outcome } : x))
        : [...r, { word: card.word, outcome, gaveOther: match === "other" }],
    )
    if (card.word.common) {
      const { id } = card.word.common
      const review = scheduleCommon(commonAtStart.current.get(id), outcome, match, new Date())
      const states = new Map(commonStates).set(id, review)
      setCommon((prev) => prev && { ...prev, states })
      if (common?.saves && userId) void saveCommonReview(userId, language, id, review)
      // Choose the round's remaining new words again: this answer says something about where the gaps are.
      setQueue((q) => {
        if (!q) return q
        const picks = pickNewCommon(states, savedKeys, q.slice(1).filter((c) => c.fresh).length)
        return q.map((c, i) => {
          const pick = i > 0 && c.fresh ? picks.shift() : undefined
          return pick ? { ...c, word: toPracticeWord(pick, states) } : c
        })
      })
      return
    }
    const next = scheduleReview(card.word.review, outcome, new Date())
    setReviews((prev) => {
      if (!prev) return prev
      const states = new Map(prev.states)
      states.set(card.word.id, next)
      return { ...prev, states }
    })
    if (reviews?.saves) void saveReviewState(card.word.id, next)
  }

  const advance = (card: Card, missed: boolean, gaveOther: boolean) => {
    setQueue((q) => {
      if (!q) return q
      const rest = q.slice(1)
      // A missed word comes back once at the end of the round -- recalling it again a few
      // minutes later is what starts to fix it in memory.
      // So does one answered with another word that fits, asking for this one in particular.
      if (card.retry || !(missed || gaveOther)) return rest
      return [...rest, { word: { ...card.word, pointed: card.word.pointed || gaveOther }, retry: true }]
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
  } else if (practiceWords.length === 0 && !offersCommon) {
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
        onAnswered={(outcome, match) => record(card, outcome, match)}
        onOverride={(outcome) => record(card, outcome, "wrong", true)}
        onContinue={(outcome, match) => advance(card, outcome === "missed", match === "other")}
      />
    )
  } else if (queue) {
    const now = new Date()
    const dueLeft =
      (mode === "common" ? 0 : practiceWords.filter((w) => isDue(w, now)).length) +
      (mode === "books" ? 0 : [...commonStates.values()].filter((r) => r.due_at != null && Date.parse(r.due_at) <= now.getTime()).length)
    body = (
      <RoundSummary
        results={results}
        dueLeft={dueLeft}
        newCommon={mode !== "books"}
        saves={(mode === "common" || (reviews?.saves ?? false)) && (mode === "books" || (common?.saves ?? false))}
        onNewRound={() => startRound()}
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
        {/* Nothing to switch between until they've saved a word. */}
        {offersCommon && queue && practiceWords.length > 0 && (
          <div role="group" aria-label="What to practice" className="mb-4 flex flex-wrap gap-1.5 sm:mb-6">
            {MODES.map((m) => (
              <button
                key={m.mode}
                type="button"
                aria-pressed={mode === m.mode}
                onClick={() => {
                  if (m.mode === mode) return
                  setChosenMode(m.mode)
                  savePracticeMode(m.mode)
                  startRound(m.mode)
                }}
                className={cn(
                  "h-8 rounded-full border px-3 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  mode === m.mode
                    ? "border-foreground/40 bg-secondary text-foreground"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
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
  onAnswered: (outcome: Outcome, match: AnswerMatch) => void
  onOverride: (outcome: Outcome) => void
  onContinue: (outcome: Outcome, match: AnswerMatch) => void
}) {
  const { word } = card
  const { common } = word
  const cloze = useMemo(() => common ?? makeCloze(word.sentence, word.word), [common, word.sentence, word.word])
  const meaning = common?.cue ?? word.meaning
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
      onContinue(feedback.outcome, feedback.match)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [feedback, onContinue])

  const finish = (match: AnswerMatch) => {
    const outcome: Outcome = match === "wrong" ? "missed" : hinted ? "hinted" : "correct"
    setFeedback({ match, outcome, answer })
    onAnswered(outcome, match)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (feedback) return
    if (!typed.trim()) return
    finish(common ? checkCommonAnswer(typed, common) : checkAnswer(typed, [answer, answerText(word.word)]))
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

  const { state: explanation, explain } = useExplanation(answerText(word.word), word.meaning, learning, () =>
    // Nothing typed means there's nothing of theirs to explain, only the word itself.
    typed.trim() ? { ...(cloze ?? { before: "", answer, after: "" }), meaning, typed } : null,
  )

  const markRight = () => {
    if (!feedback) return
    const outcome: Outcome = hinted ? "hinted" : "correct"
    setFeedback({ ...feedback, outcome, overridden: true })
    onOverride(outcome)
  }

  // Another right answer: say how the two differ without being asked, since the card wants the other.
  const difference = common && feedback?.match === "other" ? differenceFrom(typed, common) : null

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
        {card.retry && <span>{word.pointed ? "You know another way to say this" : "You missed this one earlier"}</span>}
      </div>
      <div className="mb-4 h-1 w-full sm:mb-6 overflow-hidden rounded-full bg-secondary">
        <div className="h-full bg-primary transition-[width] duration-300" style={{ width: `${progressValue * 100}%` }} />
      </div>

      <div className="rounded-xl border border-border bg-card p-4 sm:p-7">
        {meaning && (
          <p className="mb-3 text-sm text-foreground/90">
            <span className="text-muted-foreground">{cloze ? (answer.includes(" ") && common ? "Missing phrase: " : "Missing word: ") : `The ${languageLabel} for `}</span>
            <span data-testid="practice-meaning">&ldquo;{meaning}&rdquo;</span>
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
        {common && word.pointed && !feedback && (
          <p className="mt-3 text-sm text-foreground/90" data-testid="practice-pointed">
            This time, the {answer.includes(" ") ? "phrase" : "word"} that starts{" "}
            <span translate="no" className="font-serif text-base font-semibold">{firstLetters(answer)}</span>
          </p>
        )}
        {common && <p className="mt-3 text-xs text-muted-foreground">{commonLabel(common)}</p>}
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
              {feedback.match === "form" && <>Right word — here it&apos;s <strong>{feedback.answer}</strong></>}
              {feedback.match === "other" && (
                <>
                  &ldquo;{typed.trim()}&rdquo; works here too. This card is for <strong>{feedback.answer}</strong>
                  {card.retry ? "." : ", so you'll be asked for it again at the end."}
                </>
              )}
              {feedback.overridden && <>Marked as right. The answer is <strong>{feedback.answer}</strong>.</>}
              {feedback.match === "wrong" && !feedback.overridden && (
                <>
                  {typed.trim() && <>You wrote &ldquo;{typed.trim()}&rdquo;. </>}
                  The answer was <strong>{feedback.answer}</strong>. It&apos;ll come back at the end of the round.
                </>
              )}
            </span>
          </p>
          {difference && (
            <ExplanationCard>
              <ExplanationPart
                testId="practice-difference"
                title={
                  <>
                    <LearnedWord lang={lang}>{difference.other}</LearnedWord> or{" "}
                    <LearnedWord lang={lang}>{feedback.answer.toLowerCase()}</LearnedWord>?
                  </>
                }
                text={difference.note}
              />
            </ExplanationCard>
          )}
          {explanation.status === "done" && (
            <Explanation
              comparison={explanation.comparison}
              help={explanation.help}
              typed={typed.trim()}
              answer={feedback.answer}
              lang={lang}
            />
          )}
          {explanation.status === "error" && (
            <p className="mt-3 text-sm text-muted-foreground">Couldn&apos;t load an explanation. Try again?</p>
          )}
          {/* Same shape as the row before answering: primary action, a helper, and a quiet override on the right. */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button type="button" onClick={() => onContinue(feedback.outcome, feedback.match)}>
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
          {!hinted && !word.pointed && answer.length > 1 && (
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
  | { status: "done"; comparison: AnswerComparison | null; help: MemoryHelp | null }

/**
 * "Explain" for a missed word: how the reader's answer compares with the right one in this
 * sentence, and something to make the word stick (see lib/memory-help.ts).
 */
function useExplanation(
  word: string,
  wordMeaning: string | null,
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
    const [comparison, help] = await Promise.all([
      asked && compareAnswer(asked, { learning, native }).catch(report),
      helpRemember(word, wordMeaning, learning).catch((e) => {
        report(e)
        return "failed" as const
      }),
    ])
    // With nothing typed the help is all there is, so not finding any is an answer, not an error.
    const failed = !comparison && (asked != null || help === "failed") && (help === "failed" || !help)
    setState(failed ? { status: "error" } : { status: "done", comparison, help: help === "failed" ? null : help })
  }
  return { state, explain }
}

/** One card, so the two halves read as one answer: what was off about theirs, then what helps the right one stick. */
function Explanation({
  comparison,
  help,
  typed,
  answer,
  lang,
}: {
  comparison: AnswerComparison | null
  help: MemoryHelp | null
  typed: string
  answer: string
  lang: string
}) {
  return (
    <ExplanationCard>
      {comparison && (
        <ExplanationPart
          testId="practice-comparison"
          title={comparison.fits ? "Yours works here too" : <>Why not <LearnedWord lang={lang}>{typed}</LearnedWord>?</>}
          text={comparison.text}
        />
      )}
      {help?.kind === "literal" && (
        <ExplanationPart
          testId="practice-literal"
          title={<><LearnedWord lang={lang}>{answer.toLowerCase()}</LearnedWord>, word for word</>}
          text={<LiteralText literal={help.literal} link={help.link} />}
        />
      )}
      {help?.kind === "trick" && (
        <ExplanationPart
          testId="practice-trick"
          title={<>A trick to remember <LearnedWord lang={lang}>{answer.toLowerCase()}</LearnedWord></>}
          text={<TrickText trick={help.trick} />}
        />
      )}
      {help?.kind === "origin" && (
        <ExplanationPart
          testId="practice-explanation"
          title={<>Where <LearnedWord lang={lang}>{answer}</LearnedWord> comes from</>}
          text={<OriginText origin={help.origin} />}
        />
      )}
      {!comparison && !help && (
        <p className="py-4 text-[0.95rem] text-foreground">We don&apos;t have a good way to remember this one yet.</p>
      )}
    </ExplanationCard>
  )
}

function ExplanationCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="details-memory-bubble-in mt-4 divide-y divide-border rounded-xl bg-card px-4 sm:px-7">{children}</div>
  )
}

/** A word being practiced, inside an English heading. */
function LearnedWord({ lang, children }: { lang: string; children: string }) {
  return (
    <span lang={lang} translate="no" className="break-words font-reading text-[1.1em] font-medium italic">
      {children}
    </span>
  )
}

function ExplanationPart({ title, text, testId }: { title: React.ReactNode; text: React.ReactNode; testId: string }) {
  return (
    <div className="py-4" data-testid={testId}>
      <p className="font-semibold text-foreground">{title}</p>
      <div className="mt-1 whitespace-pre-wrap text-[0.95rem] text-foreground">{text}</div>
    </div>
  )
}

function RoundSummary({
  results,
  dueLeft,
  newCommon,
  saves,
  onNewRound,
  onDone,
}: {
  results: Result[]
  dueLeft: number
  /** The next round has common words they haven't seen, so "caught up" wouldn't be true. */
  newCommon: boolean
  saves: boolean
  onNewRound: () => void
  onDone: () => void
}) {
  useEnterForNextRound(onNewRound)
  const commonResults = results.filter((r) => r.word.common)
  const gaps = commonResults.filter((r) => r.outcome !== "correct" || r.gaveOther).length
  const firstTry = results.filter((r) => r.outcome === "correct").length
  return (
    <div>
      <Confetti />
      <div className="rounded-xl border border-border bg-card p-5 sm:p-7">
        <WordFish firstTry={results.map((r) => r.outcome === "correct")} />
        <p className="font-serif text-2xl text-foreground">Round complete</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {firstTry} of {results.length} right on the first try.{" "}
          {dueLeft > 0
            ? `${dueLeft} more ${dueLeft === 1 ? "word is" : "words are"} ready to review.`
            : newCommon
              ? "The next round brings new common words."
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
        {commonResults.length > 0 && (
          <div className="mt-5 rounded-lg bg-secondary/60 px-4 py-3 text-sm" data-testid="common-gaps">
            <p className="font-medium text-foreground">
              {gaps === 0 ? "No gaps in the common words" : `${gaps} common ${gaps === 1 ? "word" : "words"} to work on`}
            </p>
            <p className="mt-0.5 text-muted-foreground">
              {gaps === 0
                ? "Next time they'll be less common ones."
                : `${gaps === 1 ? "It'll" : "They'll"} keep coming back until you have ${gaps === 1 ? "it" : "them"}.`}
            </p>
          </div>
        )}
        {!saves && (
          <p className="mt-4 text-xs text-muted-foreground">Your practice progress couldn&apos;t be saved this time.</p>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button type="button" onClick={onNewRound}>
          Start a new round
        </Button>
        <span className="text-xs text-muted-foreground max-sm:hidden">Enter ↵</span>
        <Button type="button" variant="ghost" onClick={onDone}>
          Done
        </Button>
      </div>
      {commonResults.length > 0 && (
        <p className="mt-6 text-xs text-muted-foreground">
          How common a word is comes from film and TV subtitles, counted by{" "}
          <a
            href="https://github.com/hermitdave/FrequencyWords"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            FrequencyWords
          </a>{" "}
          (CC BY-SA 4.0).
        </p>
      )}
    </div>
  )
}
