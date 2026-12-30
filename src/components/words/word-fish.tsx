const COLORS = ["coral", "teal", "gold", "blue"] as const

/** A finished practice round as a school of fish, one per word: faded if it wasn't right the first time. */
export function WordFish({ firstTry }: { firstTry: boolean[] }) {
  return (
    <div className="word-fish" aria-hidden data-testid="word-fish">
      {firstTry.map((right, i) => (
        <img
          key={i}
          src={`/reef/fish-${COLORS[i % COLORS.length]}.webp`}
          alt=""
          width={56}
          height={40}
          className={right ? undefined : "word-fish__missed"}
        />
      ))}
    </div>
  )
}
