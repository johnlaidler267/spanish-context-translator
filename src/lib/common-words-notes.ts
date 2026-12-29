/**
 * How each other right answer in common-words-data.ts differs from the word on the card.
 *
 * One per line: word|other answers, comma-separated|what to know. The word is its id there. Written
 * by hand rather than asked of the AI: the pairs are known in advance, so it's instant and checked.
 * A new alternative needs a line here (common-words.test.ts says which are missing).
 */
export const COMMON_WORD_NOTES = `entonces|pues|Entonces draws a conclusion: in that case. Pues is looser, a spoken "well then" that eases into what you say next.
todavía|aún|No real difference. Todavía is a bit more common in conversation, aún a bit more in writing.
durante|en|En la película just places it at the movie. Durante says for as long as it lasts.
hacia|a|Camina a la plaza means go all the way there. Hacia only gives the direction, so you may not arrive.
quizás|tal vez|They mean the same. Quizás and tal vez can be swapped almost anywhere.
quizás|a lo mejor|A lo mejor is the casual one, and it normally takes the plain verb form: a lo mejor tienes razón. Quizás goes well with tengas.
quizás|acaso|Acaso for "maybe" sounds bookish. In conversation you mostly hear it in questions that show doubt: ¿acaso no lo sabías?
cuidado|ojo|Ojo, literally "eye", is a casual "watch out". Cuidado works in any situation.
cuidado|atención|Atención asks people to pay attention, like an announcement. Cuidado warns of danger.
cerca|por aquí|Por aquí is "around here". Cerca is "nearby", and can be near any place, not just where you're standing.
cerca|cercano|Cercano describes the noun: un banco cercano. Cerca says where something is, and never changes its ending.
bastante|muy|Muy is stronger. Bastante buena is quite good, muy buena is very good.
incluso|hasta|Both are "even". Hasta is more conversational, and it also means "until", so incluso is clearer.
incluso|aun|Aun, with no accent, is the more literary choice. Incluso is what people usually say.
aunque|incluso si|Incluso si stresses that it's only a possibility. Aunque is shorter and far more common, and also covers "although".
tierra|barro|Barro is mud, so it's wet. Tierra is dirt or soil, usually dry.
listo|preparada|Preparada stresses that someone got it ready. Lista is the everyday word for "ready".
atrás|detrás|Detrás is behind something: detrás de la silla. Atrás is the back in general, like the back seat.
además|encima|Encima adds a complaint: "and on top of that". Además just adds another point, good or bad.
además|también|También is "also", for one more of the same. Además brings in a new reason, like "besides".
sitio|lugar|Mostly the same. Sitio is especially common in Spain. Lugar is used everywhere and sounds slightly more formal.
marido|esposo|Same person. Marido is the everyday word in Spain, while esposo is more common in much of Latin America.
basta|ya|¡Ya! is short for "stop it now". It also means "already", so tone does the work. Basta only means enough.
basta|suficiente|Suficiente measures an amount: that's plenty. Basta orders someone to stop.
basta|ya basta|Ya basta is the same thing with more impatience in it.
afuera|fuera|Fuera is preferred in Spain. In Latin America, afuera is the usual word for being outside.
cuarto|habitación|Habitación is the usual word for a bedroom in Spain, and for hotel rooms everywhere. Cuarto is more common in Latin America.
cuarto|dormitorio|Dormitorio is strictly a bedroom. Cuarto can be any room, though here it means the same.
película|peli|Peli is just película cut short, like "flick". Fine with friends, too casual for a review.
extraño|raro|Raro is the everyday word for odd. Extraño is a little more serious or mysterious.
raro|extraño|Extraño is a little more serious or mysterious. Raro is what you'd say in passing.
demás|otros|Los otros are the other ones, often a specific group. Los demás is everyone else, all the rest.
pena|lástima|Qué pena and qué lástima mean the same here. On its own, though, pena can also mean sorrow, or embarrassment in parts of Latin America.
cita|una cita|Same word. Spanish usually drops una here: tengo cita is "I have an appointment", while una cita can also sound like a date.
cita|hora|Tengo hora is "I have a time booked", common in Spain for doctors and haircuts. Cita is understood everywhere.
cita|consulta|A consulta is the visit with the doctor itself. The cita is the booking for it.
salvo|excepto|They mean the same. Excepto is the more common one in speech.
salvo|menos|Menos is the most casual: todos menos el lunes. Salvo sounds more written.
tonto|estúpido,estúpida|Estúpido is much harsher, a real insult. Tonto can even be affectionate.
tonto|bobo,boba|Bobo is just as mild, closer to "silly". Tonto is the more common word.
suelo|piso|Piso is the usual word for floor in Latin America. In Spain, piso is mostly an apartment and the floor is el suelo.
cárcel|prisión|Prisión is the more official word, as in news and court. Cárcel is the everyday one.
amable|bueno|Bueno is a good person in general. Amable is about how they treat you: kind and polite.
avión|vuelo|The vuelo is the flight, the avión is the plane. Either one can leave at six.
gracioso|divertido|Divertido is fun, or fun to be around. Gracioso is someone who makes you laugh.
gracioso|chistoso|Chistoso is the usual word in much of Latin America. In Spain you'd hear gracioso.
rato|ratito|Ratito is a small rato, so it sounds shorter and softer.
rato|momento|Un momento is a moment, very short. Un rato is a while, maybe half an hour.
según|para|Para mi madre gives her opinion. Según mi madre reports what she says, so it's the one for a forecast.
adentro|dentro|Dentro is where something is. Adentro has movement in it, "to the inside", and is preferred in Latin America.
enseguida|ahora mismo|Ahora mismo is "right now", this very moment. Enseguida is "in just a bit".
enseguida|en seguida|The same word, written the older way. Today it's usually one word.
enseguida|inmediatamente|Inmediatamente is formal and strict: with no delay at all. Enseguida is the friendly way to say it.
enseguida|ya|Ya vuelvo is a quick "be right back". Enseguida is a bit more of a promise that it won't be long.
sacar|pasear|Pasear al perro is walking the dog. Sacar al perro is taking it out, even if only to the corner.
apenas|casi no|Casi no is "almost not", and apenas is "barely". Same idea, and casi no is the more casual one.
cerveza|birra|Birra is slang, for ordering with friends. Cerveza works anywhere.
cerveza|caña|In Spain, a caña is a small draft beer. Cerveza is any beer.
oír|escuchar|Escuchar is to listen, on purpose. Oír is whether the sound reaches you, though many people use escuchar for both.
partido|juego|A sports match is un partido. Juego is a game you play in general, and in Latin America it's also used for baseball and other matches.
pelea|discusión|A discusión is an argument, only with words. A pelea can also get physical.
pelea|bronca|Bronca is casual, a loud row. It's especially common in Spain.
hogar|casa|Casa is the house, or simply home. Hogar is warmer: home as the place where you belong.
golpe|porrazo|A porrazo is a hard, clumsy whack, and quite casual. Golpe is any blow or bump.
mentira|una mentira|Una mentira is one particular lie. Es mentira, without una, is the usual way to say "that's not true".
correr|trotar|Trotar is to jog, at an easy pace. Correr is any running, and what most people say for the sport.
cansado|agotado,agotada|Agotado is stronger: exhausted, nothing left. Cansado is just tired.
trampa|trampas|Hacer trampas, in the plural, is common in Spain. Hacer trampa is more common in Latin America.
ruido|sonido|A sonido is any sound, even a nice one. A ruido is a noise, usually unwanted or unexplained.
averiguar|ver|Voy a ver is "I'll go see", a casual check. Averiguar means doing what it takes to find out.
averiguar|preguntar|Preguntar is to ask someone. Averiguar is to find out, however you do it.
averiguar|enterarme|Enterarse is to hear about something, often by chance. Averiguar is finding out by looking into it.
arreglar|reparar|Reparar is more technical, as in a repair shop. Arreglar is the everyday word, and also covers tidying or sorting something out.
bajar|bajarte|Bajarte adds the te for "yourself". With buses and trains you hear both, bajar and bajarse.
viento|aire|Hace aire is a casual way to say there's a breeze. Viento is wind proper, and can be much stronger.
época|era|An era is a long stretch of history. Época can be that, or just a time in your own life.
pelear|discutir|Discutir is to argue with words. Pelear can be that or a physical fight. Watch out: discutir is stronger than "discuss".
echar|despedir|Despedir is the proper word for firing someone. Echar is the everyday one, like "kick out".
echar|correr|Correr a alguien for firing them is casual, and used in Mexico and Central America. Elsewhere, correr is only to run.
echar|botar|Botar for firing someone is casual, and heard in parts of Latin America. Echar is understood everywhere.
vergüenza|pena|Pena is embarrassment in Mexico, Central America, Colombia and Venezuela. In Spain it means sadness, so vergüenza is the safe one.
vergüenza|corte|Me da corte is casual and from Spain, for feeling shy about something. Vergüenza works everywhere.
robar|quitar|Quitar is to take away, by anyone for any reason. Robar makes it a theft.
despacio|lento|Lento is really "slow", describing a thing, but many people use it for "slowly" too. Despacio only means slowly.
despacio|lentamente|Lentamente is correct but sounds written. When you ask someone to slow down, say despacio.
romper|quebrar|Quebrar is to snap or crack something hard, and is common in Latin America. Romper is any breaking or tearing.
jardín|patio|A patio is a courtyard or a paved yard. A jardín has grass and plants.
dueño|propietario|Propietario is the legal, on-paper word. Dueño is what you'd say about a car or a dog.
lástima|pena|Es una pena and es una lástima mean the same. Pena can also be sorrow, while lástima leans toward pity.
elegir|escoger|No real difference. Escoger is a little more like picking one out of a group in front of you.
pastel|tarta|Tarta is the word for a birthday cake in Spain, where pastel is more often a small pastry.
pastel|torta|Torta is a cake in much of South America. In Mexico, though, it's a sandwich, and pastel is the cake.
pastel|queque|Queque comes from "cake" and is used in parts of Latin America, often for a plain one. Pastel is more widely understood.
enviar|mandar|Mandar is the everyday word, and it also means to give orders. Enviar only means send, and sounds a bit more formal.
carretera|autopista|An autopista is a freeway, with several lanes and often a toll. A carretera can be any road between towns.
carretera|ruta|Ruta is a highway in Argentina and nearby countries. Elsewhere it's just a route.
débil|flojo,floja|Flojo is more casual, and in Latin America it often means lazy. Débil is only weak.
guapo|lindo,linda|Lindo is pretty or cute, and very common in Latin America. Guapo is good-looking, and only for people.
manejar|conducir|Conducir is to drive in Spain. In Latin America it's manejar, which in Spain means to handle something.
ladrón|ratero|A ratero is a petty thief, like a pickpocket. Ladrón is any thief.
deprisa|rápido|Rápido is the most common way to say "fast". Deprisa has a sense of hurry in it.
deprisa|rápidamente|Rápidamente is correct but sounds written. Deprisa is conversational, and suggests hurrying.
olvidar|olvidarme de|Olvidar algo and olvidarse de algo mean the same. The second is more conversational, and needs that de.
recoger|buscar|Buscar is to go get someone, but also to look for them. Recoger is only to pick up.
sucio|manchado|Manchado is stained, with a visible spot. Sucio is dirty in any way.
barrio|vecindario|Vecindario is more about the neighbors and the area around you. Barrio is the usual word for a part of town.
barrio|colonia|Colonia is a neighborhood in Mexico. Elsewhere people won't take it that way, and barrio is the word.
granja|finca|A finca is a country property, which may or may not be farmed. A granja is a farm, typically with animals.
granja|hacienda|A hacienda is a large estate. A granja is a farm of any size, usually with animals.
mostrar|enseñar|Enseñar is both to show and to teach, and is the casual choice in Spain. Mostrar is only to show.
aburrido|pesado|Pesado is heavy going, even annoying. Aburrido is simply boring.
tirar|botar|Botar is to throw away in much of Latin America. In Spain it means to bounce, so tirar is the word there.
enojado|enfadado,enfadada|Enfadado is what people say in Spain, enojado in Latin America. Same feeling.
enojado|molesto,molesta|Molesto is milder: annoyed or upset. Enojado is properly angry.
charla|conversación|Conversación is any conversation, even a serious one. A charla is a relaxed chat, though it can also be a talk to an audience.
charla|plática|Plática is a chat in Mexico and Central America. Charla is the word in Spain and South America.
meter|poner|Poner is to put anywhere. Meter is to put inside something.
meter|guardar|Guardar is to put away or keep, so the milk goes where it belongs. Meter is only about putting it in.
armario|clóset|Clóset comes from English and is used in Latin America, mostly for a built-in one. Armario is the word in Spain.
armario|ropero|A ropero is a wardrobe for clothes, a word used mostly in Latin America. An armario can also hold other things.
armario|placard|Placard is the word in Argentina and Uruguay, usually for a built-in closet. Armario is understood everywhere.
permitir|dejar|Dejar is the everyday "let". Permitir is firmer and more formal, as with rules.
cuerda|soga|A soga is a thick, strong rope. A cuerda can be anything from string to rope.
mentir|engañar|Engañar is to deceive or fool someone, with words or without. Mentir is to tell a lie.
pasillo|corredor|Corredor is used in Latin America, and it's also a runner. Pasillo is the usual word indoors.
gritar|chillar|Chillar is to shriek, high and unpleasant. Gritar is any shouting.
casualidad|coincidencia|Coincidencia is the plain fact that two things matched. Qué casualidad is the usual phrase when you bump into someone.
casualidad|sorpresa|Sorpresa is about being surprised. Casualidad is about it happening by chance.
lograr|conseguir|Nearly the same. Conseguir is also to get hold of something, while lograr stresses the effort it took.
lograr|hacer|Hacer is just to do it. Lograr is to manage it, in spite of the difficulty.
demostrar|probar|Probar is also to try or to taste. Demostrar is only to prove or show clearly.
hierba|césped|Césped is a lawn, cut and looked after. Hierba is grass growing anywhere.
hierba|pasto|Pasto is the usual word for grass in much of Latin America. In Spain it's what animals graze on.
lento|despacio|Despacio is how something is done: slowly. Lento describes the thing itself, so it suits the internet better.
atrapar|coger|Coger is the everyday "catch" in Spain. In much of Latin America it's vulgar, so be careful with it there.
atrapar|cazar|Cazar is to hunt, or to catch by hunting. Atrapar is only the catching.
atrapar|agarrar|Agarrar is to grab, with a hand or paw. Atrapar is to catch something that's trying to get away.
fiebre|calentura|Calentura is an everyday word for fever in parts of Latin America. It can also mean being turned on, so fiebre is safer.
fiebre|temperatura|Tener temperatura is a casual way to say someone is running warm. Fiebre says clearly that it's a fever.
pastillas|píldoras|Píldoras is more old-fashioned, and la píldora is usually birth control. Pastillas is what people say.
pastillas|medicinas|Medicinas is any medicine, including syrup. Pastillas are only pills.
alquiler|arriendo|Arriendo is the word in Chile, Colombia and Ecuador. Alquiler is the most widely understood.
alquiler|renta|Renta is the rent in Mexico. In Spain renta is income, or your tax return.
maleta|valija|Valija is the word in Argentina and Uruguay. Maleta is used almost everywhere else.
harto|cansado,cansada|Cansado de is tired of it. Harto de is fed up, a good step stronger.
quitar|sacar|Sacarse los zapatos is common in Argentina and nearby. Elsewhere sacar is to take out, and quitarse is to take off.
disfrutar|gozar|Gozar is more intense and a bit literary. Disfrutar is the everyday "enjoy".
ocurrir|pasar|Pasar is what people say most. Ocurrir is a little more formal.
ocurrir|suceder|Suceder and ocurrir are equally formal and mean the same. In conversation, both usually give way to pasar.
cartera|billetera|Billetera is only a wallet. In parts of Latin America a cartera is a handbag, so there it avoids confusion.
ascensor|elevador|Elevador is the word in Mexico and Central America. Ascensor is used in Spain and South America.
aguantar|soportar|Soportar is slightly more formal, and very common with no: no lo soporto. It doesn't mean "support" in the sense of helping.
aguantar|tolerar|Tolerar is to put up with something calmly, and sounds formal. Aguantar is holding out against it.
barato|económico|Económico is the polite word, the one in ads. Barato is plain "cheap", and can hint at poor quality.
fingir|hacer como|Hacer como que is the casual way to say it: "act like". Fingir is one neat word for the same.
fingir|simular|Simular is more technical, like faking or simulating something. Fingir is the usual word for pretending.
gafas|lentes|Lentes is the usual word in Latin America. In Spain, lentes are the lenses and the glasses are gafas.
gafas|anteojos|Anteojos is common in Argentina, Chile and nearby. In Spain it sounds old-fashioned.
alegre|feliz|Feliz is happy inside, with life or with something. Alegre is cheerful, how someone comes across.
alegre|contenta|Contenta is pleased, usually about something in particular. Alegre is a cheerful personality.
devolver|regresar|Regresar un libro is used in Mexico and nearby. In Spain, regresar is only to come back yourself.
devolver|entregar|Entregar is to hand over or hand in. Devolver is to give back something that wasn't yours.
sueldo|salario|Salario is the more formal word, as in contracts and the news. Sueldo is what people call their pay.
engañar|mentir|Mentir is to tell a lie. Engañar is to actually fool someone, and also to cheat on a partner.
molestar|fastidiar|Fastidiar is stronger and more casual, to really annoy. Molestar is just to bother; it doesn't mean "molest".
molestar|molestarte|Molestarte says who: bother you. Molestar alone is bothering in general.
colgar|cortar|Cortar is to cut the call, common in Argentina and nearby. Colgar, literally "hang", is understood everywhere.
esconder|ocultar|Ocultar is more formal, and often for facts or feelings. Esconder is for hiding a thing somewhere.
lavar|fregar|In Spain, fregar los platos is the usual phrase. In much of Latin America fregar is to scrub, or to pester someone.
queja|reclamación|A reclamación is an official claim, on a form, where you expect something back. A queja is any complaint.
queja|reclamo|Reclamo is the formal complaint in Latin America, like a claim. Queja is any complaint.
préstamo|crédito|A crédito is money the bank makes available for you to draw on. A préstamo is one fixed amount, lent once.
huelga|paro|Paro is a strike in much of Latin America. In Spain it's usually unemployment, so there you'd say huelga.
encender|prender|Prender la luz is what people say in Latin America. In Spain it's encender, and prender is more like catching fire.
cajón|gaveta|Gaveta is used in parts of Central America and the Caribbean. Cajón is understood everywhere.
reunirse|juntarse|Juntarse is casual, for getting together with friends. Reunirse also covers a proper meeting.
reunirse|verse|Verse is just to see each other. Reunirse is to meet as a group, usually for a reason.
agarrar|sujetar|Sujetar is to hold something firmly in place. Agarrarse is to grab on so you don't fall.
avisar|llamar|Llamar is to phone. Avisar is to let someone know, in whatever way.
avisar|decir|Decir is simply to tell. Avisar is to give a heads-up when the time comes.
manta|cobija|Cobija is the word in Mexico and much of Latin America. Manta is the one in Spain.
manta|frazada|Frazada is common in Argentina, Chile and Peru. Manta is the one in Spain.
factura|cuenta|Cuenta is the bill in general, and what you ask for in a restaurant. A factura is the document from a company.
factura|boleta|Boleta is a bill or receipt in parts of South America. Factura is more widely understood.
despedirse|decir adiós|Decir adiós is literally saying the word. Despedirse is the whole goodbye, hugs included.
tímido|vergonzoso,vergonzosa|Vergonzoso is easily embarrassed, and it can also mean shameful. Tímido is simply shy.
aprovechar|disfrutar|Disfrutar is to enjoy it. Aprovechar is to use it while it lasts.
torpe|patoso|Patoso is casual and from Spain, for someone always tripping over things. Torpe is the general word.
ordenar|limpiar|Limpiar is to clean off the dirt. Ordenar is to put things back in place.
ordenar|recoger|Recoger is to pick things up, very common in Spain for tidying. Ordenar is to put everything in order.
ordenar|arreglar|Arreglar el cuarto is to get it looking nice, but arreglar is mostly to fix. Ordenar is only to tidy.
callar|callarse|Callarse is what you'd normally say for going quiet. Callar alone sounds more like a proverb, as it does here.
extrañar|echar de menos|Echar de menos is how people say it in Spain. Extrañar is the usual word in Latin America.
vago|perezoso|Perezoso is the neutral word for lazy. Vago is more casual and more of a criticism.
vago|flojo|Flojo is lazy in much of Latin America. In Spain it's more often weak or loose.
acostarse|irse a la cama|Irse a la cama is literally going off to bed. Acostarse is lying down for the night, in one word.
acostarse|dormir|Dormir is to be asleep. Acostarse is to go to bed, whether you sleep or not.
nevera|refrigerador|Refrigerador is common in Latin America, and refrigeradora in some countries. Nevera is used in Spain, Colombia and the Caribbean.
nevera|heladera|Heladera is the word in Argentina, Uruguay and Paraguay. Nevera won't be anyone's first choice there.
nevera|frigorífico|Frigorífico is used in Spain and is a little more formal than nevera.
nevera|refri|Refri is short for refrigerador, casual and used in Latin America.
charlar|hablar|Hablar is to talk, about anything. Charlar is to chat, relaxed and for no special reason.
charlar|platicar|Platicar is to chat in Mexico and Central America. Charlar is more common in Spain and South America.
charlar|conversar|Conversar is a touch more formal, and common in South America. Charlar is lighter.
propina|una propina|Both work. Without una it's tipping in general, with una it's one particular tip.
madrugada|mañana|Las tres de la mañana is just as correct. Madrugada is the stretch between midnight and dawn, so it says how late it was.
prestar|dejar|Dejar for lending is casual and from Spain. Prestar is understood everywhere.
resfriado|catarro|Catarro is a cold with a lot of mucus, common in Spain and Mexico. Resfriado is the general word.
resfriado|resfrío|Resfrío is the South American form of the same word.
resfriado|constipado|Constipado is a cold in Spain. In Latin America people may hear "constipated", so resfriado is safer.
mudarse|cambiarse|Cambiarse de casa is to change homes, but cambiarse alone is to change clothes. Mudarse is clearly to move.
olla|cacerola|A cacerola is wide and lower, more of a saucepan. An olla is deep, right for pasta.
olla|cazuela|A cazuela is a wide, shallow dish, often clay, for stews. An olla is a deep pot.
resaca|cruda|Cruda is a hangover in Mexico. Elsewhere it just means raw.
resaca|guayabo|Guayabo is a hangover in Colombia. Resaca is understood in most places.
resaca|una resaca|Both work. People usually drop una, unless they add how bad it was: una resaca horrible.
enterarse|saberlo|Saberlo is to know it. Enterarse is the moment of finding out.
húmedo|mojada|Mojada is wet, with water on it. Húmeda is only damp.
acera|vereda|Vereda is the sidewalk in Argentina, Chile, Peru and nearby. In Spain it's a narrow path.
acera|banqueta|Banqueta is the sidewalk in Mexico. In Spain it's a stool.
flaco|delgado|Delgado is the polite word, slim or thin. Flaco is blunter: skinny.
quejarse|quejarte|Quejarte is telling one person, "you complaining". Quejarse is about complaining in general.
quejarse|protestar|Protestar is to object out loud, or join a protest. Quejarse is just to complain.
jurar|prometer|Prometer is to promise. Jurar is stronger, to swear that it's true.
temblar|tiritar|Tiritar is only shivering, from cold or fever. Temblar is any shaking, from fear as well.
peluquería|barbería|A barbería is a barber shop, for men's hair and beards. A peluquería is for anyone.
grifo|llave|Llave is the faucet in Mexico and other countries, but it's also a key. Grifo is the word in Spain.
grifo|caño|Caño is the faucet in Peru. Elsewhere it's usually a pipe.
grifo|canilla|Canilla is the faucet in Argentina and Uruguay. Elsewhere it's your shin.
perezoso|vago,vaga|Vago is more casual and more of a criticism. Perezoso is the neutral word, and also the animal, a sloth.
perezoso|flojo,floja|Flojo is lazy in much of Latin America. In Spain it's more often weak or loose.
regalar|dar|Dar is just to give, anything for any reason. Regalar is to give as a present.
regalar|comprar|Comprar is to buy it. Regalar is to give it as a present, even if you made it yourself.
rogar|suplicar|Suplicar is even more desperate, like pleading. Rogar is to beg, and also a formal "please".
burlarse|reírse|Reírse de is to laugh at someone. Burlarse is clearly to mock them, with or without a laugh.
maleducado|grosero|Grosero is crude or insulting, on purpose. Maleducado is someone with no manners.
equivocarse|cometer un error|Cometer un error is more formal, and about one definite mistake. Equivocarse is simply to get it wrong.
enchufe|tomacorriente|Tomacorriente is the socket in much of Latin America. Enchufe can be the socket or the plug.
tropezar|tropezarte|Tropezar and tropezarse both work for tripping. The second is more casual.
tropezar|caerte|Caerte is to fall down. Tropezar is to trip, and you may still catch yourself.
alegrarse|poner contento|Ponerse contento is to get happy, a casual way to say it. Alegrarse says it in one word.
me da igual|no me importa|No me importa can sound cold, like "I don't care". Me da igual is easygoing when you're choosing between two things.
me da igual|me da lo mismo|They mean the same, and both are fine for choosing between options.
me da igual|como quieras|Como quieras is "as you like", leaving it to the other person. Me da igual says that you have no preference.
o sea|es decir|Es decir is "that is", good in writing. O sea is the spoken one, and can show surprise as it does here.
o sea|entonces|Entonces is "so then", drawing a conclusion. O sea is "you mean...?", checking that you understood.
a lo mejor|quizás,quizá,tal vez|Quizás and tal vez are a bit more neutral and often take a special verb form: quizás llegue. A lo mejor is casual and keeps the plain one: llego.
a lo mejor|puede que|Puede que always needs a different verb form: puede que llegue tarde. A lo mejor goes with plain llego, as here.
menos mal|gracias a dios|Gracias a Dios is "thank God", stronger and sometimes meant literally. Menos mal is just "good thing".
ya que|como|Como at the start of a sentence gives the reason: "since". Ya que adds "while you're at it", so it suits asking a favor.
por si acaso|por las dudas|Por las dudas is common in Argentina and other parts of Latin America. Por si acaso is understood everywhere.
por si acaso|por si las moscas|Por si las moscas is a playful version, literally "in case of the flies". Por si acaso fits any situation.
no pasa nada|no te preocupes|No te preocupes tells someone not to worry. No pasa nada says there's nothing to worry about.
no pasa nada|está bien|Está bien is "it's okay", and can also mean you agree. No pasa nada brushes off a problem.
no pasa nada|todo bien|Todo bien is "all good", very casual. No pasa nada works with anyone.
hacer caso|escuchar|Escuchar is to hear them out. Hacer caso is to do what they say.
vale la pena|merece la pena|Merece la pena is common in Spain. Vale la pena is used everywhere.
de repente|de pronto|They mean the same in most places. In Colombia, de pronto often means "maybe".
de repente|de golpe|De golpe is more abrupt, all at once, like a bang. De repente is simply suddenly.
en cuanto|apenas|Apenas for "as soon as" is common in Latin America. In Spain it mostly means "barely".
en cuanto|cuando|Cuando is "when", with no hurry. En cuanto is the moment it happens.
en cuanto|tan pronto como|Tan pronto como is longer and more formal. En cuanto is what people say.
al final|finalmente|Finalmente is more formal, and can also be the last item in a list. Al final is how things turned out, often after a change of plan.
sin embargo|no obstante|No obstante is even more formal, for official writing. Sin embargo works in writing and in careful speech.
sin embargo|pero|Pero is the everyday "but". Sin embargo is "however", stronger and more formal.
por supuesto|claro|Claro is the casual "sure". Por supuesto is a little more polite and more emphatic.
por supuesto|desde luego|Desde luego is common in Spain. In Latin America, por supuesto is the usual one.
tal vez|quizás,quizá|They mean the same, and you can swap them almost anywhere.
tal vez|a lo mejor|A lo mejor is more casual, and it takes the plain verb form: a lo mejor tengo. Tal vez goes well with tenga.
a veces|de vez en cuando|De vez en cuando is "once in a while", so less often. A veces is "sometimes".
de vez en cuando|a veces|A veces is "sometimes", which can be fairly often. De vez en cuando is "once in a while".
de vez en cuando|cada tanto|Cada tanto means the same, and is most common in Argentina and nearby.
otra vez|de nuevo|No real difference. Otra vez is a bit more common in conversation.
otra vez|una vez más|Una vez más is "one more time", so just once. Otra vez is simply "again".
a partir de|desde|Desde is "since" or "from", and often looks back: desde ayer. A partir de marks a new start, "from tomorrow on", so it's great for plans and rules.
por lo menos|al menos|They mean the same. Por lo menos is a little more conversational.
por lo menos|como mínimo|Como mínimo stresses that it's the lowest possible number: an hour at the very least.
hoy en día|actualmente|Actualmente is "currently", more formal, and never "actually". Hoy en día is how people talk about these times.
hoy en día|ahora|Ahora is "now", which can be this very minute. Hoy en día is "these days", compared with the past.
en vez de|en lugar de|They mean the same. En lugar de is slightly more formal.
a pesar de|pese a|Pese a is shorter and more formal, common in the news. Notice that it takes a, not de.
sobre todo|especialmente|Especialmente sounds more written. Sobre todo is "above all", and what people say.
de todas formas|de todos modos,de todas maneras|They mean the same. It's only a matter of taste and region.
de todas formas|igual|Igual for "anyway" is casual and South American. In Spain, igual often means "maybe".
por cierto|a propósito|A propósito also works for "by the way", but it's more often "on purpose". Por cierto only changes the subject.
qué lástima|qué pena|They mean the same here. In some Latin American countries, qué pena can also be "how embarrassing".
ni idea|no sé|No sé is a plain "I don't know". Ni idea is stronger: not a clue.
ni idea|no tengo ni idea|That's the full sentence. Ni idea is the short version people actually say.
qué más da|qué importa|They mean the same: "what does it matter?". Qué más da is more of a shrug.
ya está|listo|Listo is "done!", quick and very common in Latin America. Ya está is "and that's it".
ya está|eso es todo|Eso es todo is "that's all", good for wrapping up. Ya está is lighter, and says it was easy.
a propósito|adrede|Adrede only means on purpose, and sounds a bit stronger. A propósito can also mean "by the way".
a propósito|queriendo|Queriendo is casual, literally "wanting to". You'll hear it most in sin querer, "by accident".
echar un vistazo|echar una mirada|Echar una mirada is to glance, and also works for giving someone a look. Echar un vistazo is to check something quickly.
echar un vistazo|dar un vistazo|Dar un vistazo is the same phrase as said in parts of Latin America.
meter la pata|cagarla|Cagarla is vulgar, like "screw up" but cruder. Meter la pata is safe with anyone.
meter la pata|regarla|Regarla is Mexican slang for messing up. Meter la pata is understood everywhere.
ponerse de pie|levantarse|Levantarse is to get up, from a chair or from bed. Ponerse de pie is only to stand up, and more formal.
ponerse de pie|pararse|Pararse is to stand up in Latin America. In Spain it means to stop.
dar miedo|asustan|Asustar is to give someone a fright. Dar miedo is to be scary, all the time.
hacer cola|hacer fila|Hacer fila is more common in Latin America. Hacer cola is the usual phrase in Spain.
hacer cola|esperar en la cola|Esperar en la cola stresses the waiting. Hacer cola is the set phrase for standing in line.
en serio|de verdad|De verdad is "really, truly". En serio is "seriously", good when you can hardly believe it.
de nada|no hay de qué|No hay de qué is a little more polite, "there's nothing to thank me for". De nada works every time.
de nada|por nada|Por nada is common in Mexico and other parts of Latin America. De nada is used everywhere.
de nada|a la orden|A la orden is "at your service", heard in Colombia, Venezuela and nearby. De nada is used everywhere.
hace poco|recientemente|Recientemente is "recently", more formal. Hace poco is how people say it.
hace poco|hace nada|Hace nada is even more recent: practically just now.
más o menos|aproximadamente|Aproximadamente is the formal word, for reports and measurements. Más o menos is the everyday one.
más o menos|como|Como media hora is "like half an hour", very casual. Más o menos is just as common and a bit clearer.
por fin|al fin|They mean the same. Por fin is the more common one for relief after a wait.
por fin|finalmente|Finalmente is calmer, the last step in a series. Por fin has relief in it, so it suits a Friday.`
