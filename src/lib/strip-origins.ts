/**
 * Drops sentences about where a word comes from out of the AI's explanations. It makes origins up
 * ("a hurtadillas comes from hurtadilla, a small thief"), and telling it not to only makes that
 * rarer. Real origins come from the dictionary (word-origin.ts).
 *
 * Deliberately narrow: "comes from" can also be what the word means, and "from the verb embarazar"
 * is grammar, so both stay.
 */
const LANGUAGE = "(?:Vulgar |Late |Medieval |Classical |Old |Middle )?(?:Latin|Arabic|Greek|Germanic|Gothic|Frankish|Basque|Celtic|Nahuatl|Quechua|Taíno|Old Spanish|Old French|Italian|Hebrew|Persian)"
const ORIGIN = new RegExp(
  [
    `\\b(?:comes?|came|coming|deriv(?:es?|ed|ing)|borrowed|inherited|evolved|originat(?:es?|ed|ing)|formed|taken) (?:\\w+ )?from (?:the |an? )?(?:\\w+ )?(?:noun|word|root|phrase|expression|term|name|${LANGUAGE})\\b`,
    `\\bfrom (?:the )?${LANGUAGE} (?:word|root|noun|verb|phrase|for)?\\b`,
    `\\b(?:of|has|with) (?:an? )?${LANGUAGE} (?:origins?|roots?)\\b`,
    "\\betymolog",
    "\\boriginally (?:meant|referred|used|an? )",
    // The same in Spanish and French, for people learning English.
    "\\b(?:proviene|procede|deriva|viene) del (?:latín|árabe|griego|francés|sustantivo)",
    "\\b(?:vient|provient|dérive) (?:du|de l['’]) ?(?:latin|grec|arabe|ancien|nom)",
    "\\b(?:etimol|étymol)",
  ].join("|"),
  "i",
)

export function stripOrigins(text: string): string {
  const sentences = text.split(/(?<=[.!?]["”’')]*)\s+/)
  const kept = sentences.filter((s) => !ORIGIN.test(s))
  // An explanation that's nothing else is still better than an empty box.
  return kept.length === 0 || kept.length === sentences.length ? text : kept.join(" ")
}
