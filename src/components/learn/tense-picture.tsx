import type { TenseId } from "@/lib/learn/conjugation"

const LINE = 62
const ON = "stroke-accent"
const CAPTION = "fill-muted-foreground text-[12px]"
const LABEL = "fill-foreground text-[15px] font-medium"

const ALT: Record<TenseId, string> = {
  present: "Timeline: the action stretches around now",
  preterite: "Timeline: the action is one point in the past",
  imperfect: "Timeline: the action goes on through the past",
  perfect: "Timeline: a past action reaches up to now",
  future: "Timeline: the action comes after now",
  conditional: "An imagined path leaves the real timeline: first the if, then this result",
  subj: "A hope or doubt, then que, then an action that isn't a fact",
  impsubj: "An imagined path leaves the real timeline: this is the if, before the result",
  imperative: "One person telling another what to do",
}

/** A small drawing of what a tense says. `label` is the verb's English in that tense. */
export function TensePicture({ tense, label }: { tense: TenseId; label?: string }) {
  return (
    <svg viewBox="0 0 360 98" className="mt-5 block w-full" role="img" aria-label={`${ALT[tense]}${label ? ` (${label})` : ""}`}>
      {tense === "subj" ? <Wish label={label} /> : tense === "imperative" ? <Command label={label} /> : <Timeline tense={tense} label={label} />}
    </svg>
  )
}

function Timeline({ tense, label }: { tense: TenseId; label?: string }) {
  const imagined = tense === "conditional" || tense === "impsubj"
  return (
    <>
      <path d={`M8 ${LINE}H352`} className="stroke-border" strokeWidth="2" strokeLinecap="round" />
      <text x="8" y="92" className={CAPTION}>past</text>
      <text x="180" y="92" textAnchor="middle" className={CAPTION}>now</text>
      {!imagined && <text x="352" y="92" textAnchor="end" className={CAPTION}>later</text>}

      {tense === "present" && (
        <>
          <path d={`M124 ${LINE}H236`} className={`learn-arc ${ON}`} pathLength={1} strokeWidth="8" strokeLinecap="round" opacity="0.45" />
          <Label x={180} y={36}>{label}</Label>
        </>
      )}
      {tense === "preterite" && (
        <>
          <Dot x={84} />
          <Label x={84} y={36}>{label}</Label>
        </>
      )}
      {tense === "imperfect" && (
        <>
          <path
            d={`M36 ${LINE}q8 -14 16 0t16 0t16 0t16 0t16 0t16 0`}
            className={`learn-arc fill-none ${ON}`}
            pathLength={1}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <Label x={84} y={36}>{label}</Label>
        </>
      )}
      {tense === "perfect" && (
        <>
          <path d="M90 48C110 22 154 22 174 50" className={`learn-arc fill-none ${ON}`} pathLength={1} strokeWidth="2" strokeLinecap="round" />
          <Dot x={84} />
          <Label x={132} y={18}>{label}</Label>
        </>
      )}
      {tense === "future" && (
        <>
          <path d={`M180 ${LINE}H352`} className={ON} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          <path d="M184 52C204 24 256 22 282 48" className={`learn-arc fill-none ${ON}`} pathLength={1} strokeWidth="2" strokeLinecap="round" />
          <Dot x={288} />
          <Label x={288} y={18}>{label}</Label>
        </>
      )}
      {imagined && (
        <>
          {/* The road not taken: it leaves the real line at now, through the "if" to the "then". */}
          <path d={`M180 ${LINE}C196 40 206 34 226 34H352`} className={`fill-none ${ON}`} strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
          <Dot x={236} y={34} hollow={tense !== "impsubj"} />
          <Dot x={316} y={34} hollow={tense !== "conditional"} />
          <text x="236" y="54" textAnchor="middle" className={CAPTION}>if…</text>
          <text x="316" y="54" textAnchor="middle" className={CAPTION}>then…</text>
          <text x="352" y="92" textAnchor="end" className={CAPTION}>what's real</text>
          <Label x={tense === "impsubj" ? 236 : 316} y={16}>{label}</Label>
        </>
      )}
      <circle cx="180" cy={LINE} r="6" className="fill-background stroke-muted-foreground" strokeWidth="2" />
    </>
  )
}

/** "I hope" (solid, a fact) -> que -> the action (dashed, not a fact). */
function Wish({ label }: { label?: string }) {
  return (
    <>
      <rect x="2" y="22" width="112" height="48" rx="24" className="fill-none stroke-muted-foreground" strokeWidth="2" />
      <text x="58" y="51" textAnchor="middle" className={LABEL}>I hope</text>
      <path d="M124 46H170M163 39l7 7l-7 7" className={`fill-none ${ON}`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="146" y="34" textAnchor="middle" className="fill-accent font-reading text-[16px] italic">que</text>
      <rect x="180" y="22" width="178" height="48" rx="24" className={`fill-accent/10 ${ON}`} strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
      <Label x={269} y={51}>{label}</Label>
      <text x="58" y="92" textAnchor="middle" className={CAPTION}>a feeling</text>
      <text x="269" y="92" textAnchor="middle" className={CAPTION}>not a fact (yet)</text>
    </>
  )
}

/** Someone, with a speech bubble aimed at someone else. */
function Command({ label }: { label?: string }) {
  const person = (x: number) => (
    <g className="fill-none stroke-muted-foreground" strokeWidth="2" strokeLinecap="round">
      <circle cx={x} cy="42" r="9" />
      <path d={`M${x - 17} 76c0 -22 34 -22 34 0`} />
    </g>
  )
  return (
    <>
      {person(28)}
      <path
        d="M80 14H280a14 14 0 0 1 14 14V46a14 14 0 0 1 -14 14H80a14 14 0 0 1 -14 -14l-14 -4l14 -10V28a14 14 0 0 1 14 -14z"
        className={`fill-accent/10 ${ON}`}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <Label x={180} y={42}>{label}</Label>
      {person(332)}
    </>
  )
}

function Dot({ x, y = LINE, hollow }: { x: number; y?: number; hollow?: boolean }) {
  return hollow ? (
    <circle cx={x} cy={y} r="5" className={`fill-background ${ON}`} strokeWidth="2" />
  ) : (
    <circle cx={x} cy={y} r="8" className="learn-dot fill-accent" />
  )
}

function Label({ x, y, children }: { x: number; y: number; children?: string }) {
  if (!children) return null
  // Kept inside the drawing: a long meaning near an edge lines up with that edge instead of its dot.
  const half = children.length * 3.9
  const anchor = x + half > 358 ? "end" : x - half < 2 ? "start" : "middle"
  return (
    <text x={anchor === "end" ? 358 : anchor === "start" ? 2 : x} y={y} textAnchor={anchor} className={LABEL}>
      {children}
    </text>
  )
}
