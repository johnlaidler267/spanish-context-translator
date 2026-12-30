import type { LearningLanguage } from "@/lib/storage/language-learning-preferences"

/**
 * Made-up memory tricks for words in common-words-data.ts: English that sounds like the word, in a
 * silly picture that lands on the meaning.
 *
 * One per line: word|trick, with the part that sounds like the word in [brackets]. The word is its
 * id there. Written by hand, because the AI's were mostly too forced to help. Never say where a word
 * comes from or what it's related to: that's word-origin.ts, from the dictionary. A word with a
 * helpful origin, an obvious English lookalike or no good trick is left out: a forced one is worse
 * than none.
 */
export const COMMON_WORD_TRICKS = `casi|[Cassie] always almost makes the bus.
hacia|“[Ah, see ya]!” you call, walking toward the door.
quizás|Will this open the door? The [key says] maybe.
suerte|“I [swear to] you, it was pure luck.”
cuidado|“[Quit, Dad! Oh]! Careful!”
cerca|The [circus] is near. You can smell the elephants.
sangre|A glass of [sangria], as red as blood.
listo|Everything on your [list] is checked off, so you're ready.
culpa|The [culprit] is the one at fault.
abajo|Santa falls all the way down the chimney: “[Ah... bah... ho]!”
fuerte|A [fort] has to be strong.
pregunta|“Are you [pregnant, uh]...?” is a risky question.
atrás|There's always [a trash] can out back, behind the house.
lejos|“[Lay hose] all the way out there? It's too far!”
alto|The [alto] in the choir is surprisingly tall.
ayudar|“[Ah, you there]! Can you help?”
marido|“[Marry? I do]!” says your new husband.
basta|“No more [pasta]. That's enough!”
anoche|Who ate [a nacho] in bed last night?
falta|There's one [fault]: a piece is missing.
duro|“[Do row]!” yells the coach. Rowing is hard.
película|A [pelican] sits down in front of you and blocks the movie.
extraño|Not just strange, but [extra strange].
ropa|You hang your clothes on a [rope, ah].
perder|“I had two gloves, and now I've lost the [pair there].”
ayer|“It feels like [a year] ago, but it was only yesterday.”
cambiar|“[Come by our] shop if you want to change it.”
pena|What a pity: the [penalty] cost us the game.
voz|The [boss] has a very loud voice.
dolor|“One [dollar] for every pain, please,” says the dentist.
ganar|“I'm [gonna] win!”
cita|“I saved you a [seat, uh],” says your nervous date.
abogado|An [avocado] in a suit: your new lawyer.
alrededor|[All-red doors], everywhere around you.
mitad|“Give [me a tad]. No, give me half!”
tienda|The whole store is set up in a [tent, uh].
hambre|“[Um, bread]? I'm dying of hunger.”
novio|“[No B.O.], please,” you tell your boyfriend.
boda|They held the wedding on a [boat, ah], how romantic.
suelo|“What a [swell, low] floor!” says the ant.
cárcel|Steal a [car, sell] it, go to jail.
broma|“[Bro... Ma]... it was just a joke!”
regalo|A [regal] gift, tied up with gold ribbon.
dulce|“[Dull? Say], have you tasted it? It's so sweet!”
basura|“[Bah! Sure, uh]... I'll take out the trash.”
rato|The [rat? Oh], it only stayed a while.
triste|The [tree's tea] went cold, and now the tree is sad.
consejo|Santa's only piece of advice: “[Can't say, ho]!”
cocina|My [cousin, uh], set the kitchen on fire.
sacar|“It was in the [sack, arr]!” says the pirate, taking out a parrot.
apenas|With [a pen as] small as this, you can barely write.
cerveza|“Can you [serve us a] beer?”
oír|“[Oh, ear]! Now I can hear.”
partido|After the game there's a [party, though].
pelea|“[Pay, Leah]!” And that's how the fight began.
pelear|“[Pay, Leah], or we fight!”
espalda|Your back hurts, so you book [a spa all da]y.
éxito|Success! You found the [exit, oh]!
hogar|Even an [ogre] has a cozy home.
lleno|More cake? “[Yeah... no], I'm full.”
zapatos|“[Sup, Pa? Toes] poking out of your shoes again?”
bolsa|A bag full of [bowls, uh], and one just broke.
golpe|The ball hits the [goal, pay] up!
quedarse|“[’Kay, dar]ling, I'll stay.”
probar|It's a [pro bar]becue, so try everything.
evitar|“[Heavy tar] ahead! Avoid it!”
cuello|A [quail, yo], with the longest neck you've ever seen.
pareja|“A [pair, eh? Ha]! I knew you two were a couple.”
mentira|The [men tear a] page out to hide the lie.
mentir|The [men tear] up whenever they lie.
tarjeta|You pay at [Target, uh], with your card.
correr|The [courier] has to run.
piel|You [peel] off the skin.
bosque|“The [boss? ’Kay], who left the boss in the forest?”
pesar|“You [pay, sir], by how much it weighs.”
embarazada|Not [embarrassed], just pregnant.
cansado|“I [can't... so... d’oh]... too tired.”
trampa|A [trampoline] over a pit: what a trap.
subir|“[Soup? Beer]? It's all upstairs, go up.”
caer|If you don't take [care], you'll fall.
leche|“A [leech, eh]? In my milk?”
red|A fish caught in a [red] net.
ruido|The noise is so [rude, oh] my.
volar|A [polar] bear learning to fly.
hielo|Never eat [yellow] ice.
asiento|“[Ah, see: ten toe]s on my seat!”
pared|[Pa read] the writing on the wall.
silla|“[See ya]!” says the chair, rolling away.
arreglar|“[A regular] guy can fix it.”
llorar|“[Yo... rawr]...” The little lion starts to cry.
bajar|“[Bah! Har]der than it looks, going down.”
playa|You [play a] game on the beach.
cuchillo|“[Cool, cheese, yo]! Get a knife.”
viento|The wind came in through the [vent, oh].
puente|What's the [point, eh], of a bridge with no river?
echar|“[Eh, char]red again? Throw it out!”
orgulloso|“[Our goo? Yo, so] proud of it!”
vergüenza|The [bear, Gwen, saw] you in your underwear. The embarrassment!
borracho|The drunk guy [borrows a cho]colate cake.
robar|They [rob a bar] and steal the peanuts.
despacio|The song [“Despacito”], played very, very slowly.
oscuro|An [obscure] corner, too dark to see.
romper|You [romp, err], and break a lamp.
limpio|The shirt came out clean, but [limp, yo].
lástima|We're the [last team, uh]... what a pity.
dedo|“[Dead? Oh] no, my finger's just numb.”
elegir|“[Ella, hear] me: you have to choose!”
pastel|A [pastel] pink cake.
descansar|“This [desk can, sir], be a place to rest.”
enviar|You send a postcard from the beach so they'll [envy our] trip.
carretera|You [carry Terry, uh], down the highway.
desayuno|“[This, uh, you know], is breakfast.”
débil|A [devil] too weak to lift its pitchfork.
guapo|“[Whoa, Pa], you're good-looking!”
manejar|“[Man, eh, har]d to drive, this bus.”
asustado|“[Ah, Sue's tattoo]!” Now everyone's scared.
susto|[Sue's toe] under the blanket gave you a fright.
lengua|You burn your tongue on hot [linguine].
ladrón|A thief who does all the stealing with [a drone].
queso|“[’Kay, so], who ate the cheese?”
olvidar|“[I'll be there]!” you say, and then you forget.
techo|All the [tech, oh], is hanging from the ceiling.
camisa|“[Comb me, sir], and iron my shirt.”
recoger|“What a [wreck, oh! Hair] everywhere! Pick it up!”
truco|“A [truck? Oh]!” The magician's best trick yet.
esquina|“[A ski? Nah], I'd never make that corner.”
tormenta|The storm [tormented] us all night.
sucio|“[Sushi? Oh], off the floor? That's dirty!”
lluvia|“[You be a] friend and share that umbrella in the rain.”
tarea|“The dog can't [tear a] hole in my homework, it's on a laptop.”
vacío|“[Bah! See? Oh], it's empty.”
barrio|There's a [bar, yo], on every corner of the neighborhood.
granja|“[Gran? Ha]! She runs the whole farm.”
mostrar|“You [must try our] cheese! Let me show you.”
aburrido|“[A burrito] again? I'm bored.”
tirar|You [tear our] letter up and throw it away.
bolsillo|“A [bowl? See, yo], it fits in my pocket!”
abrigo|“[A breeze? Go] get your coat.”
charla|[Charlie] always stops for a chat.
charlar|You can chat with [Charlie] for hours.
vaso|A [vase, oh], so small you use it as a glass.
meter|You put a coin in the [meter].
fumar|The [fumes are] awful when they smoke.
escaleras|An [escalator] is just lazy stairs.
armario|A suit of [armor] fell out of the closet.
sótano|“[So tan? No], you live in a basement.”
pesadilla|A giant [quesadilla] chases you in a nightmare.
cuerda|That [cord, uh], is really just a rope.
pez|A [Pez] dispenser with a fish's head, spitting out tiny fish.
pasillo|“[Pa? See, yo], he's down the hallway.”
apuesta|You bet [a pesto] sandwich on the game.
gritar|They [greet our] dog with a shout.
casualidad|You bump into your ex by coincidence and act very [casual].
sombra|A giant [sombrero] gives you shade.
ciego|The referee must be blind: can't even [see a go]al.
garganta|A giraffe with a [gargantuan] sore throat.
preocuparse|You're too [preoccupied] with worry to sleep.
lograr|From [low grad]es to a diploma: you managed it!
impuestos|An [imp wastes] all your taxes.
caro|That [car? Oh], it's so expensive.
hierba|“[Yer... baa]!” says the sheep, chewing the grass.
crecer|My plants grow [crazier] every day.
lento|A slow [lentil], last in every race.
atrapar|You set [a trap] to catch it.
deuda|“[Dude, uh]... about that debt.”
nadar|“It's [not our] pool, but we swim in it anyway.”
cruzar|You [cruise] along and cross the sea.
maleta|I left [my letter] in the suitcase.
harto|“More modern [art? Oh], I'm fed up.”
quitar|You take off your [guitar] after the show.
celoso|The [cello, so] beautiful, makes the violin jealous.
disfrutar|“[This fruit, ahh]! I'm enjoying it.”
vecino|“[Bessie, no]!” yells the neighbor, chasing a cow.
hombro|“[Um, bro], get your hand off my shoulder.”
mejorar|“[Meh... ho... rah]!” See? It's improving.
sentarse|“[Centaurs, eh]? They can't sit down.”
despertar|You're always [desperate] for sleep right when you wake up.
manzana|The [man's on a] giant apple.
sed|“I [said] I'm dying of thirst!”
ascensor|[A sensor] opens the elevator doors.
hueso|“[Way so] many bones!” says the dog.
aguantar|Your roommate has an [iguana], and you put up with it.
barato|“A [bar? Rat? Oh] well, at least it's cheap.”
fingir|“I'm [fine here]!” you pretend.
reír|A whoopee cushion under your [rear], and everyone starts to laugh.
gafas|Without your glasses, you make one [gaffe] after another.
sobrino|Your nephew won't share his cheese: “[So... Brie? No]!”
moneda|“Is a coin [money? Duh]!”
devolver|“[The ball? Where]? Give it back!”
alcanzar|“[All cans are] on the top shelf, and I can't reach.”
sueldo|“[Swell dough]!” you say, looking at your salary.
hoja|“[Oh, ha]! There's a leaf in your hair.”
viuda|The rich widow is a real [beauty, ah].
seco|My mouth is so dry I can't even [say “co]coa.”
corbata|An [acrobat, uh], swinging from a tie.
colgar|You [call Gar]y, and Gary hangs up.
lata|A [latte] in a can.
esconder|“[A scone, dear]? Quick, hide it!”
lavar|The worst soap ever: you wash with [lava].
receta|“[Reset, uh]... this recipe went wrong.”
nieto|“[Neat, oh]! My grandson drew this.”
queja|“[’Kay, ha], another complaint.”
quejarse|“[’Kay, harsh, eh]? All you do is complain.”
préstamo|“[Presto! Mo]re money!” That's a loan.
prestar|“[Presto]! I can lend you money.”
gastar|You spend it all on [gas, tar] and tires.
oreja|“[Oreo? Ha]! It's stuck in my ear.”
huelga|“[Well, gah]! They're on strike again.”
encender|You light the stove, and dinner ends up [in cinder]s.
cajón|There's a [car horn] in the kitchen drawer.
nube|A [newbie] angel falls through a cloud.
toalla|“Wet [toe? Ah, yeah], here's a towel.”
rodilla|You fall off the bull at the [rodeo, ya] know, right on your knee.
agarrar|“[Ugh! A roar]! Grab my hand!”
cobrar|A [cobra] at the cash register, charging you double.
oler|“[Oh, Larry]!” you groan, as the smell reaches you.
durar|A [durable] pair of boots, made to last.
almohada|“[Almost... ah, duh]! I forgot my pillow.”
avisar|“[A bee, sir]! Just letting you know.”
manta|A [manta] ray, wrapped around you like a blanket.
diente|There's a [dent, eh], in my front tooth.
multa|Tie your [mule to] a parking meter and you get a fine.
jabón|“[Ha! Bon] appétit!” You just ate soap.
sonreír|“[Sun! Right here]!” you say, and smile.
sábanas|You lie on your sheets like a lion on the [savannas].
torpe|A clumsy [torpedo] that hits everything but the target.
pegar|The pirate's wooden [peg, arr], hit my foot.
ordenar|Everything back in [order]: time to tidy.
vago|A [vague] excuse from someone lazy.
galleta|That [guy ate a] cookie!
nevera|There's [never a] cold drink in this fridge.
cepillo|“[Say, pee-yew]! When did you last use a brush?”
propina|The [pro pian]ist has a jar for tips.
ahorrar|“It's [a horror], how little I save!”
vestirse|You get dressed starting with the [vest].
mojado|You spill a [mojito] and now you're all wet.
sudor|Someone left sweat all over [Sue's door].
madrugada|A [mad roo got a] drum, hours before dawn.
mariposa|[Mary poses] with a butterfly on one finger.
empujar|“[Um, Pooh? Har]der! Push!”
joya|“[Ho, ya] found a jewel!”
mudarse|“[Moo, dar]ling,” says the cow, “it's time to move.”
codo|“[Kudos]!” you say, and bump elbows.
olla|“[Oh, ya] burned the pot again!”
cuchara|“[Cool charade]! You're... a spoon!”
resaca|“[Rest, sucka]! You have a hangover.”
ancho|An [anchovy] as wide as a whale.
yerno|“[Yer no] son of mine!” “True, I'm your son-in-law.”
tos|Dry [toast] crumbs make you cough.
toser|The [toaster] is so full of crumbs it makes you cough.
suegra|“I [swear, Gra]ndma is nicer than my mother-in-law.”
acera|You find [a Sarah] asleep on the sidewalk.
rendirse|The [reindeer say] “we give up,” and Santa has to walk.
doblar|You [double] it over: that's how you fold.
tragar|“[Try gar]lic. Don't chew, just swallow.”
coser|“I'll sew you something [cozier].”
flaco|A [flock o]f very skinny sheep.
jurar|“[Hoorah]!” the soldiers swear.
grifo|The faucet won't turn off. “Good [grief, oh]!”
perezoso|“[Perez? So-so]. A bit lazy.”
uña|“[Ooh, nya]!” says the cat, showing off its nails.
tijeras|“[Tee-hee]!” giggles the barber, snipping the scissors.
regalar|A [regal] guest always gives gold.
sartén|“[Sir, ten] eggs?” asks the cook, holding up the frying pan.
rogar|“[Row, Gar]y, I beg you!”
en cuanto|“Call me as soon as you land [in Quantico]!”
hervir|You boil the [herb, ear]ly in the morning, for tea.
enchufe|“Don't [chew, Faye]! That's a plug.”
tropezar|“[Trophy, sir]!” And then you trip on it.`

export type Trick = { before: string; sounds: string; after: string }

/** A Spanish word's trick, split around the part that sounds like it; null if it has none. */
export function trickFor(word: string, learning: LearningLanguage): Trick | null {
  if (learning !== "spanish") return null
  const id = word.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "")
  const line = COMMON_WORD_TRICKS.split("\n").find((l) => l.startsWith(`${id}|`))
  if (!line) return null
  const [before, sounds, after] = line.slice(id.length + 1).split(/[[\]]/)
  return { before, sounds, after }
}
