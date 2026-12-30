import type { LearningLanguage } from "@/lib/storage/language-learning-preferences"

/**
 * What the words of each phrase in common-words-data.ts say one by one, and how to get from there to
 * what it means.
 *
 * One per line: phrase|word for word|the link. The phrase is its id there. The link is a way to
 * picture it, never a claim about the phrase's history. A phrase needs a line here, or a trick in
 * common-words-tricks.ts when no honest link exists (common-words.test.ts says which are missing).
 */
export const COMMON_PHRASE_LITERALS = `me da igual|it gives me the same|Pizza or pasta, you get the same out of either one, so you don't mind which.
o sea|or let it be|You offer another way to put it: “or let it be said like this.” In other words.
a lo mejor|at the best|In the best case it happens, but nobody's promising. So: maybe.
menos mal|less bad|It turned out less bad than it could have been. Thank goodness.
ya que|already that|It's already true, so it can be your reason: since you're already up, bring me some water.
por si acaso|for if perhaps|It's for the “what if”: perhaps it rains, so you bring the umbrella just in case.
de una vez|in one go|Say it in one go instead of bit by bit, and it's done once and for all.
no pasa nada|nothing happens|Nothing bad happens because of it, so don't worry.
hacer caso|to make a matter of|Treat what someone says as a matter that counts, and you're listening to them.
darse cuenta|to give yourself an account|You give yourself an account of what's going on, and that's the moment you realize.
tener razón|to have reason|Reason is on your side. You have it, so you're right.
vale la pena|it's worth the trouble|Whatever trouble it takes, what you get is worth it.
de repente|of sudden|It's nearly the English: all of a sudden.
sin embargo|without a block|Think of an embargo, which blocks things. Nothing you just said blocks what comes next: however, there's more.
al final|at the end|You get to the end, and that's how it turned out.
de acuerdo|of accord|You're of one accord, so you agree.
por supuesto|as supposed|It's already supposed to be so, nobody needs to ask. Of course.
tal vez|such a time|There may be such a time, or there may not. Maybe.
a veces|at times|Same as in English: at times, so sometimes.
de vez en cuando|from a time to a when|From one time to some other “when”, with gaps in between: once in a while.
cada vez más|each time more|Each time you look, there's more of it.
otra vez|another time|Do it another time, and you've done it again.
a partir de|setting off from|It's the point you set off from: starting tomorrow, no more sugar.
por lo menos|by the least|That's the least it will be, and it could be more.
hoy en día|today in day|Like English “in this day and age”: nowadays.
en vez de|in the turn of|Tea takes coffee's turn, so you get tea instead.
a pesar de|with the weight of|The rain weighs on your plans, and you go anyway, in spite of it.
sobre todo|over everything|It sits over everything else on the list: above all.
de todas formas|in all ways|Whichever way things go, it still happens: anyway.
por cierto|for certain|It sounds like “certainly”, but it isn't. Picture changing the subject: “One thing's for certain, your mother called.” By the way.
qué lástima|what pity|Add an “a” and it's the English: what a pity.
ni idea|not even an idea|You don't have even an idea of it. No clue.
qué más da|what more does it give|What more does red give you than blue? Nothing, so what difference does it make?
ya está|it already is|It already is the way it should be. That's it, done.
a propósito|at purpose|English says it with “on”: on purpose.
echar un vistazo|to throw a look|You throw a quick look at something, the way English casts a glance.
tener que ver|to have something to see|If you have something to see in a matter, you have something to do with it.
hacer falta|to make a lack|When something's missing it makes a lack, a gap to fill. So it's needed.
llevarse bien|to carry each other well|You carry each other well and nobody gets dropped, so you get along.
meter la pata|to put the paw in|Picture an animal sticking its paw right where it shouldn't. In English it's your foot.
tomar el pelo|to take the hair|English pulls your leg, Spanish grabs your hair. Either way, someone's teasing you.
ponerse de pie|to put yourself on foot|You put yourself on your feet, so you stand up.
estar a punto de|to be at the point of|You're right at the point where it happens, so you're about to.
quedarse sin|to be left without|You used it all, and you're left without any. You've run out.
dar miedo|to give fear|Spiders give you fear, so they're scary.
hacer cola|to make a tail|Everyone who's waiting makes one long tail behind the first person.
en serio|in serious|You mean it in a serious way, no joking. Seriously.
de nada|of nothing|“Thanks for that.” “It's nothing.” You're welcome.
hace poco|it makes little|Spanish counts time by “making” it. Only a little has been made since, so it was recent.
más o menos|more or less|Same as in English, word for word.
por fin|for the end|The end of all that waiting is here. Finally!`

export type Literal = { literal: string; link: string }

/** A common Spanish phrase, word for word and linked to its meaning; null if it isn't one of ours. */
export function literalFor(phrase: string, learning: LearningLanguage): Literal | null {
  if (learning !== "spanish") return null
  const id = phrase.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "")
  const line = COMMON_PHRASE_LITERALS.split("\n").find((l) => l.startsWith(`${id}|`))
  if (!line) return null
  const [, literal, link] = line.split("|")
  return { literal, link }
}
