/**
 * The common words and phrases mixed into Words practice (see common-words.ts for how they're used).
 *
 * One per line: word|meaning|sentence with the [blank]|cue|other right answers, comma-separated.
 * The cue is the English for exactly what's in the blank; when it's empty the meaning is used.
 * The word is also the id progress is saved under, so rewording it loses that word's progress.
 *
 * Grouped by how common the word is in film and TV subtitles, most common first, going by its most
 * frequent form: FrequencyWords by Hermit Dave (https://github.com/hermitdave/FrequencyWords,
 * CC BY-SA 4.0), counted from OpenSubtitles 2018. Phrases aren't in those counts; they're hand-picked.
 */
export const COMMON_WORD_BANDS: readonly string[] = [
  // up to 500
  `entonces|then, so|Si no puedes hoy, [entonces] mañana.|then|pues
desde|since, from|Vivo aquí [desde] 2019.|since|
seguro|safe; sure; insurance|¿Estás [seguro] de eso?|sure|segura
demasiado|too, too much|Hablas [demasiado] rápido.|too|
cuenta|bill, account|¿Nos trae la [cuenta], por favor?|bill|
todavía|still, yet|¿[Todavía] estás en la oficina?|still|aún
cualquier|any|Llámame a [cualquier] hora.||
mientras|while|Pon la mesa [mientras] yo cocino.||
durante|during|No hables [durante] la película.||en
casi|almost|[Casi] me caigo.||
semana|week|Nos vemos la [semana] que viene.||
hacia|toward|Camina [hacia] la plaza.||a
quizás|maybe|[Quizás] tengas razón.||tal vez,quizá,a lo mejor,acaso
juntos|together|Mañana cenamos [juntos].||
pronto|soon|Nos vemos [pronto].||
suerte|luck|¡Buena [suerte] en el examen!||
siquiera|even (after "not")|Ni [siquiera] me saludó.|(not) even|
cuidado|care; careful!|[Cuidado], el plato está caliente.|careful|ojo,atención
cerca|near, close by|¿Hay un banco [cerca]?|nearby|por aquí,cercano
bastante|quite, enough|La película es [bastante] buena.|quite|muy
incluso|even|Trabaja [incluso] los domingos.||hasta,aun
aunque|although, even though|Voy a salir [aunque] llueva.|even if|incluso si
arriba|up, upstairs|Los niños están [arriba] durmiendo.|upstairs|
tierra|earth, land, soil|Tienes [tierra] en los zapatos.|dirt|barro
loco|crazy|¿Estás [loco]?||loca
sangre|blood|Tienes [sangre] en la mano.||
listo|ready; clever|La cena ya está [lista].|ready|preparada
culpa|fault, blame|No fue mi [culpa], te lo juro.|fault|
abajo|down, downstairs|Te espero [abajo], en la calle.|downstairs|
fuerte|strong|El café de aquí es muy [fuerte].||
pregunta|question|¿Te puedo hacer una [pregunta]?||
atrás|back, behind|Siéntate [atrás] con los niños.|in the back|detrás`,
  // up to 1,000
  `tampoco|neither, not either|Si tú no vas, yo [tampoco].|neither (am I)|
lejos|far|Vive muy [lejos] del centro.||
alto|tall, high, loud|Mi hermano es más [alto] que yo.|tall|
además|besides, also|Es caro y [además] no me gusta.|besides|encima,también
recuerdo|memory; souvenir|Es mi mejor [recuerdo] de la infancia.|memory|
sitio|place, spot|Conozco un [sitio] para comer.|place|lugar
ayudar|to help|¿Te puedo [ayudar] en algo?|help|
marido|husband|Te presento a mi [marido].||esposo
basta|that's enough|¡[Basta]! No quiero oír más.|enough!|ya,suficiente,ya basta
anoche|last night|[Anoche] no dormí nada.||
falta|lack; to be missing|Me hace [falta] un café.|I need (me hace ___)|
duro|hard, tough|El pan de ayer está [duro].|hard|
afuera|outside|Te espero [afuera].||fuera
cuarto|room; quarter|Vete a tu [cuarto].|room|habitación,dormitorio
película|movie|¿Vemos una [película]?||peli
extraño|strange|Oí un ruido [extraño].||raro
ropa|clothes|Tengo que comprar [ropa] nueva.||
perder|to lose, to miss|Vamos a [perder] el tren.|miss|
raro|strange, rare|Qué [raro], no contesta nadie.|strange|extraño
ayer|yesterday|[Ayer] cené demasiado.||
demás|the rest, others|¿Dónde están los [demás]?|the others|otros
cambiar|to change|Quiero [cambiar] de trabajo.|change|
sino|but rather|No es mi hermano, [sino] mi primo.|but (rather)|
pena|pity, shame|Qué [pena] que no puedas venir.|shame|lástima
voz|voice|Baja la [voz], están durmiendo.||
sueño|dream; sleepiness|Me voy a la cama, tengo [sueño].|I'm sleepy (tengo ___)|
dolor|pain|Tengo [dolor] de cabeza.|(head)ache|
ganar|to win, to earn|¿Quién va a [ganar] el partido?|win|
cita|appointment, date|Tengo [cita] con el médico a las cuatro.|an appointment|una cita,hora,consulta
abogado|lawyer|Voy a llamar a mi [abogado].||
alrededor|around|Mira [alrededor], no hay nadie.||
mitad|half|Ya me comí la [mitad] de la pizza.||
tranquilo|calm, quiet|Es un pueblo muy [tranquilo].|quiet|
tienda|store|La [tienda] cierra a las ocho.||
salvo|except|Abren todos los días [salvo] el lunes.||excepto,menos
tonto|silly, stupid|No seas [tonto].||tonta,estúpido,estúpida,bobo,boba
hambre|hunger|¿Comemos ya? Tengo [hambre].|I'm hungry (tengo ___)|
novio|boyfriend|¿Vas a venir con tu [novio]?||
cumpleaños|birthday|¿Cuándo es tu [cumpleaños]?||
boda|wedding|Me invitaron a una [boda] en mayo.||
prisa|hurry|Perdona, tengo [prisa].|I'm in a hurry (tengo ___)|
suelo|floor, ground|Se me cayó el vaso al [suelo].|floor|piso
cárcel|jail|Pasó dos años en la [cárcel].||prisión
broma|joke|Tranquilo, era una [broma].||
regalo|gift|Te traje un [regalo].||
amable|kind|Gracias, es usted muy [amable].||bueno
dulce|sweet|Este café está muy [dulce].||
avión|plane|El [avión] sale a las seis.||vuelo
gracioso|funny|Tu primo es muy [gracioso].||divertido,chistoso
basura|trash|¿Puedes sacar la [basura]?||
peligro|danger|Aquí no corres [peligro].||
rato|a while|Te espero aquí un [rato].|while|ratito,momento
triste|sad|¿Por qué estás tan [triste]?||
según|according to|[Según] mi madre, va a llover.||para
infierno|hell|Este calor es un [infierno].||
consejo|piece of advice|¿Me das un [consejo]?|piece of advice|`,
  // up to 2,000
  `piso|floor; apartment|Vivo en el tercer [piso].|floor|
cocina|kitchen|Están todos en la [cocina].||
adentro|inside|Hace frío, vamos [adentro].||dentro
enseguida|right away|Siéntate, vuelvo [enseguida].||ahora mismo,en seguida,inmediatamente,ya
luna|moon|Esta noche hay [luna] llena.||
sacar|to take out|Tengo que [sacar] al perro.|take out|pasear
apenas|barely, hardly|Habla tan bajo que [apenas] lo oigo.|barely|casi no
cerveza|beer|¿Te tomas una [cerveza]?||birra,caña
oír|to hear|Habla más alto, no te puedo [oír].|hear|escuchar
partido|game, match; party|¿Viste el [partido] anoche?|game|juego
pelea|fight|Tuvieron una [pelea] por dinero.||discusión,bronca
espalda|back|Me duele la [espalda] de estar sentado.||
éxito|success|La fiesta fue un [éxito].||
hogar|home|Este perro busca un [hogar].||casa
lleno|full|El tren va muy [lleno].||
zapatos|shoes|Estos [zapatos] me quedan pequeños.||
bolsa|bag|¿Quiere una [bolsa]?|bag|
ganas|desire, urge|No tengo [ganas] de salir hoy.|I don't feel like (no tengo ___)|
golpe|hit, blow|Me di un [golpe] en la cabeza.|bump|porrazo
quedarse|to stay|¿Quiere [quedarse] a cenar?|stay|
probar|to try, to taste|¿Quieres [probar] mi postre?|try|
evitar|to avoid|Prefiero [evitar] el centro a esta hora.|avoid|
cuello|neck, collar|Dormí mal y me duele el [cuello].|neck|
pareja|partner, couple|Vino a la cena con su [pareja].|partner|
mentira|lie|Eso es [mentira] y lo sabes.|a lie|una mentira
tarjeta|card|¿Puedo pagar con [tarjeta]?|card|
correr|to run|Salgo a [correr] todas las mañanas.|run|trotar
piel|skin; leather|Tengo la [piel] muy seca.|skin|
bosque|forest|Nos perdimos en el [bosque].|woods|
pesar|to weigh|¿Cuánto puede [pesar] esta maleta?|weigh|
vacaciones|vacation|Me voy de [vacaciones] el viernes.||
embarazada|pregnant|Mi hermana está [embarazada].||
cansado|tired|Llegué muy [cansado] del trabajo.||cansada,agotado,agotada
trampa|trap; cheating|No vale hacer [trampa].|cheat (hacer ___)|trampas
subir|to go up, to get in|Hay que [subir] tres pisos.|go up|
caer|to fall|Te vas a [caer] de ahí.|fall|
leche|milk|¿El café lo quieres con [leche]?||
red|net; network|¿Cómo se llama la [red] wifi?|network|
ruido|noise|¿Oíste ese [ruido]?||sonido
averiguar|to find out|Voy a [averiguar] a qué hora abren.|find out|ver,preguntar,enterarme
volar|to fly|Me da miedo [volar].|fly|
hielo|ice|Un agua sin [hielo], por favor.||
asiento|seat|¿Está libre este [asiento]?||
pared|wall|Colgué el cuadro en la [pared].||
silla|chair|Trae otra [silla], somos cinco.||
arreglar|to fix|¿Me ayudas a [arreglar] la puerta?|fix|reparar
llorar|to cry|No me hagas [llorar].|cry|
bajar|to go down, to get off|Tienes que [bajar] en la próxima parada.|get off|bajarte
playa|beach|El domingo vamos a la [playa].||
cuchillo|knife|Este [cuchillo] no corta nada.||
viento|wind|Hace mucho [viento] hoy.||aire
época|time, era|En aquella [época] no había internet.|time|era
puente|bridge|Hay que cruzar el [puente].||
pelear|to fight|No quiero [pelear] contigo.|fight|discutir
echar|to throw, pour, kick out|Lo van a [echar] del trabajo.|kick out|despedir,correr,botar
orgulloso|proud|Estoy muy [orgulloso] de ti.||orgullosa
vergüenza|embarrassment, shame|Me da [vergüenza] cantar en público.|embarrassment|pena,corte
borracho|drunk|Anoche volvió [borracho].||
robar|to steal|Me intentaron [robar] el bolso.|steal|quitar
despacio|slowly|¿Puede hablar más [despacio]?||lento,lentamente
oscuro|dark|Enciende la luz, está muy [oscuro].||
mercado|market|Compro la fruta en el [mercado].||
romper|to break|Lo vas a [romper] si sigues así.|break|quebrar
jardín|garden, yard|Los niños juegan en el [jardín].|yard|patio
dueño|owner|¿Quién es el [dueño] de este coche?||propietario
limpio|clean|¿Este vaso está [limpio]?||
lástima|pity, shame|Es una [lástima], pero no puedo ir.|pity|pena
dedo|finger|Me corté el [dedo] con un papel.||
elegir|to choose|Solo puedes [elegir] uno.|choose|escoger
pastel|cake|Yo traigo el [pastel] de cumpleaños.||tarta,torta,queque
descansar|to rest|Estás agotado, necesitas [descansar].|rest|
enviar|to send|Te voy a [enviar] las fotos.|send|mandar
carretera|road, highway|Hay un accidente en la [carretera].|highway|autopista,ruta
desayuno|breakfast|El [desayuno] está incluido.||
débil|weak|Después de la gripe quedé muy [débil].||flojo,floja
valiente|brave|Fuiste muy [valiente].||
guapo|good-looking|¡Qué [guapo] sales en la foto!|handsome|guapa,lindo,linda
manejar|to drive, to handle|¿Sabes [manejar]?|drive|conducir`,
  // up to 3,500
  `premio|prize|Ganó el primer [premio].||
inútil|useless|Es [inútil] hablar con él.||
asustado|scared|El perro está [asustado] por los truenos.||
lengua|tongue; language|Me quemé la [lengua] con la sopa.|tongue|
ladrón|thief|La policía atrapó al [ladrón].||ratero
deprisa|quickly|Hablas muy [deprisa], no te entiendo.|fast|rápido,rápidamente
queso|cheese|Un bocadillo de [queso], por favor.||
aeropuerto|airport|¿Cuánto tarda el taxi al [aeropuerto]?||
olvidar|to forget|No quiero [olvidar] este día.|forget|olvidarme de
techo|ceiling, roof|Hay una mancha en el [techo].|ceiling|
camisa|shirt|Esa [camisa] te queda grande.||
recoger|to pick up|Paso a [recoger] a los niños a las tres.|pick up|buscar
truco|trick|¿Cuál es el [truco]?||
esquina|corner|Te espero en la [esquina].||
tormenta|storm|Anoche hubo una [tormenta] terrible.||
sucio|dirty|Tienes el pantalón [sucio].||manchado
lluvia|rain|Me gusta el ruido de la [lluvia].||
tarea|homework, task|¿Ya hiciste la [tarea]?|homework|
vacío|empty|El vaso está [vacío].||
nieve|snow|Las montañas están cubiertas de [nieve].||
estómago|stomach|Me duele el [estómago].||
barrio|neighborhood|Vivo en un [barrio] tranquilo.||vecindario,colonia
granja|farm|Mis abuelos tenían una [granja] con vacas.||finca,hacienda
mostrar|to show|Te quiero [mostrar] algo.|show|enseñar
respirar|to breathe|Con este humo no se puede [respirar].|breathe|
aburrido|bored, boring|Es un libro muy [aburrido].|boring|pesado
tirar|to throw, to throw away|No vayas a [tirar] ese papel, lo necesito.|throw away|botar
bolsillo|pocket|Llevo las llaves en el [bolsillo].||
enojado|angry|¿Sigues [enojado] conmigo?||enojada,enfadado,enfadada,molesto,molesta
abrigo|coat|Ponte el [abrigo], hace frío.||
charla|chat, talk|Tuvimos una [charla] muy larga.|chat|conversación,plática
vaso|glass|¿Me das un [vaso] de agua?||
meter|to put in|Voy a [meter] la leche en la nevera.|put|poner,guardar
fumar|to smoke|Aquí no se puede [fumar].|smoke|
cumplir|to fulfill; to turn (an age)|Mañana voy a [cumplir] treinta años.|turn|
escaleras|stairs|Sube por las [escaleras], el ascensor no va.||
mentiroso|liar|No le creas, es un [mentiroso].||
armario|closet, wardrobe|La chaqueta está en el [armario].|closet|clóset,ropero,placard
permitir|to allow|No lo voy a [permitir].|allow|dejar
espejo|mirror|Mírate en el [espejo].||
sótano|basement|Guardamos las cajas en el [sótano].||
pesadilla|nightmare|Anoche tuve una [pesadilla].||
ventaja|advantage|La [ventaja] es que está cerca del metro.||
cuerda|rope, string|Átalo con una [cuerda].|rope|soga
pez|fish (alive)|El niño quiere un [pez] naranja.|fish|
mentir|to lie|No me vuelvas a [mentir].|lie|engañar
pasillo|hallway, aisle|El baño está al final del [pasillo].|hallway|corredor
apuesta|bet|Perdí la [apuesta], te invito a cenar.||
gritar|to shout|No hace falta [gritar], te oigo bien.|shout|chillar
casualidad|coincidence|¡Qué [casualidad] verte aquí!||coincidencia,sorpresa
sombra|shadow, shade|Mejor nos sentamos a la [sombra].|shade|
ciego|blind|Es [ciego] de un ojo.||
garganta|throat|Me duele la [garganta].||
preocuparse|to worry|No hay que [preocuparse] tanto.|worry|
lograr|to manage, to achieve|Es difícil, pero lo vas a [lograr].|manage (it), achieve|conseguir,hacer
desaparecer|to disappear|No puedes [desaparecer] sin avisar.|disappear|
demostrar|to prove|Lo puedo [demostrar].|prove|probar
impuestos|taxes|Cada año pago más [impuestos].||
caro|expensive|Este restaurante es muy [caro].||
lágrimas|tears|Se le llenaron los ojos de [lágrimas].||
hierba|grass; herb|Nos sentamos en la [hierba].|grass|césped,pasto
crecer|to grow|Los niños no paran de [crecer].|grow|
lento|slow|El internet hoy va muy [lento].||despacio
atrapar|to catch|El gato intenta [atrapar] la mosca.|catch|coger,cazar,agarrar
fiebre|fever|El niño tiene [fiebre].|a fever|calentura,temperatura
deuda|debt|Por fin pagué toda la [deuda].||
nadar|to swim|De niño no sabía [nadar].|swim|
cruzar|to cross|Mira bien antes de [cruzar] la calle.|cross|
huevo|egg|¿Quieres un [huevo] frito?||
pastillas|pills|Tómate las [pastillas] con agua.||píldoras,medicinas
alquiler|rent|El [alquiler] sube otra vez en enero.||arriendo,renta
maleta|suitcase|Todavía no hice la [maleta].||valija
harto|fed up|Estoy [harto] de este trabajo.||harta,cansado,cansada
quitar|to take off, to remove|¿Me puedo [quitar] los zapatos?|take off|sacar
celoso|jealous|Su novio es muy [celoso].||
disfrutar|to enjoy|Hay que [disfrutar] del momento.|enjoy|gozar
vecino|neighbor|El [vecino] pone la música muy alta.||
hombro|shoulder|Me duele el [hombro] derecho.||
mejorar|to improve|Quiero [mejorar] mi español.|improve|
ocurrir|to happen|Eso no va a [ocurrir] otra vez.|happen|pasar,suceder
sentarse|to sit down|No hay dónde [sentarse].|to sit|
despertar|to wake up|No hagas ruido, lo vas a [despertar].|wake (him) up|
manzana|apple; city block|Me comí una [manzana].|apple|
sed|thirst|¿Hay agua? Tengo mucha [sed].|I'm thirsty (tengo ___)|
letra|letter; handwriting; lyrics|No entiendo tu [letra].|handwriting|`,
  // rarer
  `cartera|wallet, handbag|Me robaron la [cartera] en el metro.|wallet|billetera
ascensor|elevator|El [ascensor] está roto, sube a pie.||elevador
hueso|bone|El perro escondió su [hueso].||
aguantar|to put up with, to hold on|No puedo [aguantar] este calor.|stand|soportar,tolerar
barato|cheap|Ese hotel es bueno y [barato].||económico
fingir|to pretend|No tienes que [fingir] que te gusta.|pretend|hacer como,simular
reír|to laugh|Siempre me haces [reír].|laugh|
gafas|glasses|No veo nada sin mis [gafas].||lentes,anteojos
sobrino|nephew|Mi [sobrino] cumple cinco años hoy.||
moneda|coin, currency|¿Tienes una [moneda] de un euro?|coin|
alegre|cheerful|Es una persona muy [alegre].||feliz,contenta
equipaje|luggage|Solo llevo [equipaje] de mano.|luggage|
devolver|to give back, to return|Tengo que [devolver] este libro mañana.|return|regresar,entregar
billete|ticket; bill (money)|¿Tienes cambio de un [billete] de veinte?|bill|
alcanzar|to reach, to catch up|No puedo [alcanzar] el plato de arriba.|reach|
sueldo|salary|Con este [sueldo] no llego a fin de mes.||salario
barba|beard|Te queda bien la [barba].||
engañar|to deceive, to cheat|A mí no me puedes [engañar].|fool|mentir
hoja|leaf; sheet|Dame una [hoja] de papel.|sheet|
viuda|widow|Es [viuda] desde hace diez años.|a widow|
seco|dry|Tengo el pelo [seco] ya.||
corbata|tie|¿Tengo que llevar [corbata]?|a tie|
molestar|to bother|Perdón, no quería [molestar].|bother (anyone)|fastidiar,molestarte
colgar|to hang (up)|Tengo que [colgar], me llaman.|hang up|cortar
lata|can|Abre una [lata] de atún.||
esconder|to hide|¿Dónde puedo [esconder] el regalo?|hide|ocultar
lavar|to wash|Me toca [lavar] los platos.|wash|fregar
receta|recipe; prescription|Me pasó la [receta] de su abuela.|recipe|
nieto|grandson|Mi [nieto] ya tiene seis años.||
queja|complaint|Quiero poner una [queja].||reclamación,reclamo
préstamo|loan|Pedí un [préstamo] al banco.||crédito
gastar|to spend|No quiero [gastar] tanto dinero.|spend|
apagar|to turn off|No olvides [apagar] la luz.|turn off|
oreja|ear|Me mordió la [oreja].||
huelga|strike|Hoy no hay trenes por la [huelga].||paro
encender|to turn on, to light|¿Puedes [encender] la luz?|turn on|prender
cajón|drawer|Las tijeras están en el [cajón].||gaveta
nube|cloud|No hay ni una [nube] en el cielo.||
toalla|towel|¿Me pasas una [toalla]?||
reunirse|to meet, to get together|El grupo va a [reunirse] el lunes.|meet|juntarse,verse
rodilla|knee|Me caí y me duele la [rodilla].||
susto|a fright|¡Qué [susto] me diste!|fright|
agarrar|to grab, to hold|Te tienes que [agarrar] fuerte.|hold on|sujetar
cobrar|to charge, to get paid|¿Me puede [cobrar], por favor?|charge|
oler|to smell|Desde aquí se puede [oler] el pan.|smell|
durar|to last|La reunión va a [durar] una hora.|last|
invitar|to invite, to treat|Los voy a [invitar] a la fiesta.|invite|
almohada|pillow|No puedo dormir sin mi [almohada].||
avisar|to let know, to warn|Te voy a [avisar] cuando llegue.|let (you) know|llamar,decir
manta|blanket|Tengo frío, ¿me das una [manta]?||cobija,frazada
diente|tooth|Al niño se le cayó un [diente].||
multa|fine, ticket|Me pusieron una [multa] por aparcar mal.|fine|
sordo|deaf|Mi abuelo está casi [sordo].||
jabón|soap|Lávate las manos con [jabón].||
factura|bill, invoice|Llegó la [factura] de la luz.|bill|cuenta,boleta
sonreír|to smile|Ese bebé me hace [sonreír].|smile|
acercarse|to come closer|No deja a nadie [acercarse].|come closer|
despedirse|to say goodbye|Se fue sin [despedirse].|saying goodbye|decir adiós
tímido|shy|De pequeño era muy [tímido].||tímida,vergonzoso,vergonzosa
sábanas|sheets|Hoy toca cambiar las [sábanas].||
cuñado|brother-in-law|Mi [cuñado] es el marido de mi hermana.||
aprovechar|to make the most of|Hay que [aprovechar] el buen tiempo.|make the most of|disfrutar
torpe|clumsy|Perdón, hoy estoy muy [torpe].||patoso
apoyar|to support, to lean|Mis amigos me van a [apoyar].|support|
pegar|to hit; to stick|¿Con qué vas a [pegar] la foto?|stick|
negar|to deny|No lo puedes [negar].|deny|
ordenar|to tidy; to order|Tengo que [ordenar] mi cuarto.|tidy|limpiar,recoger,arreglar
callar|to keep quiet|Es mejor [callar] que mentir.|keep quiet|callarse
extrañar|to miss (someone)|Te voy a [extrañar] mucho.|miss|echar de menos
vago|lazy|Es muy listo, pero un poco [vago].||perezoso,flojo
galleta|cookie|¿Quieres otra [galleta]?||
acostarse|to go to bed|A los niños les toca [acostarse].|go to bed|irse a la cama,dormir
nevera|fridge|Queda leche en la [nevera].||refrigerador,heladera,frigorífico,refri
soltar|to let go|No me vayas a [soltar] la mano.|let go of|
charlar|to chat|Me quedé a [charlar] con ella un rato.|chat|hablar,platicar,conversar
cepillo|brush|Me olvidé el [cepillo] de dientes.||
propina|tip|¿Dejamos [propina]?|a tip|una propina
ahorrar|to save (money)|Quiero [ahorrar] para un viaje.|save up|
vestirse|to get dressed|Tarda una hora en [vestirse].|get dressed|
mojado|wet|Cuidado, el suelo está [mojado].||
sudor|sweat|Tenía la camiseta llena de [sudor].||
tijeras|scissors|Córtalo con las [tijeras].||
madrugada|the hours before dawn|Llegamos a las tres de la [madrugada].|(early) morning|mañana
mariposa|butterfly|Una [mariposa] se posó en la flor.||
prestar|to lend|¿Me puedes [prestar] un boli?|lend|dejar
empujar|to push|Hay que [empujar] la puerta.|push|
joya|jewel|Guarda cada [joya] en una caja.|jewel|
cortina|curtain|Abre la [cortina], que entre luz.||
resfriado|a cold|No fui porque tenía un [resfriado].|cold|catarro,resfrío,constipado
mudarse|to move (house)|Mi hermana va a [mudarse] a otra ciudad.|move|cambiarse
codo|elbow|Quita el [codo] de la mesa.||
paraguas|umbrella|Llévate el [paraguas], va a llover.||
olla|pot|Pon agua en la [olla] para la pasta.||cacerola,cazuela
cuchara|spoon|Necesito una [cuchara] para la sopa.||
resaca|hangover|Ayer bebí mucho y hoy tengo [resaca].|a hangover|cruda,guayabo,una resaca
enterarse|to find out|Mi jefe no puede [enterarse].|find out|saberlo
ancho|wide|El río es muy [ancho] aquí.||
húmedo|damp, humid|La toalla todavía está [húmeda].|damp|mojada
yerno|son-in-law|Mi hija y mi [yerno] vienen a comer.||
tos|cough|Llevo una semana con [tos].|a cough|
suegra|mother-in-law|La madre de mi marido es mi [suegra].||
acera|sidewalk|Los peatones van por la [acera].||vereda,banqueta
rendirse|to give up|Está cansado, pero no quiere [rendirse].|give up|
doblar|to fold; to turn|¿Me ayudas a [doblar] las camisas?|fold|
tragar|to swallow|Me duele al [tragar].|swallow|
coser|to sew|Mi abuela me enseñó a [coser].|sew|
flaco|skinny|Está muy [flaco], tiene que comer más.||delgado
quejarse|to complain|No sirve de nada [quejarse].|complain|quejarte,protestar
jurar|to swear|Te lo puedo [jurar].|swear|prometer
temblar|to shake, to tremble|De tanto frío empezó a [temblar].|shake|tiritar
peluquería|hair salon|Mañana voy a la [peluquería] a cortarme el pelo.||barbería
grifo|faucet, tap|Cierra el [grifo], no gastes agua.|faucet|llave,caño,canilla
enamorarse|to fall in love|Es fácil [enamorarse] de esta ciudad.|to fall in love|
sorprender|to surprise|Me quieren [sorprender] con una fiesta.|surprise|
perezoso|lazy|Soy muy [perezoso] por las mañanas.||perezosa,vago,vaga,flojo,floja
uña|nail|Se me rompió una [uña].||
regalar|to give (as a gift)|¿Qué le vas a [regalar] por su cumpleaños?|give (as a gift)|dar,comprar
sartén|frying pan|Fríe los huevos en la [sartén].||
rogar|to beg|No te voy a [rogar].|beg|suplicar
semáforo|traffic light|El [semáforo] está en rojo.||
burlarse|to make fun of|No está bien [burlarse] de la gente.|make fun|reírse
maleducado|rude|No saludar es de [maleducado].||grosero
hervir|to boil|Pon el agua a [hervir].|boil|
equivocarse|to be wrong|Cualquiera puede [equivocarse].|make a mistake|cometer un error
enchufe|plug, outlet|¿Hay un [enchufe] para cargar el móvil?|outlet|tomacorriente
tropezar|to trip|Mira al suelo o vas a [tropezar].|trip|tropezarte,caerte
alegrarse|to be glad|Se va a [alegrar] de verte.|be glad|poner contento
toser|to cough|No paré de [toser] en toda la noche.|cough|`,
]

export const COMMON_PHRASES = `me da igual|I don't mind either way|Pizza o pasta, [me da igual].||no me importa,me da lo mismo,como quieras
o sea|I mean, in other words|[O sea], ¿no vas a venir?|so, I mean|es decir,entonces
a lo mejor|maybe|[A lo mejor] llego un poco tarde.||quizás,quizá,tal vez,puede que
menos mal|thank goodness|[Menos mal] que trajiste paraguas.||gracias a dios
ya que|since, seeing that|[Ya que] estás de pie, ¿me traes agua?|since|como
por si acaso|just in case|Lleva una chaqueta [por si acaso].||por las dudas,por si las moscas
de una vez|once and for all|¡Dímelo [de una vez]!||
no pasa nada|it's fine, don't worry|Tranquila, [no pasa nada].|it's fine|no te preocupes,está bien,todo bien
hacer caso|to listen to, to pay attention|Le tienes que [hacer caso] al médico.|listen to|escuchar
darse cuenta|to realize|Se fue sin [darse cuenta].|realizing|
tener razón|to be right|Odio [tener razón].|being right|
vale la pena|it's worth it|Es caro, pero [vale la pena].||merece la pena
de repente|suddenly|Íbamos hablando y [de repente] se cayó.||de pronto,de golpe
en cuanto|as soon as|Te llamo [en cuanto] llegue.||apenas,cuando,tan pronto como
al final|in the end|[Al final] no fuimos.||finalmente
sin embargo|however|Es muy bueno; [sin embargo], no me convence.||no obstante,pero
de acuerdo|agreed, OK|No estoy [de acuerdo] contigo.|(I don't) agree (estar ___)|
por supuesto|of course|¡[Por supuesto] que puedes venir!||claro,desde luego
tal vez|maybe, perhaps|[Tal vez] mañana tenga tiempo.||quizás,quizá,a lo mejor
a veces|sometimes|[A veces] prefiero estar solo.||de vez en cuando
de vez en cuando|once in a while|Nos vemos [de vez en cuando].||a veces,cada tanto
cada vez más|more and more|Hace [cada vez más] calor.||
otra vez|again|¿Me lo explicas [otra vez]?||de nuevo,una vez más
a partir de|starting from|[A partir de] mañana, nada de azúcar.|starting|desde
por lo menos|at least|Tardamos [por lo menos] una hora.||al menos,como mínimo
hoy en día|nowadays|[Hoy en día] todos tienen móvil.||actualmente,ahora
en vez de|instead of|Tomo té [en vez de] café.||en lugar de
a pesar de|in spite of|Fuimos [a pesar de] la lluvia.||pese a
sobre todo|especially, above all|Me gusta el pescado, [sobre todo] el salmón.|especially|especialmente
de todas formas|anyway|No quería ir, pero fui [de todas formas].||de todos modos,de todas maneras,igual
por cierto|by the way|[Por cierto], te llamó tu madre.||a propósito
qué lástima|what a shame|¿No vienes? ¡[Qué lástima]!||qué pena
ni idea|no clue|—¿Dónde está Ana? —[Ni idea].||no sé,no tengo ni idea
qué más da|what difference does it make|Rojo o azul, ¿[qué más da]?||qué importa
ya está|that's it, done|Firmas aquí y [ya está].|that's it|listo,eso es todo
a propósito|on purpose|Perdón, no lo hice [a propósito].||adrede,queriendo
echar un vistazo|to take a look|¿Le puedes [echar un vistazo] a esto?|take a look|echar una mirada,dar un vistazo
tener que ver|to have to do (with)|Eso no [tiene que ver] conmigo.|have to do|
hacer falta|to be needed|Mañana va a [hacer falta] más pan.|be needed|
llevarse bien|to get along|Es difícil [llevarse bien] con todos.|to get along|
meter la pata|to put your foot in it|Mejor me callo, no quiero [meter la pata].|put my foot in it|cagarla,regarla
tomar el pelo|to pull someone's leg|¿Me quieres [tomar el pelo]?|pull (my) leg|
ponerse de pie|to stand up|Todos tienen que [ponerse de pie].|stand up|levantarse,pararse
estar a punto de|to be about to|Corre, el tren [está a punto de] salir.|is about to|
quedarse sin|to run out of|No me quiero [quedar sin] batería.|run out of|
dar miedo|to be scary|Las arañas me [dan miedo].|scare (me)|asustan
hacer cola|to stand in line|Hay que [hacer cola] para entrar.|stand in line|hacer fila,esperar en la cola
en serio|seriously, really|¿[En serio] vas a dejar el trabajo?|seriously|de verdad
de nada|you're welcome|—Gracias. —[De nada].||no hay de qué,por nada,a la orden
hace poco|recently|Se mudaron [hace poco].||recientemente,hace nada
más o menos|more or less|Tardo [más o menos] media hora.||aproximadamente,como
por fin|finally, at last|¡[Por fin] es viernes!||al fin,finalmente`
