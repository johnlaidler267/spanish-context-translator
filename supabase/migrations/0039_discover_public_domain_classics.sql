-- =============================================================================
-- Migration: 0039_discover_public_domain_classics
-- Description: Adds five public-domain Spanish classics to Discover:
--   Cuentos de la selva (Quiroga, 1918), La Edad de Oro (Martí, 1889),
--   Platero y yo (Jiménez, 1914 first edition), El Capitán Veneno (Alarcón,
--   1881) and Cuentos de amor, de locura y de muerte (Quiroga, 1917).
--
-- Why: the catalog needed more recognizable books that are free to show
-- anyone. All five were written in Spanish and are public domain in the US.
-- Sources: Wikisource (Cuentos de la selva) and Project Gutenberg #19898,
-- #39209, #29731, #13507. The text was cleaned before seeding, so each book
-- opens at its first real line and the preview shows that line: Gutenberg
-- license header/footer, title pages, tables of contents, the school
-- edition's English notes/exercises/vocabulary (Capitán Veneno) and footnote
-- markers are gone; hard-wrapped lines are unwrapped into paragraphs, "--"
-- is an em dash, and Platero's 1914 accent on the lone words "á"/"ó"/"é"
-- is modernized so learners aren't tripped up by it.
--
-- Covers are flat illustrations in public/covers/ in the same family as the
-- other Discover covers. Fixed ids + "on conflict do nothing" make re-running
-- this a no-op and never overwrite a curator's later edits.
-- =============================================================================

insert into public.discover_items (
  id, title, author, type, difficulty, word_count, language, cover_image, tags, preview, estimated_time, body_text, is_private
) values
(
  'c0000001-0000-4000-8000-000000000001',
  'Cuentos de la selva',
  'Horacio Quiroga',
  'book',
  'beginner',
  17703,
  'Spanish',
  '/covers/cuentos-de-la-selva.svg',
  array['Book']::text[],
  $prev0$LA TORTUGA GIGANTE

Había una vez un hombre que vivía en Buenos Aires, y estaba muy contento porque era un hombre sano y trabajador. Pero un día se enfermó, y los médicos le dijeron que solamente yéndose al campo podría curarse. El no quería ir, porque tenía hermanos chicos a quienes daba de comer; y se enfermaba cada día más. Hasta que un amigo suyo, que era director del Zoológico, le dijo un día:

—Usted es amigo mío, y es un hombre bueno y trabajador. Por eso quiero que se vaya a vivir al monte, a hacer mucho ejercicio al aire libre para curarse. Y como usted tiene mucha puntería con la escopeta, cace bichos del monte para traerme los cueros, y yo le daré plata adelantada para que sus hermanitos puedan comer bien.

El hombre enfermo aceptó, y se fué a vivir al monte, lejos, más lejos qu$prev0$,
  '2 hours',
  $body0$LA TORTUGA GIGANTE

Había una vez un hombre que vivía en Buenos Aires, y estaba muy contento porque era un hombre sano y trabajador. Pero un día se enfermó, y los médicos le dijeron que solamente yéndose al campo podría curarse. El no quería ir, porque tenía hermanos chicos a quienes daba de comer; y se enfermaba cada día más. Hasta que un amigo suyo, que era director del Zoológico, le dijo un día:

—Usted es amigo mío, y es un hombre bueno y trabajador. Por eso quiero que se vaya a vivir al monte, a hacer mucho ejercicio al aire libre para curarse. Y como usted tiene mucha puntería con la escopeta, cace bichos del monte para traerme los cueros, y yo le daré plata adelantada para que sus hermanitos puedan comer bien.

El hombre enfermo aceptó, y se fué a vivir al monte, lejos, más lejos que Misiones todavía. Hacía allá mucho calor, y eso le hacía bien.

Vivía solo en el bosque, y él mismo se cocinaba. Comía pájaros y bichos del monte, que cazaba con la escopeta, y después comía frutas. Dormía bajo los árboles, y cuando hacía mal tiempo construía en cinco minutos una ramada con hojas de palmera, y allí pasaba sentado y fumando, muy contento en medio del bosque que bramaba con el viento y la lluvia.

Había hecho un atado con los cueros de los animales, y lo llevaba al hombro. Había también agarrado vivas muchas víboras venenosas, y las llevaba dentro de un gran mate, porque allá hay mates tan grandes como una lata de kerosene.

El hombre tenía otra vez buen color, estaba fuerte y tenía apetito. Precisamente un día que tenía mucha hambre, porque hacía dos días que no cazaba nada, vió a la orilla de una gran laguna un tigre enorme que quería comer a una tortuga, y la ponía parada de canto para meter dentro una pata y sacar la carne con las uñas. Al ver al hombre, el tigre lanzó un rugido espantoso y se lanzó de un salto sobre él. Pero el cazador, que tenía una gran puntería, le apuntó entre los dos ojos, y le rompió la cabeza. Después le sacó el cuero, tan grande que él solo podía servir de alfombra para un cuarto.

—Ahora —se dijo el hombre,— voy a comer tortuga, que es una carne muy rica.

Pero cuando se acercó a la tortuga, vió que estaba ya herida, y tenía la cabeza casi separada del cuello, y la cabeza colgaba casi de dos o tres hilos de carne.

A pesar del hambre que sentía, el hombre tuvo lástima de la pobre tortuga, y la llevó arrastrando con una soga hasta su ramada y le vendó la cabeza con tiras de género que sacó de su camisa, porque no tenía más que una sola camisa, y no tenía trapos. La había llevado arrastrando porque la tortuga era inmensa, tan alta como una silla, y pesaba como un hombre.

La tortuga quedó arrimada a un rincón, y allí pasó días y días sin moverse.

El hombre la curaba todos los días, y después le daba golpecitos con la mano sobre el lomo.

La tortuga sanó por fin. Pero entonces fué el hombre quien se enfermó. Tuvo fiebre, y le dolía todo el cuerpo.

Después no pudo levantarse más. La fiebre aumentaba siempre, y la garganta le quemaba de tanta sed. El hombre comprendió entonces que estaba gravemente enfermó, y habló en voz alta, aunque estaba solo, porque tenía mucha fiebre.

—Voy a morir —dijo el hombre.— Estoy solo, ya no puedo levantarme más, y no tengo quien me dé agua, siquiera. Voy a morir aquí de hambre y de sed.

Y al poco rato la fiebre subió más aún, y perdió el conocimiento.

Pero la tortuga lo había oído, y entendió lo que el cazador decía. Y ella pensó entonces:

—El hombre no me comió la otra vez, aunque tenía mucha hambre, y me curó. Yo lo voy a curar a él ahora.

Fué entonces a la laguna, buscó una cáscara de tortuga chiquita, y después de limpiarla bien con arena y ceniza la llenó de agua y le dió de beber al hombre, que estaba tendido sobre su manta y se moría de sed. Se puso a buscar en seguida raíces ricas y yuyitos tiernos, que le llevó al hombre para que comiera. El hombre comía sin darse cuenta de quién le daba la comida, porque tenía delirio con la fiebre y no conocía a nadie.

Todas las mañanas, la tortuga recorría el monte buscando raíces cada vez más ricas para darle al hombre, y sentía no poder subirse a los árboles para llevarle frutas.

El cazador comió así días y días sin saber quién le daba la comida, y un día recobró el conocimiento. Miró a todos lados, y vió que estaba solo, pues allí no había más que él y la tortuga, que era un animal. Y dijo otra vez en voz alta:

—Estoy solo en el bosque, la fiebre va a volver de nuevo, y voy a morir aquí, porque solamente en Buenos Aires hay remedios para curarme. Pero nunca podré ir, y voy a morir aquí.

Y como él lo había dicho, la fiebre volvió esa tarde, más fuerte que antes, y perdió de nuevo el conocimiento.

Pero también esta vez la tortuga lo había oído, y se dijo:

—Si queda aquí en el monte se va a morir, porque no hay remedios, y tengo que llevarlo a Buenos Aires.

Dicho esto, cortó enredaderas finas y fuertes, que son como piolas, acostó con mucho cuidado al hombre encima de su lomo, y lo sujetó bien con las enredaderas para que no se cayese. Hizo muchas pruebas para acomodar bien la escopeta, los cueros y el mate con víboras, y al fin consiguió lo que quería, sin molestar al cazador, y emprendió entonces el viaje.

La tortuga, cargada así, caminó, caminó y caminó de día y de noche. Atravesó montes, campos, cruzó a nado ríos de una legua de ancho, y atravesó pantanos en que quedaba casi enterrada, siempre con el hombre moribundo encima. Después de ocho o diez horas de caminar se detenía, deshacía los nudos, y acostaba al hombre con mucho cuidado, en un lugar donde hubiera pasto bien seco.

Iba entonces a buscar agua y raíces tiernas, y le daba al hombre enfermo. Ella comía también, aunque estaba tan cansada que prefería dormir.

A veces tenía que caminar al sol; y como era verano, el cazador tenía tanta fiebre que deliraba y se moría de sed. Gritaba: ¡agua! ¡agua!, a cada rato. Y cada vez la tortuga tenía que darle de beber.

Así anduvo días y días, semana tras semana. Cada vez estaban más cerca de Buenos Aires, pero también cada día la tortuga se iba debilitando, cada día tenía menos fuerzas, aunque ella no se quejaba. A veces quedaba tendida, completamente sin fuer zas, y el hombre recobraba a medias el conocimiento. Y decía, en voz alta:

—Voy a morir, estoy cada vez más enfermo, y sólo en Buenos Aires me podría curar. Pero voy a morir aquí, solo en el monte.

El creía que estaba siempre en la ramada, por que no se daba cuenta de nada. La tortuga se levantaba entonces, y emprendía de nuevo el camino.

Pero llegó un día, un atardecer, en que la pobre tortuga no pudo más. Había llegado al límite de sus fuerzas, y no podía más. No había comido desde hacía una semana para llegar más pronto. No tenía más fuerza para nada.

Cuando cayó del todo la noche, vió una luz lejana en el horizonte, un resplandor que iluminaba el cielo, y no supo qué era. Se sentía cada vez más débil, y cerró entonces los ojos para morir junto con el cazador, pensando con tristeza que no había podido salvar al hombre que había sido bueno con ella.

Y sin embargo, estaba ya en Buenos Aires, y ella no lo sabía. Aquella luz que veía en el cielo era el resplandor de la ciudad, e iba a morir cuando estaba ya al fin de su heroico viaje.

Pero un ratón de la ciudad —posiblemente el ratoncito Pérez— encontró a los dos viajeros moribundos.

—¡Qué tortuga! —dijo el ratón.— Nunca he visto una tortuga tan grande. ¿Y eso que llevas en el lomo, qué es? ¿Es leña?

—No —le respondió con tristeza la tortuga.— Es un hombre.

—¿Y adónde vas con ese hombre? —añadió el curioso ratón.

—Voy... voy... quería ir a Buenos Aires —respondió la pobre tortuga en una voz tan baja que apenas se oía.— Pero vamos a morir aquí, porque nunca llegaré...

—¡Ah, zonza, zonza! —dijo riendo el ratoncito.— ¡Nunca vi una tortuga más zonza! ¡Si ya has llegado a Buenos Aires! Esa luz que ves allá, es Buenos Aires.

Al oir esto, la tortuga se sintió con una fuerza inmensa porque aún tenía tiempo de salvar al cazador, y emprendió la marcha.

Y cuando era de madrugada todavía, el director del Jardín Zoológico vió llegar a una tortuga embarrada y sumamente flaca, que traía acostado en su lomo y atado con enredaderas, para que no se cayera, a un hombre que se estaba muriendo. El director reconoció a su amigo, y él mismo fué corriendo a buscar remedios, con los que el cazador se curó en seguida.

Cuando el cazador supo cómo lo había salvado la tortuga, cómo había hecho un viaje de trescientas leguas para que tomara remedios, no quiso separarse más de ella. Y como él no podía tenerla en su casa, que era muy chica, el director del Zoológico se comprometió a tenerla en el jardín, y a cuidarla como si fuera su propia hija.

Y así pasó. La tortuga, feliz y contenta con el cariño que le tienen, pasea por todo el jardín, y es la misma gran tortuga que vemos todos los días comiendo el pastito alrededor de las jaulas de los monos.

El cazador la va a ver todas las tardes y ella conoce de lejos a su amigo, por los pasos. Pasan un par de horas juntos, y ella no quiere nunca que él se vaya sin que le dé antes una palmadita de cariño en el lomo.

LAS MEDIAS DE LOS FLAMENCOS

Cierta vez las víboras dieron un gran baile. Invitaron a las ranas y los sapos, a los flamencos, y a los yacarés y los pescados. Los pescados, como no caminan, no pudieron bailar; pero siendo el baile a la orilla del río, los pescados estaban asomados a la arena, y aplaudían con la cola.

Los yacarés, para adornarse bien, se habían puesto en el pescuezo un collar de bananas, y fumaban cigarros paraguayos. Los sapos se habían pegade escamas de pescado en todo el cuerpo, y caminaban meneándose, como si nadaran. Y cada vez que pasaban muy serios por la orilla del río, los pescados les gritaban haciéndoles burla.

Las ranas se habían perfumado todo el cuerpo, y caminaban en dos pies. Además, cada una llevaba colgando como un farolito, una luciérnaga que se balanceaba.

Pero las que estaban hermosísimas eran las víboras. Todas, sin excepción, estaban vestidas con traje de bailarina, del mismo color de cada víbora. Las víboras coloradas llevaban una pollerita de tul colorado; las verdes, una de tul verde; las amarillas, otra de tul amarillo; y las yararás, una pollerita de tul gris pintada con rayas de polvo de ladrillo y ceniza, porque así es el color de las yararás.

Y las más espléndidas de todas eran las víboras de coral, que estaban vestidas con larguísimas gasas rojas, blancas y negras, y bailaban como serpentinas. Cuando las víboras danzaban y daban vueltas apoyadas en la punta de la cola, todos los invitados aplaudían como locos.

Sólo los flamencos, que entonces tenían las patas blancas, y tienen ahora como an tes la nariz muy gruesa y torcida, sólo los flamencos estaban tristes, porque como tięnen muy poca inteligencia, no habían sabido cómo adornarse. Envidiaban el traje de todos, y sobre todo el de las víboras de coral. Cada vez que una víbora pasaba por delante de ellos, coqueteando y haciendo ondular las gasas de serpentina, los flamencos se morían de envidia.

Un flamenco dijo entonces:

—Yo sé lo que vamos a hacer. Vamos a ponernos medias coloradas, blancas y negras, y las víboras de coral se van a enamorar de nosotros.

Y levantando todos juntos el vuelo, cruzaron el río y fueron a golpear en un almacén del pueblo.

—¡Tán-tán!— pegaron con las patas.

—¿Quién es?— respondió el almacenero.

—-Somos los flamencos. ¿Tiene medias coloradas, blancas y negras?

—No, no hay— contestó el almacenero.

—¿Están locos? En ninguna parte van a encontrar medias así.

Los flamencos fueron entonces a otro almacén.

—¡Tán - tán!— Tiene medias coloradas, blancas y negras?

El almacenero contestó:

—¡Cómo dice? Coloradas, blancas y negras? No hay medias así en ninguna parte. Ustedes están locos.—¿Quiénes son?

—Somos los flamencos— respondieron ellos.

Y el hombre dijo:

—Entonces son con seguridad flamencos locos.

Fueron entonces a otro almacén.

—¡Tán - tán!— Tiene medias coloradas, blancas y negras?

El almacenero gritó:

—¿De qué color? ¿Coloradas, blancas y negras? Solamente a pájaros narigudos como ustedes se les ocurre pedir medias así. ¡Váyanse en seguida!

Y el hombre los echó con la escoba.

Los flamencos recorrieron así todos los almacenes, y de todas partes los echaban por locos.

Entonces un tatú que había ido a tomar agua al río, se quiso burlar de los flamencos y les dijo, haciéndoles un gran saludo:

—¡Buenas noches, señores flamencos! Yo sé lo que ustedes buscan. No van a encontrar medias así en ningún almacén. Tal vez haya en Buenos Aires, pero tendrán que pedirlas por encomienda postal. Mi cuñada, la lechuza, tiene medias así. Pídanselas, y ella les va a dar las medias coloradas, blancas y negras.

Los flamencos le dieron las gracias, y se fueron volando a la cueva de la lechuza. Y le dijeron:

—¡Buenas noches, lechuza! Venimos a pedirte las medias coloradas, blancas y negras. Hoy es el gran baile de las víboras, y si nos ponenos esas medias, las víboras de coral se van a enamorar de nosotros.

—-¡Con mucho gusto! — respondió la lechuza. — Esperen un segundo, y vuelvo enseguida.

Y echando a volar, dejó solos a los flamencos; y al rato volvió con las medias. Pero no eran medias, sino cueros de víbo ras de coral, lindísimos cueros recién sacados a las víboras que la lechuza había cazado.

—Aquí están las medias— les dijo la lechuza. —No se preocupen de nada, sino de una sola cosa: bailen toda la noche, bailen sin parar un momento, bailen de costado, de pico, de cabeza, como ustedes quieran; pero no paren un momento, porque en vez de bailar van entonces a llorar.

Pero los flamencos, como son tan tontos, no comprendían bíen qué gran peligro había para ellos en eso, y locos de alegría se pusieron los cueros de las víboras de coral como medias, metiendo las patas dentro de los cueros que eran como tubos. Y muy contentos se fueron volando al baile.

Cuando vieron a los flamencos con sus hermosísimas medias, todos les tuvieron envidia. Las víboras querían bailar con ellos únicamente, y como los flamencos no dejaban un instante de mover las patas, las víboras no podían ver bien de qué estaban hechas aquellas preciosas medias.

Pero poco a poco, sin embargo, las víbo ras comenzaron a desconfiar. Cuando los flamencos pasaban bailando al lado de ellas, se agachaban hasta el suelo para ver bien.

Las víboras de coral, sobre todo, estaban muy inquietas. No apartaban la vista de las medias, y se agachaban también, tratando de tocar con la lengua las patas de los flamencos, porque la lengua de las víboras es como la mano de las personas. Pero los flamencos bailaban y bailaban sin cesar, aunque estaban cansadísimos y ya no podían más.

Las víboras de coral, que conocieron esto, pidieron en seguida a las ranas sus farolitos, que eran bichitos de luz, y esperaron todas juntas a que los flamencos se cayeran de cansados.

Efectivanmente, un minuto después un flamenco, que ya no podía más, tropezó con el cigarro de un yacaré, se tambaleó y cayó de costado. En seguida las víboras de coral corrieron con sus farolitos, y alumbraron bien las patas del flamenco. Y vieron qué eran aquellas medias, y lanzaron un silbido que se oyó desde la otra orilla del Paraná.

—No son medias!— gritaron las víboras. —¡Sabemos lo que es! ¡Nos han engañado! Los flamencos han matado a nuestras hermanas y se han puesto sus cueros como medias! ¡Las medias que tienen son de víboras de coral!

Al oir esto, los flamencos, llenos de miedo porque estaban descubiertos, quisieron volar; pero estaban tan cansados que no pudieron levantar una sola ala. Entonces las víboras de coral se lanzaron sobre ellos, y enroscándose en sus patas les deshicieron a mordiscones las medias. Les arrancaban las medias a pedazos, enfurecidas, y les mordían también las patas, para que murieran.

Los flamencos, locos de dolor, saltaban de un lado para otro, sin que las víboras de coral se desenroscaran de sus patas. Hasta que al fin, viendo que ya no quedaba un solo pedazo de media, las víboras los dejaron libres, cansadas y arreglándose las gasas de su traje de baile.

Además, las víboras de coral estaban seguras de que los flamencos iban a morir, porque la mitad, por lo menos, de las víboras de coral que los habían mordido, eran venenosas.

Pero los flamencos no murieron. Corrieron a echarse al agua, sintiendo un grandísimo dolor. Gritaban de dolor, y sus patas, que eran blancas, estaban entonces coloradas por el veneno de las víboras. Pasaron días y días, y siempre sentían terrible ardor en las patas, y las tenían siempre de color de sangre, porque estaban envenenadas.

Hace de esto muchísimo tiempo. Y ahora todavía están los flamencos casi todo el día con sus patas coloradas metidas en el agua, tratando de calmar el ardor que sienten en ellas.

A veces se apartan de la orilla, y dan unos pasos por tierra, para ver cómo se hallan. Pero los dolores del veneno vuelven en seguida, y corren a meterse en el agua. A veces el ardor que sienten es tan grande, que encogen una pata y quedan así horas enteras, porque no pueden estirarla.

Esta es la historia de los flamencos, que antes tenían las patas blancas y ahora las tienen coloradas. Todos los pescados saben por qué es, y se burlan de ellos. Pero los flamencos, mientras se curan en el agua, no piden ocasión de vengarse, comiéndose a cuanto pescadito se acerca demasiado a burlarse de ellos.

EL LORO PELADO

Había una vez una bandada de loros que vivían en el monte. De mañana, temprano iban a comer choclos a la chacra, y de tarde comían naranjas. Hacían gran barullo con sus gritos, y tenían siempre un loro de centinela en los árboles más altos, para ver si venía alguien.

Los loros son tan dañinos como la langosta, porque abren los choclos para picotearlos, los cuales después se pudren con la lluvia. Y como al mismo tiempo los loros son ricos para comer guisados, los peones los cazaban a tiros.

Un día, un hombre bajó de un tiro a un loro centinela, el que cayó herido y peleó un buen rato antes de dejarse agarrar. El peón lo llevó a la casa, para los hijos del patrón, y los chicos lo curaron, porque no tenía más que una ala rota. El loro se curó nuy bien, y se amansó completamente. Se llamaba Pedrito. Aprendió a dar la pata; le gustaba estar en el hombro de las personas y con el pico les hacía cosquillas en la oreja.

Vivía suelto, y pasaba casi todo el día en los naranjos y eucaliptos del jardín. Le gustaba también burlarse de las gallinas. A las cuatro o cinco de la tarde, que era la hora en que tomaban el té en la casa, el loro entraba también en el comedor, y se subía con el pico y las patas por el mantel, a comer pan mojado en leche. Tenía locura por el té con leche.

Tanto se daba Pedrito con los chicos, y tantas cosas le decían las criaturas, que el loro aprendió a hablar. Decía: “¡buen día, lorito!...” “¡rica, la papa!...” “papa para Pedrito!...” Decía otras cosas más que no se pueden decir, porque los loros, como los chicos, aprenden con gran facilidad malas palabras.

Cuando llovía, Pedrito se encrespaba y se contaba a sí mismo una porción de cosas, muy bajito. Cuando el tiempo se componía, volaba entonces, gritando como un loco.

Era, como se ve, un loro bien feliz, que además de ser libre, como lo desean todos los pájaros, tenía también, como las personas ricas, su "five o clock tea".

Ahora bien, en medio de esta felicidad, sucedió que una tarde de lluvia salió por fin el sol después de cinco días de temporal, y Pedrito se puso a volar gritando: "Qué lindo día, lorito!... rica, papa!... ¡la pata, Pedrito!..." Y volaba lejos, hasta que vió debajo de él, muy abajo, el río Paraná, que parecía una lejana y ancha cinta blanca. Y siguió, siguió volando, hasta que se asentó por fin en un árbol a descansar.

Y he aquí que de pronto vió brillar en el suelo, a través de las ramas, dos luces verdes, como enormes bichos de luz.

¿Qué será? — se dijo el loro. — "Rica papa!..." ¿qué será eso?... "¡buen día, Pedrito!..."

El loro hablaba siempre así, como todos los loros, mezclando las palabras sin ton ni son, y a veces costaba entenderlo. Y como era muy curioso, fué bajando de rama en rama, hasta acercarse. Entonces vió que aquellas dos luces verdes eran los ojos de un tigre que estaba agachado, mirándolo fijamente.

Pero Pedrito estaba tan contento con el lindo día, que no tuvo ningún miedo.

—Buen día, tigre! — le dijo. — "La pata, Pedrito!..."

Y el tigre, con esa voz terriblemente ronca que tiene, le respondió:

— ¡Bu-en dí-a!

—¡Buen día, tigre!—repitió el loro. — "Rica, papa!... ¡rica, papa!... rica, papa!..."

Y decía tantas veces "rica, papa!" porque ya eran las cuatro de la tarde, y tenía muchas ganas de tomar té con leche. El loro se había olvidado de que los bichos del monte no toman té con leche, y por esto lo convidó al tigre.

—Rico, té con leche! — le dijo. — "¡Buen día, Pedrito!..." ¿Querés tomar té con leche conmigo, amigo tigre?

Pero el tigre se puso furioso porque creyó que el loro se reía de él; y además, como tenía a su vez hambre, se quiso comer al pájaro hablador. Así es que le contestó:

— ¡Bue-no! ¡Acercá-te un po-co, que soy sor-do!

El tigre no era sordo; lo que quería era que Pedrito se acercara mucho para agarrarlo de un zarpazo. Pero el loro no pensaba sino en el gusto que tendrían en la casa cuando él se presentara a tomar té con leche con aquel magnífico amigo. Y voló hasta otra rama más cerea del suelo.

—¡Rica, papa, en casa! — repitió, gritando cuanto podía.

— ¡Más cer-ca! ¡No oi-go! — respondió el tigre con su ronca voz.

El loro se acercó un poco más, y dijo:

—¡Rico, té con leche!

— ¡Más cer-ca toda-vía! —repitió el tigre.

El pobre loro se acercó aún más, y en ese momento el tigre dió un terrible salto, tan alto como una casa, y alcanzó con la punta de las uñas a Pedrito. No alcanzó a matarlo, pero le arrancó todas las plumas del lomo, y la cola entera. No le quedó una sola pluma en la cola.

— ¡Tomá! — rugió el tigre — Andá a tomar té con leche...

El loro, gritando de dolor y de miedo, se fué volando. Pero no podía volar bien, porque le faltaba la cola, que es como el timón de los pájaros. Volaba cayéndose en el aire de un lado para otro, y todos los pájaros que lo encontraban, se alejaban asustados de aquel bicho raro.

Por fin pudo llegar a la casa, y lo primero que hizo fué mirarse en el espejo de la cocinera. ¡Pobre Pedrito! Era el pájaro más raro y más feo que puede darse, todo pelado, todo rabón, y temblando de frío.

Cómo iba a presentarse en el comedor, con esa figura? Voló entonces hasta el hue co que había en el tronco de un eucalipto y que era como una cueva, y se escondió en el fondo, tiritando de frío y de vergüenza.

Pero entretanto, en el comedor todos extrañaban su ausencia.

—¿Dónde estará Pedrito ? — decían. Y llamaban: — ¡Pedrito! ¡Rica papa, Pedrito! ¡Té con leche, Pedrito!

Pero Pedrito no se movía de su cueva, ni respondía nada, mudo y quieto. Lo buscaron por todas partes, pero el loro no apareció. Todos creyeron entonces que Pedrito había muerto, y los chicos se echaron a llorar.

Todas las tardes, a la hora del té, se acordaban siempre del loro, y recordaban también cuánto le gustaba comer pan mojado en té con leclhe. ¡Pobre Pedrito! Nunca más lo verían porque había muerto.

Pero Pedrito no había muerto, sino que continuaba en su cueva sin dejarse ver por nadie, porque sentía mucha vergüenza de verse pelado como un ratón. De noche bajaba a comer, y subía en seguida. De ma drugada descendía de nuevo, muy ligero, e iba a mirarse en el espejo de la cocinera, siempre muy triste porque las plumas tardaban nucho en crecer.

Hasta que por fin un día, o una tarde, la familia, sentada a la mesa a la hora del té, vió entrar a Pedrito muy tranquilo, balanceándose, como si nada hubiera pasado. Todos se querían morir de gusto cuando lo vieron, bien vivo y con lindísimas plumas.

—Pedrito, lorito! — le decían — ¡Qué te pasó, Pedrito! ¡Qué plumas brillantes que tiene el lorito! Pero no sabían que eran plumas nuevas, y Pedrito, muy serio, no decía tampoco una palabra. No haeía sino comer pan mojado en té con leche. Pero lo que es hablar, ni las sola palabra.

Por esto, el dueño de casa se sorprendió mucho cuando a la mañana siguiente el loro fué volando a pararse en su hombro, charlando como un loco. En dos minutos le contó lo que le había pasado: su paseo al Paraguay, su encuentro con el tigre, y lo demás; y concluía cada cuento, cantando: —¡Ni una pluma en la cola de Pedrito! ¡Ni una pluma! ¡ni una pluma!

Y lo invitó a ir a cazar al tigre entre los dos.

El dueño de casa, que precisamente iba en ese momento a comprar una piel de tigre que le hacía falta para la estufa, quedó muy contento de poderla tener gratis. Y volviendo a entrar en la casa para tomar la escopeta, emprendió junto con Pedrito el viaje al Paraguay. Convinieron cuando Pedrito viera al tigre lo distraería charlando, para que el hombre pudiera acercarse despacito con la escopeta.

Y así pasó. El loro, sentado en una rama del árbol, charlaba y charlaba, mirando al mismo tiempo a todos lados, para ver si veía al tigre. Por fin sintió un ruido de ramas partidas, y vió de repente debajo del árbol dos luces verdes fijas en él: eran los ojos del tigre.

Entonces el loro se puso a gritar:

—¡Lindo día!... ¡rica, papa!... ¡rico té con leche!... ¿querés té con leche?...

El tigre, enojadísimo al reconocer en que a aquel loro pelado que él creía haber muerto, y que tenía otra vez lindísimas plumas, juró que esa vez no se le escaparía, y de sus ojos brotaron dos rayos de ira cuando respondió con su voz ronca:

— ¡Acer-cá-te más! ¡Soy sor-do!

El loro voló a otra rama más próxima, siempre charlando:

—¡Rico, pan con leche!... ESTA AL PIE DE ESTE ARBOL!...

Al oir estas últimas palabras, el tigre lanzó un rugido y se levantó de un salto.

— ¿Con quién estás hablando? — bramó.

¿A quién le has dicho que estoy al pie de este árbol?

—¡A nadie, a nadie! — gritó el loro. — Buen día, Pedrito!... ¡La pata, lorito!

Y seguía charlando y saltando de rama en rama, y acercándose. Pero él había dicho: Está al pie del árbol para avisarle al hombre, que se iba arrimando bien agachado y con la escopeta al hombro.

Y llegó un momento en que el loro no pudo acercarse más, porque sino caía en la boca del tigre, y entonces gritó:

—Rica, papa!... ATENCION!

— ¡Más cer-ca áún! — rugió el tigre, agachándose para saltar.

—Rico, té con leche!... CUIDADO, VA A SALTAR!

Y el tigre saltó, en efecto. Dió un enorme salto, que el loro evitó lanzándose al mismo tiempo como una flecha al aire. Pero también en ese mismo instante el hombre, que tenía el cañón de la escopeta recostado contra un tronco para hacer bien la puntería, apretó el gatillo, y nueve balines del tamaño de un garbanzo cada uno, entraron como un rayo en el corazón del tigre, que lanzando un bramido que hizo temblar el monte entero, cayó muerto.

Pero el loro, ¡qué gritos de alegría daba! Estaba loco de contento, porque se había vengado — ¡y bien vengado! — del feísimo animal que le había sacado las plumas.

El hombre estaba también muy contento, porque matar a un tigre es cosa difícil, y además tenía la piel para la estufa del comedor.

Cuando llegaron a la casa, todos supie ron por qué Pedrito había estado tanto tiempo oculto en el hueco del árbol, y todos lo felicitaron por la hazaña que había hecho.

Vivieron en adelante muy contentos. Pero el loro no se olvidaba de lo que le había hecho el tigre, y todas las tardes, cuando entraba en el comedor para tomar el té, se acercaba siempre a la piel del tigre, tendida delante de la estufa, y lo invitaba a tomar té con leche.

—Rica, papa!... — le decía. — ¿Querés té con leche?... ¡La papa para el tigre!...

Y todos se morían de risa. Y Pedrito también.

LA GUERRA DE LOS YACARÉS

En un río muy grande, en un país desierto donde nunca había estado un hombre, vivían muchos yacarés. Eran más de cien o más de mil. Comían pescados, bichos que iban a tomar agua al río, pero sobre todo pescados. Dormían la siesta en la arena de la orilla, y a veces jugaban sobre el agua cuando había noches de luna.

Todos vivíam muy tranquilos y contentos. Pero una tarde, mientras dormían la siesta, un yacaré se despertó de golpe y levantó la cabeza porque creía haber sentido ruido. Prestó oído, y lejos, muy lejos, oyó efectivamente un ruido sordo y profundo. Entonces llaió al yacaré que dormía a su lado.

—¡Despiértate!— le dijo.— Hay peligro.

—¡Qué cosa? — respondió el otro, alarmado.

—No sé — contestó el yacaré que se había despertado primero.— Siento un ruido desconocido.

El segundo yacaré oyó el ruido a su vez, y en un momento despertaron a los otros.

Todos se asustaron, y corrían de un lado para otro con la cola levantada.

Y no era para menos su inquietud, porque el ruido crecía, crecía. Pronto vieron como una nubecita de humo a lo lejos, y oyeron un ruido de chás-chás en el río, como si golpearan el agua muy lejos.

Los yacarés se miraban unos a otros: ¡qué podía ser aquello?

Pero un yacaré viejo y sabio, el más sahio y viejo de todos, un viejo yacaré a quien no quedaban sino dos dientes sanos en los costados de la boca, y que había he cho una vez un viaje hasta el mar, dijo de repente:

— ¡Yo sé lo que es! ¡Es una ballena! ¡Son grandes y echan agua blanca por la nariz! El agua cae para atrás.

Al oir esto, los yacarés chiquitos comenzaron a gritar como locos de miedo, zambullendo de cabeza. Y gritaban:

— ¡Es una ballena! Ahí viene la ballena! Pero el viejo yacaré sacudió de la cola al yacarecito que tenía más cerca.

— ¡No tengan miedo! — les gritó.— ¡Yo sé lo que es la ballena! ¡Ella tiene miedo de nosotros! ¡Siempre tiene miedo!

Con lo cual los yacarés chicos se tranquilizaron. Pero en seguida volvieron a asustarse, porque el humo gris se cambió de repente en humo negro, y todos sintieron bien fuerte ahora el chás-chás-chás en el agua. Los yacarés, espantados, se hundieron en el río, dejando solamente fuera los ojos y la punta de la nariz. Y así vieron pasar delante de ellos aquella cosa inmensa, llena de humo y golpeando el agua, que era un vapor de ruedas, que navegaba por primera vez por aquel río.

El vapor pasó, se alejó y desapareció.

Los yacarés entonces fueron saliendo del agua, muy enojados con el viejo yacaré, porque los había engañado diciéndoles que eso era una ballena.

— ¡Eso no es una ballena!— le gritaron en las orejas, porque era un poco sordo.— ¿Qué es eso que pasó?

El viejo yacaré les explicó entonces que era un vapor, lleno de fuego, y que los yacarés se iban a morir todos si el buque seguía pasando.

Pero los yacarés se echaron a reir, porque creyeran que el viejo se había vuelto loco. ¿Por qué se iban a morir ellos si el vapor seguía pasando? ¡Estaba bien loco, el pobre yacaré viejo!

Y como tenían hambre se pusieron a buscar pescados.

Pero no había ni un pescado. No encontraron un solo pescado. Todos se habían ido, asustados por el ruido del vapor. No había más pescados.

— ¿No les decía yo? — dijo entonces el viejo yacaré. — Ya no tenemos nada que comer. Todos los pescados se han ido. Esperemos hasta mañana. Puede ser que el vapor no vuelva más, y los pescados volverán cuando no tengan más miedo.

Pero al día siguiente sintieron de nuevo el ruido en el agua, y vieron pasar de nuevo al vapor, haciendo mucho ruido y largando tanto humo que oscurecía el cielo.

— Bueno;— dijeron entonces los yacarés—el buque pasó ayer, pasó hoy, y pasará mañana. Ya no habrá más pescados ni bichos que vengan a tomar agua, y nos moriremos de hambre. Hagamos entonces un dique.

— ¡Sí, un dique! ¡un dique! — gritaron todos, nadando a toda fuerza hacia la orilla. — ¡Hagamos un dique!

En seguida se pusieron a hacer el dique. Fueron todos al bosque y echaron abajo más de diez mil árboles, sobre todo lapachos y quebrachos, porque tienen la madera muy dura. Los cortaron con la especie de serrucho que los yacarés tienen encima de la cola; los empujaron hasta el agua, y los clavaron a todo lo ancho del río, a un metro uno de otro. Ningún buque podía pasar por allí, ni grande ni chico. Estaban seguros de que nadie vendría a espantar a los pescados. Y como estaban muy cansados, se acostaron a dormir en la playa.

Al otro día dormían todavía, cuando oyeron el chás-chás-chás del vapor. Todos oyeron, pero ninguno se levantó ni abrió los ojos siquiera. Qué les importaba el buque? Podía hacer todo el ruido que quisiera; por allí no iba a pasar.

En efecto, el vapor estaba lejos todavía cuando se detuvo. Los hombres que iban adentro miraron con anteojos aquella cosa atravesada en el río, y mandaron un bote a ver qué era aquello que les impedía pasar. Entonces los yacarés se levantaron y fueron al dique, y miraron por entre los palos, riéndose del chasco que se había llevado el vapor.

El bote se acercó, vió el formidable dique que habían levantado los yacarés y se volvió al vapor. Pero después volvió otra vez al dique, y los hombres del bote gritaron:

—¡Eh, yacarés!

—¡Qué hay! — respondieron los yacarés, sacando la cabeza por entre los troncos del dique.

—¡Nos está estorbando eso! — continuaron los hombres,

—¡Ya lo sabemos!

—¡No podemos pasar!

—¡Es lo que queremos!

—¡Saquen el dique!

—¡No lo sacamos!

Los hombres del bote hablaron un rato en voz baja entre ellos y gritaron después:

—¡Yacarés!

—¡Qué hay! — contestaron ellos.

—¿No lo sacan?

—¡No!

—¡Hasta mañana, entonces!

—¡Hasta cuando quieran!

Y el bote volvió al vapor, mientras los yacarés, locos de contento, daban tremendos colazos en el agua. Ningún vapor iba a pasar por allí, y siempre, siempre habría pescados.

Pero al día siguiente volvió el vapor, y cuando los yacarés miraron el buque, queduron mudos de asombro; ya no era el mismo buque. Era otro, un buque de color ratón, mucho más grande que el otro. ¿Qué nuevo vapor era ése? ¿Ese también quería pasar? No iba a pasar, no. ¡Ni ése, ni otro, ni ningún otro!

—¡No, no va a pasar! — gritaron los yacarés, lanzándose al dique, cada cual a su puesto entre los troncos.

El nuevo buque, como el otro, se detuvo lejos, y también como el otro bajó un bote que se acercó al dique.

Dentro venían un oficial y ocho marineros. El oficial gritó:

—¡Eh, yacarés!

—¿Qué hay! — respondieron éstos.

—¿No sacan el dique?

—No.

—¿No?

—¡No!

—Está bien — dijo el oficial. — Entonces lo vamos a echar a pique a cañonazos.

—¡Echen! — contestaron los yacarés.

Y el bote regresó al buque.

Ahora bien, ese buque de color ratón era un buque de guerra, un acorazado con terribles cañones. El viejo yacaré sabio que había ido una vez hasta el mar, se acordó de repente, y apenas tuvo tiempo de gritar a los otros yacarés:

—¡Escóndanse bajo el agua! ¡Ligero! ¡Es un buque de guerra! ¡Cuidado! ¡Escóndanse!

Los yacarés desaparecieron en un instante bajo el agua, y nadaron hacia la orilla donde quedaron hundidos, con la nariz y los ojos únicamente fuera del agua. En ese mismo momento, del buque de guerra salió una gran nube blanca de humo, sonó un terrible estampido, y una enorme bala de cañón cayó en pleno dique, justo en el medio. Dos o tres troncos volaron hechos. pedazos, y en seguida cayó otra bala, y otra, y otra más, y cada una hacía saltar por el aire en astillas un pedazo de dique, hasta que no quedó nada del dique. Ni un tronco, ni una astilla, ni una cáscara. Todo había sido deshecho a cañonazos por el acorazado. Y los yacarés hundidos en el agua con los ojos y la nariz solamente de fuera, vieron pasar al buque de guerra, silbando a toda fuerza.

Entonces los yacarés salieron del agua y dijeron:

—Hagamos otro dique mucho más grande que el otro.

Y en esa misma tarde y esa noche misma hicieron otro dique, con troncos inmensos. Después se acostaron a dormir, cansadísimos, y estaban durmiendo todavía al día siguiente, cuando el buque de guerra llegó otra vez, y el bote se acercó al dique.

—¡Eh, yacarés! — gritó el oficial.

—¡Qué hay! — respondieron los yacarés.

—¡Saquen ese otro dique!

—¡No lo sacamos!

—¡Lo vamos a deshacer a cañonazos como al otro!

—Deshagan... si pueden!

Y hablaban así con orgullo porque esta ban seguros de que su nuevo dique no podría ser deshecho ni por todos los cañones del mundo.

Pero un rato después el buque volvió a llenarse de humo, y con un horrible estampido la bala reventó en el medio del dique, porque esta vez habían tirado con granada. La granada reventó entre los troncos, e hizo saltar, despedazó, redujo a astillas las enormes vigas. La segunda reventó al lado de la primera, y otro pedazo de dique voló por el aire. Y así fueron deshaciendo el dique. Y no quedó nada del dique, nada, nada. El buque de guerra pasó entonces delante de los yacarés, y los hombres les hacían burla tapándose la boca.

—Bueno — dijeron entonces los yacarés, saliendo del agua.— Vamos a morir todos, porque el buque va a pasar siempre y los pescados no volverán.

Y estaban tristes, porque los yacarés chiquitos se quejaban de hambre.

El viejo yacaré dijo entonces:

—Todavía tenemos una esperanza de salvarnos. Vamos a ver al SURUBI. Yo hice el viaje con él cuando fuí hasta el mar, y tiene un torpedo. El vió un combate entre dos buques de guerra, y trajo hasta aquí un torpedo que no reventó. Vamos a pedírselo, y aunque está muy enojado con nosotros los yacarés, tiene buen corazón y no querrá que murainos todos.

El hecho es que antes, muchos años antes, los yacarés se habían comido a un sobrinito del Surubí, y éste no había querido tener más relaciones con los yacarés. Pero a pesar de todo fueron corriendo a ver al Surubí, que vivía en una gruta grandísima en la orilla del río Paraná, y que dormía siempre al lado de su torpedo. Hay surubíes que tienen hasta dos metros de largo, y el dueño del torpedo era uno de ésos.

—¡Eh, Surubí! — gritaron todos los yacarés desde la entrada de la gruta, sin atreverse a entrar, por aquel asunto del sobrinito.

— ¿Quién me llama? — contestó el Surubí.

—¡Somos nosotros, los yacarés!

—No tengo ni quiero tener relación con ustedes respondió el Surubí, de mal humor.

Entonces el viejo yacaré se adelantó un poco en la gruta y dijo:

—¡Soy yo, Surubí! ¡Soy tu amigo, el yacaré que hizo contigo el viaje hasta el mar!

Al oir esa voz conocida, el surubí salió de la gruta.

—¡Ah, no te había conocido! — le dijo cariñosamente su viejo amigo. — ¿Qué quieres?

—Venimos a pedirte el torpedo. Hay un buque de guerra que pasa por nuestro río y espanta a los pescados. Es un buque de guerra, un acorazado. Hicimos un dique, y lo echó a pique. Hicimos otro, y lo echó también a pique. Los pescados se han ido, y nos moriremos de hambre. Danos el torpedo, y lo echaremos a pique a él.

El Surubí, al oir esto, pensó un largo rato. Y después dijo:

—Está bien; les prestaré el torpedo, aunque me acuerdo siempre de lo que hicie ron con el hijo de mi hermano. ¿Quién sabe hacer reventar el torpedo? Ninguno sabía, y todos se callaron.

—Está bien — dijo el Surubí con orgulo — yo lo haré reventar. Yo sé hacer eso.

Organizaron entonces el viaje. Los yacarés se ataron todos unos con otros; de la cola del uno al cuello del otro; de la cola de éste, al cuello de aquél, formando así una larga cadena de yacarés que tenía más de una cuadra. El inmenso Surubí empujó al torpedo hacia la corriente, y se colocó bajo él, sosteiéndolo sobre el lomo para que flotara. Y como las hanas con que estaban atados los yacarés uno detrás del otro se habían concluído, el Surubí se prendió con los dientes de la cola del último yacaré, y así emprendieron la marcha. El surubí sostenía al torpedo, y los yacarés tiraban, corriendo por la costa. Subían, bajaban, saltaban por sobre las piedras, corriendo siempre y arrastrando al torpedo, que levantaba olas como un buque por la velocidad de la corrida. Pero a la mañana siguiente, bien temprano, llegaban al lu gar donde habían construído su último dique, y comenzaron en seguida otro, pero mucho más fuerte que los anteriores, porque por consejo del Surubí colocaron los troncos bien juntos uno al lado del otro. Era un dique realmente formidable.

Hacía apenas una hora que acababan de colocar el último tronco del dique, cuando el buque de guerra apareció otra vez, y el bote con el oficial y los ocho marineros se acercó de nuevo al dique. Los yacarés se treparon entonces por los troncos y asomaron la cabeza del otro lado.

—¡Eh, yacarés! — gritó el oficial.

—¡Qué hay! — respondieron los yacarés.

—¿Otra vez el dique?

—¡Sí, otra vez!

—¡Saquen ese dique! ¡Nunca!

—¿No lo sacan?

—¡No!

—Bueno; entonces oigan — dijo el oficial.

—Vamos a deshacer este dique, y para que no quieran hacer otro los vamos a deshacer después a ustedes, a cañonazos. No va a quedar ni uno solo vivo—ni grandes, ni chicos, ni gordos, ni flacos, ni jóvenes ni viejos — como ese viejísimo yacaré que veo allí, y que no tiene sino dos dientes en los costados de la boca.

El viejo y sabio yacaré, al ver que el oficial hablaba de él y se burlaba, le dijo:

—Es cierto que no me quedan sino pocos dientes, y algunos rotos. ¿Pero sabe usted qué van a comer mañana estos dientes? — añadió abriendo su inmensa boca.

—¿Qué van a comer, a ver? — respondieron los marineros.

—A ese oficialito — dijo el yacaré, y se bajó rápidamente de su tronco.

Entretanto, el Surubí había colocado su torpedo bien en medio del dique, ordenando a cuatro yacarés que lo agarraran con cuidado y lo hundieran en el agua hasta que él les avisara. Así lo hicieron. En seguida los demás yacarés se hundieron a su vez cerca de la orilla, dejando únicamente la nariz y los ojos fuera del agua. El Surubí se hundió al lado de su torpedo.

De repente el buque de guerra se llenó de humo, y lanzó el primer cañonazo contra el dique. La granada reventó justo en el centro del dique, e hizo volar en mil pedazos diez o doce troncos.

Pero el Surubí estaba alerta, y apenas quedó abierto el agujero en el dique, gritó a los yacarés que estaban bajo el agua sujetando el torpedo:

—¡Suelten el torpedo! ¡Ligero, suelten!

Los yacarés soltaron, y el torpedo vino a flor de agua.

En menos del tiempo que se necesita para contarlo, el Surubí colocó el torpedo bien en el centro del boquete abierto, apuntó con un solo ojo, y poniendo en movimiento el mecanismo del torpedo, lo lanzó contra el buque.

¡Ya era tiempo! En ese instante el acorazado lanzaba su segundo cañonazo, y la granada iba a reventar entre los palos, haciendo saltar en astillas otro pedazo de dique.

Pero el torpedo llegaba ya al buque, y los hombres que estaban en él, lo vieron; es decir, vieron el remolino que hace en el agua un torpedo. Dieron todos un gran grito de miedo y quisieron mover el acorazado para que el torpedo no lo tocara.

Pero era tarde; el torpedo legó, chocó con el inmenso buque bien en el centro, y reventó.

No es posible darse cuenta del terrible ruido con que reventó el torpedo. Reventó, y partió al buque en quince mil pedazos; lanzó por el aire, a cuadras y cuadras de distancia, chimeneas, máquinas, cañones, lanchas, todo.

Los yacarés dieron un gran grito de triunfo y corrieron como locos al dique. Desde allí vieron pasar, por el agujero abierto por la granada, a los hombres muertos, heridos y algunos vivos, que la corriente del río arrastraba.

Se treparon amontonados en los dos troncos que quedaban a ambos lados del boquete, y cuando los hombres pasaban por allí, se burlaban tapándose la boca con las patas.

No quisieron comer a ningún hombre, aunque bien lo merecían. Sólo cuando pasó uno que tenía galones de oro en el traje y que estaba vivo, el viejo yacaré se lanzó de un salto al agua, y ¡tac!, en dos golpes de boca se lo comió.

—¿Quién es ese? — preguntó un yacarecito ignorante.

—Es el oficial — le respondió el Surubí. — Mi viejo amigo le había prometido que lo iba a comer, y se lo ha comido.

Los yacarés sacaron el resto del dique, que para nada servía ya, puesto que ningún buque volvería a pasar por allí. El Surubí, que se había enamorado del cinturón y los cordones del oficial, pidió que se los regalaran, y tuvo que sacárselos de entre los dientes al viejo yacaré, pues habían quedado enredados allí. El Surubí se puso el cinturón, abrochándolo por bajo de las aletas, y del extremo de sus grandes bigotes prendió los cordones de la espada. Como la piel del Surubí es muy bonita, y por las manchas oscuras que tiene se parece a la de una víbora, el Surubí nadó una hora pasando y repasando ante los yacarés, que lo admiraban con la boca abierta.

Los yacarés lo acompañaron luego hasta su gruta, y le dieron las gracias infinidad de veces. Volvieron después a su paraje. Los pescados volvieron también, los yacarés vivieron y viven todavía muy felices, porque se han acostumbrado al fin a ver pasar vapores y buques que llevan naranjas.

Pero no quieren saber nada de buques de guerra.

LA GAMA CIEGA

Había una vez una venado, —una gama— que tuvo dos hijos melizos, cosa rara entre los venados. Un gato montés se comió a uno de ellos, y quedó sólo la hembra. Las otras gamas, que la querían mucho, le hacían siempre cosquillas en los costados.

Su madre le hacía repetir todas las mañanas, al rayar el día, la oración de los venados. Y dice así:

I

Hay que oler bien primero las hojas antes de comerlas, porque algunas son venenosas.

II

Hay que mirar bien el río y quedarse quieto antes de bajar a beber, para estar seguro de que no hay yacarés.

III

Cada media hora hay que levantar bien alto la cabeza y oler el viento, para sentir el olor del tigre.

IV

Cuando se come pasto del suelo, hay que mirar siempre antes los yuyos para ver si hay víboras.

Este es el padrenuestro de los venados chicos. Cuando la gamita lo hubo aprendido bien, su madre la dejó andar sola.

Una tarde, sin embargo, mientras la gamita recorría el monte comiendo las hojitas tiernas, vió de pronto ante ella, en el hueco de un árbol que estaba podrido, vió muchas bolitas juntas que colgaban. Tenían un color oscuro, como el de las pizarras.

¿Qué sería? Ella tenía también un poco de miedo; pero como era muy traviesa, dió un cabezazo a aquellas cosas, y disparó.

Vió entonces que las bolitas se habían rajado, y que caían gotas. Habían salido también muchas mosquitas rubias de cintura muy fina, que caminaban apuradas por encima.

La gama se acercó, y las mosquitas no la picaron. Despacito, entonces, muy despacito, probó una gota con la punta de la lengua, y se relamió con gran placer: aquellas gotas eran miel, y miel riquísima, porque las bolas de color pizarra eran una colmena de abejitas que no picaban porque no tenían aguijón. Hay abejas así.

En dos minutos la gamita se tomó toda la miel, y loca de contento fué a contarle a su mamá. Pero la mamá la reprendió seriamente.

—Ten mucho cuidado, mi hija— le dijo —con los nidos de abejas. La miel es una cosa muy rica, pero es muy peligroso ir a sacarla. Nunca te metas con los nidos que veas.

La gamita grito contenta:

—Pero no pican, mamá! Los tábanos y las uras sí pican; las abejas, no.

—Estás equivocada, mi hija,— continuó la madre. —Hoy has tenido suerte, nada más. Hay abejas y avispas muy malas. Cuidado, mi hija, porque me vas a dar un gran disgusto.

—Sí, mamá! ¡sí, mamá!— respondió la gamita. Pero lo primero que hizo a la mañana siguiente, fué seguir los senderos que habían abierto los hombres en el monte, para ver con más facilidad los nidos de abejas.

Hasta que al fin halló uno. Esta vez el nido tenía abejas oscuras, con una fajita amarilla en la cintura, que caminaban por encima del nido. El nido también era distinto; pero la gamita pensó que puesto que estas abejas eran más grandes, la miel debía de ser más rica.

Se acordó asimismo de la recomendación de su mamá; mas creyó que su mamá exageraba, como exageran siempre las madres de las gamitas. Entonces le dió un gran cabezazo al nido.

¡Ojala nunca lo hubiera hecho! Salieron en seguida cientos de avispas, miles de avispas que la picaron en todo el cuerpo, le llenaron todo el cuerpo de picaduras, en la cabeza, en la barriga, en la cola; y lo que es mucho peor, en los mismos ojos. La picaron más de diez en los ojos.

La gamita, loca de dolor, corrió y corrió gritando, hasta que de repente tuvo que pararse: tuvo que pararse porque no veía más; estaba ciega, ciega del todo.

Los ojos se le habían hinchado enormemente, y no veía más. Se quedó quieta entonces, temblando de dolor y miedo, y sólo podía llorar desesperadamente:

—Mamá!... mamá!...

Su madre, que había salido a buscarla porque tardaba mucho, la halló al fin, y se desesperó también con su gamita que estaba ciega. La llevó paso a paso hasta su cubil, con la cabeza de su hija recostada en su pescuezo, y los bichos del monte que encontraban en el camino, se acercaban todas a mirar los ojos de la infeliz gamita.

La madre no sabía qué hacer. ¿Qué remedios podía hacerle ella? Ella sabía bien que en el pueblo que estaba del otro lado del monte vivía un hombre que tenía remedios. El hombre era cazador, y cazaba también venados; pero era un hombre bueno.

La madre tenía miedo, sin, embargo, de llevar su hija a un hombre que cazaba gamas. Como estaba desesperada, se decidió a hacerlo. Pero antes quiso ir a pedir una carta de recomendación al OSO HORMIGUERO, que era gran amigo del hombre.

Salió, pues, después de dejar a la gamita bien oculta, y atravesó corriendo el monte, donde un tigre casi la alcanza. Cuando lle gó a la guarida de su amigo, no podía dar un paso más de cansancio.

Este amigo era, como se ha dicho, un oso hormiguero; pero era de una especie pequeña cuyos individuos tienen un color amarillo, y por encima del color amarillo una especie de camiseta negra sujeta por dos cintas que pasan por encima de los hombros. Tienen también la cola prehensil, porque viven casi siempre en los árboles, y se cuelgan de la cola.

¿De dónde provenía la amistad estrecha entre el oso hormiguero y el cazador? Nadie lo sabía en el monte; pero alguna vez ha de llegar el motivo a nuestros oídos.

La pobre madre, pues, llegó hasta el cubil del oso hormiguero.

—Tan! tan! tan! llamó jadeante.

—¿Quién es?— respondió el oso hormiguero.

—Soy yo, la gama!

—Ah, bueno! Qué quiere la gama?

—Vengo a pedirle una tarjeta de recomendación para el cazador. La gamita, mi hija, está ciega.

—Ah, la gamita?— respondió el oso hormiguero. —Es una buena persona. Si es por ella, sí le doy lo que quiere. Pero no necesita nada escrito... Muéstrele esto, y la atenderá.

Y con el extremo de la cola, el oso hormiguero le extendió a la gama una cabeza seca de víbora, completamente seca, que tenía aún los colmillos venenosos.

—Muéstrele esto— dijo aún el comedor de hormigas. —No se precisa más.

—Gracias, oso hormiguero!— respondió contenta la gama. —Usted también es una buena persona.

Y salió corriendo, porque era muy tarde y pronto iba a amanecer.

Al pasar por su cubil recogió a su hija, que se quejaba siempre, y juntas llegaron por fin al pueblo, donde tuvieron que caminar muy despacito y arrimadas a las paredes, para que los perros no las sintieran.

Ya estaban ante la puerta del cazador.

—Tan! tan! ta!— golpearon.

—¿Qué hay?— respondió una voz de hombre, desde adentro.

—Somos las gamas!... TENEMOS LA CABEZA DE VIBORA!

La madre se apuró a decir esto, para que el hombre supiera bien que ellas eran amigas del oso hormiguero.

—Ah, ah!— dijo el hombre, abriendo la puerta. —¿Qué pasa?

—Venimos para que cure a mi hija, la gamita, que está ciega.

Y contó al cazador toda la historia de las abejas.

—Hum!... Vamos a ver qué tiene esta señorita— dijo el cazador. Y volviendo a entrar en la casa, salió de nuevo con una sillita alta, e hizo sentar en ella a la gamita, para poderle ver bien los ojos sin agacharse mucho. Le examinó así los ojos bien de cerca con un vidrio redondo muy grande, mientras la mamá alumbraba con el farol de viento colgado de su cuello.

—Esto no es gran cosa— dijo por fin el cazador, ayudando a bajar a la gamita. —Pero hay que tener mucha paciencia. Póngale esta pomada en los ojos todas las no ches, y téngala 20 días en la oscuridad. Después póngale estos lentes amarillos, y se curará.

—Muchas gracias, cazador! respondió la madre, muy contenta y agradecida.

—¿Cuánto le debo?

—No es nada,— respondió sonriendo el cazador. —Pero tenga mucho cuidado con los perros, porque en la otra cuadra vive precisamente un hombre que tiene perros para seguir el rastro de los venados.

Las gamas tuvieron gran miedo; apenas pisaban, y se detenían a cada momento. Y con todo, los perros las olfatearon y las corrieron media legua dentro del monte. Corrían por una picada muy ancha, y delante la gamita iba balando.

Tal como dijo el cazador, se efectuó la curación. Pero sólo la gama supo cuánto le costó tener encerrada a la gamita en el hueco de un gran árbol, durante veinte días interminables. Adentro no se veía nada. Por fin una mañana la madre apartó con la cabeza el gran montón de ramas que había arrimado al hueco del árbol para que no entrara luz, y la gamita, con sus lentes amarillos, salió corriendo y gritando:

—Veo, mamá! Ya veo todo!

Y la gama, recostando la cabeza en una rama, lloraba también de alegría al ver curada a su gamita.

Y se curó del todo. Pero aunque curada, y sana y contenta, la gamita tenía un secreto que la entristecía. Y el secreto era éste: ella quería a toda costa pagarle al hombre que tan bueno había sido con ella, y no sabía cómo.

Hasta que un día creyó haber encontrado el medio. Se puso a recorrer la orilla de las lagunas y bañados, buscando plumas de garzas para llevarle al cazador. El cazador, por su parte, se acordaba a veces de aquella gamita ciega que él había curado.

Y una noche de lluvia estaba el hombre leyendo en su cuarto, muy contento porque acababa de componer el techo de paja, que ahora no se llovía más; estaba leyendo ouando oyó que llamaban. Abrió la puerta, y vió a la gamita que le traía un atadi to, un plumerito todo mojado de plumas de garza.

El cazador se puso a reír, y la gamita, avergonzada porque creía que el cazador se reía de su pobre regalo, se fué muy triste. Buscó entonces plumas muy grandes, bien secas y limpias, y una semana después volvió con ellas; y esta vez el hombre, que se había reído la vez anterior de cariño, no se rió esta vez porque la gamita no comprendía su risa. Pero en cambio le regaló un tubo de tacuara lleno de miel, que la gamita tomó loca de contento.

Desde entonces la gamita y el cazador fueron grandes amigos. Ella se empeñaba siempre en llevarle plumas de garza que valen mucho dinero, y se quedaba las horas charlando con el hombre. El ponía siempre en la mesa un jarro enlozado lleno de miel, y arrimaba la sillita alta para su amiga. A veces le daba también cigarros, que las gamas comen con gran gusto, y no les hace mal. Pasaban así el tiempo, mirando la llama, porque el hombre tenía una estufa de leña, mientras afuera el viento y la lluvia sacudían el alero de paja del rancho.

Por temor a los perros, la gamita no iba sino en las noches de tormenta. Y cuando caía la tarde y empezaba a llover, el cazador colocaba en la mesa el jarrito con miel y la servilleta, mientras él tomaba café y leía, esperando en la puerta el TAN-TAN bien conocido de su amiga la gamita.

HISTORIA DE DOS CACHORROS DE COATÍ Y DE DOS CACHORROS DE HOMBRE

Había una vez una coatí que tenía tres hijos. Vivían en el monte comiendo frutas, raíces y huevos de pajaritos. Cuando estaban arriba de los árboles y sentían un gran ruido, se tiraban al suelo de cabeza y salían corriendo con la cola levantada.

Una vez que los coaticitos fueron un poco grandes, su madre los reunió un día arriba de un naranjo y les habló así:

—Coaticitos: ustedes son bastante grandes para buscarse la comida solos. Deben aprenderlo, porque cuando sean viejos an darán siempre solos, como todos los coatís.

El mayor de ustedes, que es muy amigo de cazar cascarudos, puede encontrarlos entre los palos podridos, porque allí hay muchos cascarudos y cucarachas. El segundo, que es gran comedor de frutas, puede encontrarlas en este naranjal; hasta diciembre habrá naranjas. El tercero, que no quiere comer sino huevos de pájaros, puede ir a todas partes, porque en todas partes hay nidos de pájaros. Pero que no vaya nunca a buscar nidos al campo, porque es peligroso.

Coaticitos: hay una sola cosa a la cual deben tener un gran miedo. Son los perros. Yo peleé una vez con ellos, y sé lo que les digo; por eso tengo un diente roto. Detrás de los perros vienen siempre los hombres con un gran ruido, que mata. Cuando oigan cerca este ruido, tírense de cabeza al suelo, por alto que sea el árbol. Si no lo hacen así, los matarán con seguridad de un tiro.

Así habló la madre. Todos se bajaron entonces y se separaron, caminando de derecha a izquierda y de izquierda a derecha, como si hubieran perdido algo, porque así caminan los coatís.

El mayor, que quería comer cascarudos, buscó entre los palos podridos y las hojas de los yuyos, y encontró tantos, que comió hasta quedarse dormido. El segundo, que prefería las frutas a cualquier cosa, comió cuantas naranjas quiso, porque aquel naranjal estaba dentro del monte, como pasa en el Paraguay y en Misiones, y ningún hombre vivo a incomodarlo. El tercero, que era loco por los huevos de pájaros, tuvo que andar todo el día para encontrar únicamente dos nidos: uno de tucán, que tenía tres huevos y uno de tórtola, que tenía sólo dos. Total, cinco huevos chiquitos, que era muy poca comida; de modo que al caer la tarde el coaticito tenía tanta hambre como de mañana, y se sentó muy triste a la orilla del monte. Desde allí veía el campo, y pensó en la recomendación de su madre.

—¿Por qué no querrá mamá— se dijo —que vaya a buscar nidos en el campo?

Estaba pensando así, cuando oyó, muy lejos, el canto de un pájaro.

—¡Qué canto tan fuerte!— dijo admirado. —¡Qué huevos tan grandes debe de tener ese pájaro!

El canto se repitió, y entonces el coatí se puso a correr por entre el monte, cortando camino, porque el canto había sonado muy a su derecha. El sol caía ya, pero el coatí volaba con la cola levantada. Llegó a la orilla del monte, por fin, y miró al campo. Lejos vió una casa de hombres, y vió a un hombre con botas que llevaba un caballo de la soga. Vió también un pájaro muy grande que cantaba, y entonces el coaticito se golpeó la frente y dijo:

—¡Qué zonzo soy! Ahora ya sé qué pájaro es ése. Es un gallo: mamá me lo mostró un día, de arriba de un árbol. Los gallos tienen un canto lindísimo y tienen muchas gallinas que ponen huevos. ¡Si yo pudiera comer huevos de gallina!...

Es sabido que nada gusta tanto a los bichos chicos del monte como los huevos de gallina. Durante un rato el coaticito se acordó de la recomendación de su madre. Pero el deseo pudo más, y se sentó a la ori lla del monte, esperando que cerrara bien la noche para ir al gallinero.

La noche cerró por fin, y entonces, en puntas de pie y paso a paso, se encaminó a la casa. Llegó allá y escuchó atentamente: no se sentía el menor ruido. El coaticito, loco de alegría porque iba a comer cien, mil, dos mil huevos de gallina, entró en el gallinero, y lo primero que vió bien en la entrada, fué un huevo de gallina, un espléndido huevo que estaba solo en el suelo. Pensó un instante en dejarlo para el final, como postre, porque era un huevo muy grande; pero la boca se le hizo agua, y clavó los dientes en el huevo.

Apenas lo mordió, ¡TRAC!, un terrible golpe en la cara y un inmenso dolor en el hocico.

—¡Mamá, mamá! - gritó, loco de dolor, saltando a todos lados. Pero estaba sujeto, y en ese nomento oyó el ronco ladrido de un perro.

……………………… …

Mientras el coatí esperaba a la orilla del monte que cerrara bien la noche para ir al galinero, el hombre de la casa jugaba sobre la gramilla con sus hijos, dos criaturas rubias de cinco y seis años, que corrían riendo, se caían, se levantaban riendo otra vez, y volvían a caerse. El padre se caía también, con gran alegría de los chicos. Dejaron por fin de jugar porque ya era de noche, y el hombre dijo entonces:

—Voy a poner la trampa para cazar a la comadreja que viene a matar a los pollos y robar los huevos.

Y fué y armó la trampa. Después comieron y se acostaron. Pero las criaturas no tenían sueño, y saltaban de la cama del uno a la del otro y se enredaban en el camisón. El padre, que leía en el comedor, los dejaba hacer. Pero los chicos de repente se detuvieron en sus saltos y gritaron:

—¡Papá! ¡Ha caído la comadreja en la trampa! ¡Tuké está ladrando! ¡Nosotros también queremos ir, papá!

El padre consintió, pero no sin que las criaturas se pusieran las sandalias, pues nunca los dejaba andar descalzos de noche, por temor a las víboras.

Fueron. ¿Qué vieron allí? Vieron a su padre que se agachaba, teniendo al perro con una mano, mientras con la otra levantaba de la cola a un coatí, un coaticito chico aún, que gritaba con un chillido rapidísimo y estridente, como un grillo.

—¡Papá, no lo mates!— dijeron las criaturas. —¡Es muy chiquito! ¡Dánoslo para nosotros!

—¡Bueno, se lo voy a dar— respondió el padre. —Pero cuídenlo bien, y sobre todo no se olviden de que los coatís toman agua como ustedes.

Esto lo decía porque los chicos habían tenido un vez un gatito montés al cual a cada rato le llevaban carne, que sacaban de la fiambrera; pero nunca le dieron agua, y se murió.

En consecuencia, pusieron al coatí en la misma jaula del gato montés, que estaba cerca del gallinero, y se acostaron todos otra vez.

Y cuando era más de media noche y había un gran silencio, el coaticito, que sufría mucho por los dientes de la trampa, vió, a la luz de la luna, tres sombras que se acercaban con gran sigilo. El corazón le dió un vuelco al pobre coaticito al reconocer a su madre y sus dos hermanos que lo estaban buscando.

—¡Mamá, mamá!— murmuró el prisionero en voz muy baja para no hacer ruido.

—¡Estoy aquí! ¡Sáquenme de aquí! ¡No quiero quedarme, má... má!...— Y lloraba desconsolado.

Pero a pesar de todo estaban contentos porque se habían encontrado, y se hacían mil caricias con el hocico.

Se trató en seguida de hacer salir al prisionero. Probaron primero cortar el alambre tejido, y los cuatro se pusieron a trabajar con los dientes; más no conseguían nada. Entonces a la madre se le ocurrió de repente una idea, y dijo:

—¡Vamos a buscar las herramientas del hombre! Los hombres tienen herramientas para cortar fierro. Se llaman limas. Tienen tres lados, como las víboras de cascabel. Se empuja y se retira. ¡Vamos a buscarla!

Fueron al taller del hombre y volvieron con la lima. Creyendo que uno solo no tendría fuerzas bastantes, sujetaron la lima entre los tres y empezaron el trabajo. Y se entusiasmaron tanto, que al rato la jaula entera temblaba con las sacudidas y hacía un terrible ruido. Tal ruido hacía, que el perro se despertó, lanzando un ronco ladrido. Mas los coatís no esperaron a que el perro les pidiera cuenta de ese escándalo, y dispararon al monte, dejando la lima tirada.

Al día siguiente los chicos fueron temprano a ver a su nuevo huésped, que estaba muy triste.

—¿Qué nombre le pondremos?— preguntó la nena a su hermano.

—¡Ya sé!— respondió el varoncito. —¡Le vamos a poner Diecisiete!

¿Por qué Diecisiete? Nunca hubo bicho del monte con nombre más raro. Pero el varoncito está aprendiendo a contar, y tal vez le había llamado la atención aquel número.

El caso es que se llamó "Diez y siete".

Le dieron pan, uvas, chocolate, carne, langostas, huevos, riquísimos huevos de gallina. Lograron que en un sólo día se dejara rascar la cabeza; y tan grande es la sinceridad del cariño de las criaturas, que al llegar la noche, el coatí estaba casi resignado con su cautiverio. Pensaba a cada momento en las cosas ricas que había para comer allí, y pensaba en aquellos rubios cachorritos de hombre, que tan alegres y buenos eran.

Durante dos noches seguidas el perro durmió tan cerca de la jaula, que la familia del prisionero no se atrevió a acercarse, con gran sentimiento. Y cuando a la tercera noche llegaron a buscar de nuevo la lima para dar libertad al coaticito, éste les dijo:

—Mamá: yo no quiero irme más de aquí. Me dan muchos huevos y son muy buenos conmigo. Hoy me dijeron que si me portaba bien me iban a dejar suelto muy pronto. Son como nosotros. Son cachorritos también, y jugamos juntos.

Los coatís salvajes quedaron muy tristes, pero se resignaron, prometiendo al coaticito venir todas las noches a visitarlo.

Efectivamente, todas las noches, lloviera o no, su madre y sus hermanos iban a pasar un rato con él. El coaticito les daba pan por entre el tejido de alambre, y los coatís salvajes se sentaban a comer frente a la jaula.

Al cabo de quince días el coaticito andaba suelto, y él mismo se iba de noche a su jaula. Salvo algunos tirones de orejas que se llevaba por andar muy cerca del gallinero, todo marchaba muy bien. El y las criaturas se querían mucho, y los mismos coatís salvajes, al ver lo buenos que eran aquellos cachorritos de hombre, habían concluído por tomar cariño a las dos criaturas.

Hasta que una noche muy oscura, en que hacía mucho calor y tronaba, los coatís salvajes llamaron al coaticito y nadie les respondió. Se acercaron muy inquietos y vieron entonces, en el momento en que casi la pisaban, una enorme víbora que estaba enroscada a la entrada de la jaula. Los coatís comprendieron en seguida que el coaticito había sido mordido al entrar, y no había respondido a su llamado porque acaso estaba ya muerto. Pero lo iban a vengar bien. En un segundo, entre los tres, enloquecieron a la serpiente de cascabel, saltando de aquí para allá, y en otro segundo cayeron sobre ella, deshaciéndole la cabeza a mordiscones.

Corrieron entonces adentro, y allí estaba en efecto el coaticito, tendido, hinchado, con las patas temblando y muriéndose. En balde los coatís salvajes lo movieron; lo lamieron en balde por todo el cuerpo durante un cuarto de hora. El coaticito abrió por fin la boca y dejo de respirar, porque estaba muerto.

Los coatís son casi refractarios, como se dice, al veneno de las víboras. No les hace casi nada el veneno, y hay otros animales, como la mangusta, que resisten muy bien el veneno de las víboras. Con toda seguridad el coaticito había sido mordido en una arteria o una vena, porque entonces la sangre se envenena en seguida, y el animal muere. Esto le había pasado al coaticito.

Al verlo así, su madre y sus hermanos lloraron un largo rato. Después, como nada más tenían que hacer allí, salieron de la jaula, se dieron vuelta para mirar por última vez la casa donde tan feliz había sido el coaticito, y se fueron otra vez al monte.

Pero los tres coatís, sin embargo, iban muy preocupados, y su preocupación era ésta: ¿qué iban a decir los chicos cuando, al día siguiente, vieran muerto a su querido coaticito? Los chicos lo querían muchísimo, y ellos, los coatís, querían también a los cachorritos rubios. Así es que los tres coatís tenían el mismo pensamiento, y era evitarles ese gran dolor a los chicos.

Hablaron un largo rato, y al fin decidieron lo siguiente: el segundo de los coatís, que se parecía muchísimo al menor, en cuerpo y modo de ser, iba a quedarse en la jaula, en vez del difunto. Como estaban enterados de muchos secretos de la casa, por los cuentos del coaticito, los chicos no conocérían nada; extrañarían un poco algunas cosas, pero nada más.

Y así pasó, en efecto. Volvieron a la casa, y un nuevo coaticito reemplazó al primero, mientras la madre y el otro hermano se llevaban sujetos de los dientes el cadáver del menor. Lo llevaron despacio al monte, y la cabeza colgaba, balanceándose, y la cola iba arrastrando por el suelo.

Al día siguiente los chicos extrañaron, efectivamente algunas costumbres raras del coaticito. Pero como éste era tan bueno y cariñoso como el otro, las criaturas no tuvieron la menor sospecha. Formaron la misma familia de cachorritos de antes, y, como antes, los coatís salvajes venían noche a noche a visitar al coaticito civilizado, y se sentaban a su lado a comer pedacitos de huevos duros que él les guardaba, mientras ellos le contaban la vida de la selva.

EL PASO DEL YABEBIRÍ

En el río Yabebirí, que está en Misiones, hay muchísimas rayas, porque "Yabebirí" quiere decir precisamente "Río - de - las - rayas". Hay tantas, que a veces es peligroso meter un solo pie en el agua. Yo conocí un hombre a quien lo picó una raya en el talón, y que tuvo que caminar rengueando media legua para llegar a su casa; el hombre iba llorando y cayéndose de dolor. Es uno de los dolores más fuertes que se puede sentir.

Como en el Yabebirí hay también muchos otros pescados, algunos hombres van a cazarlos con bombas de dinamita. Tiran la bomba al río, y la bomba revienta, matando millones de pescados. Todos los pescados que están cerca mueren, aunque sean grandes como una casa. Y mueren también todos los chiquitos, que no sirven para nada.

Ahora bien; una vez un hombre fué a vivir allá, y no quiso que tiraran bombas de dinamita, porque tenía lástima de los pescaditos. El no se oponía a que pescaran en el río para comer; pero no quería que mataran inútilmente a millones de pescaditos. Los hombres que tiraban bombas se enojaron al principio; pero como el hombre tenía un carácter serio, aunque era muy bueno, los otros se fueron a cazar a otra parte, y todos los pescados quedaron muy contentos. Tan contentos y agradecidos estaban a su amigo que había salvado a los pescaditos, que lo conocían apenas se acercaba a la orilla. Y cuando él andaba por la costa fumando, las rayas lo seguían arrastrándose por el barro, muy contentas de acompañar a su amigo. El no sabía nada, y vivía feliz en aquel lugar.

Y sucedió que una vez, una tarde, un zo rro llegó corriendo hasta el Yabebirí, y metió las patas en el agua, gritando:

—Eh, rayas! ¡Ligero! ¡Ahí viene el amigo de ustedes, herido!

Las rayas, que lo oyeron, corrieron ansiosas a la orilla. Y le preguntaron al zorro: —¿Qué pasa? ¿Dónde está el hombre?

—¡Ahí viene!— gritó el zorro de nuevo.

—¡Ha peleado con un tigre! ¡El tigre viene corriendo! ¡Seguramente va a cruzar a la isla! ¡Dénle paso, porque es un hombre bueno!

—¡Ya lo creo! ¡Ya lo creo que le vamos a dar paso!— contestaron las rayas. —¡Pero lo que es el tigre, ese no va a pasar!

—¡Cuidado con él!— gritó aún el zorro. —No se olviden de que es el tigre!

Y pegando un brinco, el zorro entró de nuevo en el monte.

Apenas acababa de hacer esto, cuando el hombre apartó las ramas y apareció, todo ensangrentado y la camisa rota. La sangre le caía por la cara y el pecho hasta el pantalón. Y desde las arrugas del pantalón, la sangre caía a la arena. Avanzó tambaleando hacia la orilla, porque estaba muy herido, y entró en el río. Pero apenas puso un pie en el agua, las rayas que estaban amontonadas en la orilla se apartaron de su paso, y el hombre llegó con el agua al pecho hasta la isla, sin que una raya lo picara. Y conforme llegó, cayó desmayado en la misma arena, por la gran cantidad de sangre que había perdido.

Las rayas no habían aún tenido tiempo de compadecer del todo a su amigo moribundo, cuando un terrible rugido les hizo dar un brinco en el agua.

—¡El tigre! ¡el tigre!— gritaron todas, lanzándose como una flecha a la orilla.

En efecto, el tigre que había peleado con el hombre y que lo venía persiguiendo, había llegado a la costa del Yabebirí. El animal estaba también muy herido, y la sangre le corría por todo el cuerpo. Vió al hombre caído como muerto en la isla, y lanzando un rugido de rabia, se echó al agua para acabar de matarlo.

Pero apenas hubo metido una pata en el agua, sintió como si le hubieran clavado ocho o diez terribles clavos en las patas, y dió un salto atrás: eran las rayas, que defendían el paso del río, y le habían clavado con toda su fuerza el aguijón de la cola.

El tigre quedó roncando de dolor, con la pata en el aire; y al ver toda el agua de la orilla turbia como si removieran el barro del fondo, comprendió que eran las rayas que no lo querían dejar pasar. Y entonces gritó enfurecido:

—¡Ah, ya sé lo que es! ¡Son ustedes, malditas rayas! ¡Salgan del camino!

—¡No salimos!— respondieron las rayas.

—¡Salgan!

—¡No salimos! ¡El es un hombre bueno! ¡No hay derecho para matarlo!

—¡El me ha herido a mí!

—¡Los dos se han herido! ¡Esos son asuntos de ustedes en el monte! ¡Aquí está bajo nuestra protección!... ¡No se pasa!

—¡Paso! rugió por última vez el tigre.

—¡NI NUNCA!— respondieron las rayas.

(Ellas dijeron: "ni nunca", porque así dicen los que hablan guaraní, como en Misiones).

—¡Vamos a ver!— bramó aún el tigre.

Y retrocedió para tomar impulso y dar un enorme salto.

El tigre sabía que las rayas están casi siempre en la orilla; y pensaba que si lograba dar un salto muy grande acaso no hallara más rayas en el medio del río, y podría así comer al hombre moribundo.

Pero las rayas lo habían adivinado, y corrieron todas al medio del río, pasándose la voz:

—¡Fuera de la orilla!— gritaban bajo el agua. —¡Adentro! ¡A la canal! ¡a la canal!

Y en un segundo el ejército de rayas se precipitó río adentro, a defender el paso, a tiempo que el tigre daba su enorme salto y caía en medio del agua. Cayó loco de alegría, porque en el primer momento no sintió ninguna picadura, y creyó que las rayas habían quedado todas en la orilla, engañadas...

Pero apenas dió un paso, una verdadera lluvia de aguijonazos, como puñaladas de dolor, lo detuvieron en seco: eran otra vez las rayas, que le acribillaban las patas a picaduras.

El tigre quiso continuar, sin embargo; pero el dolor era tan atroz, que lanzó un alarido y retrocedió corriendo como loco a la orilla. Y se echó en la arena de costado, porque no podía más de sufrimiento; y la barriga subía y bajaba, como si estuviera cansadísimo.

Lo que pasaba es que el tigre estaba envenenado con el veneno de las rayas.

Pero aunque habían vencido al tigre, las rayas no estaban trauquilas porque tenían miedo de que viniera la tigra, y otros tigres, y otros muchos más... Y ellas no podrían defender más el paso.

En efecto, el monte bramó de nuevo, y apareció la tigra que se puso loca de furor al ver al tigre tirado de costado en la arena. Ella vió también el agua turbia por el movimiento de las rayas, y se acerco al río. Y tocando casi el agua con la boca, gritó:

—¡Rayas! ¡Quiero paso!

—¡No hay paso!— respondieron las rayas.

—¡No va a quedar una sola raya con cola, si no dan paso! rugió la tigra.

—¡Aunque quedemos sin cola, no se pasa!— respondieron ellas.

—¡Por última vez, paso!

—¡NI NUNCA!— gritaron las rayas.

La tigra, enfurecida, había metido sin querer una pata en el agua: y una raya, acercándose despacito, acababa de clavarle todo el aguijón entre los dedos. Al bramido de dolor del animal, las rayas respondieron, sonriéndose: —¡Parece que todavía tenemos cola!...

Pero la tigra había tenido una idea, y con esa idea entre las cejas, se alejaba de allí, costeando el río aguas arriba, y sin decir una palabra.

Mas las rayas comprendieron también esta vez cuál era el plan de su enemigo. El plan de su enemigo era éste: pasar el río por otra parte, donde las rayas no sabían que había que defender el paso. Y una in mensa ansiedad se apoderó entonces de las rayas.

—¡Va a pasar el río más arriba!— gritaron. —¡No queremos que mate al hombre! ¡Tenemos que defender a nuestro amigo!

Y se revolvían desesperadas entre el barro hasta enturbiar el río.

—¡Pero qué hacemos!— decían. Nosotras no sabemos nadar ligero... La tigra va a pasar antes que las rayas de allá sepan que hay que defender el paso a toda costa!

Y no sabía qué hacer. Hasta que una rayita muy inteligente dijo de pronto:

—Ya está! ¡Qué vayan los dorados! ¡Los dorados son amigos nuestros! ¡Ellos nadan más ligero que nadie!

—¡Eso es!— gritaron todas. —¡Qué vayan los dorados!

Y en un instante la voz pasó y en otro instante se vieron ocho o diez filas de dorados, un verdadero ejército de dorados que nadaban a toda velocidad aguas arriba, y que iban dejando surcos en el agua, como los torpedos.

A pesar de todo, apenas tuvieron tiempo de dar la orden de cerrar el paso a los tigres; la tigra había entrado ya en el agua, ya había nadado, y estaba ya por llegar a la isla.

Pero las rayas habían corrido también a la otra orilla, y en cuanto la tigra hizo pie, las rayas se abalanzaron contra sus patas, deshaciéndoselas a aguijonazos. El animal, enfurecido y loco de dolor, bramaba, saltaba en el agua, hacía volar nubes de agua a manotones. Pero las rayas continuaban precipitándose contra sus patas, cerrándole el paso de tal modo, que la tigra dió vuelta, nadó de nuevo y fué a echarse a su vez a la orilla, con las cuatro patas monstruosamente hinchadas; por allí tampoco se podía ir a comer al hombre.

Mas las rayas estaban también muy cansadas. Y lo que es peor, el tigre y la tigra habían acabado por levantarse y entraban en el monte.

¿Qué iban a hacer? Esto tenía muy inquietas a las rayas, y tuvieron una larga conferencia. Al fin dijeron:

—¡Ya sabemos lo que es! Van a ir a bus car a los otros tigres y van a venir todos. Van a venir todos los tigres, y van a pasar!

—¡NI NUNCA!— gritaron las rayas más jóvenes y que no tenían tanta experiencia.

—¡Sí, pasarán!— respondieron tristemente las más viejas. —Si son muchos, acabarán por pasar... Vamos a consultar a nuestro amigo.

Y fueron todas a ver al hombre, pues no habían tenido tiempo aún de hacerlo, por defender el paso del río.

El hombre estaba siempre tendido, porque había perdido mucha sangre, pero podía hablar y moverse un poquito. En un instante las rayas le contaron lo que había pasado, y cómo habían defendido el paso a los tigres que lo querían comer. El hombre herido se enterneció mucho con la amistad de las rayas que le habían salvado la vida, y dió la mano con verdadero cariño a las rayas que estaban más cerca de él. Y dijo entonces:

—¡No hay remedio! Si los tigres son muchos, y quieren pasar, pasarán...

—¡No pasarán!— dijeron las rayas chi cas. —¡Usted es nuestro amigo, y no van a pasar!

—¡Sí, pasarán, compañeritas— dijo el hombre. —Y añadió, hablando en voz baja:

—El único modo sería mandar alguien a casa a buscar el winchester con muchas balas... pero yo no tengo ningún amigo en el río, fuera de los pescados... y ninguno de ustedes sabe andar por la tierra...

—¿Qué hacemos entonces?— dijeron las rayas, ansiosas.

—A ver, a ver...— dijo entonces el hombre, pasándose la mano por la frente, como si recordara algo. —Yo tuve un amigo... un carpinchito que se crió en casa y que jugaba con mis hijos... un día volvió otra vez al monte y creo que vivía aquí, en el Yabebirí... pero no sé dónde estará...

Las rayas dieron entonces un grito de alegría:

—¡Ya sabemos! ¡Nosotros lo conocemos! ¡Tiene su guarida en la punta de la isla! ¡El nos habló una vez de usted! ¡Lo vamos a mandar buscar en seguida!

Y dicho y hecho: un dorado muy grande voló río abajo a buscar al carpinchito; mientras el hombre disolvía una gota de sangre seca en la palma de la mano, para hacer tinta, y con una espina de pescado, que era la pluma, escribió en una hoja seca, que era el papel. Y escribió esta carta: Mándenme con el carpinchito el winchester y una caja entera de 25 balas.

Apenas acabó el hombre de escribir, el monte entero tembló con un sordo rugido: eran todos los tigres que se acercaban a entablar la lucha. Las rayas llevaron la carta con la cabeza fuera del agua para que no se mojara, y se la dieron al carpinchito, el cual salió corriendo por entre el pajonal a llevarla a la casa del hombre.

Y ya era tiempo, porque los rugidos, aunque lejanos aún, se acercaban velozmente. Las rayas reunieron entonces a los dorados que estaban esperando órdenes, y les gritaron:

—¡Ligero, compañeros! ¡Recorran todo el río y den la voz de alarma! ¡Que todas las rayas estén prontas en todo el río ! ¡ Qué se encuentren todas alrededor de la isla! ¡Veremos si van a pasar!

Y el ejército de dorados voló en seguida, río arriba y río abajo, haciendo rayas en el agua con la velocidad que llevaban.

No quedó raya en todo el Yabeberí que no recibiera orden de concentrarse en las orillas del río, alrededor de la isla. De todas partes: de entre las piedras, de entre el barro, de la boca de los arroyitos, de todo el Yabebirí entero, las rayas acudían a defender el paso contra los tigres. Y por delante de la isla, los dorados cruzaban y recruzaban a toda velocidad.

Ya era tiempo, otra vez; un inmenso rugido hizo temblar el agua misma de la orilla, y los tigres desembocaron en la costa.

Eran muchos; parecía que todos los tigres de Misiones estuvieran allí. Pero el Yabebirí entero hervía también las rayas, que se lanzaron a la orilla, dispuestas a defender a todo trance el paso.

—¡Paso a los tigres!

—¡No hay paso!— respondieron las rayas.

—¡Paso, de nuevo!

—¡No se pasa!

—¡No va a quedar raya, ni hijo de raya, ni nieto de raya, si no dan paso!

—¡Es posible!— respondieron las rayas. —Pero ni los tigres, ni los hijos de tigre, ni los nietos de tigre, ni todos los tigres del mundo van a pasar por aquí!

Así respondieron las rayas. Entonces los tigres rugieron por última vez?

—¡Paso, pedimos!

—¡NI NUNCA!

Y la batalla comenzó entonces. Con un enorme salto, los tigres se lanzaron al agua. Y cayeron todos sobre un verdadero piso de rayas. Las rayas les acribillaban las patas a aguijonazos, y a cada herida los tigres lanzaban un rugido de dolor. Pero ellos se defendían a zarpazos, manoteando como locos en el agua. Y las rayas volaban por el aire con el vientre abierto por las uñas de los tigres.

El Yabebirí parecía un río de sangre. Las rayas morían a centenares... pero los tigres recibían también terribles heridas, y se retiraban a tenderse y bramar en la playa, horriblemente hinchados. Las rayas, pisoteadas, deshechas por las patas de los tigres, no desistían; acudían sin cesar a defender el paso. Algunas volaban por el aire, volvían a caer al río, y se precipitaban de nuevo contra los tigres.

Media hora duró esta lucha terrible. Al cabo de esa media hora, todos los tigres estaban otra vez en la playa, sentados de fatiga y rugiendo de dolor; ni uno solo había pasado.

Pero las rayas estaban también deshechas de cansancio. Muchas, muchísimas habían muerto. Y las que quedaban vivas dijeron:

—No podremos resistir dos ataques como éste. ¡Qué los dorados vayan a buscar refuerzos! ¡Qué vengan en seguida todas las rayas que haya en todo el Yabebirí!

Y los dorados volaron otra vez río arriba y río abajo, e iban tan ligero que dejaban surcos en el agua como los torpedos.

Las rayas fueron entonces á ver al hombre.

—¡No podremos resistir más!— le dijeron tristemente las rayas. Y aun algunas rayas lloraban, porque veían que no podrían salvar a su amigo.

—¡Váyanse, rayas!— respondió el hombre herido. —¡Déjenme solo! ¡Ustedes han hecho demasiado ya por mí! ¡Dejen que los tigres pasen!

—¡NI NUNCA!— gritaron las rayas en un solo clamor. —¡Mientras haya una sola raya viva en el Yabebirí, que es nuestro río, defenderemos al hombre bueno que nos defendió antes a nosotros!

El hombre herido exclamó entonces, contento:

—¡Rayas! Yo estoy casi por morir, y apenas puedo hablar; pero yo les aseguro que en cuanto llegue el winchester, vamos a tener farra para largo rato; ¡esto yo se lo aseguro a ustedes!

—¡Sí, ya sabemos!— contestaron las rayas entusiasmadas.

Pero no pudieron concluir de hablar, porque la batalla recomenzaba. En efecto: los tigres, que ya habían descansado, se pusie ron bruscamente en pie, y agachándose como quien va a saltar, rugieron:

—¡Por última vez, y de una vez por todas: paso!

—¡NI NUNCA!— respondieron las rayas, lanzándose a la orilla. Pero los tigres habían saltado a su vez al agua y recomenzó la terrible lucha. Todo el Yabebirí, ahora, de orilla a orilla, estaba rojo de sangre, y la sangre hacía espuma en la arena de la playa. Las rayas volaban deshechas por el aire y los tigres bramaban de dolor; pero nadie retrocedía un paso.

Y los tigres no sólo no retrocedían, sino que avanzaban. En balde el ejército de dorados pasaba a toda velocidad río arriba y río abajo, llamando a las rayas: las rayas se habían concluído; todas estaban luchando frente a la isla y la mitad había muerto ya. Y las que quedaban estaban todas heridas y sin fuerzas.

Comprendieron entonces que no podrían sostenerse un minuto más, y que los tigres pasarían; y las pobres rayas, que preferían morir antes que entregar a su amigo, se lanzaron por última vez contra los tigres. Pero ya todo era inútil. Cinco tigres nadaban ya hacia la costa de la isla. Las rayas, desesperadas, gritaron:

—¡A la isla! ¡Vamos todas a la otra orilla!

Pero también esto era tarde: dos tigres más se habían echado a nado, y en un instante todos los tigres estuvieron en el medio del río, y no se veía más que sus cabezas.

Pero también en ese momento un animalito, un pobre animalito colorado y peludo cruzaba nadando a toda fuerza el Yabebirí: era el carpinchito, que llegaba a la isla llevando el winchester y las balas en la cabeza para que no se mojaran.

El hombre dió un gran grito de alegría, porque le quedaba tiempo para entrar en defensa de las rayas. Le pidió al carpinchito que lo empujara con la cabeza para colocarse de costado, porque él solo no podía; y ya en esta posición, cargó el winchester con la rapidez de un rayo.

Y en el preciso momento en que las rayas, veían con desesperación que habían perdido la batalla y que los tigres iban a devorar a su pobre amigo herido: — en ese momento oyeron un estampido, y vieron que el tigre que iba delante y pisaba ya la arena, daba un gran salto y caía muerto, con la frente agujereada de un tiro.

—¡Bravo, bravo! — clamaron las rayas, locas de contentos. — ¡El hombre tiene el winchester! ¡Ya estamos salvadas!

Y enturbiaban toda el agua, verdaderamente locas de alegría. Pero el hombre proseguía tranquilo tirando, y cada tiro era un nuevo tigre muerto. Y a cada tigre que caía muerto lanzando un rugido, las rayas respondían con grandes sacudidas de la cola.

Uno tras otro, como si el rayo cayera encima de sus cabezas, los tigres fueron muriendo a tiros. Aquello duró solamente dos minutos. Uno tras otro se fueron al fondo del río, y allí las palometas los comieron. Algunos boyaron después, y entonces los dorados los acompañaron hasta el Paraná, comiéndolos, y haciendo saltar el agua de contento.

En poco tiempo las rayas, que tienen muchos hijos, volvieron a ser tan numerosas como antes. El hombre se curó, y quedó tan agradecido a las rayas que le habían salvado la vida, que se fué a vivir a la isla. Y allí, en las noches de verano, le gustaba tenderse en la playa y fumar a la luz de la luna, mientras las rayas, hablando despacito se lo mostraban a los pescados que no lo conocían, contáudoles la gran batalla que, aliadas con ese hombre, habían tenido una vez contra los tigres.

LA ABEJA HARAGANA

Había una vez en una colmena una abeja que no quería trabajar. Es decir, recorría los árboles uno por uno para tomar el jugo de las flores; pero en vez de conservarlo para convertirlo en miel, se lo tomaba del todo.

Era, pues, una abeja haragana. Todas las mañanas, apenas el sol calentaba el aire, la abejita se asomaba a la puerta de la colmena, veía que hacía buen tiempo, se peinaba con las patas, como hacen las moscas, y echaba entonces a volar, muy contenta del lindo día. Zumbaba muerta de gusto de flor en flor, entraba en la colmena, volvía a salir, y así se lo pasaba todo el día, mientras las otras abejas se mataban trabajando para llenar la colmena de miel, porque la miel es el alimento de las abejas recién nacidas.

Como las abejas son muy serias, comenzaron a disgustarse con el proceder de la hermana haragana. En la puerta de las colmenas hay siempre unas cuantas abejas que están de guardia, para cuidar que no entren bichos en la colmena. Estas abejas suelen ser muy viejas, con gran experiencia de la vida, y tienen el lomo pelado porque han perdido los pelos de tanto rozar contra la puerta de la colmena.

Un día, pues, detuvieron a la abeja haragana cuando iba a entrar, diciéndole:

—Compañera: es necesario que trabajes, porque todas las abejas debemos trabajar.

La abejita contestó:

—Yo ando todo el día volando, y me canso mucho!

—No es cuestión de que te canses mucho —le respondieron— sino de que trabajes un poco. Es la primera advertencia que te hacemos.

Y diciendo así la dejaron pasar.

Pero la abeja haragana no se corregía. De modo que a la tarde siguiente, las abejas que estaban de guardia le dijeron:

—Hay que trabajar, hermana.

Y ella respondió en seguida:

—¡Uno de estos días lo voy a hacer!

—No es cuestión de que lo hagas uno de estos días —le respondieron— sino mañana mismo.— Acuérdate de esto.

Y la dejaron pasar.

Al anochecer siguiente se repitió la misma cosa. Antes que le dijeran nada, la abejita, exclamó:

—Sí, sí, hermanas! Ya me acuerdo de lo que he prometido!

—No es cuestión de que te acuerdes de lo prometido —le respondieron— sino de que trabajes. Hoy es 19 de abril. Pues bien: trata de que mañana, 20, hayas traído una gota siquiera de miel. Y ahora pasa.

Y diciendo esto se apartaron para dejarla entrar.

Pero el 20 de abril pasó en vano como todos los demás. Con la diferencia de que al caer el sol el tiempo se descompuso y comenzó a soplar un viento frío.

La abejita haragana voló apresurada hacia su colmena, pensando en lo calentito que estaría allá adentro. Pero cuando quiso entrar, las abejas que estaban de guardia se lo impidieron.

—No se entra —le dijeron fríamente.

—¡Yo quiero entrar! —clamó la abejita.— Esta es mi colmena.

—Esta es la colmena de una pobres abejas trabajadoras —le contestaron las otras.— No hay entrada para las haraganas.

—Mañana sin falta voy a trabajar! —insistió la abejita.

—No hay mañana para las que no trabajan —respondieron las abejas, que saben mucha filosofía.

Y esto diciendo la empujaron afuera.

La abejita, sin saber qué hacer, voló un rato aún; pero ya la noche caía, y se veía apenas. Quiso cogerse de una hoja, y cayó al suelo. Tenía el cuerpo entumecido por el aire frío, y no podía volar más.

Arrastrándose entonces por el suelo, trepando y bajando de los palitos y piedritas, que le parecían montañas, llegó a la puerta de la colmena, a tiempo que comenzaban a caer frías gotas de lluvia.

—¡Ay, mi Dios! —exclamó la desamparada.— Va a llover, y me voy a morir de frío!

Y tentó entrar en la colmena.

Pero de nuevo le cerraron el paso.

—¡Perdón! —gimió la abeja— Déjenme entrar!

—Ya es tarde —le respondieron.

—¡Por favor, hermanas! ¡Tengo sueño!

—Es más tarde aún.

—¡Compañeras, por piedad! ¡Tengo frío!

—Imposible.

—¡Por última vez! ¡Me voy a morir!

Entonces le dijeron:

—No, no morirás Aprenderás en una sola noche lo que es el descanso ganado con el trabajo. Vete.

Y la echaron.

Entonces, temblando de frío, con las alas mojadas y tropezando, la abeja se arrastró, se arrastró, hasta que de pronto rodó por un agujero —cayó rodando, mejor dicho, al fondo de una caverna.

Creyó que no iba a concluir nunca de bajar. Al fin llegó al fondo, y se halló bruscamente ante una víbora, una culebra verde de lomo color ladrillo, que la miraba enroscada y presta a lanzarse sobre ella.

En verdad, aquella caverna era el hueco de un árbol que habían trasplantado hacía tiempo, y que la culebra había elegido de guarida.

Las culebras comen abejas, que les gustan mucho. Por esto la abejita, al encontrarse ante su enemiga, murmuró cerrando los ojos:

—Adiós, mi vida! Esta es la última hora que yo veo la luz.

Pero con gran sorpresa suya, la culebra no solamente no la devoró sino que le dijo:

—Qué tal, abejita? No has de ser muy trabajadora para estar aquí a estas horas.

—Es cierto —murmuró la abeja.— No trabajo, y yo tengo la culpa.

—Siendo así —agregó la culebra burlona— voy a quitar del mundo a un mal bicho como tú. Te voy a comer, abeja.

La abeja, temblando, exclamó entonces:

—No es justo, eso, no es justo! No es justo que usted me coma porque es más fuerte que yo. Los hombres saben lo que es justicia.

—¡Ah, ah! —exclamó la culebra, enroscándose ligero·— ¿Tú conoces bien a los hombres? Tú crees que los hombres, que les quitan la miel a ustedes, son más justos, grandísima tonta?

—No, no es por eso que nos quitan la miel —respondió la abeja.

—Y por qué, entonces?

—Porque son más inteligentes.

Así dijo la abejita. Pero la culebra se echó a reir, exclamando:

—¡Bueno! Con justicia o sin ella, te voy a comer; apróntate.

Y se echó atrás, para lanzarse sobre la abeja. Pero ésta exclamó:

—Usted hace eso porque es menos inteligente que yo.

—¿Yo, menos inteligente que tú, mocosa? —se rió la culebra.

—Así es —afirmó la abeja.

—Pues bien, —dijo la culebra,— vamos a verlo. Vamos a hacer dos pruebas. El que haga la prueba más rara, ese gana. Si gano yo, te como

—¿Y si gano yo? —preguntó la abejita.

—Si ganas tú, —repuso su enemiga— tienes el derecho de pasar la noche aquí, hasta que sea de día. ¿Te conviene?

—Aceptado —contestó la abeja.

La culebra se echó a reir de nuevo, porque se le había ocurrido una cosa que jamás podría hacer una abeja. Y he aquí lo que hizo:

Salió un instante afuera, tan velozmente que la abeja no tuvo tiempo de nada. Y volvió trayendo una cápsula de semillas de eucalipto, de un eucalipto que estaba al lado de la colmena, y que le daba sombra.

Los muchachos hacen bailar como trom pos esas cápsulas, y les llaman trompitos de eucalipto.

—Esto es lo que voy a hacer —dijo la culebra.— Fíjate bien, atención!

Y arrollando vivamente la cola alrededor del trompito como un piolín, la desenvolvió a toda velocidad, con tanta rapidez que el trompito quedó bailando y zumbando como un loco.

La culebra se reía, y con mucha razón, porque jamás una abeja ha hecho ni podrá hacer bailar a un trompito.

Pero cuando el trompito, que se había quedado dormido zumbando, como les pasa a los trompos de naranjo, cayó por fin al suelo, la abeja dijo:

—Esta prueba es muy linda, y yo nunca podré hacer eso.

—Entonces, te como —exclamó la culebra.

—Un momento! Yo no puedo hacer eso; pero hago una cosa que no hace nadie.

—-Qué es eso?

—Desaparecer.

—Cómo? exclamó la culebra dando un salto de sorpresa.—¿Desaparecer sin salir de aquí?

—Sin salir de aquí.

—Y sin esconderte en la tierra?

—Sin esconderme en la tierra.

—¡Pues bien, hazlo! Y si no lo haces, te como en seguida —dijo la culebra.

El caso es que mientras el trompito bailaba, la abeja había tenido tiempo de examinar la caverna, y había visto una plantita que crecía allí. Era un arbustillo, casi un yuyito, con grandes hojas del tamaño de una moneda de dos centavos.

La abeja se arrimó a la plantita, teniendo cuidado de no tocarla, y dijo así:

—Ahora me toca a mí, señora Culebra. Me va a hacer el favor de darse vuelta, y contar hasta tres. Cuando yo diga "tres", búsqueme por todas partes ¡ya no estaré más!

Y así pasó, en efecto. La culebra dijo rápidamente: "uno..., dos... tres", y se volvió y abrió la boca cuan grande era, de sorpresa: allí no había nadie. Miro arriba, abajo, a los lados, recorrió los rincones, la plantita, tanteó todo con la lengua. Inútil: la abeja había desaparecido.

La culebra comprendió entonces que si su prueba del trompito era muy buena, la prueba de la abeja era simplemente extraordinaria. ¿Qué se había hecho? ¿Dónde estaba?

No había modo de hallarla.

—Bueno! —exclamó al fin.— Me doy por vencida. ¿Dónde estás?

Una voz que apenas se oía —la voz de la abejita— salió del medio de la cueva.

—¿No me vas a hacer nada? —dijo la voz.— ¿Puedo contar con tu juramento?

—Sí,-respondió la culebra.—Te lo juro. ¿Dónde estás?

—Aquí —respondió la abejita, apareciendo súbitamente de entre una hoja cerrada de la plantita.

¿Qué había pasado? Una cosa muy sencilla: La plantita en cuestión era una sensitiva, muy común también aquí en Buenos Aires, y que tiene la particularidad de que sus hojas se cierran al menor contacto. Solamente que esta aventura pasaba en Mi siones, donde la vegetación es muy rica, y por lo tanto muy grandes las hojas de las sensitivas. De aquí que al contacto de la abeja, las hojas se cerraran, ocultando completamente al insecto.

La inteligencia de la culebra no había alcanzado nunca a darse cuenta de ese fenómeno; pera la abeja lo había observado, y se aprovechaba de él para salvar su vida.

La culebra no dijo nada, pero quedó muy irritada con su derrota, tanto que la abeja pasó toda la noche recordando a su enemiga la promesa que había hecho de respetarla.

Fué una noche larga, interminable, que las dos pasaron arrimadas contra la pared más alta de la caverna, porque la tormenta se había desencadenado, y el agua entraba como un río adentro.

Hacía mucho frío, además, y adentro reinaba la oscuridad más completa. De cuando en cuando la culebra sentía impulsos de lanzarse sobre la abeja, y ésta creía entonces llegado el término de su vida.

Nunca, jamás, creyó la abejita que una noche podría ser tan fría, tan larga, tan horrible. Recordaba su vida anterior, durmiendo noche a noche en la colmena bien calentita, y lloraba entonces en silencio.

Cuando llegó el día, y salió el sol, porque el tiempo se había compuesto, la abejita voló y lloró otra vez en silencio ante la puerta de la colmena hecha por el esfuerzo de la familia. Las abejas de guardia la dejaron pasar sin decirle nada, porque comprendieron que la que volvía no era la paseandera haragana sino una abeja que había hecho en sólo una noche un duro aprendizaje de la vida.

Así fué, en efecto. En adelante ninguna como ella recogió tanto polen ni fabricó tanta miel. Y cuando el Otoño llegó, y llegó también el término de sus días, tuvo aún tiempo de dar una última lección antes de morir, a las jóvenes abejas que la rodeaban:

—No es nuestra inteligencia sino nuestro trabajo quien nos hace tan fuertes. Yo usé una sola vez de mi inteligencia, y fué para salvar mi vida. No habría necesitado de ese esfuerzo, si hubiera trabajado como todas. Me he cansado tanto volando de aquí para allá, como trabajando. Lo que me faltaba era la noción del deber, que adquirí aquella noche.

Trabajen, compañeras, pensando que el fin a que tieden nuestros esfuerzos —la felicidad de todos— es muy superior a la fatiga de cada uno. A esto los hombres llaman ideal, y tienen razón. No hay otra filosofía en la vida de un hombre y de una abeja.$body0$,
  false
),
(
  'c0000001-0000-4000-8000-000000000002',
  'La Edad de Oro',
  'José Martí',
  'book',
  'beginner',
  66393,
  'Spanish',
  '/covers/la-edad-de-oro.svg',
  array['Book']::text[],
  $prev1$A los niños que lean «La Edad de Oro».

Para los niños es este periódico, y para las niñas, por supuesto. Sin las niñas no se puede vivir, como no puede vivir la tierra sin luz. El niño ha de trabajar, de andar, de estudiar, de ser fuerte, de ser hermoso: el niño puede hacerse hermoso aunque sea feo; un niño bueno, inteligente y aseado es siempre hermoso. Pero nunca es un niño más bello que cuando trae en sus manecitas de hombre fuerte una flor para su amiga, o cuando lleva del brazo a su hermana, para que nadie se la ofenda: el niño crece entonces, y parece un gigante: el niño nace para caballero, y la niña nace para madre. Este periódico se publica para conversar una vez al mes, como buenos amigos, con los caballeros de mañana, y con las madres de mañana; para contarles a las niñas cuent$prev1$,
  '6 hours',
  $body1$A los niños que lean «La Edad de Oro».

Para los niños es este periódico, y para las niñas, por supuesto. Sin las niñas no se puede vivir, como no puede vivir la tierra sin luz. El niño ha de trabajar, de andar, de estudiar, de ser fuerte, de ser hermoso: el niño puede hacerse hermoso aunque sea feo; un niño bueno, inteligente y aseado es siempre hermoso. Pero nunca es un niño más bello que cuando trae en sus manecitas de hombre fuerte una flor para su amiga, o cuando lleva del brazo a su hermana, para que nadie se la ofenda: el niño crece entonces, y parece un gigante: el niño nace para caballero, y la niña nace para madre. Este periódico se publica para conversar una vez al mes, como buenos amigos, con los caballeros de mañana, y con las madres de mañana; para contarles a las niñas cuentos lindos con que entretener a sus visitas y jugar con sus muñecas; y para decirles a los niños lo que deben saber para ser de veras hombres. Todo lo que quieran saber les vamos a decir, y de modo que lo entiendan bien, con palabras claras y con láminas finas. Les vamos a decir cómo está hecho el mundo: les vamos a contar todo lo que han hecho los hombres hasta ahora.

Para eso se publica La Edad de Oro: para que los niños americanos sepan cómo se vivía antes, y se vive hoy, en América, y en las demás tierras; y cómo se hacen tantas cosas de cristal y de hierro, y las máquinas de vapor, y los puentes colgantes, y la luz eléctrica; para que cuando el niño vea una piedra de color sepa por qué tiene colores la piedra, y qué quiere decir cada color; para que el niño conozca los libros famosos donde se cuentan las batallas y las religiones de los pueblos antiguos. Les hablaremos de todo lo que se hace en los talleres, donde suceden cosas más raras e interesantes que en los cuentos de magia, y son magia de verdad, más linda que la otra: y les diremos lo que se sabe del cielo, y de lo hondo del mar y de la tierra: y les contaremos cuentos de risa y novelas de niños, para cuando hayan estudiado mucho, o jugado mucho, y quieran descansar. Para los niños trabajamos, porque los niños son los que saben querer, porque los niños son la esperanza del mundo. Y queremos que nos quieran, y nos vean como cosa de su corazón.

Cuando un niño quiera saber algo que no esté en La Edad de Oro, escríbanos como si nos hubiera conocido siempre, que nosotros le contestaremos. No importa que la carta venga con faltas de ortografía. Lo que importa es que el niño quiera saber. Y si la carta está bien escrita, la publicaremos en nuestro correo con la firma al pie, para que se sepa que es niño que vale. Los niños saben más de lo que parece, y si les dijeran que escribiesen lo que saben, muy buenas cosas que escribirían. Por eso La Edad de Oro va a tener cada seis meses una competencia, y el niño que le mande el trabajo mejor, que se conozca de veras que es suyo, recibirá un buen premio de libros, y diez ejemplares del número de La Edad de Oro en que se publique su composición, que será sobre cosas de su edad, para que puedan escribirla bien, porque para escribir bien de una cosa hay que saber de ella mucho. Así queremos que los niños de América sean: hombres que digan lo que piensan, y lo digan bien: hombres elocuentes y sinceros.

Las niñas deben saber lo mismo que los niños, para poder hablar con ellos como amigos cuando vayan creciendo; como que es una pena que el hombre tenga que salir de su casa a buscar con quien hablar, porque las mujeres de la casa no sepan contarle más que de diversiones y de modas. Pero hay cosas muy delicadas y tiernas que las niñas entienden mejor, y para ellas las escribiremos de modo que les gusten; porque La Edad de Oro tiene su mago en la casa, que le cuenta que en las almas de las niñas sucede algo parecido a lo que ven los colibríes cuando andan curioseando por entre las flores. Les diremos cosas así, como para que las leyesen los colibríes, si supiesen leer. Y les diremos cómo se hace una hebra de hilo, cómo nace una violeta, cómo se fabrica una aguja, cómo tejen las viejecitas de Italia los encajes. Las niñas también pueden escribirnos sus cartas, y preguntarnos cuanto quieran saber, y mandarnos sus composiciones para la competencia de cada seis meses. ¡De seguro que van a ganar las niñas!

Lo que queremos es que los niños sean felices, como los hermanitos de nuestro grabado; y que si alguna vez nos encuentra un niño de América por el mundo nos apriete mucho la mano, como a un amigo viejo, y diga donde todo el mundo lo oiga: «¡Este hombre de La Edad de Oro fue mi amigo!»

Tres héroes

Cuentan que un viajero llegó un día a Caracas al anochecer, y sin sacudirse el polvo del camino, no preguntó dónde se comía ni se dormía, sino cómo se iba adonde estaba la estatua de Bolívar. Y cuentan que el viajero, solo con los árboles altos y olorosos de la plaza, lloraba frente a la estatua, que parecía que se movía, como un padre cuando se le acerca un hijo. El viajero hizo bien, porque todos los americanos deben querer a Bolívar como a un padre. A Bolívar, y a todos los que pelearon como él porque la América fuese del hombre americano. A todos: al héroe famoso, y al último soldado, que es un héroe desconocido. Hasta hermosos de cuerpo se vuelven los hombres que pelean por ver libre a su patria.

Libertad es el derecho que todo hombre tiene a ser honrado, y a pensar y a hablar sin hipocresía. En América no se podía ser honrado, ni pensar, ni hablar. Un hombre que oculta lo que piensa, o no se atreve a decir lo que piensa, no es un hombre honrado. Un hombre que obedece a un mal gobierno, sin trabajar para que el gobierno sea bueno, no es un hombre honrado. Un hombre que se conforma con obedecer a leyes injustas, y permite que pisen el país en que nació los hombres que se lo maltratan, no es un hombre honrado. El niño, desde que puede pensar, debe pensar en todo lo que ve, debe padecer por todos los que no pueden vivir con honradez, debe trabajar porque puedan ser honrados todos los hombres, y debe ser un hombre honrado. El niño que no piensa en lo que sucede a su alrededor, y se contenta con vivir, sin saber si vive honradamente, es como un hombre que vive del trabajo de un bribón, y está en camino de ser bribón. Hay hombres que son peores que las bestias, porque las bestias necesitan ser libres para vivir dichosas: el elefante no quiere tener hijos cuando vive preso: la llama del Perú se echa en la tierra y se muere, cuando el indio le habla con rudeza o le pone más carga de la que puede soportar. El hombre debe ser, por lo menos, tan decoroso como el elefante y como la llama. En América se vivía antes de la libertad como la llama que tiene mucha carga encima. Era necesario quitarse la carga, o morir.

Hay hombres que viven contentos aunque vivan sin decoro. Hay otros que padecen como en agonía cuando ven que los hombres viven sin decoro a su alrededor. En el mundo ha de haber cierta cantidad de decoro, como ha de haber cierta cantidad de luz. Cuando hay muchos hombres sin decoro, hay siempre otros que tienen en sí el decoro de muchos hombres. Esos son los que se rebelan con fuerza terrible contra los que les roban a los pueblos su libertad, que es robarles a los hombres su decoro. En esos hombres van miles de hombres, va un pueblo entero, va la dignidad humana. Esos hombres son sagrados. Estos tres hombres son sagrados: Bolívar, de Venezuela; San Martín, del Río de la Plata; Hidalgo, de México. Se les deben perdonar sus errores, porque el bien que hicieron fue más que sus faltas. Los hombres no pueden ser más perfectos que el sol. El sol quema con la misma luz con que calienta. El sol tiene manchas. Los desagradecidos no hablan más que de las manchas. Los agradecidos hablan de la luz.

Bolívar era pequeño de cuerpo. Los ojos le relampagueaban, y las palabras se le salían de los labios. Parecía como si estuviera esperando siempre la hora de montar a caballo. Era su país, su país oprimido, que le pesaba en el corazón, y, no le dejaba vivir en paz. La América entera estaba como despertando. Un hombre solo no vale nunca más que un pueblo entero; pero hay hombres que no se cansan, cuando su pueblo se cansa, y que se deciden a la guerra antes que los pueblos, porque no tienen que consultar a nadie más que a sí mismos, y los pueblos tienen muchos hombres, y no pueden consultarse tan pronto. Ese fue el mérito de Bolívar, que no se cansó de pelear por la libertad de Venezuela, cuando parecía que Venezuela se cansaba. Lo habían derrotado los españoles: lo habían echado del país. El se fue a una isla, a ver su tierra de cerca, a pensar en su tierra.

Un negro generoso lo ayudó cuando ya no lo quería ayudar nadie. Volvió un día a pelear, con trescientos héroes, con los trescientos libertadores. Libertó a Venezuela. Libertó a la Nueva Granada. Libertó al Ecuador. Libertó al Perú. Fundó una nación nueva, la nación de Bolivia. Ganó batallas sublimes con soldados descalzos y medio desnudos. Todo se estremecía y se llenaba de luz a su alrededor. Los generales peleaban a su lado con valor sobrenatural. Era un ejército de jóvenes. Jamás se peleó tanto, ni se peleó mejor, en el mundo por la libertad. Bolívar no defendió con tanto fuego el derecho de los hombres a gobernarse por sí mismos, como el derecho de América a ser libre. Los envidiosos exageraron sus defectos. Bolívar murió de pesar del corazón, más que de mal del cuerpo, en la casa de un español en Santa Marta. Murió pobre, y dejó una familia de pueblos.

México tenía mujeres y hombres valerosos que no eran muchos, pero valían por muchos: media docena de hombres y una mujer preparaban el modo de hacer libre a su país. Eran unos cuantos jóvenes valientes, el esposo de una mujer liberal, y un cura de pueblo que quería mucho a los indios, un cura de sesenta años. Desde niño fue el cura Hidalgo de la raza buena, de los que quieren saber. Los que no quieren saber son de la raza mala. Hidalgo sabía francés, que entonces era cosa de mérito, porque lo sabían pocos. Leyó los libros de los filósofos del siglo dieciocho, que explicaron el derecho del hombre a ser honrado, y a pensar y a hablar sin hipocresía. Vio a los negros esclavos, y se llenó de horror. Vio maltratar a los indios, que son tan mansos y generosos, y se sentó entre ellos como un hermano viejo, a enseñarles las artes finas que el indio aprende bien: la música, que consuela; la cría del gusano, que da la seda; la cría de la abeja, que da miel. Tenía fuego en sí, y le gustaba fabricar: creó hornos para cocer los ladrillos. Le veían lucir mucho de cuando en cuando los ojos verdes. Todos decían que hablaba muy bien, que sabía mucho nuevo, que daba muchas limosnas el señor cura del pueblo de Dolores. Decían que iba a la ciudad de Querétaro una que otra vez, a hablar con unos cuantos valientes y con el marido de una buena señora. Un traidor le dijo a un comandante español que los amigos de Querétaro trataban de hacer a México libre. El cura montó a caballo, con todo su pueblo, que lo quería como a su corazón; se le fueron juntando los caporales y los sirvientes de las haciendas, que eran la caballería; los indios iban a pie, con palos y flechas, o con hondas y lanzas. Se le unió un regimiento y tomó un convoy de pólvora que iba para los españoles. Entró triunfante en Celaya, con músicas y vivas. Al otro día juntó el Ayuntamiento, lo hicieron general, y empezó un pueblo a nacer. El fabricó lanzas y granadas de mano. El dijo discursos que dan calor y echan chispas, como decía un caporal de las haciendas. El declaró libres a los negros. El les devolvió sus tierras a los indios. El publicó un periódico que llamó El Despertador Americano. Ganó y perdió batallas. Un día se le juntaban siete mil indios con flechas, y al otro día lo dejaban solo. La mala gente quería ir con él para robar en los pueblos y para vengarse de los españoles. El les avisaba a los jefes españoles que si los vencía en la batalla que iba a darles los recibiría en su casa como amigos. ¡Eso es ser grande! Se atrevió a ser magnánimo, sin miedo a que lo abandonase la soldadesca, que quería que fuese cruel. Su compañero Allende tuvo celos de él, y él le cedió el mando a Allende. Iban juntos buscando amparo en su derrota cuando los españoles les cayeron encima. A Hidalgo le quitaron uno a uno, como para ofenderlo, los vestidos de sacerdote. Lo sacaron detrás de una tapia, y le dispararon los tiros de muerte a la cabeza. Cayó vivo, revuelto en la sangre, y en el suelo lo acabaron de matar. Le cortaron la cabeza y la colgaron en una jaula, en la Alhóndiga misma de Granaditas, donde tuvo su gobierno. Enterraron los cadáveres descabezados. Pero México es libre.

San Martín fue el libertador del Sur, el padre de la República Argentina, el padre de Chile. Sus padres eran españoles, y a él lo mandaron a España para que fuese militar del rey. Cuando Napoleón entró en España con su ejército, para quitarles a los españoles la libertad, los españoles todos pelearon contra Napoleón: pelearon los viejos, las mujeres, los niños; un niño valiente, un catalancito, hizo huir una noche a una compañía, disparándole tiros y más tiros desde un rincón del monte: al niño lo encontraron muerto, muerto de hambre y de frío; pero tenía en la cara como una luz, y sonreía, como si estuviese contento. San Martín peleó muy bien en la batalla de Bailén, y lo hicieron teniente coronel. Hablaba poco: parecía de acero: miraba como un águila: nadie lo desobedecía su caballo iba y venía por el campo de pelea, como el rayo por el aire. En cuanto supo que América peleaba para hacerse libre, vino a América: ¿qué le importaba perder su carrera, si iba a cumplir con su deber?: llegó a Buenos Aires: no dijo discursos: levantó un escuadrón de caballería: en San Lorenzo fue su primera batalla: sable en mano se fue San Martín detrás de los españoles, que venían muy seguros, tocando el tambor, y se quedaron sin tambor, sin cañones y sin bandera. En los otros pueblos de América los españoles iban venciendo: a Bolívar lo había echado Morillo el cruel de Venezuela: Hidalgo estaba muerto: O'Higgins salió huyendo de Chile: pero donde estaba San Martín siguió siendo libre la América. Hay hombres así, que no pueden ver esclavitud. San Martín no podía; y se fue a libertar a Chile y al Perú. En dieciocho días cruzó con su ejército los Andes altísimos y fríos: iban los hombres como por el cielo, hambrientos, sedientos: abajo, muy abajo, los árboles parecían yerba, los torrentes rugían como leones. San Martín se encuentra al ejército español y lo deshace en la batalla de Maipú, lo derrota para siempre en la batalla de Chacabuco. Liberta a Chile. Se embarca con su tropa, y va a libertar al Perú. Pero en el Perú estaba Bolívar, y San Martín le cede la gloria. Se fue a Europa triste, y murió en brazos de su hija Mercedes. Escribió su testamento en una cuartilla de papel, como si fuera el parte de una batalla. Le habían regalado el estandarte que el conquistador Pizarro trajo hace cuatro siglos, y él le regaló el estandarte en el testamento al Perú. Un escultor es admirable, porque saca una figura de la piedra bruta: pero esos hombres que hacen pueblos son como más que hombres. Quisieron algunas veces lo que no debían querer; pero ¿qué no le perdonará un hijo a su padre? El corazón se llena de ternura al pensar en esos gigantescos fundadores. Esos son héroes; los que pelean para hacer a los pueblos libres, o los que padecen en pobreza y desgracia por defender una gran verdad. Los que pelean por la ambición, por hacer esclavos a otros pueblos, por tener más mando, por quitarle a otro pueblo sus tierras, no son héroes, sino criminales.

Dos milagros

Iba un niño travieso
Cazando mariposas;
Las cazaba el bribón, les daba un beso,
Y después las soltaba entre las rosas.

Por tierra, en un estero,
Estaba un sicomoro;
Le da un rayo de sol, y del madero
Muerto, sale volando un ave de oro.

Meñique

(Del francés, de Laboulaye)

Cuento de magia, donde se relata la historia del sabichoso Meñique, y se ve que el saber vale más que la fuerza.

—I—

En un país muy extraño vivió hace mucho tiempo un campesino que tenía tres hijos: Pedro, Pablo y Juancito. Pedro era gordo y grande, de cara colorada, y de pocas entendederas; Pablo era canijo y paliducho, lleno de envidias y de celos; Juancito era lindo como una mujer, y más ligero que un resorte, pero tan chiquitín que se podía esconder en una bota de su padre. Nadie le decía Juan, sino Meñique.

El campesino era tan pobre que había fiesta en la casa cuando traía alguno un centavo. El pan costaba mucho, aunque era pan negro; y no tenían cómo ganarse la vida. En cuanto los tres hijos fueron bastante crecidos, el padre les rogó por su bien que salieran de su choza infeliz, a buscar fortuna por el mundo. Les dolió el corazón de dejar solo a su padre viejo, y decir adiós para siempre a los árboles que habían sembrado, a la casita en que habían nacido, al arroyo donde bebían el agua en la palma de la mano. Como a una legua de allí tenía el rey del país un palacio magnífico, todo de madera, con veinte balcones de roble tallado, y seis ventanitas. Y sucedió que de repente, en una noche de mucho calor, salió de la tierra, delante de las seis ventanas, un roble enorme con ramas tan gruesas y tanto follaje que dejó a oscuras el palacio del rey. Era un árbol encantado, y no había hacha que pudiera echarlo a tierra, porque se le mellaba el filo en lo duro del tronco, y por cada rama que le cortaban salían dos. El rey ofreció dar tres sacos llenos de pesos a quien le quitara de encima al palacio aquel arbolón; pero allí se estaba el roble, echando ramas y raíces, y el rey tuvo que conformarse con encender luces de día.

Y eso no era todo. Por aquel país, hasta de las piedras del camino salían los manantiales; pero en el palacio no había agua. La gente del palacio se lavaba las manos con cerveza y se afeitaba con miel. El rey había prometido hacer marqués y dar muchas tierras y dinero al que ha abriese en el patio del castillo un pozo donde se pudiera guardar agua para todo el año. Pero nadie se llevó el premio, porque el palacio estaba en una roca, y en cuanto se escarbaba la tierra de arriba, salía debajo la capa de granito. Como una pulgada nada más había de tierra floja.

Los reyes son caprichosos, y este reyecito quería salirse con su gusto. Mandó pregoneros que fueran clavando por todos los pueblos y caminos de su reino el cartel sellado con las armas reales, donde ofrecía casar a su hija con el que cortara el árbol y abriese el pozo, y darle además la mitad de sus tierras. Las tierras eran de lo mejor para sembrar, y la princesa tenía fama de inteligente y hermosa; así es que empezó a venir de todas partes un ejército de hombres forzudos, con el hacha al hombro y el pico al brazo. Pero todas las hachas se mellaban contra el roble, y todos los picos se rompían contra la roca.

—II—

Los tres hijos del campesino oyeron el pregón, y tomaron el camino del palacio, sin creer que iban a casarse con la princesa, sino que encontrarían entre tanta gente algún trabajo. Los tres iban anda que anda, Pedro siempre contento, Pablo hablándose solo, y Meñique saltando de acá para allá, metiéndose por todas las veredas y escondrijos, viéndolo todo con sus ojos brillantes de ardilla. A cada paso tenía algo nuevo que preguntar a sus hermanos: que por qué las abejas metían la cabecita en las flores, que por qué las golondrinas volaban tan cerca del agua, que por qué no volaban derecho las mariposas. Pedro se echaba a reír, y Pablo se encogía de hombros y lo mandaba callar.

Caminando, caminando, llegaron a un pinar muy espeso que cubría todo un monte, y oyeron un ruido grande, como de un hacha, y de árboles que caían allá en lo más alto.

—Yo quisiera saber por qué andan allá arriba cortando leña—dijo Meñique.

—Todo lo quiere saber el que no sabe nada—dijo Pablo, medio gruñendo.

—Parece que este muñeco no ha oído nunca cortar leña—dijo Pedro, torciéndole el cachete a Meñique de un buen pellizco.

—Yo voy a ver lo que hacen allá arriba—dijo Meñique.

—Anda, ridículo, que ya bajarás bien cansado, por no creer lo que te dicen tus hermanos mayores.

Y de ramas en piedras, gateando y saltando, subió Meñique por donde venía el sonido. Y ¿qué encontró Meñique en lo alto del monte? Pues un hacha encantada, que cortaba sola, y estaba echando abajo un pino muy recio.

—Buenos días, señora hacha—dijo Meñique;—¿no está cansada de cortar tan solita ese árbol tan viejo?

—Hace muchos años, hijo mío, que estoy esperando por ti—respondió el hacha.

—Pues aquí me tiene—dijo Meñique.

Y sin ponerse a temblar, ni preguntar más, metió el hacha en su gran saco de cuero, y bajó el monte, brincando y cantando.

—¿Qué vio allá arriba el que todo lo quiere saber?—preguntó Pablo, sacando el labio de abajo, y mirando a Meñique como una torre a un alfiler.

—Pues el hacha que oíamos—le contestó Meñique.

—Ya ve el chiquitín la tontería de meterse por nada en esos sudores—le dijo Pedro el gordo.

A poco andar ya era de piedra todo el camino, y se oyó un ruido que venía de lejos, como de un hierro que golpease en una roca.

—Yo quisiera saber quién anda allá lejos picando piedras—dijo Meñique.

—Aquí está un pichón que acaba de salir del huevo, y no ha oído nunca al pájaro carpintero picoteando en un tronco—dijo Pablo.

—Quédate con nosotros, hijo, que eso no es más que el pájaro carpintero que picotea en un tronco—dijo Pedro.

—Yo voy a ver lo que pasa allá lejos.

Y aquí de rodillas, y allá medio a rastras, subió la roca Meñique, oyendo como se reían a carcajadas Pedro y Pablo. ¿Y qué encontró Meñique allá en la roca? Pues un pico encantado, que picaba solo, y estaba abriendo la roca como si fuese mantequilla.

—Buenos días, señor pico—dijo Meñique:—¿no está cansado de picar tan solito en esa roca vieja?

—Hace muchos años, hijo mío, que estoy esperando por ti—respondió el pico.

—Pues aquí me tiene—dijo Meñique.

Y sin pizca de miedo le echó mano al pico, lo sacó del mango, los metió aparte en su gran saco de cuero, y bajó por aquellas piedras, retozando y cantando.

—¿Y qué milagro vio por allá su señoría?—preguntó Pablo, con los bigotes de punta.

—Era un pico lo que oímos—respondió Meñique, y siguió andando sin decir más palabra.

Más adelante encontraron un arroyo, y se detuvieron a beber, porque era mucho el calor.

—Yo quisiera saber—dijo Meñique—de dónde sale tanta agua en un valle tan llano como éste.

—¡Grandísimo pretencioso—dijo Pablo;—que en todo quiere meter la nariz! ¿No sabes que los manantiales salen de la tierra?

—Yo voy a ver de dónde sale esta agua.

Y los hermanos se quedaron diciendo picardías; pero Meñique echó a andar por la orilla del arroyo, que se iba estrechando, estrechando, hasta que no era más que un hilo. Y ¿qué encontró Meñique cuando llegó al fin? Pues una cáscara de nuez encantada, de donde salía a borbotones el agua clara chispeando al sol.

—Buenos días, señor arroyo—dijo Meñique;—¿no está cansado de vivir tan solito en su rincón, manando agua?

—Hace muchos años, hijo mío, que estoy esperando por ti—respondió el arroyo.

—Pues aquí me tiene—dijo Meñique.

Y sin el menor susto tomó la cáscara de nuez, la envolvió bien en musgo fresco para que no se saliera el agua, la puso en su gran saco de cuero, y se volvió por donde vino, saltando y cantando.

—¿Ya sabes de dónde viene el agua?—le gritó Pedro.

—Sí, hermano; viene de un agujerito.

—¡Oh, a este amigo se lo come el talento! ¡Por eso no crece!—dijo Pablo, el paliducho.

—Yo he visto lo que quería ver, y sé lo que quería saber—se dijo Meñique a sí mismo. Y siguió su camino, frotándose las manos.

—III—

Por fin llegaron al palacio del rey. El roble crecía más que nunca, el pozo no lo habían podido abrir, y en la puerta estaba el cartel sellado con las armas reales, donde prometía el rey casar a su hija y dar la mitad de su reino a quienquiera que cortase el roble y abriese el pozo, fuera señor de la corte, o vasallo acomodado, o pobre campesino. Pero el rey, cansado de tanta prueba inútil, había hecho clavar debajo del cartelón otro cartel más pequeño, que decía con letras coloradas:

«Sepan los hombres por este cartel, que el rey y señor, como buen rey que es, se ha dignado mandar que le corten las orejas debajo del mismo roble al que venga a cortar el árbol o abrir el pozo, y no corte, ni abra; para enseñarle a conocerse a sí mismo y a ser modesto, que es la primera lección de la sabiduría.»

Y alrededor de este cartel había clavadas treinta orejas sanguinolentas, cortadas por la raíz de la piel a quince hombres que se creyeron más fuertes de lo que eran.

Al leer este aviso, Pedro se echó a reír, se retorció los bigotes, se miró los brazos, con aquellos músculos que parecían cuerdas, le dio al hacha dos vuelos por encima de su cabeza, y de un golpe echó abajo una de las ramas más gruesas del árbol maldito. Pero enseguida salieron dos ramas poderosas en el punto mismo del hachazo, y los soldados del rey le cortaron las orejas sin más ceremonia.

—¡Inutilón!—dijo Pablo, y se fue al tronco, hacha en mano, y le cortó de un golpe una gran raíz. Pero salieron dos raíces enormes en vez de una.

Y el rey furioso mandó que le cortaran las orejas a aquel que no quiso aprender en la cabeza de su hermano.

Pero a Meñique no se le achicó el corazón, y se le echó al roble encima.

—¡Quítenme a ese enano de ahí!—dijo el rey—¡y si no se quiere quitar, córtenle las orejas!

—Señor rey, tu palabra es sagrada. La palabra de un hombre es ley, señor rey. Yo tengo derecho por tu cartel a probar mi fortuna. Ya tendrás tiempo de cortarme las orejas, si no corto el árbol.

—Y la nariz te la rebanarán también, si no lo cortas.

Meñique sacó con mucha faena el hacha encantada de su gran saco de cuero. El hacha era más grande que Meñique. Y Meñique le dijo: «¡Corta, hacha, corta!»

Y el hacha cortó, tajo, astilló, derribó las ramas, cercenó el tronco, arrancó las raíces, limpió la tierra en redondo, a derecha y a izquierda, y tanta leña apiló del árbol en trizas, que el palacio se calentó con el roble todo aquel invierno.

Cuando ya no quedaba del árbol una sola hoja, Meñique fue donde estaba el rey sentado junto a la princesa, y los saludó con mucha cortesía.

—¿Dígame el rey ahora dónde quiere que le abra el pozo su criado? Y toda la corte fue al patio del palacio con el rey, a ver abrir el pozo. El rey subió a un estrado más alto que los asientos de los demás; la princesa tenía su silla en un escalón más bajo, y miraba con susto a aquel hominicaco que le iban a dar para marido.

Meñique, sereno como una rosa, abrió su gran saco de cuero, metió el mango en el pico, lo puso en el lugar que marcó el rey, y le dijo: «¡Cava, pico, cava!»

Y el pico empezó a cavar, y el granito a saltar en pedazos, y en menos de un cuarto de hora quedó abierto un pozo de cien pies.

—¿Le parece a mi rey que este pozo es bastante hondo?

—Es hondo; pero no tiene agua.

—Agua tendrá—dijo Meñique. Metió el brazo en el gran saco de cuero, le quitó el musgo a la cáscara de nuez, y puso la cáscara en una fuente que habían llenado de flores. Y cuando ya estaba bien dentro de la tierra, dijo: «¡Brota, agua, brota!»

Y el agua empezó a brotar por entre las flores con un suave murmullo refrescó el aire del patio, y cayó en cascadas tan abundantes que al cuarto de hora ya el pozo estaba lleno, y fue preciso abrir un canal que llevase afuera el agua sobrante.

—Y ahora—dijo Meñique, poniendo en tierra una rodilla,—¿cree mi rey que he hecho todo lo que me pedía?

—Sí, marqués Meñique—respondió el rey,—y te daré la mitad de mi reino; o mejor, te compraré en lo que vale tu mitad, con la contribución que les voy a imponer a mis vasallos, que se alegrarán mucho de pagar porque su rey y señor tenga agua buena; pero con mi hija no te puedo casar, porque ésa es cosa en que yo solo no soy dueño.

—¿Y qué más quiere que haga, rey?—dijo Meñique, parándose en las puntas de los pies, con la manecita en la cadera, y mirando a la princesa cara a cara.

—Mañana se te dirá, marqués Meñique—le dijo el rey;—vete ahora a dormir a la mejor cama de mi palacio.

Pero Meñique, en cuanto se fue el rey, salió a buscar a sus hermanos, que parecían dos perros ratoneros, con las orejas cortadas.

—Díganme, hermanos, si no hice bien en querer saberlo todo, y ver de dónde venía el agua.

—Fortuna no más, fortuna—dijo Pablo.—La fortuna es ciega, y favorece a los necios.

—Hermanito—dijo Pedro,—con orejas o desorejado creo que está muy bien lo que has hecho, y quisiera que llegara aquí papá para que te viese.

Y Meñique se llevó a dormir a camas buenas a sus dos hermanos, a Pedro y a Pablo.

—IV—

El rey no pudo dormir aquella noche. No era el agradecimiento lo que le tenía despierto, sino el disgusto de casar a su hija con aquel picolín que cabía en una bota de su padre. Como buen rey que era, ya no quería cumplir lo que prometió; y le estaban zumbando en los oídos las palabras del marqués Meñique: «Señor rey, tu palabra es sagrada. La palabra de un hombre es ley, rey».

Mandó el rey a buscar a Pedro y a Pablo, porque ellos no más le podían decir quiénes eran los padres de Meñique, y si era Meñique persona de buen carácter y de modales finos, como quieren los suegros que sean sus yernos, porque la vida sin cortesía es más amarga que la cuasia y que la retama. Pedro dijo de Meñique muchas cosas buenas, que pusieron al rey de mal humor; pero Pablo dejó al rey muy contento, porque le dijo que el marqués era un pedante aventurero, un trasto con bigotes, una uña venenosa, un garbanzo lleno de ambición, indigno de casarse con señora tan principal como la hija del gran rey que le había hecho la honra de cortarle las orejas: «Es tan vano ese macacuelo—dijo Pablo—que se cree capaz de pelear con un gigante. Por aquí cerca hay uno que tiene muerta de miedo a la gente del campo, porque se les lleva para sus festines todas sus ovejas y sus vacas. Y Meñique no se cansa de decir que él puede echarse al gigante de criado.»

—Eso es lo que vamos a ver—dijo el rey satisfecho. Y durmió muy tranquilo lo que faltaba de la noche. Y dicen que sonreía en sueños, como si estuviera pensando en algo agradable.

En cuanto salió el sol, el rey hizo llamar a Meñique delante de toda su corte. Y vino Meñique fresco como la mañana, risueño como el cielo, galán como una flor.

—Yerno querido—dijo el rey,—un hombre de tu honradez no puede casarse con mujer tan rica como la princesa, sin ponerle casa grande, con criados que la sirvan como se debe servir en el palacio real. En este bosque hay un gigante de veinte pies de alto, que se almuerza un buey entero, y cuando tiene sed al mediodía se bebe un melonar. Figúrate qué hermoso criado no hará ese gigante con un sombrero de tres picos, una casaca galoneada, con charreteras de oro, y una alabarda de quince pies. Ese es el regalo que te pide mi hija antes de decidirse a casarse contigo.

—No es cosa fácil—respondió Meñique,—pero trataré de regalarle el gigante, para que le sirva de criado, con su alabarda de quince pies, y su sombrero de tres picos, y su casaca galoneada, con charreteras de oro.

Se fue a la cocina; metió en el gran saco de cuero el hacha encantada, un pan fresco, un pedazo de queso y un cuchillo; se echó el saco a la espalda, y salió andando por el bosque, mientras Pedro lloraba, y Pablo reía, pensando en que no volvería nunca su hermano del bosque del gigante.

En el bosque era tan alta la yerba que Meñique no alcanzaba a ver, y se puso a gritar a voz en cuello: «¡Eh, gigante, gigante! ¿dónde anda el gigante? Aquí está Meñique, que viene a llevarse al gigante muerto o vivo».

—Y aquí estoy yo—dijo el gigante, con un vocerrón que hizo encogerse a los árboles de miedo,—aquí estoy yo, que vengo a tragarte de un bocado.

—No estés tan de prisa, amigo—dijo Meñique, con una vocecita de flautín,—no estés tan de prisa, que yo tengo una hora para hablar contigo.

Y el gigante volvía a todos lados la cabeza, sin saber quién le hablaba, hasta que le ocurrió bajar los ojos, y allá abajo, pequeñito como un pitirre, vio a Meñique sentado en un tronco, con el gran saco de cuero entre las rodillas.

—¿Eres tú, grandísimo pícaro, el que me has quitado el sueño?—dijo el gigante, comiéndoselo con los ojos que parecían llamas.

—Yo soy, amigo, yo soy, que vengo a que seas criado mío.

—Con la punta del dedo te voy a echar allá arriba en el nido del cuervo, para que te saque los ojos, en castigo de haber entrado sin licencia en mi bosque.

—No estés tan de prisa, amigo, que este bosque es tan mío como tuyo; y si dices una palabra más, te lo echo abajo en un cuarto de hora.

—Eso quisiera ver—dijo el gigantón.

Meñique sacó su hacha, y le dijo: «¡Corta, hacha, corta!» Y el hacha cortó, tajó, astilló, derribó ramas, cercenó troncos, arrancó raíces, limpió la tierra en redondo, a derecha y a izquierda, y los árboles caían sobre el gigante como cae el granizo sobre los vidrios en el temporal.

—Para, para—dijo asustado el gigante,—¿quién eres tú, que puedes echarme abajo mi bosque?

—Soy el gran hechicero Meñique, y con una palabra que le diga a mi hacha te corta la cabeza. Tú no sabes con quién estás hablando. ¡Quieto donde estás!

Y el gigante se quedó quieto, con las manos a los lados, mientras Meñique abría su gran saco de cuero, y se puso a comer su queso y su pan.

—¿Qué es eso blanco que comes?—preguntó el gigante, que nunca había visto queso.

—Piedras como no más, y por eso soy más fuerte que tú, que comes la carne que engorda. Soy más fuerte que tú. Enséñame tu casa.

Y el gigante, manso como un perro, echó a andar por delante, hasta que llegó a una casa enorme, con una puerta donde cabía un barco de tres palos, y un balcón como un teatro vacío.

—Oye—le dijo Meñique al gigante:—uno de los dos tiene que ser amo del otro. Vamos a hacer un trato. Si yo no puedo hacer lo que tú hagas, yo seré criado tuyo; si tú no puedes hacer lo que haga yo, tú serás mi criado.

—Trato hecho—dijo el gigante;—me gustaría tener de criado un hombre como tú, porque me cansa pensar, y tú tienes cabeza para dos. Vaya, pues; ahí están mis dos cubos: ve a traerme el agua para la comida.

Meñique levantó la cabeza y vio los dos cubos, que eran como dos tanques, de diez pies de alto, y seis pies de un borde a otro. Más fácil le era a Meñique ahogarse en aquellos cubos que cargarlos.

—¡Hola!—dijo el gigante, abriendo la boca terrible;—a la primera ya estás vencido. Haz lo que yo hago, amigo, y cárgame el agua.

—¿Y para qué la he de cargar?—dijo Meñique.—Carga tú, que eres bestia de carga. Yo iré donde está el arroyo, y lo traeré en brazos, y te llenaré los cubos, y tendrás tu agua.

—No, no—dijo el gigante,—que ya me dejaste el bosque sin árboles, y ahora me vas a dejar sin agua que beber. Enciende el fuego, que yo traeré el agua.

Meñique encendió el fuego, y en el caldero que colgaba del techo fue echando el gigante un buey entero, cortado en pedazos, y una carga de nabos, y cuatro cestos de zanahorias, y cincuenta coles. Y de tiempo en tiempo espumaba el guiso con una sartén, y lo probaba, y le echaba sal y tomillo, hasta que lo encontró bueno.

—A la mesa, que ya está la comida—dijo el gigante;—y a ver si haces lo que hago yo, que me voy a comer todo este buey, y te voy a comer a ti de postres.

—Está bien, amigo—dijo Meñique. Pero antes de sentarse se metió debajo de la chaqueta la boca de su gran saco de cuero, que le llegaba del pescuezo a los pies.

Y el gigante comía y comía, y Meñique no se quedaba atrás, sólo que no echaba en la boca las coles, y las zanahorias, y los nabos, y los pedazos del buey, sino en el gran saco de cuero.

—¡Uf! ¡ya no puedo comer más!—dijo el gigante;—tengo que sacarme un botón del chaleco.

—Pues mírame a mí, gigante infeliz—dijo Meñique, y se echó una col entera en el saco.

—¡Uha!—dijo el gigante;—tengo que sacarme otro botón. ¡Qué estómago de avestruz tiene este hombrecito! Bien se ve que estás hecho a comer piedras.

—Anda, perezoso—dijo Meñique,—come como yo—y se echó en el saco un gran trozo de buey.

—¡Paff!—dijo el gigante,—se me saltó el tercer botón: ya no me cabe un chícharo: ¿cómo te va a ti, hechicero?

—¿A mí?—dijo Meñique;—no hay cosa más fácil que hacer un poco de lugar.

Y se abrió con el cuchillo de arriba abajo la chaqueta y el gran saco de cuero.

—Ahora te toca a ti—dijo al gigante;—haz lo que yo hago.

—Muchas gracias—dijo el gigante.—Prefiero ser tu criado. Yo no puedo digerir las piedras.

Besó el gigante la mano de Meñique en señal de respeto, se lo sentó en el hombro derecho, se echó al izquierdo un saco lleno de monedas de oro, y salió andando por el camino del palacio.

—V—

En el palacio estaban de gran fiesta, sin acordarse de Meñique, ni de que le debían el agua y la luz; cuando de repente oyeron un gran ruido, que hizo bailar las paredes, como si una mano portentosa sacudiese el mundo. Era el gigante, que no cabía por el portón, y lo había echado abajo de un puntapié. Todos salieron a las ventanas a averiguar la causa de aquel ruido, y vieron a Meñique sentado con mucha tranquilidad en el hombro del gigante, que tocaba con la cabeza el balcón donde estaba el mismo rey. Saltó al balcón Meñique, hincó una rodilla delante de la princesa y le habló así: «Princesa y dueña mía, tú deseabas un criado y aquí están dos a tus pies».

Este galante discurso, que fue publicado al otro día en el diario de la corte, dejó pasmado al rey, que no halló excusa que dar para que no se casara Meñique con su hija.

—Hija—le dijo en voz baja,—sacrifícate por la palabra de tu padre el rey.

—Hija de rey o hija de campesino—respondió ella,—la mujer debe casarse con quien sea de su gusto. Déjame, padre, defenderme en esto que me interesa. Meñique—siguió diciendo en alta voz la princesa,—eres valiente y afortunado, pero eso no basta para agradar a las mujeres.

—Ya lo sé, princesa y dueña mía; es necesario hacerles su voluntad, y obedecer sus caprichos.

—Veo que eres hombre de talento—dijo la princesa.—Puesto que sabes adivinar tan bien, voy a ponerte una última prueba, antes de casarme contigo. Vamos a ver quién es más inteligente, si tú o yo. Si pierdes, quedo libre para ser de otro marido.

Meñique la saludó con gran reverencia. La corte entera fue a ver la prueba a la sala del trono, donde encontraron al gigante sentado en el suelo con la alabarda por delante y el sombrero en las rodillas, porque no cabía en la sala de lo alto que era. Meñique le hizo una seña, y él echó a andar acurrucado, tocando el techo con la espalda y con la alabarda a rastras, hasta que llegó adonde estaba Meñique, y se echó a sus pies, orgulloso de que vieran que tenía a hombre de tanto ingenio por amo.

—Empezaremos con una bufonada—dijo la princesa.—Cuentan que las mujeres dicen muchas mentiras. Vamos a ver quien de los dos dice una mentira más grande. El primero que diga: «¡Eso es demasiado!» pierde.

—Por servirte, princesa y dueña mía, mentiré de juego y diré la verdad con toda el alma.

—Estoy segura—dijo la princesa—de que tu padre no tiene tantas tierras como el mío. Cuando dos pastores tocan el cuerno en las tierras de mi padre al anochecer, ninguno de los dos oye el cuerno del otro pastor.

—Eso es una bicoca—dijo Meñique.—Mi padre tiene tantas tierras que una ternerita de dos meses que entra por una punta es ya vaca lechera cuando sale por la otra.

—Eso no me asombra—dijo la princesa.—En tu corral no hay un toro tan grande como el de mi corral. Dos hombres sentados en los cuernos no pueden tocarse con un aguijón de veinte pies cada uno.

—Eso es una bicoca—dijo Meñique.—La cabeza del toro de mi casa es tan grande que un hombre montado en un cuerno no puede ver al que está montado en el otro.

—Eso no me asombra—dijo la princesa.—En tu casa no dan las vacas tanta leche como en mi casa, porque nosotros llenamos cada mañana veinte toneles, y sacamos de cada ordeño una pila de queso tan alta como la pirámide de Egipto.

—Eso es una bicoca—dijo Meñique.—En la lechería de mi casa hacen unos quesos tan grandes que un día la yegua se cayó en la artesa, y no la encontramos sino después de una semana. El pobre animal tenía el espinazo roto, y yo le puse un pino de la nuca a la cola, que le sirvió de espinazo nuevo. Pero una mañanita le salió un ramo al espinazo por encima de la piel, y el ramo creció tanto que yo me subí en él y toqué el cielo. Y en el cielo vi a una señora vestida de blanco, trenzando un cordón con la espuma del mar. Y yo me así del hilo, y el hilo se me reventó, y caí dentro de una cueva de ratones. Y en la cueva de ratones estaban tu padre y mi madre, hilando cada uno en su rueca, como dos viejecitos. Y tu padre hilaba tan mal que mi madre le tiró de las orejas hasta que se le caían a tu padre los bigotes.

—¡Eso es demasiado!—dijo la princesa.—¡A mi padre el rey nadie le ha tirado nunca de las orejas!

—¡Amo, amo!—dijo el gigante.—Ha dicho «¡Eso es demasiado!» La princesa es nuestra.

—VI—

—Todavía no—dijo la princesa, poniéndose colorada.—Tengo que ponerte tres enigmas, a que me los adivines, y si adivinas bien, enseguida nos casamos. Dime primero: ¿qué es lo que siempre está cayendo y nunca se rompe?

—¡Oh!—dijo Meñique;—mi madre me arrullaba con ese cuento: ¡es la cascada!

—Dime ahora—preguntó la princesa, ya con mucho miedo:—¿quién es el que anda todos los días el mismo camino y nunca se vuelve atrás?

—¡Oh!—dijo Meñique;—mi madre me arrullaba con ese cuento: ¡es el sol!

—El sol es dijo la princesa, blanca de rabia.—Ya no queda más que un enigma. ¿En qué piensas tú y no pienso yo? ¿qué es lo que yo pienso, y tú no piensas? ¿qué es lo que no pensamos ni tú ni yo?

Meñique bajó la cabeza como el que duda, y se le veía en la cara el miedo de perder.

—Amo—dijo el gigante;—si no adivinas el enigma, no te calientes las entendederas. Hazme una seña, y cargo con la princesa.

—Cállate, criado dijo Meñique;—bien sabes tú que la fuerza no sirve para todo. Déjame pensar.

—Princesa y dueña mía—dijo Meñique, después de unos instantes en que se oía correr la luz.—Apenas me atrevo a descifrar tu enigma, aunque veo en él mi felicidad. Yo pienso en que entiendo lo que me quieres decir, y tú piensas en que yo no lo entiendo. Tú piensas, como noble princesa que eres, en que este criado tuyo no es indigno de ser tu marido, y yo no pienso que haya logrado merecerte. Y en lo que ni yo ni tú pensamos es en que el rey tu padre y este gigante infeliz tienen tan pobres...

—Cállate—dijo la princesa;—aquí está mi mano de esposa, marqués Meñique.

—¿Qué es eso que piensas de mí, que lo quiero saber?—preguntó el rey.

—Padre y señor—dijo la princesa, echándose en sus brazos;—que eres el más sabio de los reyes, y el mejor de los hombres.

—Ya lo sé, ya lo sé—dijo el rey;—y ahora, déjenme hacer algo por el bien de mi pueblo. ¡Meñique, te hago duque!

—¡Viva mi amo y señor, el duque Meñique!—gritó el gigante, con una voz que puso azules de miedo a los cortesanos, quebró el estuco del techo, e hizo saltar los vidrios de las seis ventanas.

—VII—

En el casamiento de la princesa con Meñique no hubo mucho de particular, porque de los casamientos no se puede decir al principio, sino luego, cuando empiezan las penas de la vida, y se ve si los casados se ayudan y quieren bien, o si son egoístas y cobardes. Pero el que cuenta el cuento tiene que decir que el gigante estaba tan alegre con el matrimonio de su amo que les iba poniendo su sombrero de tres picos a todos los árboles que encontraba, y cuando salió el carruaje de los novios, que era de nácar puro, con cuatro caballos mansos como palomas, se echó el carruaje a la cabeza, con caballos y todo, y salió corriendo y dando vivas, hasta que los dejó a la puerta del palacio, como deja una madre a su niño en la cuna. Esto se debe decir, porque no es cosa que se ve todos los días.

Por la noche hubo discursos, y poetas que les dijeron versos de bodas a los novios, y lucecitas de color en el jardín, y fuegos artificiales para los criados del rey, y muchas guirnaldas y ramos de flores. Todos cantaban y hablaban, comían dulces, bebían refrescos olorosos, bailaban con mucha elegancia y honestidad al compás de una música de violines, con los violinistas vestidos de seda azul, y su ramito de violeta en el ojal de la casaca. Pero en un rincón había uno que no hablaba ni cantaba, y era Pablo, el envidioso, el paliducho, el desorejado, que no podía ver a su hermano feliz, y se fue al bosque para no oír ni ver, y en el bosque murió, porque los osos se lo comieron en la noche oscura.

Meñique era tan chiquitín que los cortesanos no supieron al principio si debían tratarlo con respeto o verlo como cosa de risa; pero con su bondad y cortesía se ganó el cariño de su mujer y de la corte entera, y cuando murió el rey, entró a mandar, y estuvo de rey cincuenta y dos años. Y dicen que mandó tan bien que sus vasallos nunca quisieron más rey que Meñique, que no tenía gusto sino cuando veía a su pueblo contento, y no les quitaba a los pobres el dinero de su trabajo para dárselo, como otros reyes, a sus amigos holgazanes, o a los matachines que lo defienden de los reyes vecinos. Cuentan de veras que no hubo rey tan bueno como Meñique.

Pero no hay que decir que Meñique era bueno. Bueno tenía que ser un hombre de ingenio tan grande; porque el que es estúpido no es bueno, y el que es bueno no es estúpido. Tener talento es tener buen corazón; el que tiene buen corazón, ése es el que tiene talento. Todos los pícaros son tontos. Los buenos son los que ganan a la larga. Y el que saque de este cuento otra lección mejor, vaya a contarlo en Roma.

Cada uno a su oficio

Fábula nueva del filósofo norteamericano Emerson

La montaña y la ardilla Tuvieron su querella: —«¡Váyase usted allá, presumidilla!» Dijo con furia aquélla; A lo que respondió la astuta ardilla: —«Sí que es muy grande usted, muy grande y bella; Mas de todas las cosas y estaciones Hay que poner en junto las porciones, Para formar, señora vocinglera, Un año y una esfera. Yo no sé que me ponga nadie tilde Por ocupar un puesto tan humilde. Si no soy yo tamaña Como usted, mi señora la montaña, Usted no es tan pequeña Como yo, ni a gimnástica me enseña. Yo negar no imagino Que es para las ardillas buen camino Su magnífica falda: Difieren los talentos a las veces: Ni yo llevo los bosques a la espalda, Ni usted puede, señora, cascar nueces.»

La Ilíada, de Homero

Hace dos mil quinientos años era ya famoso en Grecia el poema de la Ilíada. Unos dicen que lo compuso Homero, el poeta ciego de la barba de rizos, que andaba de pueblo en pueblo cantando sus versos al compás de la lira, como hacían los aedas de entonces. Otros dicen que no hubo Homero, sino que el poema lo fueron componiendo diferentes cantores. Pero no parece que pueda haber trabajo de muchos en un poema donde no cambia el modo de hablar, ni el de pensar, ni el de hacer los versos, y donde desde el principio hasta el fin se ve tan claro el carácter de cada persona que puede decirse quién es por lo que dice o hace, sin necesidad de verle el nombre. Ni es fácil que un mismo pueblo tenga muchos poetas que compongan los versos con tanto sentido y música como los de la Ilíada, sin palabras que falten o sobren; ni que todos los diferentes cantores tuvieran el juicio y grandeza de los cantos de Homero, donde parece que es un padre el que habla.

En la Ilíada no se cuenta toda la guerra de treinta años de Grecia contra Ilión, que era como le decían entonces a Troya; sino lo que pasó en la guerra cuando los griegos estaban todavía en la llanura asaltando a la ciudad amurallada, y se pelearon por celos los dos griegos famosos, Agamenón y Aquiles. A Agamenón le llamaban el Rey de los Hombres, y era como un rey mayor, que tenía más mando y poder que todos los demás que vinieron de Grecia a pelear contra Troya, cuando el hijo del rey troyano, del viejo Príamo, le robó la mujer a Menelao, que estaba de rey en uno de los pueblos de Grecia, y era hermano de Agamenón. Aquiles era el más valiente de todos los reyes griegos, y hombre amable y culto, que cantaba en la lira las historias de los héroes, y se hacía querer de las mismas esclavas que le tocaban de botín cuando se repartían los prisioneros después de sus victorias. Por una prisionera fue la disputa de los reyes, porque Agamenón se resistía a devolver al sacerdote troyano Crises su hija Criseis, como decía el sacerdote griego Calcas que se debía devolver, para que se calmase en el Olimpo, que era el cielo de entonces, la furia de Apolo, el dios del Sol, que estaba enojado con los griegos porque Agamenón tenía cautiva a la hija de un sacerdote: y Aquiles, que no le tenía miedo a Agamenón, se levantó entre todos los demás, y dijo que se debía hacer lo que Calcas quería, para que se acabase la peste de calor que estaba matando en montones a los griegos, y era tanta que no se veía el cielo nunca claro, por el humo de las piras en que quemaban los cadáveres. Agamenón dijo que devolvería a Criseis, si Aquiles le daba a Briseis, la cautiva que él tenía en su tienda. Y Aquiles le dijo a Agamenón «borracho de ojos de perro y corazón de venado», y sacó la espada de puño de plata para matarlo delante de los reyes; pero la diosa Minerva, que estaba invisible a su lado, le sujetó la mano, cuando tenía la espada a medio sacar. Y Aquiles echó al suelo su cetro de oro, y se sentó, y dijo que no pelearía más a favor de los griegos con sus bravos mirmidones, y que se iba a su tienda.

Así empezó la cólera de Aquiles, que es lo que cuenta la Ilíada, desde que se enojó en esa disputa, hasta que el corazón se le enfureció cuando los troyanos le mataron a su amigo Patroc quemándoles los barcos a los griegos y los tenía casi vencidos. No más que con dar Aquiles una voz desde el muro, se echaba atrás el ejército de Troya, como la ola cuando la empuja una corriente contraria de viento, y les temblaban las rodillas a los caballos troyanos. El poema entero está escrito para contar lo que sucedió a los griegos desde que Aquiles se dio por ofendido:—la disputa de los reyes,—el consejo de los dioses del Olimpo, en que deciden los dioses que los troyanos venzan a los griegos, en castigo de la ofensa de Agamenón a Aquiles,—el combate de Paris, hijo de Príamo, con Menelao, el esposo de Helena,—la tregua que hubo entre los dos ejércitos, y el modo con que el arquero troyano Pandaro la rompió con su flechazo a Menelao,—la batalla del primer día, en que el valentísimo Diomedes tuvo casi muerto a Eneas de una pedrada,—la visita de Héctor, el héroe de Troya a su esposa Andrómaca, que lo veía pelear desde el muro,—la batalla del segundo día, en que Diomedes huye en su carro de pelear, perseguido por Héctor vencedor,—la embajada que le mandan los griegos a Aquiles, para que vuelva a ayudarlos en los combates, porque desde que él no pelea están ganando los troyanos,—la batalla de los barcos, en que ni el mismo Ajax puede defender las naves griegas del asalto, hasta que Aquiles consiente en que Patroclo pelee con su armadura,—la muerte de Patroclo,—la vuelta de Aquiles al combate, con la armadura nueva que le hizo el dios Vulcano,—el desafío de Aquiles y Héctor,—la muerte de Héctor,—y las súplicas con que su padre Príamo logra que Aquiles le devuelva el cadáver, para quemarlo en Troya en la pira de honor, y guardar los huesos blancos en una caja de oro. Así se enojó Aquiles, y ésos fueron los sucesos de la guerra, hasta que se le acabó el enojo.

A Aquiles no lo pinta el poema como hijo de hombre, sino de la diosa del mar, de la diosa Tetis. Y eso no es muy extraño, porque todavía hoy dicen los reyes que el derecho de mandar en los pueblos les viene de Dios, que es lo que llaman «el derecho divino de los reyes», y no es más que una idea vieja de aquellos tiempos de pelea, en que los pueblos eran nuevos y no sabían vivir en paz, como viven en el cielo las estrellas, que todas tienen luz aunque son muchas, y cada una brilla aunque tenga al lado otra. Los griegos creían, como los hebreos, y como otros muchos pueblos, que ellos eran la nación favorecida por el creador del mundo, y los únicos hijos del cielo en la tierra. Y como los hombres son soberbios, y no quieren confesar que otro hombre sea más fuerte o más inteligente que ellos, cuando había un hombre fuerte o inteligente que se hacía rey por su poder, decían que era hijo de los dioses. Y los reyes se alegraban de que los pueblos creyesen esto; y los sacerdotes decían que era verdad, para que los reyes les estuvieran agradecidos y los ayudaran. Y así mandaban juntos los sacerdotes y los reyes.

Cada rey tenía en el Olimpo sus parientes, y era hijo, o sobrino, o nieto de un dios, que bajaba del cielo a protegerlo o a castigarlo, según le llevara a los sacerdotes de su templo muchos regalos o pocos; y el sacerdote decía que el dios estaba enojado cuando el regalo era pobre, o que estaba contento, cuando le habían regalado mucha miel y muchas ovejas. Así se ve en la Ilíada, que hay como dos historias en el poema, una en la tierra, y en el cielo otra; y que los dioses del cielo son como una familia, sólo que no hablan como personas bien criadas, sino que se pelean y se dicen injurias, lo mismo que los hombres en el mundo. Siempre estaba Júpiter, el rey de los dioses, sin saber qué hacer; porque su hijo Apolo quería proteger a los troyanos, y su mujer Juno a los griegos, lo mismo que su otra hija Minerva; y había en las comidas del cielo grandísimas peleas, y Júpiter le decía a Juno que lo iba a pasar mal si no se callaba enseguida, y Vulcano, el cojo, el sabio del Olimpo, se reía de los chistes y maldades de Apolo, el de pelo colorado, que era el dios travieso. Y los dioses subían y bajaban, a llevar y traer a Júpiter los recados de los troyanos y los griegos; o peleaban sin que se les viera en los carros de sus héroes favorecidos; o se llevaban en brazos por las nubes a su héroe para que no lo acabase de matar el vencedor, con la ayuda del dios contrario. Minerva toma la figura del viejo Néstor, que hablaba dulce como la miel, y aconseja a Agamenón que ataque a Troya. Venus desata el casco de Paris cuando el enemigo Menelao lo va arrastrando del casco por la tierra: y se lleva a Paris por el aire. Venus también se lleva a Eneas, vencido por Diomedes, en sus brazos blancos. En una escaramuza va Minerva guiando el carro de pelear del griego, y Apolo viene contra ella, guiando el carro troyano. Otra vez, cuando por engaño de Minerva dispara Pandaro su arco contra Menelao, la flecha terrible le entró poco a Menelao en la carne, porque Minerva la apartó al caer, como cuando una madre le espanta a su hijo de la cara una mosca. En la Ilíada están juntos siempre los dioses y los hombres, como padres e hijos. Y en el cielo suceden las cosas lo mismo que en la tierra; como que son los hombres los que inventan los dioses a su semejanza, y cada pueblo imagina un cielo diferente, con divinidades que viven y piensan lo mismo que el pueblo que las ha creado y las adora en los templos: porque el hombre se ve pequeño ante la naturaleza que lo crea y lo mata, y siente la necesidad de creer en algo poderoso, y de rogarle, para que lo trate bien en el mundo, y para que no le quite la vida. El cielo de los griegos era tan parecido a Grecia, que Júpiter mismo es como un rey de reyes, y una especie de Agamenón, que puede más que los otros, pero no hace todo lo que quiere, sino ha de oírlos y contentarlos, como tuvo que hacer Agamenón con Aquiles. En la Ilíada, aunque no lo parece, hay mucha filosofía, y mucha ciencia, y mucha política, y se enseña a los hombres, como sin querer, que los dioses no son en realidad más que poesías de la imaginación, y que los países no se pueden gobernar por el capricho de un tirano, sino por el acuerdo y respeto de los hombres principales que el pueblo escoge para explicar el modo con que quiere que lo gobiernen.

Pero lo hermoso de la Ilíada es aquella manera con que pinta el mundo, como si lo viera el hombre por primera vez, y corriese de un lado para otro llorando de amor, con los brazos levantados, preguntándole al cielo quién puede tanto, y dónde está el creador, y cómo compuso y mantuvo tantas maravillas. Y otra hermosura de la Ilíada es el modo de decir las cosas, sin esas palabras fanfarronas que los poetas usan porque les suenan bien; sino con palabras muy pocas y fuertes, como cuando Júpiter consintió en que los griegos perdieran algunas batallas, hasta que se arrepintiesen de la ofensa que le habían hecho a Aquiles, y «cuando dijo que sí, tembló el Olimpo». No busca Homero las comparaciones en las cosas que no se ven, sino en las que se ven: de modo que lo que él cuenta no se olvida, porque es como si se lo hubiera tenido delante de los ojos. Aquellos eran tiempos de pelear, en que cada hombre iba de soldado a defender a su país, o salía por ambición o por celos a atacar a los vecinos; y como no había libros entonces, ni teatros, la diversión era oír al aeda que cantaba en la lira las peleas de los dioses y las batallas de los hombres; y el aeda tenía que hacer reír con las maldades de Apolo y Vulcano, para que no se le cansase la gente del canto serio; y les hablaba de lo que la gente oía con interés, que eran las historias de los héroes y las relaciones de las batallas, en que el aeda decía cosas de médico y de político, para que el pueblo hallase gusto y provecho en oírlo, y diera buena paga y fama al cantor que le enseñaba en sus versos el modo de gobernarse y de curarse. Otra cosa que entre los griegos gustaba mucho era la oratoria, y se tenía como hijo de un dios al que hablaba bien, o hacía llorar o entender a los hombres. Por eso hay en la Ilíada tantas descripciones de combates, y tantas curas de heridas, y tantas arengas.

Todo lo que se sabe de los primeros tiempos de los griegos, está en la Ilíada. Llamaban rapsodas en Grecia a los cantores que iban de pueblo en pueblo, cantando la Ilíada y la Odisea, que es otro poema donde Homero cuenta la vuelta de Ulises. Y más poemas parece que compuso Homero, pero otros dicen que ésos no son suyos, aunque el griego Herodoto, que recogió todas las historias de su tiempo, trae noticias de ellos, y muchos versos sueltos, en la vida de Homero que escribió, que es la mejor de las ocho que hay escritas, sin que se sepa de cierto si Herodoto la escribió de veras, o si no la contó muy de prisa y sin pensar, como solía él escribir.

Se siente uno como gigante, o como si estuviera en la cumbre de un monte, con el mar sin fin a los pies, cuando lee aquellos versos de la Ilíada, que parecen de letras de piedra. En inglés hay muy buenas traducciones, y el que sepa inglés debe leer la Ilíada de Chapman, o la de Dodsley, o la de Landor, que tienen más de Homero que la de Pope, que es la más elegante. El que sepa alemán, lea la de Wolff, que es como leer el griego mismo. El que no sepa francés, apréndalo enseguida, para que goce de toda la hermosura de aquellos tiempos en la traducción de Leconte de Lisle, que hace los versos a la antigua, como si fueran de mármol. En castellano, mejor es no leer la traducción que hay, que es de Hermosilla; porque las palabras de la Ilíada están allí, pero no el fuego, el movimiento, la majestad, la divinidad a veces, del poema en que parece que se ve amanecer el mundo,—en que los hombres caen como los robles o como los pinos,—en que el guerrero Ajax defiende a lanzazos su barco de los troyanos más valientes,—en que Héctor de una pedrada echa abajo la puerta de una fortaleza, en que los dos caballos inmortales, Xantos y Balios, lloran de dolor cuando ven muerto a su amo Patroclo,—y las diosas amigas, Juno y Minerva, vienen del cielo en un carro que de cada vuelta de rueda atraviesa tanto espacio como el que un hombre sentado en un monte ve, desde su silla de roca, hasta donde el ciclo se junta con el mar.

Cada cuadro de la Ilíada es una escena como ésas. Cuando los reyes miedosos dejan solo a Aquiles en su disputa con Agamenón, Aquiles va a llorar a la orilla del mar, donde están desde hace diez años los barcos de los cien mil griegos que atacan a Troya: y la diosa Tetis sale a oírlo, como una bruma que se va levantando de las olas. Tetis sube al cielo, y Júpiter le promete, aunque se enoje Juno, que los troyanos vencerán a los griegos hasta que los reyes se arrepientan de la ofensa a Aquiles. Grandes guerreros hay entre los griegos: Ulises, que era tan alto que andaba entre los demás hombres como un macho entre el rebaño de carneros; Ajax, con el escudo de ocho capas, siete de cuero y una de bronce; Diomedes, que entra en la pelea resplandeciente, devastando como un león hambriento en un rebaño:—pero mientras Aquiles esté ofendido, los vencedores serán los guerreros de Troya: Héctor, el hijo de Príamo; Eneas, el hijo de la diosa Venus; Sarpedón, el más valiente de los reyes que vino a ayudar a Troya, el que subió al cielo en brazos del Sueño y de la Muerte, a que lo besase en la frente su padre Júpiter, cuando lo mató Patroclo de un lanzazo. Los dos ejércitos se acercan a pelear: los griegos, callados, escudo contra escudo; los troyanos dando voces, como ovejas que vienen balando por sus cabritos. Paris desafía a Menelao, y luego se vuelve atrás; pero la misma hermosísima Helena le llama cobarde, y Paris, el príncipe bello que enamora a las mujeres, consiente en pelear, carro a carro, contra Menelao, con lanza, espada y escudo: vienen los heraldos, y echan suertes con dos piedras en un casco, para ver quién disparará primero su lanza. Paris tira el primero, pero Menelao se lo lleva arrastrando, cuando Venus le desata el casco de la barba, y desaparece con Paris en las nubes. Luego es la tregua; hasta que Minerva, vestida como el hijo del troyano Antenor, le aconseja con alevosía a Pandaro que dispare la flecha contra Menelao, la flecha del arco enorme de dos cuernos y la juntura de oro, para que los troyanos queden ante el mundo por traidores, y sea más fácil la victoria de los griegos, los protegidos de Minerva. Dispara Pandaro la flecha: Agamenón va de tienda en tienda levantando a los reyes: entonces es la gran pelea en que Diomedes hiere al mismo dios Marte, que sube al cielo con gritos terribles en una nube de trueno, como cuando sopla el viento del sur; entonces es la hermosa entrevista de Héctor y Andrómaca, cuando el niño no quiere abrazar a Héctor porque le tiene miedo al casco de plumas, y luego juega con el casco, mientras Héctor le dice a Andrómaca que cuide de las cosas de la casa, cuando él vuelva a pelear. Al otro día Héctor y Ajax pelean como jabalíes salvajes hasta que el cielo se oscurece: pelean con piedras cuando ya no tienen lanza ni espada: los heraldos los vienen a separar, y Héctor le regala su espada de puño fino a Ajax, y Ajax le regala a Héctor un cinturón de púrpura.

Esa noche hay banquete entre los griegos, con vinos de miel y bueyes asados; y Diomedes y Ulises entran solos en el campo enemigo a espiar lo que prepara Troya, y vuelven, manchados de sangre, con los caballos y el carro del rey tracio. Al amanecer, la batalla es en el murallón que han levantado los griegos en la playa frente a sus buques. Los troyanos han vencido a los griegos en el llano. Ha habido cien batallas sobre los cuerpos de los héroes muertos. Ulises defiende el cuerpo de Diomedes con su escudo, y los troyanos le caen encima como los perros al jabalí. Desde los muros disparan sus lanzas los reyes griegos contra Héctor victorioso, que ataca por todas partes. Caen los bravos, los de Troya y los de Grecia, como los pinos a los hachazos del leñador. Héctor va de una puerta a otra, como león que tiene hambre. Levanta una piedra de punta que dos hombres no podían levantar, echa abajo la puerta mayor, y corre por sobre los muertos a asaltar los barcos. Cada troyano lleva una antorcha, para incendiar las naves griegas: Ajax, cansado de matar, ya no puede resistir el ataque en la proa de su barco, y dispara de atrás, de la borda: ya el cielo se enrojece con el resplandor de las llamas. Y Aquiles no ayuda todavía a los griegos: no atiende a lo que le dicen los embajadores de Agamenón: no embraza el escudo de oro, no se cuelga del hombro la espada, no salta con los pies ligeros en el carro, no empuña la lanza que ningún hombre podía levantar, la lanza Pelea. Pero le ruega su amigo Patroclo, y consiente en vestirlo con su armadura, y dejarlo ir a pelear. A la vista de las armas de Aquilea, a la vista de los mirmidones, que entran en la batalla apretados como las piedras de un muro, se echan atrás los troyanos miedosos. Patroclo se mete entre ellos, y les mata nueve héroes de cada vuelta del carro. El gran Sarpedón le sale al camino, y con la lanza le atraviesa Patroclo las sienes. Pero olvidó Patroclo el encargo de Aquiles, de que no se llegase muy cerca de los muros. Apolo invencible lo espera al pie de los muros, se le sube al carro, lo aturde de un golpe en la cabeza, echa al suelo el casco de Aquiles, que no había tocado el suelo jamás, le rompe la lanza a Patroclo, y le abre el coselete, para que lo hiera Héctor. Cayó Patroclo, y los caballos divinos lloraron. Cuando Aquiles vio muerto a su amigo, se echó por la tierra, se llenó de arena la cabeza y el rostro, se mesaba a grandes gritos la melena amarilla. Y cuando le trajeron a Patroclo en un ataúd, lloró Aquiles. Subió al cielo su madre, para que Vulcano le hiciera un escudo nuevo, con el dibujo de la tierra y el cielo, y el mar y el sol, y la luna y todos los astros, y una ciudad en paz y otra en guerra, y un viñedo cuando están recogiendo la uva madura, y un niño cantando en una arpa, y una boyada que va a arar, y danzas y músicas de pastores, y alrededor, como un río, el mar: y le hizo un coselete que lucía como el fuego, y un casco con la visera de oro. Cuando salió al muro a dar las tres voces, los troyanos se echaron en tres oleadas contra la ciudad, los caballos rompían con las ancas el carro espantados, y morían hombres y brutos en la confusión, no más que de ver sobre el muro a Aquiles, con una llama sobre la cabeza que resplandecía como el sol de otoño. Ya Agamenón se ha arrepentido, ya el consejo de reyes le han devuelto a Briseis, que llora al ver muerto a Patroclo, porque fue amable y bueno.

Al otro día, al salir el sol, la gente de Troya, como langostas que escapan del incendio, entra aterrada en el río, huyendo de Aquiles, que mata lo mismo que siega la hoz, y de una vuelta del carro se lleva a doce cautivos. Tropieza con Héctor; pero no pueden pelear, porque los dioses les echan de lado las lanzas. En el río era Aquiles como un gran delfín, y los troyanos se despedazaban al huirle, como los peces. De los muros le ruega a Héctor su padre viejo que no pelee con Aquiles: se lo ruega su madre. Aquiles llega: Héctor huye: tres veces le dan vuelta a Troya en los carros. Todo Troya está en los muros, el padre mesándose con las dos manos la barba; la madre con los brazos tendidos, llorando y suplicando. Se para Héctor, y le habla a Aquiles antes de pelear, para que no se lleve su cuerpo muerto si lo vence. Aquiles quiere el cuerpo de Héctor, para quemarlo en los funerales de su amigo Patroclo. Pelean. Minerva está con Aquiles: le dirige los golpes: le trae la lanza, sin que nadie la vea: Héctor, sin lanza ya, arremete contra Aquiles como águila que baja del cielo, con las garras tendidas, sobre un cadáver: Aquiles le va encima, con la cabeza baja, y la lanza Pelea brillándole en la mano como la estrella de la tarde. Por el cuello le mete la lanza a Héctor, que cae muerto, pidiendo a Aquiles que dé su cadáver a Troya. Desde los muros han visto la pelea el padre y la madre. Los griegos vienen sobre el muerto, y lo lancean, y lo vuelven con los pies de un lado a otro, y se burlan. Aquiles manda que le agujereen los tobillos, y metan por los agujeros dos tiras de cuero: y se lo lleva en el carro, arrastrando.

Y entonces levantaron con leños una gran pira para quemar el cuerpo de Patroclo. A Patroclo lo llevaron a la pira en procesión, y cada guerrero se cortó un guedejo de sus cabellos, y lo puso sobre el cadáver; y mataron en sacrificio cuatro caballos de guerra y dos perros; y Aquiles mató con su mano los doce prisioneros y los echó a la pira: y el cadáver de Héctor lo dejaron a un lado, como un perro muerto: y quemaron a Patroclo, enfriaron con vino las cenizas, y las pusieron en una urna de oro. Sobre la urna echaron tierra, hasta que fue como un monte. Y Aquiles amarraba cada mañana por los pies a su carro a Héctor, y le daba vuelta al monte tres veces. Pero a Héctor no se le lastimaba el cuerpo, ni se le acababa la hermosura, porque desde el Olimpo cuidaban de él Venus y Apolo.

Y entonces fue la fiesta de los funerales, que duró doce días: primero una carrera con los carros de pelear, que ganó Diomedes; luego una pelea a puñetazos entre dos, hasta que quedó uno como muerto; después una lucha a cuerpo desnudo, de Ulises con Ajax; y la corrida de a pie, que ganó Ulises; y un combate con escudo y lanza; y otro de flechas, para ver quién era el mejor flechero; y otro de lanceadores, para ver quién tiraba más lejos la lanza.

Y una noche, de repente, Aquiles oyó ruido en su tienda, y vio que era Príamo, el padre de Héctor, que había venido sin que lo vieran, con el dios Mercurio,—Príamo, el de la cabeza blanca y la barba blanca,—Príamo, que se le arrodilló a los pies, y le besó las manos muchas veces, y le pedía llorando el cadáver de Héctor. Y Aquiles se levantó, y con sus brazos alzó del suelo a Príamo; y mandó que bañaran de ungüentos olorosos el cadáver de Héctor, y que lo vistiesen con una de las túnicas del gran tesoro que le traía de regalo Príamo; y por la noche comió carne y bebió vino con Príamo, que se fue a acostar por primera vez, porque tenía los ojos pesados. Pero Mercurio le dijo que no debía dormir entre los enemigos, y se lo llevó otra vez a Troya sin que los vieran los griegos.

Y hubo paz doce días, para que los troyanos le hicieran el funeral a Héctor. Iba el pueblo detrás, cuando llegó Príamo con él; y Príamo los injuriaba por cobardes, que habían dejado matar a su hijo; y las mujeres lloraban, y los poetas iban cantando, hasta que entraron en la casa. Y lo pusieron en su cama de dormir. Y vino Andrómaca su mujer, y le habló al cadáver. Luego vino su madre Hécuba, y lo llamó hermoso y bueno. Después Helena le habló, y lo llamó cortés y amable. Y todo el pueblo lloraba cuando Príamo se acercó a su hijo, con las manos al cielo, temblándole la barba, y mandó que trajeran leños para la pira. Y nueve días estuvieron trayendo leños, hasta que la pira era más alta que los muros de Troya. Y la quemaron, y apagaron el fuego con vino, y guardaron las cenizas de Héctor en una caja de oro, y cubrieron la caja con un manto de púrpura, y lo pusieron todo en un ataúd, y encima le echaron mucha tierra, hasta que pareció un monte. Y luego hubo gran fiesta en el palacio del rey Príamo. Así acaba la Ilíada, y el cuento de la cólera de Aquiles.

Un juego nuevo y otros viejos

Ahora hay en los Estados Unidos un juego muy curioso, que llaman el juego del burro. En verano, cuando se oyen muchas carcajadas en una casa, es que están jugando al burro. No lo juegan los niños sólo, sino las personas mayores. Y es lo más fácil de hacer. En una hoja de papel grande o en un pedazo de tela blanca se pinta un burro, como del tamaño de un perro. Con carbón vegetal se le puede pintar, porque el carbón de piedra no pinta, sino el otro, el que se hace quemando debajo de una pila de tierra la madera de los árboles. O con un pincel mojado en tinta se puede dibujar también el burro, porque no hay que pintar de negro la figura toda, sino las líneas de afuera, el contorno no más. Se pinta todo el burro, menos la cola. La cola se pinta aparte, en un pedazo de papel o de tela, y luego se recorta, para que parezca una cola de verdad. Y ahí está el juego, en poner la cola al burro donde debe estar. Lo que no es tan fácil como parece; porque al que juega le vendan los ojos, y le dan tres vueltas antes de dejarlo andar. Y él anda, anda; y la gente sujeta la risa. Y unos le clavan al burro la cola en la pezuña, o en las costillas, o en la frente. Y otros la clavan en la hoja de la puerta, creyendo que es el burro.

Dicen en los Estados Unidos que este juego es nuevo, y nunca lo ha habido antes; pero no es muy nuevo, sino otro modo de jugar a la gallina ciega. Es muy curioso; los niños de ahora juegan lo mismo que los niños de antes; la gente de los pueblos que no se han visto nunca, juegan a las mismas cosas. Se habla mucho de los griegos y de los romanos, que vivieron hace dos mil años; pero los niños romanos jugaban a las bolas, lo mismo que nosotros, y las niñas griegas tenían muñecas con pelo de verdad, como las niñas de ahora. En la lámina están unas niñas griegas, poniendo sus muñecas delante de la estatua de Diana, que era como una santa de entonces; porque los griegos creían también que en cielo había santos, y a esta Diana le rezaban las niñas, para que las dejase vivir y las tuviese siempre lindas. No eran las muñecas sólo lo que le llevaban los niños, porque ese caballero de la lámina que mira a la diosa con cara de emperador, le trae su cochecito de madera, para que Diana se monte en el coche cuando salga a cazar, como dicen que salía todas las mañanas. Nunca hubo Diana ninguna, por supuesto. Ni hubo ninguno de los otros dioses a que les rezaban los griegos, en versos muy hermosos, y con procesiones y cantos. Los griegos fueron como todos los pueblos nuevos, que creen que ellos son los amos del mundo, lo mismo que creen los niños; y como ven que del cielo vienen el sol y la lluvia, y que la tierra da el trigo y el maíz, y que en los montes hay pájaros y animales buenos para comer, les rezan a la tierra y a la lluvia, y al monte y al sol, y les ponen nombres de hombres y mujeres, y los pintan con figura humana, porque creen que piensan y quieren lo mismo que ellos, y que deben tener su misma figura. Diana era la diosa del monte. En el museo del Louvre de París hay una estatua de Diana muy hermosa, donde va Diana cazando con su perro, y está tan bien que parece que anda. Las piernas no más son como de hombre, para que se vea que es diosa que camina mucho. Y las niñas griegas querían a su muñeca tanto, que cuando se morían las enterraban con las muñecas.

Todos los juegos no son tan viejos como las bolas, ni como las muñecas, ni como el cricket, ni como la pelota, ni como el columpio, ni como los saltos. La gallina ciega no es tan vieja, aunque hace como mil años que se juega en Francia. Y los niños no saben, cuando les vendan los ojos, que este juego se juega por un caballero muy valiente que hubo en Francia, que se quedó ciego un día de pelea y no soltó la espada ni quiso que lo curasen, sino siguió peleando hasta morir: ése fue el caballero Colin-Maillard. Luego el rey mandó que en las peleas de juego, que se llamaban torneos, saliera siempre a pelear un caballero con los ojos vendados, para que la gente de Francia no se olvidara de aquel gran valor. Y ahí vino el juego.

Lo que no parece por cierto cosa de hombres es esa diversión en que están entretenidos los amigos de Enrique III, que también fue rey de Francia, pero no un rey bravo y generoso como Enrique IV de Navarra, que vino después, sino un hombrecito ridículo, como esos que no piensan más que en peinarse y empolvarse como las mujeres, y en recortarse en pico la barba. En eso pasaban la vida los amigos del rey: en jugar y en pelearse por celos con los bufones de palacio, que les tenían odio por holgazanes, y se lo decían cara a cara. La pobre Francia estaba en la miseria, y el pueblo trabajador pagaba una gran contribución, para que el rey y sus amigos tuvieran espadas de puño de oro y vestidos de seda. Entonces no había periódicos que dijeran la verdad. Los bufones eran entonces algo como los periódicos, y los reyes no los tenían sólo en sus palacios para que los hicieran reír, sino para que averiguasen lo que sucedía, y les dijesen a los caballeros las verdades, que los bufones decían como en chiste, a los caballeros y a los mismos reyes. Los bufones eran casi siempre hombres muy feos, o flacos, o gordos, o jorobados. Uno de los cuadros más tristes del mundo es el cuadro de los bufones que pintó el español Zamacois. Todos aquellos hombres infelices están esperando a que el rey los llame para hacerle reír, con sus vestidos de picos y de campanillas, de color de mono o de cotorra.

Desnudos como están son más felices que ellos esos negros que bailan en la otra lámina la danza del palo. Los pueblos, lo mismo que los niños, necesitan de tiempo en tiempo algo así como correr mucho, reírse mucho y dar gritos y saltos. Es que en la vida no se puede hacer todo lo que se quiere, y lo que se va quedando sin hacer sale así de tiempo en tiempo, como una locura. Los moros tienen una fiesta de caballos que llaman la «fantasía». Otro pintor español ha pintado muy bien la fiesta: el pobre Fortuny. Se ve en el cuadro los moros que entran a escape en la ciudad, con los caballos tan locos como ellos, y ellos disparando al aire sus espingardas, tendidos sobre el cuello de sus animales, besándolos, mordiéndolos, echándose al suelo sin parar la carrera, y volviéndose a montar. Gritan como si se les abriese el pecho. El aire se ve oscuro de la pólvora. Los hombres de todos los países, blancos o negros, japoneses o indios, necesitan hacer algo hermoso y atrevido, algo de peligro y movimiento, como esa danza del palo de los negros de Nueva Zelandia. En Nueva Zelandia hay mucho calor, y los negros de allí son hombres de cuerpo arrogante, como los que andan mucho a pie, y gente brava, que pelea por su tierra tan bien como danza en el palo. Ellos suben y bajan por las cuerdas, y se van enroscando hasta que la cuerda está a la mitad, y luego se dejan caer. Echan la cuerda a volar, lo mismo que un columpio, y se sujetan de una mano, de los dientes, de un pie, de la rodilla. Rebotan contra el palo, como si fueran pelotas. Se gritan unos a otros y se abrazan.

Los indios de México tenían, cuando vinieron los españoles, esa misma danza del palo. Tenían juegos muy lindos los indios de México. Eran hombres muy finos y trabajadores, y no conocían la pólvora y las balas como los soldados del español Cortés, pero su ciudad era como de plata, y la plata misma la labraban como un encaje, con tanta delicadeza como en la mejor joyería. En sus juegos eran tan ligeros y originales como en sus trabajos. Esa danza del palo fue entre los indios una diversión de mucha agilidad y atrevimiento; porque se echaban desde lo alto del palo, que tenía unas veinte varas, y venían por el aire dando volteos y haciendo pruebas de gimnasio sin sujetarse más que con la soga, que ellos tejían muy fina y fuerte, y llamaban metate. Dicen que estremecía ver aquel atrevimiento; y un libro viejo cuenta que era «horrible y espantoso, que llena de congojas y asusta el mirarlo».

Los ingleses creen que el juego del palo es cosa suya, y que ellos no más saben lucir su habilidad en las ferias con el garrote que empuñan por una punta y por el medio; o con la porra, que juegan muy bien. Los isleños de las Canarias, que son gente de mucha fuerza, creen que el palo no es invención del inglés, sino de las islas; y sí que es cosa de verse un isleño jugando al palo, y haciendo el molinete. Lo mismo que el luchar, que en las Canarias les enseñan a los niños en las escuelas. Y la danza del palo encintado; que es un baile muy difícil en que cada hombre tiene una cinta de un color, y la va trenzando y destrenzando alrededor del palo, haciendo lazos y figuras graciosas, sin equivocarse nunca. Pero los indios de México jugaban al palo tan bien como el inglés más rubio, o el canario de más espaldas; y no era sólo el defenderse con él lo que sabían, sino jugar con el palo a equilibrios, como los que hacen ahora los japoneses y los moros kabilas. Y ya van cinco pueblos que han hecho lo mismo que los indios: los de Nueva Zelandia, los ingleses, los canarios, los japoneses y los moros. Sin contar la pelota, que todas los pueblos la juegan, y entre los indios era una pasión, como que creyeron que el buen jugador era hombre venido del ciclo, y que los dioses mexicanos, que eran diferentes de los dioses griegos, bajaban a decirle cómo debía tirar la pelota y recogerla. Lo de la pelota, que es muy curioso, será para otro día.

Ahora contamos lo del palo, y lo de los equilibrios que los indios hacían con él, que eran de grandísima dificultad. Los indios se acostaban en la tierra, como los japoneses de los circos cuando van a jugar a las bolas o al barril; y en el palo, atravesado sobre las plantas de los pies, sostenían hasta cuatro hombres, que es más que lo de los moros, porque a los moros los sostiene el más fuerte de ellos sobre los hombros, pero no sobre la planta de los pies. Tzaá le decían a este juego: dos indios se subían primero en las puntas del palo, dos más se encaramaban sobre estos dos, y los cuatro hacían sin caerse muchas suertes y vueltas. Y los indios tenían su ajedrez, y sus jugadores de manos, que se comían la lana encendida y la echaban por la nariz: pero eso, como la pelota, será para otro día. Porque con los cuentos se ha de hacer lo que decía Chichá, la niña bonita de Guatemala:

—¿Chichá, por qué te comes esa aceituna tan despacio?

—Porque me gusta mucho.

Bebé y el señor don Pomposo

Bebé es un niño magnífico, de cinco años. Tiene el pelo muy rubio, que le cae en rizos por la espalda, como en la lámina de los Hijos del Rey Eduardo, que el pícaro Gloucester hizo matar en la Torre de Londres, para hacerse él rey. A Bebé lo visten como al duquecito Fauntleroy, el que no tenía vergüenza de que lo vieran conversando en la calle con los niños pobres. Le ponen pantaloncitos cortos ceñidos a la rodilla, y blusa con cuello de marinero, de dril blanco como los pantalones, y medias de seda colorada, y zapatos bajos. Como lo quieren a él mucho, él quiere mucho a los demás. No es un santo, ¡oh, no!: le tuerce los ojos a su criada francesa cuando no le quiere dar más dulces, y se sentó una vez en visita con las pierna cruzadas, y rompió un día un jarrón muy hermoso, corriendo detrás de un gato. Pero en cuanto ve un niño descalzo le quiere dar todo lo que tiene: a su caballo le lleva azúcar todas las mañanas, y lo llama «caballito de mi alma»; con los criados viejos se está horas y horas, oyéndoles los cuentos de su tierra de África, de cuando ellos eran príncipes y reyes. Y tenían muchas vacas y muchos elefantes: y cada vez que ve Bebé a su mamá, le echa el bracito por la cintura, o se le sienta al lado en la banqueta, a que le cuente cómo crecen las flores, y de dónde le viene la luz al sol y, de qué está hecha la aguja con que cose, y si es verdad que la seda de su vestido la hacen unos gusanos, y si los gusanos van fabricando la tierra, como dijo ayer en la sala aquel señor de espejuelos. Y la madre te dice que sí, que hay unos gusanos que se fabrican unas casitas de seda, largas y redondas, que se llaman capullos; y que es hora de irse a dormir, como los gusanitos, que se meten en el capullo, hasta que salen hechos mariposas.

Y entonces sí que está lindo Bebé, a la hora de acostarse con sus mediecitas caídas, y su color de rosa, como los niños que se bañan mucho, y su camisola de dormir: lo mismo que los angelitos de las pinturas, un angelito sin alas. Abraza mucho a su madre, la abraza muy fuerte, con la cabecita baja, como si quisiera quedarse en su corazón. Y da brincos y vueltas de carnero, y salta en el colchón con los brazos levantados, para ver si alcanza a la mariposa azul que está pintada en el techo. Y se pone a nadar como en el baño; o a hacer como que cepilla la baranda de la cama, porque va a ser carpintero; o rueda por la cama hecho un carretel, con los rizos rubios revueltos con las medias coloradas. Pero esta noche Bebé está muy serio, y no da volteretas como todas las noches, ni se le cuelga del cuello a su mamá para que no se vaya, ni le dice a Luisa, a la francesita, que le cuente el cuento del gran comelón que se murió solo y se comió un melón. Bebé cierra los ojos; pero no está dormido. Bebé está pensando.

La verdad es que Bebé tiene mucho en qué pensar, porque va de viaje a París, como todos los años, para que los médicos buenos le digan a su mamá las medicinas que le van a quitar la tos, esa tos mala que a Bebé no le gusta oír: se le aguan los ojos a Bebé en cuanto oye toser a su mamá: y la abraza muy fuerte, muy fuerte, como si quisiera sujetarla. Esta vez Bebé no va solo a París, porque él no quiere hacer nada solo, como el hombre del melón, sino con un primito suyo que no tiene madre. Su primito Raúl va con él a París, a ver con él al hombre que llama a los pájaros, y la tienda del Louvre, donde les regalan globos a los niños, y el teatro Guiñol, donde hablan los muñecos, y el policía se lleva preso al ladrón, y el hombre bueno le da un coscorrón al hombre malo. Raúl va con Bebé a París. Los dos juntos se van el sábado en el vapor grande, con tres chimeneas. Allí en el cuarto está Raúl con Bebé, el pobre Raúl, que no tiene el pelo rubio, ni va vestido de duquecito, ni lleva medías de seda colorada.

Bebé y Raúl han hecho hoy muchas visitas: han ido con su mamá a ver a los ciegos, que leen con los dedos, en unos libros con las letras muy altas: han ido a la calle de los periódicos, a ver como los niños pobres que no tienen casa donde dormir, compran diarios para venderlos después, y pagar su casa: han ido a un hotel elegante, con criados de casaca azul y pantalón amarillo, a ver a un señor muy flaco y muy estirado, el tío de mamá, el señor Don Pomposo. Bebé está pensando en la visita del señor Don Pomposo. Bebé está pensando.

Con los ojos cerrados, él piensa: él se acuerda de todo. ¡Qué largo, qué largo el tío de mamá, como los palos del telégrafo! ¡Qué leontina tan grande y tan suelta, como la cuerda de saltar! ¡Qué pedrote tan feo, como un pedazo de vidrio, el pedrote de la corbata! ¡Y a mamá no la dejaba mover, y le ponía un cojín detrás de la espalda, y le puso una banqueta en los pies. Y le hablaba como dicen que les hablan a las reinas! Bebé se acuerda de lo que dice el criado viejito, que la gente le habla así a mamá, porque mamá es muy rica, y que a mamá no le gusta eso, porque mamá es buena.

Y Bebé vuelve a pensar en lo sucedió en la visita. En cuanto entró en el cuarto el señor Don Pomposo le dio la mano, como se la dan los hombres a los papás; le puso el sombrerito en la cama, como si fuera una cosa santa, y le dio muchos besos, unos besos feos, que se le pegaban a la cara, como si fueran manchas. Y a Raúl, al pobre Raúl, ni lo saludó, ni le quitó el sombrero, ni le dio un beso. Raúl estaba metido en un sillón, con el sombrero en la mano, y con los ojos muy grandes. Y entonces se levantó Don Pomposo del sofá colorado: «Mira, mira, Bebé, lo que te tengo guardado: esto cuesta mucho dinero, Bebé: esto es para que quieras mucho a tu tío». Y se sacó del bolsillo un llavero como con treinta llaves, y abrió una gaveta que olía a lo que huele el tocador de Luisa, y le trajo a Bebé un sable dorado—¡oh, que sable! ¡oh, qué gran sable!—y le abrochó por la cintura el cinturón de charol—¡oh, qué cinturón tan lujoso!—y le dijo: «Anda, Bebé: mírate al espejo; ése es un sable muy rico: eso no es más que para Bebé, para el niño». Y Bebé, muy contento, volvió la cabeza adonde estaba Raúl, que lo miraba, miraba al sable, con los ojos más grandes que nunca, y con la cara muy triste, como si se fuera a morir:—¡oh, que sable tan feo, tan feo! ¡oh, qué tío tan malo! En todo eso estaba pensando Bebé. Bebé estaba pensando.

El sable está allí, encima del tocador. Bebé levanta la cabeza poquito a poco, para que Luisa no lo oiga, y ve el puño brillante como si fuera de sol, porque la luz de la lámpara da toda en el puño. Así eran los sables de los generales el día de la procesión, lo mismo que el de él. El también, cuando sea grande, va a ser general, con un vestido de dril blanco, y un sombrero con plumas, y muchos soldados detrás, y él en un caballo morado, como el vestido que tenía el obispo. El no ha visto nunca caballos morados, pero se lo mandarán a hacer. Y a Raúl ¿quién le manda hacer caballos? Nadie, nadie: Raúl no tiene mamá que le compre vestidos de duquecito: Raúl no tiene tíos largos que le compren sables. Bebé levanta la cabecita poco a poco: Raúl está dormido: Luisa se ha ido a su cuarto a ponerse olores. Bebé se escurre de la cama, va al tocador en la punta de los pies, levanta el sable despacio, para que no haga ruido... Y ¿qué hace, qué hace Bebé? ¡va riéndose, va riéndose el pícaro! hasta que llega a la almohada de Raúl, y le pone el sable dorado en la almohada.

La última página

La Edad de Oro se despide hoy con pena de sus amigos. Se puso a escribir largo el hombre de La Edad de Oro, como quien escribe una carta de cariño para persona a quien quiere mucho, y sucedió que escribió más de lo que cabía en las treinta y dos páginas. Treinta y dos páginas es de veras poco para conversar con los niños queridos, con los que han de ser mañana hábiles como Meñique, y valientes como Bolívar: poetas como Homero ya no podrán ser, porque estos tiempos no son como los de antes, y los aedas de ahora no han de cantar guerras bárbaras de pueblo con pueblo para ver cuál puede más, ni peleas de hombre con hombre para ver quién es más fuerte: lo que ha de hacer el poeta de ahora es aconsejar a los hombres que se quieran bien, y pintar todo lo hermoso del mundo de manera que se vea en los versos como si estuviera pintado con colores, y castigar con la poesía, como con un látigo, a los que quieran quitar a los hombres su libertad, o roben con leyes pícaras el dinero de los pueblos, o quieran que los hombres de su país les obedezcan como ovejas y les laman la mano como perros. Los versos no se han de hacer para decir que se está contento o se está triste, sino para ser útil al mundo, enseñándole que la naturaleza es hermosa, que la vida es un deber, que la muerte no es fea, que nadie debe estar triste ni acobardarse mientras haya libros en las librerías, y luz en el ciclo, y amigos, y madres. El que tenga penas, lea las Vidas Paralelas de Plutarco, que dan deseos de ser como aquellos hombres de antes, y mejor, porque ahora la tierra ha vivido más, y se puede ser hombre de más amor y delicadeza. Antes todo se hacía con los puños: ahora, la fuerza está en el saber, más que en los puñetazos; aunque es bueno aprender a defenderse, porque siempre hay gente bestial en el mundo, y porque la fuerza da salud, y porque se ha de estar pronto a pelear, para cuando un pueblo ladrón quiera venir a robarnos nuestro pueblo. Para eso es bueno ser fuerte de cuerpo; pero para lo demás de la vida, la fuerza está en saber mucho, como dice Meñique. En los mismos tiempos de Homero, el que ganó por fin el sitio, y entró en Troya, no fue Ajax el del escudo, ni Aquiles el de la lanza, ni Diomedes el del carro, sino Ulises, que era el hombre de ingenio, y ponía en paz a los envidiosos, y pensaba pronto, lo que no les ocurría a los demás.

Con esta última página está sucediendo lo que con el primer número de La Edad de Oro; que no va a caber lo que el amigo de los niños les quería decir, y es que en el número de agosto se publicará una Historia del Hombre, contada por sus casas, que no cupo esta vez, historia muy curiosa, donde se cuenta cómo ha vivido el hombre, desde su primera habitación en la tierra, que fue una cueva en la montaña, hasta los palacios en que vive ahora. Ni cupo tampoco una explicación muy entretenida del modo de fabricar Un cubierto de mesa. Porque es necesario que los niños no vean, no toquen, no piensen en nada que no sepan explicar. Para eso se publica La Edad de Oro. Y para todo lo que quieran preguntar, aquí está el amigo.

Estas últimas páginas serán como el cuarto de confianza de La Edad de Oro, donde conversaremos como si estuviésemos en familia. Aquí publicaremos las cartas de nuestras amiguitas: aquí responderemos a las preguntas de los niños: aquí tendremos la Bolsa de Sellos, donde el que tenga sellos que mandar, o los quiera comprar, o quiera hacer colección, o preguntar sobre sellos algo que le interese, no tiene más que escribir para lograr lo que desea. Y de cuando en cuando nos hará aquí una visita El Abuelo Andrés, que tiene una caja maravillosa con muchas cosas raras, y nos va a enseñar todo lo que tiene en La Caja de las Maravillas.

La Edad de Oro.

La historia del hombre, contada por sus casas

Ahora la gente vive en casas grandes, con puertas y ventanas, y patios enlosados, y portales de columnas: pero hace muchos miles de años los hombres no vivían así, ni había países de sesenta millones de habitantes, como hay hoy. En aquellos tiempos no había libros que contasen las cosas: las piedras, los huesos, las conchas, los instrumentos de trabajar son los que enseñan cómo vivían los hombres de antes. Eso es lo que se llama «edad de piedra», cuando los hombres vivían casi desnudos, o vestidos de pieles, peleando con las fieras del bosque, escondidos en las cuevas de la montaña, sin saber que en el mundo había cobre ni hierro allá en los tiempos que llaman «paleolíticos»:—¡palabra larga esta de «paleolíticos»! Ni la piedra sabían entonces los hombres cortar: luego empezaron a darle figura, con unas hachas de pedernal afilado, y ésa fue la edad nueva de piedra, que llaman «neolítica»: neo, nueva, lítica, de piedra: paleo, por supuesto, quiere decir viejo, antiguo. Entonces los hombres vivían en las cuevas de la montaña, donde las fieras no podían subir, o se abrían un agujero en la tierra, y le tapaban la entrada con una puerta de ramas de árbol; o hacían con ramas un techo donde la roca estaba como abierta en dos; o clavaban en el suelo tres palos en pico, y los forraban con las pieles de los animales que cazaban: grandes eran entonces los animales, grandes como montes. En América no parece que vivían así los hombres de aquel tiempo, sino que andaban juntos en pueblos, y no en familias sueltas: todavía se ven las ruinas de los que llaman los «terrapleneros», porque fabricaban con tierra unos paredones en figura de círculo, o de triángulo, o de cuadrado, o de cuatro círculos unos dentro de otros: otros indios vivían en casas de piedra que eran como pueblos, y las llamaban las casas-pueblos, porque allí hubo hasta mil familias a la vez, que no entraban a la casa por puertas, como nosotros, sino por el techo, como hacen ahora los indios zuñis: en otros lugares hay casas de cantos en los agujeros de las rocas, adonde subían agarrándose de unas cortaduras abiertas a pico en la piedra, como una escalera. En todas partes se fueron juntando las familias para defenderse, y haciendo ciudades en las rocas, o en medio de los lagos, que es lo que llaman ciudades lacustres, porque están sobre el agua las casas de troncos de árbol, puestas sobre pilares clavados en lo hondo, o sujetos con piedras al pie, para que el peso tuviese a flote las casas: y a veces juntaban con vigas unas casas con otras, y les ponían alrededor una palizada para defenderse de los vecinos que venían a pelear, o de los animales del monte: la cama era de yerba seca, las tazas eran de madera, las mesas y los asientos eran troncos de árboles. Otros ponían de punta en medio de un bosque tres piedras grandes, y una chata encima, como techo, con una cerca de piedras, pero estos dólmenes no eran para vivir, sino para enterrar sus muertos, o para ir a oír a los viejos y los sabios cuando cambiaba la estación, o había guerra, o tenían que elegir rey: y para recordar cada cosa de éstas clavaban en el suelo una piedra grande, como una columna, que llamaban «menhir» en Europa, y que los indios mayas llamaban «katún»; porque los mayas de Yucatán no sabían que del otro lado del mar viviera el pueblo galo, en donde está Francia ahora, pero hacían lo mismo que los galos, y que los germanos, que vivían donde está ahora Alemania. Estudiando se aprende eso: que el hombre es el mismo en todas partes, y aparece y crece de la misma manera, y hace y piensa las mismas cosas, sin más diferencia que la de la tierra en que vive, porque el hombre que nace en tierra de árboles y de flores piensa más en la hermosura y el adorno, y tiene más cosas que decir, que el que nace en una tierra fría, donde ve el cielo oscuro y su cueva en la roca. Y otra cosa se aprende, y es que donde nace el hombre salvaje, sin saber que hay ya pueblos en el mundo, empieza a vivir lo mismo que vivieron los hombres de hace miles de años. Junto a la ciudad de Zaragoza, en España, hay familias que viven en agujeros abiertos en la tierra del monte: en Dakota, en los Estados Unidos, los que van a abrir el país viven en covachas, con techos de ramas, como en la edad neolítica: en las orillas del Orinoco, en la América del Sur, los indios viven en ciudades lacustres, lo mismo que las que había hace cientos de siglos en los lagos de Suiza: el indio norteamericano le pone a rastras a su caballo los tres palos de su tipi, que es una tienda de pieles, como la que los hombres neolíticos levantaban en los desiertos: el negro de África hace hoy su casa con las paredes de tierra y el techo de ramas, lo mismo que el germano de antes, y deja alto el quicio como el germano lo dejaba, para que no entrasen las serpientes. No es que hubo una edad de piedra, en que todos los pueblos vivían a la vez del mismo modo; y luego otra de bronce, cuando los hombres empezaron a trabajar el metal, y luego otra edad de hierro. Hay pueblos que viven, como Francia ahora, en lo más hermoso de la edad de hierro, con su torre de Eiffel que se entra por las nubes: y otros pueblos que viven en la edad de piedra, como el indio que fabrica su casa en las ramas de los árboles, y con su lanza de pedernal sale a matar los pájaros del bosque y a ensartar en el aire los peces voladores del río. Pero los pueblos de ahora crecen más de prisa, porque se juntan con los pueblos más viejos, y aprenden con ellos lo que no saben; no como antes, que tenían que ir poco a poco descubriéndolo todo ellos mismos. La edad de piedra fue al empezar a vivir, que los hombres andaban errantes huyendo de los animales, y vivían hoy acá y mañana allá, y no sabían que eran buenos de comer los frutos de la tierra. Luego los hombres encontraron el cobre, que era más blando que el pedernal, y el estaño, que era más blando que el cobre, y vieron que con el fuego se le sacaba el metal a la roca, y que con el estaño y cobre juntos se hacía un metal nuevo, muy bueno para hachas y lanzas y cuchillos, y para cortar la piedra. Cuando los pueblos empiezan a saber cómo se trabaja el metal, y a juntar el cobre con el estaño, entonces están en su edad de bronce. Hay pueblos que han llegado a la edad de hierro sin pasar por la de bronce, porque el hierro es el metal de su tierra, y con él empezaron a trabajar, sin saber que en el mundo había cobre ni estaño. Cuando los hombres de Europa vivían en la edad de bronce, ya hicieron casas mejores, aunque no tan labradas y perfectas como las de los peruanos y mexicanos de América, en quienes estuvieron siempre juntas las dos edades, porque siguieron trabajando con pedernal cuando ya tenían sus minas de oro, y sus templos con soles de oro como el cielo, y sus huacas, que eran los cementerios del Perú, donde ponían a los muertos con las prendas y jarros que usaban en vida. La casa del indio peruano era de mampostería, y de dos pisos, con las ventanas muy en alto, y las puertas más anchas por debajo que por la cornisa, que solía ser de piedra tallada, de trabajo fino. El mexicano no hacía su casa tan fuerte, sino más ornada, como en país donde hay muchos árboles y pájaros. En el techo había como escalones, donde ponían las figuras de sus santos, como ahora ponen mucho en los altares figuras de niños, y piernas y brazos de plata: adornaban las paredes con piedras labradas, y con fajas como de cuentas o de hilos trenzados, imitando las grecas y fimbrias que les bordaban sus mujeres en las túnicas: en las salas de adentro labraban las cabezas de las vigas, figurando sus dioses, sus animales o sus héroes, y por fuera ponían en las esquinas unas canales de curva graciosa, como imitando plumas. De lejos brillaban las casas con el sol, como si fueran de plata.

En los pueblos de Europa es donde se ven más claras las tres edades, y mejor mientras más al Norte, porque allí los hombres vivieron solos, cada uno en su pueblo, por siglos de siglos, y como empezaron a vivir por el mismo tiempo, se nota que aunque no se conocían unos a otros, iban adelantando del mismo modo. La tierra va echando capas conforme van pasando siglos: la tierra es como un pastel de hojaldres, que tiene muchas capas una sobre otra, capas de piedra dura, y a veces viene de adentro, de lo hondo del mundo, una masa de roca que rompe las capas acostadas, y sale al aire libre, y se queda por encima de la tierra, como un gigante regañón, o como una fiera enojada, echando por el cráter humo y fuego: así se hacen los montes y los volcanes. Por esas capas de la tierra es por donde se sabe cómo ha vivido el hombre, porque en cada una hay enterrados huesos de él, y restos de los animales y árboles de aquella edad, y vasos y hachas; y comparando las capas de un lugar con las de otro se ve que los hombres viven en todas partes casi del mismo modo en cada edad de la tierra: sólo que la tierra tarda mucho en pasar de una edad a otra, y en echarse una capa nueva, y así sucede lo de los romanos y los bretones de Inglaterra en tiempo de Julio César, que cuando los romanos tenían palacios de mármol con estatuas de oro, y usaban trajes de lana muy fina, la gente de Bretaña vivía en cuevas, y se vestía con las pieles salvajes, y peleaba con mazas hechas de los troncos duros.

En esos pueblos viejos sí se puede ver cómo fue adelantando el hombre, porque después de las capas de la edad de piedra, donde todo lo que se encuentra es de pedernal, vienen las otras capas de la edad de bronce, con muchas cosas hechas de la mezcla del cobre y estaño, y luego vienen las capas de arriba, las de los últimos tiempos, que llaman la edad de hierro, cuando el hombre aprendió que el hierro se ablandaba al fuego fuerte, y que con el hierro blando podía hacer martillos para romper la roca, y lanzas para pelear, y picos y cuchillas para trabajar la tierra: entonces es cuando ya se ven casas de piedra y de madera, con patios y cuartos, imitando siempre los casucos de rocas puestas unas sobre otras sin mezcla ninguna, o las tiendas de pieles de sus desiertos y llanos: lo que sí se ve es que desde que vino al mundo le gustó al hombre copiar en dibujo las cosas que veía, porque hasta las cavernas más oscuras donde habitaron las familias salvajes están llenas de figuras talladas o pintadas en la roca, y por los montes y las orillas de los ríos se ven manos, y signos raros, y pinturas de animales, que ya estaban allí desde hacía muchos siglos cuando vinieron a vivir en el país los pueblos de ahora. Y se ve también que todos los pueblos han cuidado mucho de enterrar a los muertos con gran respeto y han fabricado monumentos altos, como para estar más cerca del cielo, como nosotros hacemos ahora con las torres. Los terrapleneros hacían montañas de tierra, donde sepultaban los cadáveres: los mexicanos ponían sus templos en la cumbre de unas pirámides muy altas: los peruanos tenían su «chulpa» de piedra que era una torre ancha por arriba, como un puño de bastón: en la isla de Cerdeña hay unos torreones que llaman «nuragh», que nadie sabe de qué pueblo eran; y los egipcios levantaron con piedras enormes sus pirámides, y con el pórfido más duro hicieron sus obeliscos famosos, donde escribían su historia con los signos que llaman «jeroglíficos».

Ya los tiempos de los egipcios empiezan a llamarse «tiempos históricos» porque se puede escribir su historia con lo que se sabe de ellos: esos otros pueblos de las primeras edades se llaman pueblos «prehistóricos», de antes de la historia, o pueblos primitivos. Pero la verdad es que en esos mismos pueblos históricos hay todavía mucho prehistórico, porque se tiene que ir adivinando para ver dónde y cómo vivieron. ¿Quién sabe cuándo fabricaron los quechuas sus acueductos y sus caminos y sus calzadas en el Perú; ni cuándo los chibchas de Colombia empezaron a hacer sus dijes y sus jarros de oro; ni qué pueblo vivió en Yucatán antes que los mayas que encontraron allí los españoles; ni de dónde vino la raza desconocida que levantó los terraplenes y las casas-pueblos en la América del Norte? Casi lo mismo sucede con los pueblos de Europa; aunque allí se ve que los hombres aparecieron a la vez, como nacidos de la tierra, en muchos lugares diferentes; pero que donde había menos frío y era mas alto el país fue donde vivió primero el hombre: y como que allí empezó a vivir, allí fue donde llegó más pronto a saber, y a descubrir los metales, y a fabricar, y de allí, con las guerras, y las inundaciones, y el deseo de ver el mundo, fueron bajando los hombres por la tierra y el mar. En lo más elevado y fértil del continente es donde se civilizó el hombre trasatlántico primero. En nuestra América sucede lo mismo: en las altiplanicies de México y del Perú, en los valles altos y de buena tierra, fue donde tuvo sus mejores pueblos el indio americano. En el continente trasatlántico parece que Egipto fue el pueblo más viejo, y de allí fueron entrando los hombres por lo que se llama ahora Persia y Asia Menor, y vinieron a Grecia, buscando la libertad y la novedad, y en Grecia levantaron los edificios más perfectos del mundo, y escribieron los libros más bien compuestos y hermosos. Había pueblos nacidos en todos estos países, pero los que venían de los pueblos viejos sabían más, y los derrotaban en la guerra, o les enseñaban lo que sabían, y se juntaban con ellos. Del norte de Europa venían otros hombres más fuertes, hechos a pelear con las fieras y a vivir en el frío: y de lo que se llama ahora Indostán salió huyendo, después de una gran guerra, la gente de la montaña, y se juntó con los europeos de las tierras frías, que bajaron luego del Norte a pelear con los romanos, porque los romanos habían ido a quitarles su libertad, y porque era gente pobre y feroz, que le tenía envidia a Roma, porque era sabia y rica, y como hija de Grecia. Así han ido viajando los pueblos en el mundo, como las corrientes van por la mar, y por el aire los vientos.

Egipto es como el pueblo padre del continente trasatlántico: el pueblo más antiguo de todos aquellos países «clásicos». Y la casa del egipcio es como su pueblo fue, graciosa y elegante. Era riquísimo el Egipto, como que el gran río Nilo crecía todos los años, y con el barro que dejaba al secarse nacían muy bien las siembras: así que las casas estaban como en alto, por miedo a las inundaciones. Como allá hay muchas palmeras, las columnas de las casas eran finas y altas, como las palmas; y encima del segundo piso tenían otro sin paredes, con un techo chato, donde pasaban la tarde al aire fresco, viendo el Nilo lleno de barcos que iban y venían con sus viajeros y sus cargas, y el cielo de la tarde, que es de color de oro y azafrán. Las paredes y los techos están llenos de pinturas de su historia y religión; y les gustaba el color tanto, que hasta la estera con que cubrían el piso era de hebras decolores diferentes.

Los hebreos vivieron como esclavos en el Egipto mucho tiempo, y eran los que mejor sabían hacer ladrillos. Luego, cuando su libertad, hicieron sus casas con ladrillos crudos, como nuestros adobes, y el techo era de vigas de sicomoro, que es su árbol querido. El techo tenía un borde como las azoteas, porque con el calor subía la gente allí a dormir, y la ley mandaba que fabricasen los techos con muro, para que no cayese la gente a tierra. Solían hacer sus casas como el templo que fabricó su gran rey Salomón, que era cuadrado, con las puertas anchas de abajo y estrechas por la comisa, y dos columnas al lado de la puerta.

Por aquellas tierras vivían los asirios, que fueron pueblo guerreador, que les ponía a sus casas torres, como para ver más de lejos al enemigo, y las torres eran de almenas, como para disparar el arco desde seguro. No tenían ventanas, sino que les venía la luz del techo. Sobre las puertas ponían a veces piedras talladas con alguna figura misteriosa, como un toro con cabeza de hombre, o una cabeza con alas.

Los fenicios fabricaron sus casas y monumentos con piedras sin labrar, que ponían unas sobre otras como los etruscos; pero como eran gente navegante, que vivía del comercio, empezaron pronto a imitar las casas de los pueblos que veían más, que eran los hebreos y los egipcios, y luego las de los persas, que conquistaron en guerra el país de Fenicia. Y así fueron sus casas, con la entrada hebrea, y la parte alta como las casas de Egipto, o como las de Persia.

Los persas fueron pueblo de mucho poder, como que hubo tiempo en que todos esos pueblos de los alrededores vivían como esclavos suyos. Persia es tierra de joyas: los vestidos de los hombres, las mantas de los caballos, los puños de los sables, todo está allí lleno de joyas. Usan mucho del verde, del rojo y del amarillo. Todo les gusta de mucho color, y muy brillante y esmaltado. Les gustan las fuentes, los jardines, los velos de hilo de plata, la pedrería fina. Todavía hoy son así los persas; y ya en aquellos tiempos eran sus casas de ladrillos de colores, pero no de techo chato como las de los egipcios y hebreos, sino con una cúpula redonda, como imitando la bóveda del cielo. En un patio estaba el baño, en que echaban olores muy finos; y en las casas ricas había patios cuadrados, con muchas columnas alrededor, y en medio una fuente, entre jarrones de flores. Las columnas eran de muchos trozos y dibujos, pintados de colores, con fajas y canales, y el capitel hecho con cuerpos de animales, de pecho verde y collar de oro.

Junto a Persia está el Indostán, que es de los pueblos más viejos del mundo, y tiene templos de oro, trabajados como trabajan en las platerías la filigrana, y otros templos cavados en la roca, y figuras de su dios Buda cortadas a pico en la montaña. Sus templos, sus sepulcros, sus palacios, sus casas, son como su poesía, que parece escrita con colores sobre marfil, y dice las cosas como entre hojas y flores. Hay templo en el Indostán que tiene catorce pisos, como la pagoda de Tanjore, y está todo labrado, desde los cimientos hasta la cúpula. Y la casa de los hindús de antes era como las pagodas de Lahore o las de Cachemira, con los techos y balcones muy adornados y con muchas vueltas, y a la entrada la escalinata sin baranda. Otras casas tenían torreones en la esquina, y el terrado como los egipcios, corrido y sin las torres. Pero lo hermoso de las casas hindús era la fantasía de los adornos, que son como un trenzado que nunca se acaba, de flores y de plumas.

En Grecia no era así, sino todo blanco y sencillo, sin lujos de colorines. En la casa de los griegos no había ventanas, porque para el griego fue siempre la casa un lugar sagrado, donde no debía mirar el extranjero. Eran las casas pequeñas, como sus monumentos, pero muy lindas y alegres, con su rosal y su estatua a la puerta, y dentro el corredor de columnas, donde pasaba los días la familia, que sólo en la noche iba a los cuartos, reducidos y oscuros. El comedor y el corredor era lo que amueblaban, y eso con pocos muebles: en las paredes ponían en nichos sus jarros preciosos: las sillas tenían filetes tallados, como los que solían ponerles a las puertas, que eran anchas de abajo y con la cornisa adornada de dibujos de palmas y madreselvas. Dicen que en el mundo no hay edificio más bello que el Partenón, como que allí no están los adornos por el gusto de adornar, que es lo que hace la gente ignorante con sus casas y vestidos, sino que la hermosura viene de una especie de música que se siente y no se oye, porque el tamaño está calculado de manera que venga bien con el color, y no hay cosa que no sea precisa, ni adorno sino donde no pueda estorbar. Parece que tienen alma las piedras de Grecia. Son modestas, y como amigas del que las ve. Se entran como amigas por el corazón. Parece que hablan.

Los etruscos vivieron al norte de Italia, en sus doce ciudades famosas, y fueron un pueblo original, que tuvo su gobierno y su religión, y un arte parecido al de los griegos, aunque les gustaba más la burla y la extravagancia, y usaban mucho color. Todo lo pintaban, como los persas; y en las paredes de sus sepulturas hay caballos con la cabeza amarilla y la cola azul. Mientras fueron república libre, los etruscos vivían dichosos, con maestros muy buenos de medicina y astronomía, y hombres que hablaban bien de los deberes de la vida y de la composición del mundo. Era célebre Etruria por sus sabios, y por sus jarros de barro negro, con figuras de relieve, y por sus estatuas y sarcófagos de tierra cocida, y por sus pinturas en los muros, y sus trabajos en metal. Pero con la esclavitud se hicieron viciosos y ricos, como sus dueños los romanos. Vivían en palacios, y no en sus casas de antes; y su gusto mayor era comer horas enteras acostados. La casa etrusca de antes era de un piso, con un terrado de baranda, y el techo de aleros caídos. Pintaban en las paredes sus fiestas y sus ceremonias, con retratos y caricaturas, y sabían dibujar sus figuras como si se las viera en movimiento.

La casa de los romanos fue primero como la de los etruscos, poro luego conocieron a Grecia, y la imitaron en sus casas, como en todo. El atrio al principio fue la casa entera, y después no era más que el portal, de donde se iba por un pasadizo al patio interior, rodeado de columnas, adonde daban los cuartos ricos del señor, que para cada cosa tenía un cuarto diferente: el cuarto de comer daba al corredor, lo mismo que la sala y el cuarto de la familia, que por el otro lado abría sobre un jardín. Adornaban las paredes con dibujos y figuras de colores brillantes, y en los recodos había muchos nichos con jarras y estatuas. Si la casa estaba en calle de mucha gente, hacían cuartos con puerta a la calle, y los alquilaban para tiendas. Cuando la puerta estaba abierta se podía ver hasta el fondo del jardín. El jardín, el patio y el atrio tenían alrededor en muchas casas una arquería. Luego Roma fue dueña de todos los países que tenía alrededor, hasta que tuvo tantos pueblos que no los pudo gobernar, y cada pueblo se fue haciendo libre y nombrando su rey, que era el guerrero más poderoso de todos los del país, y vivía en su castillo de piedra, con torres y portalones, como todos los que llamaban «señores» en aquel tiempo de pelear; y la gente de trabajo vivía alrededor de los castillos, en casuchos infelices. Pero el poder de Roma había sido muy grande, y en todas partes había puentes y arcos y acueductos y templos como los de los romanos; sólo que por el lado de Francia, donde había muchos castillos, iban haciendo las fábricas nuevas, y las iglesias sobre todo, como si fueran a la vez fortalezas y templos, que es lo que llaman «arquitectura románica» y del lado de los persas y de los árabes, por donde está ahora Turquía, les ponían a los monumentos tanta riqueza y color que parecían las iglesias cuevas de oro, por lo grande y lo resplandeciente: de modo que cuando los pueblos nuevos del lado de Francia empezaron a tener ciudades, las casas fueron de portales oscuros y de muchos techos de pico, como las iglesias románicas; y del lado de Turquía eran las casas como palacios, con las columnas de piedras ricas, y el suelo de muchas piedrecitas de color, y las pinturas de la pared con el fondo de oro, y los cristales dorados: había barandas en las casas bizantinas hechas con una mezcla de todos los metales, que lucía como fuego: era feo y pesado tanto adorno en las casas, que parecen sepulturas de hombre vanidoso, ahora que están vacías.

En España habían mandado también los romanos; pero los moros vinieron luego a conquistar, y fabricaron aquellos templos suyos que llaman mezquitas, y aquellos palacios que parecen cosa de sueño, como si ya no se viviese en el mundo, sino en otro mundo de encaje y de flores: las puertas eran pequeñas, pero con tantos arcos que parecían grandes: las columnas delgadas sostenían los arcos de herradura, que acababan en pico, como abriéndose para ir al cielo: el techo era de madera fina, pero todo tallado, con sus letras moras y sus cabezas de caballos: las paredes estaban cubiertas de dibujos, lo mismo que una alfombra: en los patios de mármol había laureles y fuentes: parecían como el tejido de un velo aquellos balcones.

Con las guerras y las amistades se fueron juntando aquellos pueblos diferentes, y cuando ya el rey pudo más que los señores de los castillos, y todos los hombres creían en el cielo nuevo de los cristianos, empezaron a hacer las iglesias «góticas» con sus arcos de pico, y sus torres como agujas que llegaban a las nubes, y sus pórticos bordados, y sus ventanas de colores. Y las torres cada vez más altas; porque cada iglesia quería tener su torre más alta que las otras; y las casas las hacían así también, y, los muebles. Pero los adornos llegaron a ser muchos, y los cristianos empezaron a no creer en el cielo tanto como antes. Hablaban mucho de lo grande que fue Roma: celebraban el arte griego por sencillo: decían que ya eran muchas las iglesias: buscaban modos nuevos de hacer los palacios: y de todo eso vino una manera de fabricar parecida a la griega, que es lo que llaman arquitectura del «Renacimiento»: pero como en el arte gótico de la «ojiva» había mucha beldad, ya no volvieron a ser las casas de tanta sencillez, sino que las adornaron con las esquinas graciosas, las ventanas altas, y los balcones elegantes de la arquitectura gótica. Eran tiempos de arte y riqueza, y de grandes conquistas, así que había muchos señores y comerciantes con palacio. Nunca habían vivido los hombres, ni han vuelto a vivir, en casas tan hermosas. Los pueblos de otras razas, donde se sabe poco de los europeos, peleaban por su cuenta o se hacían amigos, y se aprendían su arte especial unos de otros, de modo que se ve algo de pagoda hindú en todo lo de Asia, y hay picos como los de los palacios de Lahore en las casas japonesas, que parecen cosa de aire y de encanto, o casitas de jugar, con sus corredores de barandas finas y sus paredes de mimbre o de estera. Hasta en la casa del eslavo y del ruso se ven las curvas revueltas y los techos de punta de los pueblos hindús. En nuestra América las casas tienen algo de romano y de moro, porque moro y romano era el pueblo español que mandó en América, y echó abajo las casas de los indios. Las echó abajo de raíz: echó abajo sus templos, sus observatorios, sus torres de señales, sus casas de vivir, todo lo indio lo quemaron los conquistadores españoles y lo echaron abajo, menos las calzadas, porque no sabían llevar las piedras que supieron traer los indios, y los acueductos, porque les traían el agua de beber.

Ahora todos los pueblos del mundo se conocen mejor y se visitan: y en cada pueblo hay su modo de fabricar, según haya frío o calor, o sean de una raza o de otra; pero lo que parece nuevo en las ciudades no es su manera de hacer casas, sino que en cada ciudad hay casas moras, y griegas, y góticas, y bizantinas, y japonesas, como si empezara el tiempo feliz en que los hombres se tratan como amigos, y se van juntando.

Los dos príncipes.

Idea de la poetisa norteamericana Helen Hunt Jackson

El palacio está de luto
Y en el trono llora el rey,
Y la reina está llorando
Donde no la pueden ver:
En pañuelos de holán fino
Lloran la reina y el rey:
Los señores del palacio
Están llorando también.
Los caballos llevan negro
El penacho y el arnés:
Los caballos no han comido,
Porque no quieren comer:
El laurel del patio grande
Quedó sin hoja esta vez:
Todo el mundo fue al entierro
Con coronas de laurel:
—¡El hijo del rey se ha muerto!
¡Se le ha muerto el hijo al rey!
En los álamos del monte
Tiene su casa el pastor:
La pastora está diciendo
«¿Por qué tiene luz el sol?»
Las ovejas, cabizbajas,
Vienen todas al portón:
¡Una caja larga y honda
Está forrando el pastor!
Entra y sale un perro triste:
Canta allá adentro una voz
«¡Pajarito, yo estoy loca,
Llévame donde él voló!»:
El pastor coge llorando
La pala y el azadón:
Abre en la tierra una fosa:
Echa en la fosa una flor:
—¡Se quedó el pastor sin hijo!
¡Murió el hijo del pastor!

Nené traviesa.

¡Quién sabe si hay una niña que se parezca a Nené! Un viejito que sabe mucho dice que todas las niñas son como Nené. A Nené le gusta más jugar a «mamá», o «a tiendas», o «a hacer dulces» con sus muñecas, que dar la lección de «treses y de cuatros» con la maestra que le viene a enseñar. Porque Nené no tiene mamá: su mamá se ha muerto: y por eso tiene Nené maestra. A hacer dulces es a lo que le gusta más a Nené jugar: ¿y por qué será?: ¡quién sabe! Será porque para jugar a hacer dulces le dan azúcar de veras: por cierto que los dulces nunca le salen bien de la primera vez: ¡son unos dulces más difíciles!: siempre tiene que pedir azúcar dos veces. Y se conoce que Nené no les quiere dar trabajo a sus amigas; porque cuando juega a paseo, o a comprar, o a visitar, siempre llama a sus amiguitas; pero cuando va a hacer dulces, nunca. Y una vez le sucedió a Nené una cosa muy rara: le pidió a su papá dos centavos para comprar un lápiz nuevo, y se le olvidó en el camino, se le olvidó como si no hubiera pensado nunca en comprar el lápiz: lo que compró fue un merengue de fresa. Eso se supo, por supuesto; y desde entonces sus amiguitas no le dicen Nené, sino «Merengue de Fresa».

El padre de Nené la quería mucho. Dicen que no trabajaba bien cuando no había visto por la mañana a «la hijita». El no le decía «Nené», sino «la hijita». Cuando su papá venía del trabajo, siempre salía ella a recibirlo con los brazos abiertos, como un pajarito que abre las alas para volar; y su papá la alzaba del suelo, como quien coge de un rosal una rosa. Ella lo miraba con mucho cariño, como si le preguntase cosas: y él la miraba con los ojos tristes, como si quisiese echarse a llorar. Pero enseguida se ponía contento, se montaba a Nené en el hombro, y entraban juntos en la casa, cantando el himno nacional. Siempre traía el papá de Nené algún libro nuevo, y se lo dejaba ver cuando tenía figuras; y a ella le gustaban mucho unos libros que él traía, donde estaban pintadas las estrellas, que tiene cada una su nombre y su color: y allí decía el nombre de la estrella colorada, y el de la amarilla, y el de la azul, y que la luz tiene siete colores, y que las estrellas pasean por el cielo, lo mismo que las niñas por un jardín. Pero no: lo mismo no: porque las niñas andan en los jardines de aquí para allá, como una hoja de flor que va empujando el viento, mientras que las estrellas van siempre en el cielo por un mismo camino, y no por donde quieren: ¿quién sabe?: puede ser que haya por allá arriba quien cuide a las estrellas, como los papás cuidan acá en la tierra a las niñas. Sólo que las estrellas no son niñas, por supuesto, ni flores de luz, como parece de aquí abajo, sino grandes como este mundo: y dicen que en las estrellas hay árboles, y agua, y gente como acá: y su papá dice que en un libro hablan de que uno se va a vivir a una estrella cuando se muere. «Y dime, papá», le preguntó Nené: «¿por qué ponen las casas de los muertos tan tristes? Si yo me muero, yo no quiero ver a nadie llorar, sino que me toquen la música, porque me voy a ir a vivir en la estrella azul.» «¿Pero, sola, tú sola, sin tu pobre papá?» Y Nené le dijo a su papá:—«¡Malo, que crees eso!» Esa noche no se quiso ir a dormir temprano, sino que se durmió en los brazos de su papá. ¡Los papás se quedan muy tristes, cuando se muere en la casa la madre! Las niñitas deben querer mucho, mucho a los papás cuando se les muere la madre.

Esa noche que hablaron de las estrellas trajo el papá de Nené un libro muy grande: ¡oh, cómo pesaba el libro!: Nené lo quiso cargar, y se cayó con el libro encima: no se le veía más que la cabecita rubia de un lado, y los zapaticos negros de otro. Su papá vino corriendo, y la sacó de debajo del libro, y se rió mucho de Nené, que no tenía seis años todavía y quería cargar un libro de cien años. ¡Cien años tenía el libro, y no le habían salido barbas!: Nené había visto un viejito de cien años, pero el viejito tenía una barba muy larga, que le daba por la cintura. Y lo que dice la muestra de escribir, que los libros buenos son como los viejos: «Un libro bueno es lo mismo que un amigo, viejo»: eso dice la muestra de escribir. Nené se acostó muy callada, pensando en el libro. ¿Qué libro era aquél, que su papá no quiso que ella lo tocase? Cuando se despertó, en eso no más pensaba Nené. Ella quiere saber qué libro es aquél. Ella quiere saber cómo está hecho por dentro un libro de cien años que no tiene barbas.

Su papá está lejos, lejos de la casa, trabajando para ella, para que la niña tenga casa linda y coma dulces finos los domingos, para comprarle a la niña vestiditos blancos y cintas azules, para guardar un poco de dinero, no vaya a ser que se muera el papá, y se quede sin nada en el mundo «la hijita». Lejos de la casa está el pobre papá, trabajando para «la hijita». La criada está allá adentro, preparando el baño. Nadie oye a Nené: no la está viendo nadie. Su papá deja siempre abierto el cuarto de los libros. Allí está la sillita de Nené, que se sienta de noche en la mesa de escribir, a ver trabajar a su papá. Cinco pasitos, seis, siete... ya está Nené en la puerta: ya la empujó; ya entró. ¡Las cosas que suceden! Como si la estuviera esperando estaba abierto en su silla el libro viejo, abierto de medio a medio. Pasito a pasito se le acercó Nené, muy seria, y como cuando uno piensa mucho, que camina con las manos a la espalda. Por nada en el mundo hubiera tocado Nené el libro: verlo no más, no más que verlo. Su papá le dijo que no lo tocase.

El libro no tiene barbas: le salen muchas cintas y marcas por entre las hojas, pero ésas no son barbas: ¡el que sí es barbudo es el gigante que está pintado en el libro!: y es de colores la pintura, unos colores de esmalte que lucen, como el brazalete que le regaló su papá. ¡Ahora no pintan los libros así! El gigante está sentado en el pico de un monte, con una cosa revuelta, como las nubes, del cielo, encima de la cabeza: no tiene más que un ojo, encima de la nariz: está vestido con un blusón, como los pastores, un blusón verde, lo mismo que el campo, con estrellas pintadas, de plata y de oro y la barba es muy larga, muy larga, que llega al pie del monte: y por cada mechón de la barba va subiendo un hombre, como sube la cuerda para ir al trapecio el hombre del circo. ¡Oh, eso no se puede ver de lejos! Nené tiene que bajar el libro de la silla. ¡Cómo pesa este pícaro libro! Ahora sí que se puede ver bien todo. Ya está el libro en el suelo.

Son cinco los hombres que suben: uno es un blanco, con casaca y con botas, y de barba también: ¡le gustan mucho a este pintor las barbas!: otro es como indio, sí, como indio, con una corona de plumas, y la flecha a la espalda: el otro es chino, lo mismo que el cocinero, pero va con un traje como de señora, todo lleno de flores: el otro se parece al chino, y lleva un sombrero de pico, así como una pera: el otro es negro, un negro muy bonito, pero está sin vestir: ¡eso no está bien, sin vestir! ¡por eso no quería su papá que ella tocase el libro! No: esa hoja no se ve más, para que no se enoje su papá. ¡Muy bonito que es este libro viejo! Y Nené está ya casi acostada sobre el libro, y como si quisiera hablarle con los ojos.

¡Por poco se rompe la hoja! Pero no, no se rompió. Hasta la mitad no más se rompió. El papá de Nené no ve bien. Eso no lo va a ver nadie. ¡Ahora sí que está bueno el libro este! Es mejor, mucho mejor que el arca de Noé. Aquí están pintados todos los animales del mundo. ¡Y con colores, como el gigante! Sí, ésta es, ésta es la jirafa, comiéndose la luna: éste es el elefante, el elefante, con ese sillón lleno de niñitos. ¡Oh, los perros, cómo corre, cómo corre este perro! ¡ven acá, perro! ¡te voy a pegar, perro, porque no quieres venir! Y Nené, por supuesto, arranca la hoja. ¿Y qué ve mi señora Nené? Un mundo de monos es la otra pintura. Las dos hojas del libro están llenas de monos: un mono colorado juega con un monito verde: un monazo de barba le muerde la cola a un mono tremendo, que anda como un hombre, con un palo en la mano: un mono negro está jugando en la yerba con otro amarillo: ¡aquéllos, aquellos de los árboles son los monos niños! ¡qué graciosos! ¡cómo juegan! ¡se mecen por la cola, como el columpio! ¡qué bien, qué bien saltan! ¡uno, dos, tres, cinco, ocho, dieciséis, cuarenta y nueve monos agarrados por la cola! ¡se van a tirar al río! ¡se van a tirar al río! ¡visst! ¡allá van todos! Y Nené, entusiasmada, arranca al libro las dos hojas. ¿Quién llama a Nené, quién la llama? Su papá, su papá, que está mirándola desde la puerta.

Nené no ve. Nené no oye. Le parece que su papá crece, que crece mucho, que llega hasta el techo, que es más grande que el gigante del monte, que su papá es un monte que se le viene encima. Está callada, callada, con la cabeza baja, con los ojos cerrados, con las hojas rotas en las manos caídas. Y su papá le está hablando:—«¿Nené, no te dije que no tocaras ese libro? ¿Nené, tú no sabes que ese libro no es mío, y que vale mucho dinero, mucho? ¿Nené, tú no sabes que para pagar ese libro voy a tener que trabajar un año?»—Nené, blanca como el papel, se alzó del suelo, con la cabecita caída, y se abrazó a las rodillas de su papá:—«Mi papá», dijo Nené «¡mi papá de mi corazón! ¡Enojé a mi papá bueno! ¡Soy mala niña! ¡Ya no voy a poder ir cuando me muera a la estrella azul!»

La perla de la mora

Una mora de Trípoli tenía
Una perla rosada, una gran perla:
Y la echó con desdén al mar un día:
—«¡Siempre la misma! ¡ya me cansa verla!»
Pocos años después, junto a la roca
De Trípoli... ¡la gente llora al verla!
Así le dice al mar la mora loca:
—«¡Oh mar! ¡oh mar! ¡devuélveme mi perla!»

Las ruinas indias.

No habría poema más triste y hermoso que el que se puede sacar de la historia americana. No se puede leer sin ternura, y sin ver como flores y plumas por el aire, uno de esos buenos libros viejos forrados de pergamino, que hablan de la América de los indios, de sus ciudades y de sus fiestas, del mérito de sus artes y de la gracia de sus costumbres. Unos vivían aislados y sencillos, sin vestidos y sin necesidades, como pueblos acabados de nacer; y empezaban a pintar sus figuras extrañas en las rocas de la orilla de los ríos, donde es más solo el bosque, y el hombre piensa más en las maravillas del mundo. Otros eran pueblos de más edad, y vivían en tribus, en aldeas de cañas o de adobes, comiendo lo que cazaban y pescaban, y peleando con sus vecinos. Otros eran ya pueblos hechos, con ciudades de ciento cuarenta mil casas, y palacios adornados de pinturas de oro. Y gran comercio en las calles y en las plazas, y templos de mármol con estatuas gigantescas de sus dioses. Sus obras no se parecen a las de los demás pueblos, sino como se parece un hombre a otro. Ellos fueron inocentes, supersticiosos y terribles. Ellos imaginaron su gobierno, su religión, su arte, su guerra, su arquitectura, su industria, su poesía. Todo lo suyo es interesante, atrevido, nuevo. Fue una raza artística, inteligente y limpia. Se leen como una novela las historias de los nahuatles y mayas de México, de los chibchas de Colombia, de los cumanagotos de Venezuela, de los quechuas del Perú, de los aimaraes de Bolivia, de los charrúas del Uruguay, de los araucanos de Chile.

El quetzal es el pájaro hermoso de Guatemala, el pájaro de verde brillante con la larga pluma, que se muere de dolor cuando cae cautivo, o cuando se le rompe o lastima la pluma de la cola. Es un pájaro que brilla a la luz, como las cabezas de los colibríes, que parecen piedras preciosas, o joyas de tornasol, que de un lado fueran topacio, y de otro ópalo, y de otro amatista. Y cuando se lee en los viajes de Le Plongeon los cuentos de los amores de la princesa maya Ara, que no quiso querer al príncipe Aak porque por el amor de Ara mató a su hermano Chaak; cuando en la historia del indio Ixtlilxochitl se ve vivir, elegantes y ricas, a las ciudades reales de México, a Tenochtitlán y a Texcoco; cuando en la «Recordación Florida» del capitán Fuentes, o en las Crónicas de Juarros, o en la Historia del conquistador Bernal Díaz del Castillo, o en los Viajes del inglés Tomás Gage, andan como si los tuviésemos delante, en sus vestidos blancos y con sus hijos de la mano, recitando versos y levantando edificios, aquellos gentíos de las ciudades de entonces, aquellos sabios de Chichén, aquellos potentados de Uxmal, aquellos comerciantes de Tulán, aquellos artífices de Tenochtitlán, aquellos sacerdotes de Cholula, aquellos maestros amorosos y niños mansos de Utatlán, aquella raza fina que vivía al sol y no cerraba sus casas de piedra, no parece que se lee un libro de hojas amarillas, donde las eses son como efes y se usan con mucha ceremonia las palabras, sino que se ve morir a un quetzal, que lanza el último grito al ver su cola rota. Con la imaginación se ven cosas que no se pueden ver con los ojos.

Se hace uno de amigos leyendo aquellos libros viejos. Allí hay héroes, y santos, y enamorados, y poetas, y apóstoles. Allí se describen pirámides mas grandes que las de Egipto; y hazañas de aquellos gigantes que vencieron a las fieras; y batallas de gigantes y hombres; y dioses que pasan por el viento echando semillas de pueblos sobre el mundo; y robos de princesas que pusieron a los pueblos a pelear hasta morir; y peleas de pecho a pecho, con bravura que no parece de hombres; y la defensa de las ciudades viciosas contra los hombres fuertes que venían de las tierras del Norte; y la vida variada, simpática y trabajadora de sus circos y templos, de sus canales y talleres, de sus tribunales y mercados. Hay reyes como el chichimeca Netzahualpilli, que matan a sus hijos porque faltaron a la ley, lo mismo que dejó matar al suyo el romano Bruto; hay oradores que se levantan llorando, como el tlascalteca Xicotencatl, a rogar a su pueblo que no dejen entrar al español, como se levantó Demóstenes a rogar a los griegos que no dejasen entrar a Filipo; hay monarcas justos como Netzahualcoyotl, el gran poeta rey de los chichimecas, que sabe, como el hebreo Salomón, levantar templos magníficos al Creador del mundo, y hacer con alma de padre justicia entre los hombres. Hay sacrificios de jóvenes hermosas a los diéses invisibles del cielo, lo mismo que los hubo en Grecia, donde eran tantos a veces los sacrificios que no fue necesario hacer altar para la nueva ceremonia, porque el montón de cenizas de la última quema era tan alto que podían tender allí a las víctimas los sacrificadores; hubo sacrificios de hombres, como el del hebreo Abraham, que ató sobre los leños a Isaac su hijo, para matarlo con sus mismas manos, porque creyó oír voces del cielo que le mandaban clavar el cuchillo al hijo, cosa de tener satisfecho con esta sangre a su Dios; hubo sacrificios en masa, como los había en la Plaza Mayor, delante de los obispos y del rey, cuando la Inquisición de España quemaba a los hombres vivos, con mucho lujo de leña y de procesión, y veían la quema las señoras madrileñas desde los balcones. La superstición y la ignorancia hacen bárbaros a los hombres en todos los pueblos. Y de los indios han dicho más de lo justo en estas cosas los españoles vencedores, que exageraban o inventaban los defectos de la raza vencida, para que la crueldad con que la trataron pareciese justa y conveniente al mundo. Hay que leer a la vez lo que dice de los sacrificios de los indios el soldado español Bernal Díaz, y lo que dice el sacerdote Bartolomé de las Casas. Ese es un nombre que se ha de llevar en el corazón, como el de un hermano. Bartolomé de las Casas era feo y flaco, de hablar confuso y precipitado, y de mucha nariz; pero se le veía en el fuego limpio de los ojos el alma sublime.

De México trataremos hoy, porque las láminas son de México. A México lo poblaron primero los toltecas bravos, que seguían, con los escudos de cañas en alto, al capitán que llevaba el escudo con rondelas de oro. Luego los toltecas se dieron al lujo; y vinieron del Norte con fuerza terrible, vestidos de pieles, los chichimecas bárbaros, que se quedaron en el país, y tuvieron reyes de gran sabiduría. Los pueblos libres de los alrededores se juntaron después, con los aztecas astutos a la cabeza, y les ganaron el gobierno a los chichimecas, que vivían ya descuidados y viciosos. Los aztecas gobernaron como comerciantes, juntando riquezas y oprimiendo al país; y cuando llegó Cortés con sus españoles, venció a los aztecas con la ayuda de los cien mil guerreros indios que se le fueron uniendo, a su paso por entre los pueblos oprimidos.

Las armas de fuego y las armaduras de hierro de los españoles no amedrentaron a los héroes indios; pero ya no quería obedecer a sus héroes el pueblo fanático, que creyó que aquéllos eran los soldados del dios, Quetzalcoatl que los sacerdotes les anunciaban que volvería del cielo a libertarlos de la tiranía. Cortés conoció las rivalidades de los indios, puso en mal a los que se tenían celos, fue separando de sus pueblos acobardados a los jefes, se ganó con regalos o aterró con amenazas a los débiles, encarceló o asesinó a los juiciosos y a los bravos; y los sacerdotes que vinieron de España después de los soldados echaron abajo el templo del dios indio, y pusieron encima el templo de su dios.

Y ¡qué hermosa era Tenochtitlán, la ciudad capital de los aztecas, cuando llegó a México Cortés! Era como una mañana todo el día, y la ciudad parecía siempre como en feria. Las calles eran de agua unas, y de tierra otras; y las plazas espaciosas y muchas; y los alrededores sembrados de una gran arboleda. Por los canales andaban las canoas, tan veloces y diestras como si tuviesen entendimiento; y había tantas a veces que se podía andar sobre ellas como sobre la tierra firme. En unas venían frutas, y en otras flores, y en otras jarros y tazas, y demás cosas de la alfarería. En los mercados hervía la gente, saludándose con amor, yendo de puesto en puesto, celebrando al rey o diciendo mal de él, curioseando y vendiendo. Las casas eran de adobe, que es el ladrillo sin cocer, o de calicanto, si el dueño era rico. Y en su pirámide de cinco terrazas se levantaba por sobre toda la ciudad, con sus cuarenta templos menores a los pies, el templo magno de Huitzilopochtli, de ébano y jaspes, con mármol como nubes y con cedros de olor, sin apagar jamás, allá en el tope, las llamas sagradas de sus seiscientos braseros. En las calles, abajo, la gente iba y venía, en sus túnicas cortas y sin mangas, blancas o de colores, o blancas y bordadas, y unos zapatos flojos, que eran como sandalias de botín. Por una esquina salía un grupo de niños disparando con la cerbatana semillas de fruta, o tocando a compás en sus pitos de barro, de camino para la escuela, donde aprendían oficios de mano, baile y canto, con sus lecciones de lanza y flecha, y sus horas para la siembra y el cultivo: porque todo hombre ha de aprender a trabajar en el campo, a hacer las cosas con sus propias manos, y a defenderse. Pasaba un señorón con un manto largo adornado de plumas, y su secretario al lado, que le iba desdoblando el libro acabado de pintar, con todas las figuras y signos del lado de adentro, para que al cerrarse no quedara lo escrito de la parte de los dobleces. Detrás del señorón venían tres guerreros con cascos de madera, uno con forma de cabeza de serpiente, y otro de lobo, y otro de tigre, y por afuera la piel, pero con el casco de modo que se les viese encima de la oreja las tres rayas que eran entonces la señal del valor. Un criado llevaba en un jaulón de carrizos un pájaro de amarillo de oro, para la pajarera del rey, que tenía muchas aves, y muchos peces de plata y carmín en peceras de mármol, escondidos en los laberintos de sus jardines. Otro venía calle arriba dando voces, para que abrieran paso a los embajadores que salían con el escudo atado al brazo izquierdo, y la flecha de punta a la tierra a pedir cautivos a los pueblos tributarios. En el quicio de su casa cantaba un carpintero, remendando con mucha habilidad una silla en figura de águila, que tenía caída la guarnición de oro y seda de la piel de venado del asiento. Iban otros cargados de pieles pintadas, parándose a cada puerta, por si les querían comprar la colorada o la azul, que ponían entonces como los cuadros de ahora, de adorno en las salas. Venía la viuda de vuelta del mercado con el sirviente detrás, sin manos para sujetar toda la compra de jarros de Cholula y de Guatemala; de un cuchillo de obsidiana verde, fino como una hoja de papel; de un espejo de piedra bruñida, donde se veía la cara con más suavidad que en el cristal; de una tela de grano muy junto, que no perdía nunca el color; de un pez de escamas de plata y de oro que estaban como sueltas; de una cotorra de cobre esmaltado, a la que se le iban moviendo el pico y las alas. O se paraban en la calle las gentes, a ver pasar a los dos recién casados, con la túnica del novio cosida a la de la novia, como para pregonar que estaban juntos en el mundo hasta la muerte; y detrás les corría un chiquitín, arrastrando su carro de juguete. Otros hacían grupos para oír al viajero que contaba lo que venía de ver en la tierra brava de los zapotecas, donde había otro rey que mandaba en los templos y en el mismo palacio real, y no salía nunca a pie, sino en hombros de los sacerdotes, oyendo las súplicas del pueblo, que pedía por su medio los favores al que manda al mundo desde el cielo, y a los reyes en el palacio, y a los otros reyes que andan en hombros de los sacerdotes. Otros, en el grupo de al lado, decían que era bueno el discurso en que contó el sacerdote la historia del guerrero que se enterró ayer, y que fue rico el funeral, con la bandera que decía las batallas que ganó, y los criados que llevaban en bandejas de ocho metales diferentes las cosas de comer que eran del gusto del guerrero muerto. Se oía entre las conversaciones de la calle el rumor de los árboles de los patios y el ruido de las limas y el martillo. ¡De toda aquella grandeza apenas quedan en el museo unos cuantos vasos de oro, unas piedras como yugo, de obsidiana pulida, y uno que otro anillo labrado! Tenochtitlán no existe. No existe Tulán, la ciudad de la gran feria. No existe Texcoco, el pueblo de los palacios. Los indios de ahora, al pasar por delante de las ruinas, bajan la cabeza, mueven los labios como si dijesen algo, y mientras las ruinas no les quedan atrás, no se ponen el sombrero. De ese lado de México, donde vivieron todos esos pueblos de una misma lengua y familia que se fueron ganando el poder por todo el centro de la costa del Pacífico en que estaban los nahuatles, no quedó después de la conquista una ciudad entera, ni un templo entero.

De Cholula, de aquella Cholula de los templos, que dejó asombrado a Cortés, no quedan más que los restos de la pirámide de cuatro terrazas dos veces más grande que la famosa pirámide de Cheope. En Xochicaleo sólo está en pie, en la cumbre de su eminencia llena de túneles y arcos, el templo de granito cincelado, con las piezas enormes tan juntas que no se ve la unión, y la piedra tan dura que no se sabe ni con qué instrumento la pudieron cortar, ni con qué máquina la subieron tan arriba. En Centla, revueltas por la tierra, se ven las antiguas fortificaciones. El francés Charnay acaba de desenterrar en Tula una casa de veinticuatro cuartos, con quince escaleras tan bellas y caprichosas, que dice que son «obra de arrebatador interés». En la Quemada cubren el Cerro de los Edificios las ruinas de los bastimentos y cortinas de la fortaleza, los pedazos de las colosales columnas de pórfido. Mitla era la ciudad de los zapotecas: en Mitla están aún en toda su beldad les paredes del palacio donde el príncipe que iba siempre en hombros venía a decir al rey loque mandaba hacer desde el cielo el dios que se creó a sí mismo, el Pitao-Cozaana. Sostenían el techo las columnas de vigas talladas, sin base ni capitel, que no se han caído todavía, y que parecen en aquella soledad más imponentes que las montañas que rodean el valle frondoso en que se levanta Mitla. De entre la maleza alta como los árboles, salen aquellas paredes tan hermosas, todas cubiertas de las más finas grecas y dibujos, sin curva ninguna, sino con rectas y ángulos compuestos con mucha gracia y majestad.

Pero las ruinas más bellas de México no están por allí, sino por donde vivieron los mayas, que eran gente guerrera y de mucho poder, y recibían de los pueblos del mar visitas y embajadores. De los mayas de Oaxaca es la ciudad célebre de Palenque, con su palacio de muros fuertes cubiertos de piedras talladas, que figuran hombres de cabeza de pico con la boca muy hacia afuera, vestidos de trajes de gran ornamento, y la cabeza con penachos de plumas. Es grandiosa la entrada del palacio, con las catorce puertas, y aquellos gigantes de piedra que hay entre una puerta y otra. Por dentro y fuera está el estuco que cubre la pared lleno de pinturas rojas, azules, negras y blancas. En el interior está el patio, rodeado de columnas. Y hay un templo de la Cruz, que se llama así, porque en una de las piedras están dos que parecen sacerdotes a los lados de una como cruz, tan alta como ellos; sólo que no es cruz cristiana, sino como la de los que creen en la religión de Buda, que también tiene su cruz. Pero ni el Palenque se puede comparar a las ruinas de los mayas yucatecos, que son mas extrañas y hermosas.

Por Yucatán estuvo el imperio de aquellos príncipes mayas, que eran de pómulos anchos, y frente como la del hombre blanco de ahora. En Yucatán están las ruinas de Sayil, con su Casa Grande, de tres pisos, y con su escalera de diez varas de ancho. Está Labná, con aquel edificio curioso que tiene por cerca del techo una hilera de cráneos de piedra, y aquella otra ruina donde cargan dos hombres una gran esfera, de pie uno, y el otro arrodillado. En Yucatán está Izamal, donde se encontró aquella Cara Gigantesca, una cara de piedra de dos varas y más. Y Kabah está allí también, la Kabah que conserva un arco, roto por arriba, que no se puede ver sin sentirse como lleno de gracia y nobleza. Pero las ciudades que celebran los libros del americano Stephens, de Brasseur de Bourbourg y de Charnay, de Le Plongeon y su atrevida mujer, del francés Nadaillac, son Uxmal y Chichén-Itzá, las ciudades de los palacios pintados, de las casas trabajadas lo mismo que el encaje, de los pozos profundos y los magníficos conventos. Uxmal está como a dos leguas de Mérida, que es la ciudad de ahora, celebrada por su lindo campo de henequén, y porque su gente es tan buena que recibe a los extranjeros como hermanos. En Uxmal son muchas las ruinas notables, y todas, como por todo México, están en las cumbre de las pirámides, como si fueran los edificios de más valor, que quedaron en pie cuando cayeron por tierra las habitaciones de fábrica más ligera. La casa más notable es la que llaman en los libros «del Gobernador» que es toda de piedra ruda, con más de cien varas de frente y trece de ancho, y con las puertas ceñidas de un marco de madera trabajada con muy rica labor. A otra casa le dicen de las Tortugas, y es muy curiosa por cierto, porque la piedra imita una como empalizada, con una tortuga en relieve de trecho en trecho. La Casa de las Monjas sí es bella de veras: no es una casa sola, sino cuatro, que están en lo alto de la pirámide. A una de las casas le dicen de la Culebra, porque por fuera tiene cortada en la piedra viva una serpiente enorme, que le da vuelta sobre vuelta a la casa entera: otra tiene cerca del tope de la pared una corona hecha de cabezas de ídolos, pero todas diferentes y de mucha expresión, y arregladas en grupos que son de arte verdadero, por lo mismo que parecen como puestas allí por la casualidad; y otro de los edificios tiene todavía cuatro de las diecisiete torres que en otro tiempo tuvo, y de las que se ven los arranques junto al techo, como la cáscara de una muela cariada. Y todavía tiene Uxmal la Casa del Adivino, pintada de colores diferentes, y la Casa del Enano, tan pequeña y bien tallada que es como una caja de China, de esas que tienen labradas en la madera centenares de figuras y tan graciosa que un viajero la llama «obra maestra de arte y elegancia», y otro dice que «la Casa del Enano es bonita como una joya».

La ciudad de Chichén-Itzá es toda como la Casa del Enano. Es como un libro de piedra. Un libro roto, con las hojas por el suelo, hundidas en la maraña del monte, manchadas de fango, despedazadas. Están por tierra las quinientas columnas; las estatuas sin cabeza, al pie de las paredes a medio caer; las calles de la yerba que ha ido creciendo en tantos siglos, están tapiadas. Pero de lo que queda en pie, de cuanto se ve o se toca, nada hay que no tenga una pintura finísima de curvas bellas, o una escultura noble, de nariz recta y barba larga. En las pinturas de los muros está el cuento famoso de la guerra de los dos hermanos locos, que se pelearon por ver quién se quedaba, con la princesa Ara: hay procesiones de sacerdotes, de guerreros, de animales que parece que miran y conocen, de barcos con dos proas, de hombres de barba negra, de negros de pelo rizado; y todo con el perfil firme, y el color tan fresco y brillante como si aún corriera sangre por las venas de los artistas que dejaron escritas en jeroglíficos y en pinturas la historia del pueblo que echó sus barcos por las costas y ríos de todo Centroamérica, y supo de Asia por el Pacífico y de África por el Atlántico. Hay piedra en que un hombre en pie envía un rayo desde sus labios entreabiertos a otro hombre sentado. Hay grupos y símbolos que parecen contar, en una lengua que no se puede leer con el alfabeto indio incompleto del obispo Landa, los secretos del pueblo que construyó el Circo, el Castillo, el Palacio de las Monjas, el Caracol, el pozo de los sacrificios, lleno en lo hondo de una como piedra blanca, que acaso es la ceniza endurecida de los cuerpos de las vírgenes hermosas, que morían en ofrenda a su dios, sonriendo y cantando, como morían por el dios hebreo en el circo de Roma las vírgenes cristianas, como moría por el dios egipcio, coronada de flores y seguida del pueblo, la virgen más bella, sacrificada al agua del río Nilo. ¿Quién trabajó como el encaje las estatuas de Chichén-Itzá? ¿Adónde ha ido, adónde, el pueblo fuerte y gracioso que ideó la casa redonda del Caracol; la casita tallada del Enano, la culebra grandiosa de la Casa de las Monjas en Uxmal? ¡Qué novela tan linda la historia de América!

Músicos, poetas y pintores.

El mundo tiene más jóvenes que viejos. La mayoría de la humanidad es de jóvenes y niños. La juventud es la edad del crecimiento y del desarrollo, de la actividad y la viveza, de la imaginación y el ímpetu. Cuando no se ha cuidado del corazón y la mente en los años jóvenes, bien se puede temer que la ancianidad sea desolada y triste. Bien dijo el poeta Southey, que los primeros veinte años de la vida son los que tienen más poder en el carácter del hombre. Cada ser humano lleva en sí un hombre ideal, lo mismo que cada trozo de mármol contiene en bruto una estatua tan bella como la que el griego Praxiteles hizo del dios Apolo. La educación empieza con la vida, y no acaba sino con la muerte. El cuerpo es siempre el mismo, y decae con la edad; la mente cambia sin cesar, y se enriquece y perfecciona con los años. Pero las cualidades esenciales del carácter, lo original y enérgico de cada hombre, se deja ver desde la infancia en un acto, en una idea, en una mirada.

En el mismo hombre suelen ir unidos un corazón pequeño y un talento grande. Pero todo hombre tiene el deber de cultivar su inteligencia, por respeto a sí propio y al mundo. Lo general es que el hombre no logre en la vida un bienestar permanente sino después de muchos años de esperar con paciencia y de ser bueno, sin cansarse nunca. El ser bueno da gusto, y lo hace a uno fuerte y feliz. «La verdad es—dice el norteamericano Emerson—que la verdadera novela del mundo está en la vida del hombre, y no hay fábula ni romance que recree más la imaginación que la historia de un hombre bravo que ha cumplido con su deber.»

Es notable la diferencia de edades en que llegan los hombres a la fuerza del talento. «Hay algunos—dice el inglés Bacon—que maduran mucho antes de la edad y se van como vienen», que es lo mismo que dice en su latín elegante el retórico Quintiliano. Eso se ve en muchos niños precoces, que parecen prodigios de sabiduría en sus primeros años, y quedan oscurecidos en cuanto entran en los años mayores.

Heinecken, el niño de la antigua ciudad de Lubeck, aprendió de memoria casi toda la Biblia cuando tenía dos años; a los tres años, hablaba latín y francés; a los cuatro ya lo tenían estudiando la historia de la iglesia cristiana, y murió a los cinco. De esa pobre criatura puede decirse lo de Bacon: «El carro de Faetón no anduvo másque un día.»

Hay niños que logran salvar la inteligencia de estas exaltaciones de la precocidad, y aumentan en la edad mayor las glorias de su infancia. En los músicos se ve esto con frecuencia, porque la agitación del arte es natural y sana, y el alma que la siente padece más de contenerla que de darle salida. Haendel a los diez años había compuesto un libro de sonatas. Su padre lo quería hacer abogado, y le prohibió tocar un instrumento; pero el niño se procuró a escondidas un clavicordio mudo, y pasaba las noches tocando a oscuras en las teclas sin sonido. El duque de Sajonia Weissenfels logró, a fuerza de ruegos, que el padre permitiera aprender la música a aquel genio perseverante, y a los dieciséis Haendel había puesto en música el Almira. En veintitrés días compuso su gran obra El Mesías, a los cincuenta y siete años, y cuando murió, a los sesenta y siete, todavía estaba escribiendo óperas y oratorios.

Haydn fue casi tan precoz como Haendel, y a los trece años ya había compuesto una misa; pero lo mejor de él, que es la Creación, lo escribió cuando tenía sesenta y cinco. A Sebastián Bach le fue casi tan difícil como a Haendel aprender la primera música, porque su hermano mayor, el organista Cristóbal, tenía celos de él, y le escondió el libro donde estaban las mejores piezas de los maestros del clavicordio. Pero Sebastián encontró el libro en una alacena, se lo llevó a su cuarto, y empezó a copiarlo a deshoras de la noche, a la luz del cielo, que en verano es muy claro, o a la luz de la luna. Su hermano lo descubrió, y tuvo la crueldad de llevarse el libro y la copia, lo que de nada le valió, porque a los dieciocho años ya estaba Sebastián de músico en la corte famosa de Weimar, y no tenía como organista más rival que Haendel.

Pero de todos los niños prodigiosos en el arte de la música, el más célebre es Mozart. No parecía que necesitaba de maestros para aprender. A los cuatro años cuando aún no sabía escribir, ya componía tonadas; a los seis arregló un concierto para piano, y a los doce ya no tenía igual como pianista, y compuso la Finta Semplice, que fue su primera ópera. Aquellos maestros serios no sabían cómo entender a un niño que improvisaba fugas dificilísimas sobre un tema desconocido, y se ponía enseguida a jugar a caballito con el bastón de su padre. El padre anduvo enseñándolo por las principales ciudades de Europa, vestido como un príncipe, con su casaquita color de pulga, sus polainas de terciopelo, sus zapatos de hebilla, y el pelo largo y rizado, atado por detrás como las pelucas. El padre no se cuidaba de la salud del pianista pigmeo, que no era buena, sino de sacar de él cuanto dinero podía. Pero a Mozart lo salvaba su carácter alegre; porque era un maestro en música, pero un niño en todo lo demás. A los catorce años compuso su ópera de Mitrídates, que se representó veinte noches seguidas; a los treinta y seis, en su cama de moribundo, consumido por la agitación de su vida y el trabajo desordenado, compuso el Requiem, que es una de sus obras más perfectas.

El padre de Beethoven quería hacer de él una maravilla, y le enseñó a fuerza de porrazos y penitencias tanta música, que a los trece años el niño tocaba en público y había compuesto tres sonatas. Pero hasta los veintiuno no empezó a producir sus obras sublimes. Weber, que era un muchacho muy travieso, publicó a los doce sus seis primeras fugas, y a los catorce compuso su ópera Las Ninfas del Bosque: la famosísima del Cazador la compuso a los treinta y seis. Mendelessohn aprendió a tocar antes que a hablar, y a los doce años ya había escrito tres cuartetos para piano, violines y contrabajo: dieciséis años cumplía cuando acabó su primera ópera Las Bodas de Camacho; a los dieciocho escribió su sonata en si bemol; antes de los veinte compuso su Sueño de una Noche de Verano; a los veintidós su Sinfonía de Reforma, y no cesó de escribir obras profundas y dificilísimas hasta los treinta y ocho, que murió. Meyerbeer era a los nueve pianista excelente, y a los dieciocho puso en el teatro de Munich su primera pieza La Hija de Jephté; pero hasta los treinta y siete no ganó fama con su Roberto el Diablo.

El inglés Carlyle habla en su Vida del Poeta Schiller de un Daniel Schubart, que era poeta, músico y predicador, y a derechas no era nada. Todo lo hacía por espasmos y se cansaba de todo, de sus estudios, de su pereza y de sus desórdenes. Era hombre de mucha capacidad, notable como músico; como predicador, muy elocuente; y hábil periodista. A los cincuenta y dos años murió, y su mujer e hijo quedaron en la miseria.

Pero Franz Schubert, el niño maravilloso de Viena, vivió de otro modo, aunque no fue mucho más feliz. Tocaba el violín cuando no era más alto que él, lo mismo que el piano y el órgano. Con leer una vez una canción, tenía bastante para ponerla en música exquisita, que parece de sueño y de capricho, y como si fuera un aire de colores. Escribió más de quinientas melodías, a más de óperas, misas, sonatas, sinfonías y cuartetos. Murió pobre a los treinta y un años.

Entre los músicos de Italia se ha visto la misma precocidad. Cimarosa, hijo de un zapatero remendón, era autor a los diecinueve de La Baronesa de Stramba. A los ocho tocaba Paganini en el violín una sonata suya. El padre de Rossini tocaba el trombón en una compañía de cómicos ambulantes, en que la madre iba de cantatriz. A los diez años Rossini iba con su padre de segundo; luego cantó en los coros hasta que se quedó sin voz; y a los veintiún años era el autor famoso de la ópera Tancredo.

Entre los pintores y escultores han sido muchos los que se han revelado en la niñez. El más glorioso de todos es Miguel Ángel. Cuando nació lo mandaron al campo a criarse con la mujer de un picapedrero, por lo que decía él después que había bebido el amor de la escultura con la leche de la madre. En cuanto pudo manejar un lápiz le llenó las paredes al picapedrero de dibujos, y cuando volvió a Florencia, cubría de gigantes y leones el suelo de la casa de su padre. En la escuela no adelantaba mucho con los libros, ni dejaba el lápiz de la mano; y había que ir a sacarlo por fuerza de casa de los pintores. La pintura y la escultura eran entonces, oficios bajos, y el padre, que venía de familia noble, gastó en vano razones y golpes para convencer a su hijo de que no debía ser un miserable cortapiedras. Pero cortapiedras quería ser el hijo, y nada más. Cedió el padre al fin, y lo puso de alumno en el taller del pintor Ghirlandaio, quien halló tan adelantado al aprendiz que convino en pagarle un tanto por mes. Al poco tiempo el aprendiz pintaba mejor que el maestro; pero vio las estatuas de los jardines célebres de Lorenzo de Médicis, y cambió entusiasmado los colores por el cincel. Adelantó con tanta rapidez en la escultura que a los dieciocho años admiraba Florencia su bajorrelieve de la Batalla de los Centauros; a los veinte hizo el Amor Dormido, y poco después su colosal estatua de David. Pintó luego, uno tras otro, sus cuadros terribles y magníficos. Benvenuto Cellini, aquel genio creador en el arte de ornamentar, dice que ningún cuadro de Miguel Ángel vale tanto como el que pintó a los veintinueve años, en que unos soldados de Pisa, sorprendidos en el baño por sus enemigos, salen del agua a arremeter contra ellos.

La precocidad de Rafael fue también asombrosa, aunque su padre no se le oponía, sino le celebraba su pasión por el arte. A los diecisiete años ya era pintor eminente. Cuentan que se llenó de admiración al ver las obras grandiosas de Miguel Ángel en la Capilla Sixtina, y que dio en voz alta gracias a Dios por haber nacido en el mismo siglo de aquel genio extraordinario. Rafael pintó su Escuela de Atenas a los veinticinco años y su Transfiguración a los treinta y siete. Estaba acabándola cuando murió, y el pueblo romano llevó la pintura al Panteón, el día de los funerales. Hay quien piensa que La Transfiguración de Rafael, incompleta como está, es el cuadro más bello del mundo.

Leonardo de Vinci sobresalió desde la niñez en las matemáticas, la música y el dibujo. En un cuadro de su maestro Verrocchio pintó un ángel de tanta hermosura que el maestro, desconsolado de verse inferior al discípulo, dejó para siempre su arte. Cuando Leonardo llegó a los años mayores era la admiración del mundo, por su poder como arquitecto e ingeniero, y como músico y pintor. Guercino a los diez años adornó con una virgen de fino dibujo la fachada de su casa. Tintoretto era un discípulo tan aventajado que su maestro Tiziano se enceló de él y lo despidió de su servicio. El desaire le dio ánimo en vez de acobardarlo, y siguió pintando tan de prisa que le decían «el furioso». Canova, el escultor, hizo a los cuatro años un león de un pan de mantequilla. El dinamarqués Thorwaldsen tallaba, a los trece, mascarones para los barcos en el taller de su padre, que era escultor en madera; y a los quince ganó la medalla en Copenhague por su bajorrelieve del Amor en Reposo.

Los poetas también suelen dar pronto muestras de su vocación, sobre todo los de alma inquieta, sensible y apasionada. Dante a los nueve años escribía versos a la niña de ocho años de que habla en su Vida Nueva. A los diez años lamentó Tasso en verso su separación de su madre y hermana, y se comparó al triste Ascanio cuando huía de Troya con su padre Eneas a cuestas; a los treinta y un años puso las últimas octavas a su poema de la Jerusalén, que empezó a los veinticinco.

De diez años andaba Metastasio improvisando por las calles de Roma; y Goldoni, que era muy revoltoso, compuso a los ocho su primera comedia. Muchas veces se escapó Goldoni de la escuela para irse detrás de los cómicos ambulantes. Su familia logró que estudiase leyes, y en pocos años ganó fama de excelente abogado, pero la vocación natural pudo más en él, y dejó la curia para hacerse el poeta famoso de los comediantes.

Alfieri demostró cualidades extraordinarias desde la juventud. De niño era muy endeble, como muchos poetas precoces, y en extremo meditabundo y sensible. A los ocho años se quiso envenenar, en un arrebato de tristeza, con unas yerbas que le parecían de cicuta; pero las yerbas sólo le sirvieron de purgante. Lo encerraron en su cuarto y lo hicieron ir a la iglesia en penitencia, con su gorro de dormir. Cuando vio el mar por primera vez, tuvo deseos misteriosos, y conoció que era poeta. Sus padres ricos no se habían cuidado de educarlo bien, y no pudo poner en palabras las ideas que le hervían en la mente. Estudió, viajó, vivió sin orden, se enamoró con frenesí. Su amada no lo quiso y él resolvió morir, pero un criado le salvó la vida. Se curó, se volvió a enamorar, volvió la novia a desdeñarlo, se encerró en su cuarto, se cortó el pelo de raíz y en su soledad forzosa empezó a escribir versos. Tenía veintiséis años cuando se representó su tragedia Cleopatra: en siete años compuso catorce tragedias.

Cervantes empezó a escribir en verso, y no tenía todo el bigote cuando ya había escrito sus pastorales y canciones a la moda italiana. Wieland, el poeta alemán, leía de corrido a los tres años, a los siete traducía del latín a Cornelio Nepote, y a los dieciséis escribió su primer poema didáctico de El Mundo Perfecto. Klopstock, que desde niño fue impetuoso y apasionado, comenzó a escribir su poema de la Mesíada a los veinte años.

Schiller nació con la pasión por la poesía. Cuentan que un día de tempestad lo encontraron encaramado en un árbol adonde se había subido «para ver de dónde venia el rayo, ¡porque era tan hermoso!» Schiller leyó la Mesíada a los catorce años, y se puso a componer un poema sacro sobre Moisés. De Goethe se dice que antes de cumplir los ocho años escribía en alemán, en francés, en italiano, en latín y en griego, y pensaba tanto en las cosas de la religión que imaginó un gran «Dios de la naturaleza», y le encendía hogares en señal de adoración. Con el mismo afán estudiaba la música y el dibujo, y toda especie de ciencias. El bravo poeta Koerner murió a los veinte años como quería él morir, defendiendo a su patria. Era enfermizo de niño, pero nada contuvo su amor por las ideas nobles que se celebran en los versos. Dos horas antes de morir escribió El Canto de la Espada.

Tomás Moore, el poeta de las Melodías Irlandesas, dice que casi todas las comedias buenas y muchas de las tragedias famosas han sido obras de la juventud. Lope de Vega y Calderón, que son los que más han escrito para el teatro, empezaron muy temprano, uno a los doce años y otro a los trece. Lope cambiaba sus versos con sus condiscípulos por juguetes y láminas, y a los doce años ya había compuesto dramas y comedias. A los dieciocho publicó su poema de la Arcadia, con pastores por héroes. A los veintiséis iba en un barco de la armada española, cuando el asalto a Inglaterra, y en el viaje escribió varios poemas. Pero los centenares de comedias que lo han hecho célebre los escribió después de su vuelta a España, siendo ya sacerdote. Calderón no escribió menos de cuatrocientos dramas. A los trece años compuso su primera obra El Carro del Cielo. A los cincuenta se hizo sacerdote, como Lope, y ya no escribió más que piezas sagradas.

Estos poetas españoles escribieron sus obras principales antes de llegar a los años de la madurez. Entre los poetas de las tierras del Norte la inteligencia anda mucho más despacio. Molière tuvo que educarse por sí mismo; pero a los treinta y un años ya había escrito El Atolondrado. Voltaire a los doce escribía sátiras contra los padres jesuitas del colegio en que se estaba educando: su padre quería que estudiase leyes, y se desesperó cuando supo que el hijo andaba recitando versos entre la gente alegre de París: a los veinte años estaba Voltaire preso en la Bastilla por sus versos burlescos contra el rey vicioso que gobernaba en Francia: en la prisión corrigió su tragedia de Edipo, y comenzó su poema la Henriada.

El alemán Kotzebue fue otro genio dramático precoz. A los siete años escribió una comedia en verso, de una página. Entraba como podía en el teatro de Weimar, y cuando no tenía con qué pagar se escondía detrás del bombo hasta que empezaba la representación. Su mayor gusto era andar con teatros de juguete y mover a los muñecos en la escena. A los dieciocho años se representó su primera tragedia en un teatro de amigos.

Víctor Hugo no tenía más que quince años cuando escribió su tragedia Irtamene. Ganó tres premios seguidos en los juegos florales; a los veinte escribió Bug Jargal, y un año después su novela Han de Islandia, y sus primeras Odas y Baladas. Casi todos los poetas franceses de su tiempo eran muy jóvenes. «En Francia», decía en burla el crítico Moreau, «ya no hay quien respete a un escritor si tiene más de dieciocho años.»

El inglés Congreve escribió a los diecinueve su novela Incógnita, y todas sus comedias antes de los veinticinco. A Sheridan lo llamaba su maestro «burro incorregible»; pero a los veintiséis años había escrito su Escuela del Escándalo. Entre los poetas ingleses de la antigüedad hubo muy pocos precoces. Se sabe poco de Chaucer, Shakespeare y Spencer. El mismo Shakespeare llama «primogénito de su invención»al poema Venus y Adonis, que compuso a los veintiocho años. Milton tendría veintiséis años cuando escribió su Comus. Pero Cowley escribía versos mitológicos a los doce años. Pope «empezó a hablar en versos»: su salud era mísera y su cuerpo deforme, pero por más que le doliera la cabeza, los versos le salían muchos y buenos. El que había de idear La Borricada volvió un día a su casa echado de la escuela por una sátira que escribió contra el maestro. Samuel Johnson dice que Pope escribió su oda a La Soledad a los doce años, y sus Pastorales a los dieciséis: de los veinticinco a los treinta, tradujo la Ilíada. El infeliz Chatterton logró engañar con una maravillosa falsificación literaria a los eruditos más famosos de su tiempo: rebosan genio la oda de Chatterton a la Libertad y su Canto del Bardo. Pero era fiero y arrogante, de carácter descompuesto y defectuoso, y rebelde contra las leyes de la vida. Murió antes de haber comenzado a vivir.

Robert Burns, el poeta escocés, escribía ya a los dieciséis años sus encantadoras canciones montañesas. El irlandés Moore componía a los trece, versos buenos a su Celia famosa. Y a los catorce había empezado a traducir del griego a Anacreonte. En su casa no sabían qué significaban aquellas ninfas, aquellos placeres alados, y aquellas canciones al vino. Moore se libró pronto de estos modelos peligrosos, y alcanzó fama mejor con los versos ricos de su Lalla Rookh y la prosa ejemplar de su Vida de Byron.

Keats, el más grande de los poetas jóvenes de Inglaterra, murió a los veinticuatro años, ya célebre. Pero nadie hubiera podido decir en su niñez que había de ser ilustre por su genio poético aquel estudiantuelo feroz que andaba siempre de peleas y puñetazos. Es verdad que leía sin cesar; aunque no pareció revelársele la vocación hasta que leyó a los dieciséis años la Reina Encantada de Spencer: desde entonces sólo vivió para los versos.

Shelley sí fue precocísimo. Cuando estudiaba en Eton, a los quince años, publicó una novela y dio un banquete a sus amigos con la ganancia de la venta. Era tan original y rebelde que todos le decían «el ateo Shelley», o «el loco Shelley». A los dieciocho publicó su poema de la Reina Mab, a los diecinueve lo echaron del colegio por el atrevimiento con que defendió sus doctrinas religiosas; a los treinta años murió ahogado, con un tomo de versos de Keats en el bolsillo. Maravillosa es la poesía de Shelley por la música del verso, la elegancia de la construcción y la profundidad de las ideas. Era un manojo de nervios siempre vibrantes, y tenía tales ilusiones y rarezas que sus condiscípulos lo tenían por destornillado; pero su inteligencia fue vivísima y sutil, su cuerpo frágil se estremecía con las más delicadas emociones, y sus versos son de incomparable hermosura.

Byron fue otro genio extraordinario y errante de la misma época de Shelley y de Keats. Desde la escuela se le conoció el carácter turbulento y arrebatado. De los libros se cuidaba poco; pero antes de los ocho años ya sufría de penas de hombre. Tenía una pierna más corta que la otra, aunque eso no le quitaba los bríos, y se hizo el dueño de la escuela a fuerza de puños, como Keats: él mismo cuenta que de siete batallas perdía una. Cuando estaba en Cambridge de estudiante, tenía en su casa un oso y varios perros de presa, y cada día contaban de él una historia escandalosa: aquél era sin embargo el niño sensible que a los doce años había celebrado en versos sentidos a una prima suya. Leía con afán todos los libros de literatura, y a los dieciocho años publicó para sus amigos su primer libro de versos: Horas de Ocio. La Revista de Edimburgo habló del libro con desdén, y Byron contestó con su célebre sátira sobre los Poetas Ingleses y los Críticos de Escocia. Cumplía los veinticuatro cuando salió al público el primer canto de su poema Childe Harold. «A los veinticinco años», dice Macaulay, «se vio Byron en la cima de la gloria literaria, con todos los ingleses famosos de la época a sus pies. Byron era ya más célebre que Scott, Wordsworth, y Southey. Apenas hay ejemplo de un ascenso tan rápido a tan vertiginosa eminencia.» Murió a los treinta y siete años, edad fatal para tantos hombres de genio.

Coleridge, escribió a los veinticinco su himno del Amanecer, donde se ven en unión completa la sublimidad y la energía. Bulwer Lytton tenía hecho a los quince su Ismael. A los diecisiete había publicado su primer tomo la poetisa Barrett Browning, que desde los diez escribía en verso y prosa. Robert Browning, su marido, publicó el Paracelso a los veintitrés. A los veinte había escrito Tennyson algunas de las poesías melodiosas que han hecho ilustre su nombre. Se ve, pues, que en el fuego tumultuoso de la juventud han nacido muchas de las obras más nobles de la música, la pintura y la poesía. Suele el genio poético decaer con los años, aunque Goethe dice que con la edad se va haciendo mejor el poeta. Es seguro que si no hubieran muerto tan temprano los poetas precoces, habrían imaginado después obras más perfectas que las de su juventud. La fuerza del genio no se acaba con la juventud.

Pero las dotes especiales que hacen más tarde ilustres a los hombres se revelan casi siempre entre los diecisiete y veintitrés años. Puede irse desarrollando poco a poco el talento poético; pero el que es poeta de veras, siempre lo mostrará de algún modo. Crabbe y Wordsworth, que descubrieron el genio tarde, escribían versos desde la niñez. Crabbe llenó de versos toda una gaveta, cuando estaba de aprendiz de cirujano; y Wordsworth, que era agrio y melancólico de niño, empezó a hacer cuartetas heroicas a los catorce. Shelley dice de Wordsworth que «no tenía más imaginación que un cacharro», lo que no quita que sea Wordsworth un poeta inmortal. No fue precoz como Shelley; pero creció despacio y con firmeza, como un roble, hasta que llegó a su majestuosa altura.

Walter Scott tampoco fue precoz de niño. Su maestro dijo que no tenía cabeza para el griego, y él mismo cuenta que fue de muchacho muy travieso y holgazán; pero gozaba de mucha salud, y era gran amigo de los juegos de su edad. En lo primero en que se le vio el genio fue en su gusto por las baladas antiguas, y en su facilidad extraordinaria para inventar historias. Cuando su padre supo que había estado vagando por el país con su camarada Clark, metiéndose por todas partes, y posando en las casas de los campesinos, le dijo:—«¡Dudo mucho, señor, de que sirva Ud. más que para cola de caballo!» De su facilidad para los cuentos, el mismo Scott dice que en las horas de ocio de los inviernos, cuando no tenían modo de estar al aire libre, mantenía muchas horas maravillados con sus narraciones a sus compañeros de escuela, que se peleaban por sentarse cerca del que les decía aquellas historias lindas que no acababan nunca.

Dice Carlyle que en una clase de la escuela de gramática de Edimburgo había dos muchachos: «John, siempre, hecho un brinquillo, correcto y ducal; Walter, siempre desarreglado, borrico y tartamudo. Con el correr de los años, John llegó a ser el Regidor John, de un barrio infeliz, y Walter fue Sir Walter Scott, de todo el universo.» Dice Carlyle, con mucho seso, que la legumbre más precoz y completa es la col. A los treinta años no se podía decir de seguro que Scott tuviera genio para la literatura. A los treinta y uno publicó su primer tomo del Cancionero de Escocia, y no imprimió su novela Waverley hasta los cuarenta y tres, aunque la tenía escrita nueve años antes.

La última página

Hay un cuento muy lindo de una niña que estaba enamorada de la luna, y no la podían sacar al jardín cuando había luna en el cielo, porque le tendía los bracitos como si la quisiera coger, y se desmayaba de la desesperación porque la luna no venía; hasta que un día, de tanto llorar, la niña se murió, en una noche de luna llena.

La Edad de Oro no se quiere morir, porque nadie debe morirse mientras pueda servir para algo, y la vida es como todas las cosas, que no debe deshacerlas sino el que puede volverlas a hacer. Es como robar, deshacer lo que no se puede volver a hacer. El que se mata, es un ladrón. Pero La Edad de Oro se parece a la niñita del cuento, porque siempre quiere escribir para sus amigos los niños más de lo que cabe en el papel, que es como querer coger la luna. ¿No les ofreció la Historia de la Cuchara, el Tenedor y el Cuchillo para este número? Pues no cupo. Ni otras muchas cosas más que les tenía escritas. Así es la vida, que no cabe en ella todo el bien que pudiera uno hacer. Los niños debían juntarse una vez por lo menos a la semana, para ver a quien podían hacerle algún bien, todos juntos.

Y ahora nos juntaremos, el hombre de La Edad de Oro y sus amiguitos, y todos en coro, cogidos de la mano, les daremos gracias con el corazón, gracias como de hermano, a las hermosas señoras y nobles caballeros que han tenido el cariño de decir que La Edad de Oro es buena.

La exposición de París.

Los pueblos todos del mundo se han juntado este verano de 1889 en París. Hasta hace cien años, los hombres vivían como esclavos de los reyes, que no los dejaban pensar, y les quitaban mucho de lo que ganaban en sus oficios, para pagar tropas con que pelear con otros reyes, y vivir en palacios de mármol y de oro, con criados vestidos de seda, y señoras y caballeros de pluma blanca, mientras los caballeros de veras, los que trabajaban en el campo y en la ciudad, no podían vestirse más que de pana, ni ponerle pluma al sombrero: y si decían que no era justo que los holgazanes viviesen de lo que ganaban los trabajadores, si decían que un país entero no debía quedarse sin pan para que un hombre solo y sus amigos tuvieran coches, y ropas de tisú y encaje, y cenas con quince vinos, el rey los mandaba apalear, o los encerraba vivos en la prisión de la Bastilla, hasta que se morían, locos y mudos: y a uno le puso una mascara de hierro, y lo tuvo preso toda la vida, sin levantarle nunca la máscara. En todos los pueblos vivían los hombres así, con el rey y los nobles como los amos, y la gente de trabajo como animales de carga, sin poder hablar, ni pensar, ni creer, ni tener nada suyo, porque a sus hijos se los quitaba el rey para soldados, y su dinero se lo quitaba el rey en contribuciones, y las tierras, se las daba todas a los nobles el rey. Francia fue el pueblo bravo, el pueblo que se levantó en defensa de los hombres, el pueblo que le quitó al rey el poder.

Eso era hace cien años, en 1789. Fue como si se acabase un mundo, y empezara otro. Los reyes todos se juntaron contra Francia. Los nobles de Francia ayudaban a los reyes de afuera. La gente de trabajo, sola contra todos, peleó contra todos, y contra los nobles, y los mató en la guerra y con la cuchilla de la guillotina. Sangró Francia entonces, como cuando abren un animal vivo y le arrancan las entrañas. Los hombres de trabajo se enfurecieron, se acusaron unos a otros, y se gobernaron mal, porque no estaban acostumbrados a gobernar. Vino a París un hombre atrevido y ambicioso, vio que los franceses vivían sin unión, y cuando llegó de ganarles todas las batallas a los enemigos, mandó que lo llamasen emperador, y gobernó a Francia como un tirano. Pero los nobles ya no volvieron a sus tierras. Aquel rey del oro y la seda, ya no volvió nunca. La gente de trabajo se repartió las tierras de los nobles y las del rey. Ni en Francia, ni en ningún otro país han vuelto los hombres a ser tan esclavos como antes. Eso es lo que Francia quiso celebrar después de cien años con la Exposición de París. Para eso llamó Francia a París, en verano, cuando brilla más el sol, a todos los pueblos del mundo.

Y eso vamos a ver ahora, como si lo tuviésemos delante de los ojos. Vamos a la Exposición, a esta visita que se están haciendo las razas humanas. Vamos a ver en un mismo jardín los árboles de todos los pueblos de la tierra. A la orilla del río Sena, vamos a ver la historia de las casas, desde la cueva del hombre troglodita, en una grieta de la roca, hasta el palacio de granito y ónix. Vamos a subir, con los noruegos de barba colorada, con los negros senegaleses de cabello lanudo, con los anamitas de moño y turbante, con los árabes de babuchas y albornoz, con el inglés callado, con el yanqui celoso, con el italiano fino, con el francés elegante, con el español alegre, vamos a subir por encima de las catedrales más altas, a la cúpula de la torre de hierro. Vamos a ver en sus palacios extraños y magníficos a nuestros pueblos queridos de América. Veremos, entre lagos y jardines, en monumentos de hierro y porcelana, la vida del hombre entera, y cuanto ha descubierto y hecho desde que andaba por los bosques desnudo hasta que navega por lo alto del aire y lo hondo de la mar. En un templo de hierro, tan ancho y hermoso que se parece a un cielo dorado, veremos trabajando a la vez todas las máquinas y ruedas del mundo. De debajo de la tierra, como de un volcán de joyas, vamos a ver salir, en lluvias que parecen de piedras finas, trescientas fuentes de colores, que caen chispeando en un lago encendido. Vamos a ver vivir, como viven en sus países de luz, al javanés en su casa de cañas, al egipcio cantando detrás de su burro, al argelino que borda la lana a la sombra del palmar, al siamés que trabaja la madera con los pies y las manos, al negro del Sudán, que sale ojeando, con la lanza de punta, de su conuco de tierra, al árabe que corre a caballo, disparando la espingarda, por la calle de dátiles, con el albornoz blanco al viento. Bailan en un café moro. Pasan las bailarinas de Java, con su casco de plumas. Salen de su teatro, vestidos de tigres, los cómicos cochinchinos. Hombres de todos los pueblos andan asombrados por las calles morunas, por las aldeas negras, por el caserío de bambú javanés, por los puentes de junco de los malayos pescadores, por el jardín criollo de plátanos y naranjos, por el rincón donde, de su techo labrado como un mueble rico, levanta su torre ceñida de serpientes la pagoda. Y para nosotros, los niños, hay un palacio de juguetes, y un teatro donde están como vivos el pícaro Barba Azul y la linda Caperucita Roja. Se le ve al pícaro la barba como el fuego, y los ojos de león. Se le ve a la Caperucita el gorro colorado, y el delantal de lana. Cien mil visitantes entran cada día en la Exposición. En lo alto de la torre flota al viento la bandera de tres colores de la República Francesa.

Por veintidós puertas se puede entrar a la Exposición. La entrada hermosa es por el palacio del Trocadero, de forma de herradura, que quedó de una Exposición de antes, y está ahora lleno de aquellos trabajos exquisitos que hacían con plata para las iglesias y las mesas de los príncipes los joyeros del tiempo de capa y espadón, cuando los platos de comer eran de oro, y las copas de beber eran como los cálices. Y del palacio se sale al jardín, que es la primera maravilla. De rosas nada más, hay cuatro mil quinientas diferentes: hay una rosa casi azul. En una tienda de listas blancas y rojas venden unas mujeres jóvenes las podaderas afiladas, los rastrillos de acero pulido, las regaderas como de juguete con que se trabaja en los jardines. La tierra está en canteros, rodeados de acequias, por donde corre el agua clara, haciendo a los canteros como islotes. Uno está lleno de pensamientos negros; y otro de fresas como corales, escondidas entre las hojas verdes; y otro de chícharos, y de espárragos, que dan la hoja muy linda. Hay un cantero rojo y amarillo, que es de tulipanes. Un rincón es de enredaderas, y el de al lado de helechos gigantescos, con hojas como plumas. En un laberinto flotan sobre el agua la ninfea, y el nelumbio rosado del Indostán, y el loto del río Nilo, que parece una lira. Un bosque es de árboles de copa de pico: pino, abeto. Otro es de árboles desfigurados, que dan la fruta pobre, porque les quitan a las ramas su libertad natural. Dentro de un cercado de cañas están los lirios y los cerezos del Japón, en sus tibores de porcelana blanca y azul. Al pie de un palmar, con las paredes de cuanto tronco hay, está el pabellón de Aguas y Bosques, donde se ve cómo se ha de cuidar a los árboles, que dan hermosura y felicidad a la tierra. A la sombra de un arce del Japón, están, en tazas rústicas, la wellingtonia del Norte, que es el pino más alto, y la araucaria, el pino de Chile.

Por sobre un puente se pasa el río de París, el Sena famoso, y ya se ven por todas partes los grupos de gente asombrada, que vienen de los edificios de orillas del río, donde está la Galería del Trabajo, en que cuecen los bizcochos en un horno enorme, y destilan licor del alambique de bronce rojo, y en la máquina de cilindro están moliendo chocolate con el cacao y el azúcar, y en las bandejas calientes están los dulceros de gorro blanco haciendo caramelos y yemas: todo lo de comer se ve en la Galería, una montaña de azúcar, un árbol de ciruelas pasas, una columna de jamones: y en la sala de vinos, un tonel donde cabrían quince convidados a la mesa, y un mapa de relieve, que todos quieren ver a un tiempo, donde está todo el arte del vino,—la cepa con los racimos, los hombres cogiendo en cestos la uva en el mes de la vendimia, la artesa donde fermenta la vid machucada, la cueva fría donde ponen el mosto a reposar, y luego el vino puro, como topacio deshecho, y la botella de donde salta con su espuma olorosa el champaña. Cerca está la historia entera del cultivo del campo, en modelos de realce, y en cuadros y libros; y un pabellón de arados de acero relucientes; y una colmena de abejas de miel, junto al moral de hoja velluda en que se cría el gusano de seda; y los semilleros de peces, que nacen de los huevos presos en cajones de agua, y luego salen a crecer a miles por la mar y los ríos Los más admirados son los que vienen de ver las cuarenta y tres Habitaciones del Hombre. La vida del hombre está allí desde que apareció por primera vez en la tierra, peleando con el oso y el rengífero, para abrigarse de la helada terrible con la piel, acurrucado en su cueva. Así nacen los pueblos hoy mismo. El salvaje imita las grutas de los bosques o los agujeros de la roca: luego ve el mundo hermoso, y siente con el cariño deseo de regalar, y se mira el cuerpo en el agua del río, y va imitando en la madera y la piedra de sus casas todo lo que le parece hermosura, su cuerpo de hombre, los pájaros, una flor, el tronco y la copa de los árboles. Y cada pueblo crece imitando lo que ve a su alrededor, haciendo sus casas como las hacen sus vecinos, enseñándose en sus casas como es, si de clima frío o de tierra caliente, si pacífico o amigo de pelear, si artístico y natural, o vano y ostentoso. Allí están las chozas de piedra bruta, y luego pulida, de los primeros hombres: la ciudad lacustre del tiempo en que levantaban las casas en el lago sobre pilares, para que no las atacasen las fieras; las casas altas, cuadradas y ligeras, de mirador corrido, de los pueblos de sol que eran antes las grandes naciones, el Egipto sabio, la Fenicia comerciante, la Asiria guerreadora. La casa del Indostán es alta como ellas. La de Persia es ya un castillo, de rica loza azul, porque allí saltan del suelo las piedras preciosas, y las flores y las aves son de mucho color. Parece una familia de casas la de los hebreos, los griegos y los romanos, todas de piedra, y bajas, con tejado o azotea; y se ve, por lo semejantes, que eran del país la casa etrusca y la bizantina. Por el norte de Europa vivían entonces los hunos bárbaros como allí se ve, en su tienda de andar; y el germano y el galo en sus primeras casas de madera, con el techo de paja. Y cuando con las guerras se juntaron los pueblos, tuvo Rusia esa casa de adornos y colorines, como la casa hindú, y los bárbaros pusieron en sus caserones la piedra labrada y graciosa de los italianos y los griegos. Luego, al fin de la edad que medió entre aquella pelea y el descubrimiento de América, volvieron los gustos de antes, de Grecia y de Roma, en las casas graciosas y ricas del Renacimiento. En América vivían los indios en palacios de piedra con adornos de oro, como ese de los aztecas de México, y ese de los incas del Perú. Al moro de África se le ve, por su casa de piedra bordada, que conoció a los hebreos, y vivió en bosques de palmeras, defendiéndose de sus enemigos desde la torre, viendo en el jardín a la gacela entre las rosas, y en la arena de la orilla los caprichos de espuma de la mar. El negro del Sudán, con su casa blanca de techo rodeado de campanillas, parece moro. El chino ligero, que vive de pescado y arroz, hace su casa de tabla y de bambú. El japonés vive tallando el marfil, en sus casas de estera y tabloncillo. Allí se ve donde habitan ahora los pueblos salvajes, el esquimal en su casa redonda de hielo, en su tienda de pieles pintadas el indio norteamericano: pintadas de animales raros y hombres de cara redonda, como los que pintan los niños.

Pero adonde va el gentío con un silencio como de respeto es a la torre Eiffel, el más alto y atrevido de los monumentos humanos. Es como el portal de la Exposición. Arrancan de la tierra, rodeados de palacios, sus cuatro pies de hierro: se juntan en arco, y van ya casi unidos hasta el segundo estrado de la torre, alto como la pirámide de Cheops: de allí fina como un encaje, valiente como un héroe, delgada como una flecha, sube más arriba que el monumento de Washington, que era la altura mayor entre las obras humanas, y se hunde, donde no alcanzan los ojos, en lo azul, con la campanilla, como la cabeza de los montes, coronado de nubes.—Y todo, de la raíz al tope, es un tejido de hierro. Sin apoyo apenas se levantó por el aire. Los cuatro pies muerden, como raíces enormes, en el suelo de arena. Hacia el río, por donde caen dos de los pies, el suelo era movedizo, le hundieron dos cajones, les sacaron de adentro la arena floja, y los llenaron de cimiento seguro. De las cuatro esquinas arrancaron, como para juntarse en lo alto, los cuatro pies recios: con un andamio fueron sosteniendo las piezas más altas, que se caían por la mucha inclinación: sobre cuatro pilares de tablones habían levantado el primer estrado, que como una corona lleva alrededor los nombres de los grandes ingenieros franceses: allá en el aire, una mañana hermosa, encajaron los cuatro pies en el estrado, como una espada en una vaina, y se sostuvo sin parales la torre: de allí, como lanzas que apuntaban al cielo, salieron las vergas delicadas: de cada una colgaba una grúa: allá arriba subían, danzando por el aire, los pedazos nuevos: los obreros, agarrados a la verga con las piernas como el marinero al cordaje del barco, clavaban el ribete, como quien pone el pabellón de la patria en el asta enemiga: así, acostados de espalda, puestos de cara el vacío, sujetos a la verga que el viento sacudía como una rama, los obreros, con blusa y gorro de pieles, ajustaban en invierno, en el remolino del vendabal y de la nieve, las piezas de esquina, los cruceros, los sostenes, y se elevaba por sobre el universo, como si fuera a colgarse del cielo, aquella blonda calada: en su navecilla de cuerdas se balanceaban, con la brocha del rojo en las manos, los pintores. ¡El mundo entero va ahora como moviéndose en la mar, con todos los pueblos humanos a bordo, y del barco del mundo, la torre en el mástil! Los vientos se echan sobre la torre, como para derribar a la que los desafía, y huyen por el espacio azul, vencidos y despedazados.—Allá abajo la gente entra, como las abejas en el colmenar: por los pies de la torre suben y bajan, por la escalera de caracol, por los ascensores inclinados, dos mil visitantes a la vez; los hombres, como gusanos, hormiguean entre las mallas de hierro; el cielo se ve por entre el tejido como en grandes triángulos azules de cabeza cortada, de picos agudos. Del Primer estrado abierto, con sus cuatro hoteles curiosos, se sube, por la escalinata de hélice, al descanso segundo, donde se escribe y se imprime un diario, a la altura de la cúpula de San Pedro. El cilindro de la prensa da vueltas: los diarios salen húmedos: al visitante le dan una medalla de plata. Al estrado tercero suben los valientes, a trescientos metros sobre la tierra y el mar, donde no se oye el ruido de la vida, y el aire, allá en la altura, parece que limpia y besa: abajo la ciudad se tiende, muda y desierta, como un mapa de relieve: veinte leguas de ríos que chispean, de valles iluminados, de montes de verde negruzco, se ven con el anteojo; sobre el estrado se levanta la campanilla, donde dos hombres, en su casa de cristal, estudian los animales del aire, la carrera de las estrellas, y el camino de los vientos. De una de las raíces de la torre sube culebreando por el alambre vibrante la electricidad, que enciende en el cielo negro el faro que derrama sobre París sus ríos de luz blanca, roja y azul, como la bandera de la patria. En lo alto de la cúpula, ha hecho su nido una golondrina.

Por debajo de la torre se va, sin poder hablar del asombro, a lo jardines llenos de fuentes, y rodeados de palacios, y el más grande de todos al fondo, donde caben las muestras de cuanto se trabaja en la humanidad, con la puerta de hierro bordado y lleno de guirnaldas, como se labraba antes el oro de los ricos; y sobre el portón, imitando la bóveda del cielo, la cúpula de porcelanas relucientes; y en la corona, abriendo las alas como para volar, una mujer que lleva en la mano una rama de oliva: a la entrada del pórtico está, con una mano en la cabeza de un león, la Libertad, en bronce. Y delante de la gran fuente, donde van por el agua los hombres y mujeres que los poetas de antes dicen que hubo en la mar, las nereidas y los tritones, llevando en hombros, como si fueran en triunfo, la barca donde, en figuras de héroes y heroínas, el progreso, la ciencia, y el arte dan vivas a la república, sentada más alta que todos, que levanta la antorcha encendida sobre sus alas. A cada lado del jardín desde el palacio grande hasta la torre, hay otro palacio de oros y esmaltes, uno para las estatuas y los cuadros, donde están los paisajes ingleses de montes y animales, las pinturas graciosas de los italianos, con campesinos y con niños, los cuadros españoles de muertes y de guerra, con sus figuras que parecen vivas, y la historia elegante del mundo en los cuadros de Francia. De las Bellas Artes le llaman a ése, y al del otro lado, el palacio de las Artes Liberales, que son las de los trabajos de utilidad, y todas las que no sirven para mero adorno. La historia de todo se ve allí: del grabado, la pintura, la escultura, las escuelas, la imprenta. Parece que se anda, por lo perfecto y fino de todo, entre agujas y ruedas de reloj. Allí se ve, en miniatura de cera, a los chinos observando en su torre los astros del cielo; allí está el químico Lavoisier, de medias de seda y chupa azul, soplando en su retorta, para ver como está hecho el pedrusco que cayó a la tierra de una estrella rota y fría; allí, entre las figuras de las diferentes razas del hombre, están sentados por tierra, trabajando el pedernal, como los que desenterraron en Dinamarca hace poco, cabezudos y fuertes, los hombres de la edad de bronce.

Y ya estamos al pie de la torre: un bosque tiene a un lado, y otro bosque al otro. Uno tiene más verde, y es como una selva de recreo, con su casa sueca de pino, llenas de flores las ventanas, a la orilla de un lago; y la isba de puerta bordada y techo de picos en que vive el labrador ruso; y la casa linda de madera, con ventanas de triángulo, en que pasa los meses de nevada el finlandés, enseñando a sus hijos a pintar y a pensar, a amar a los poetas de Finlandia, y a componer el arpón de la pesca y el trineo de la cacería, mientras talla el abuelo el granito como ópalo, o saca botes y figuras de una rama seca, y las mujeres de gorro alto y delantal tejen su encaje fino, junto a la chimenea de madera labrada. Hay teatro allí, y lecherías, y una casa de anchos comedores, y criados de chaqueta negra, que pasan con las botellas de vino en cestos a la hora de comer, cuando los pájaros cantan en los árboles. Pero al otro lado es donde se nos va el corazón, porque allí están, al pie de la torre, como los retoños del plátano alrededor del tronco, los pabellones famosos de nuestras tierras de América, elegantes y ligeros como un guerrero indio: el de Bolivia como el casco, el de México como el cinturón, el de la Argentina como el penacho de colores: ¡parece que la miran como los hijos al gigante! ¡Es bueno tener sangre nueva, sangre de pueblos que trabajan! El de Brasil está allí también, como una iglesia de domingo en un palmar, con todo lo que se da en sus selvas tupidas, y vasos y urnas raras de los indios marajos del Amazonas, y en una fuente una victoria regia en que puede navegar un niño, y orquídeas de extraña flor, y sacos de café, y montes de diamantes. Brilla un sol de oro allí por sobre los árboles y sobre los pabellones, y es el sol argentino, puesto en lo alto de la cúpula, blanca y azul como la bandera del país, que entre otras cuatro cúpulas corona, con grupos de estatuas en las esquinas del techo, el palacio de hierro dorado y cristales de color en que la patria del hombre nuevo de América convida al mundo lleno de asombro, a ver lo que puede hacer en pocos años un pueblo recién nacido que habla español, con la pasión por el trabajo y la libertad ¡con la pasión por el trabajo!: ¡mejor es morir abrasado por el sol que ir por el mundo, como una piedra viva, con los brazos cruzados! Una estatua señala a la puerta un mapa donde se ve de realce la república, con el río por donde entran al país los vapores repletos de gente que va a trabajar; con las montañas que crían sus metales, y las pampas extensas, cubiertas de ganados. De relieve está allí la ciudad modelo de La Plata, que apareció de pronto en el llano silvestre, con ferrocarriles, y puerto, y cuarenta mil habitantes, y escuelas como palacios Y cuanto dan la oveja y el buey se ve allí, y todo lo que el hombre atrevido puede hacer de la bestia: mil cueros, mil lanas, mil tejidos, mil industrias: la carne fresca en la sala de enfriar: crines, cuernos, capullos, plumas, paños. Cuanto el hombre ha hecho, el argentino lo intenta hacer. De noche, cuando el gentío llama a la puerta, se encienden a la vez, en sus globos de cristal blanco y azul, y rojo y verde, las mil luces eléctricas del palacio.

Como con un cinto de dioses y de héroes está el templo de acero de México, con la escalinata solemne que lleva al portón, y en lo alto de él el sol Tonatiuh, viendo como crece con su calor la diosa Cipactli, que es la tierra: y los dioses todos de la poesía de los indios, los de la caza y el campo, los de las artes y el comercio, están en los dos muros que tiene la puerta a los lados, como dos alas; y los últimos valientes, Cacama, Cuitláhuac y Cuauhtémoc, que murieron en la pelea, o quemados en las parrillas, defendiendo de los conquistadores la independencia de su patria: dentro, en las pinturas ricas de las paredes, se ve como eran los mexicanos de entonces, en sus trabajos y en sus fiestas, la madre viuda dando su parecer entre los regidores de la ciudad, los campesinos sacando el aguamiel del tronco del agave, los reyes haciéndose visitas en el lago, en sus canoas adornadas de flores. ¡Y ese templo de acero lo levantaron, al pie de la torre, dos mexicanos, como para que no les tocasen su historia, que es como madre de un país, los que no la tocaran como hijos!: ¡así se debe querer a la tierra en que uno nace: con fiereza, con ternura! Las cortinas hermosas, las vidrieras de caoba en que están las filigranas de plata, los tejidos de fibras, las esencias de olor, los platos de esmalte y las jarras de barniz, los ópalos, los vinos, los arneses, los azúcares; todo tiene por adorno letras y figuras indias. Vivos parecen, con sus trajes de cuero de flecos y galones, y sus sombreros anchos con trenzado de plata y oro, y su zarape al hombro, de seda de color, vivos como si fueran a montar a caballo, los maniquíes del estanciero rico, del joven elegante que cuida de su hacienda, y sabe «voltear» un toro. A la puerta, a un lado, troncos colosales de madera fina repulida; y al otro, de color de rosa y verdemar, la pirámide del mármol transparente de la tierra, del ónix que parece nube cuajada de la puesta de sol. Del techo cuelga, verde y blanca y roja, la bandera del águila.

Y juntos como hermanos, están otros pabellones más: el de Bolivia, la hija de Bolívar, con sus cuatro torres graciosas de cúpula dorada, lleno de cuarzos de mineral riquísimo, de restos del hombre salvaje y los animales como montes que hubo antes en América, y de hojas de coca, que dan fuerza al cansado para seguir andando: el del Ecuador, que es un templo inca, con dibujos y adornos como los que los indios de antes ponían en los templos del Sol, y adentro los metales y cacaos famosos, y tejidos y bordados de mucha finura, en mostradores de cristal y de oro: el pabellón de Venezuela, con su fachada como de catedral, y en la sala espaciosa tanta muestra de café, y pilones de su panela dulce, y libros de versos y de ingeniería, y zapatos ligeros y finos: el pabellón de Nicaragua con su tejado rojo, como los de las casas del país, y sus salones de los lados, con los cacaos y vainillas de aroma y aves de plumas de oro y esmeralda, y piedras de metal con luces de arco iris, y maderos que dan sangre de olor; y en la sala del centro, el mapa del canal que van a abrir de un mar a otro de América, entre los restos de las ruinas. Tiene ventanas anchas como las casas salvadoreñas, y un balcón de madera muy hermoso, el pabellón del Salvador, que es país obrero, que inventa y trabaja fino, y en el campo cultiva la caña y el café, y hace muebles como los de París, y sedas como las de Lyon, y bordados como los de Burano, y lanas de tinte alegre, tan buenas como las inglesas, y tallados de mucha gracia en la madera y en el oro. Por un pórtico grandioso se entra, entre sacos de trigo y muestras de mineral, al palacio de hierro de Chile: allí la madera fuerte de los bosques del indio araucano, los vinos topacios y rojos, las barras de plata y oro mate, las artes todas de un pueblo que no se quiere quedar atrás, la sal y el arbusto colorado del desierto: al fondo hay como un jardín: las paredes están llenas de cuadros de números.

Y allí, al lado de Chile, entraríamos ahora al Palacio de los Niños, donde juegan los chiquitines al caballito y al columpio, y ven hacer barcos de cristal de Venecia, y las muñecas que hace el japonés, envolviendo con el palitroque alrededor de una varita las pastas blandas de colores diferentes: y hace un daimio con su sable, y un Mikado de ahora, con su levita a la francesa: ¡oh, el teatro! ¡oh, el hombre que está haciendo los confites! ¡oh, el perro que sabe multiplicar! ¡oh, el gimnasta que anda a caballo en una rueda! ¡y el palacio es de juguetes todo por afuera, desde el quicio hasta los banderines del techo! Pero, si no tenemos tiempo, ¿cómo hemos de pararnos a jugar, nosotros, niños de América, si todavía hay tanto que ver, si no hemos visto todos los pabellones de nuestras tierras americanas? ¿Y esta casa de madera tan franca y tan amiga, que convida a la gente a entrar a ver todo lo que da la tierra volcánica de su país, uva y café, enredaderas y tigres, cocos y pájaros, y los lleva a su colgadizo con cortinas, a tomar en jícaras labradas su chocolate de espuma?: es el de Guatemala ese pabellón generoso. Y ese otro elegante, con tantas maderas, es el de la tierra donde se saben defender con ramas de árboles de los que vienen de afuera a quitarles el país: de Santo Domingo. Ese otro es del Paraguay, ese de la torre de mirador, con las ventanas y puertas como de nación de mucho bosque, que imita en sus casas las grutas y los arcos de los árboles. Y ese otro suntuoso que tiene torres como lanzas y alegría como de salón; ese que ha dado una parte de sus salas a dos pueblos de nuestra familia,—a Colombia, que tiene ahora mucho que hacer, al Perú, que está triste después de una guerra que tuvo,—ése es el pueblo bravo y cordial de Uruguay, que trabaja con arte y placer, como el de Francia, y peleó nueve años contra un mal hombre que lo quería gobernar, y tiene un poeta de América que se llama Magariños: vive de sus ganados el Uruguay, y no hay pueblo en el mundo que haya inventado tantos modos de conservar la carne buena, en el tasajo seco, en caldos que parecen vino, en la pasta negra de Liebig, y en bizcochos sabrosos: y en la torre, que se parece a una lanza, flota, como llamando a los hombres buenos, la bandera del sol, de listas blancas y azules.

¡Y tener que pasar tan de prisa por los palacios de una tierra enana como Holanda, donde no hay holandés que no sea feliz, y viva como en pueblo grande, por su trabajo de marino, de ingeniero, de impresor, de tejedor de encajes, de tallador de diamantes; de un pueblo como Bélgica, que sabe tanto de cultivos, y de hacer carruajes, y casas, y armas, y lozas, y tapices, y ladrillos! No podemos ver el pabellón de Suiza, con su escuela modelo, sus quesos como ruedas y su taller de relojes; ni el de Hawai, que es país donde todos saben leer, y trabaja el hombre de la isla, al pie del volcán de fuego, la lava y la pluma; ni el de la República de San Marino—¿quién sabe dónde está San Marino?—con sus cristales pintados famosos y sus familias de escultores. Esa de la puerta tallada de colores es Servia, de cerca de Rusia, donde hacen tapicería fina y mosaicos, y ese comedor, con su techo de aleros, es de Rumania, donde el más pobre viste de paños bordados, y comen la carne casi cruda con mucha pimienta en platos de madera, y beben leche de búfalo. Está llena de sedas con recamos de flores y pájaros, llena de palanquines y colmillos de elefante, esa casa de dos techos de Siam, el pueblo de la ceremonia y del arroz. ¿Y a China quién no la conoce, con su pabellón de tres torres, donde no caben las cortinas con árboles y demonios de oro, ni las cajas de marfil con dibujos de relieve, ni el tapiz donde están, con los siete colores de la luz, los pájaros que van de corte por el aire, cuando llega el mes de mayo, a saludar al rey y la reina, que son dos ruiseñores que fueron al cielo a ver quién se sienta en las nubes, y se trajeron un nido de rayos de sol? ¡Oh, cuánto hay que ver! ¿Y el palacio hindú, de rojo oscuro con los ornamentos blancos, como los bordados de trencilla en un vestido de mujer, y tan tallado todo, las ventanas menudas y la torre, como la fuente de mármol, las columnas de pórfido, los leones de bronce que adornan la sala, colgada de tapicerías? ¿Y el Japón, que es como la China, con más gracia y delicadeza, y unos jardineros viejos que quieren mucho a los niños? ¿Y Grecia, esa de la puerta baja con un muro a cada lado, con la historia de antes en uno, antes de que los romanos la vencieran cuando fue viciosa, y la vida del trabajo de hoy, en antigüedades, en mármoles rojos, en sedas finas, en vinos olorosos, desde que resucitó con la vuelta a la libertad, y tiene ciudades como Pireo, Siracusa, Corfú y Patras, que valen ya por lo trabajadoras tanto como las cuatro famosas de la Grecia vieja: Atenas, Esparta, Tebas y Corinto? ¿Y Persia, con su entrada religiosa de mezquita, de techo de azul vivo, y adentro, entre colgaduras verdes y amarillas, las cazoletas cinceladas de quemar los olores, los chales de seda que caben por una sortija, los alfanjes de puño enjoyado que cortan el hierro, las violetas azucaradas y las conservas de hojas de rosa? ¿Y el bazar de los marroquíes, con su arquería blanca que reluce al sol, y sus moros de turbante y babucha, bruñendo cuchillos, tiñendo el cuero blando, trenzando la paja, labrando a martillazos el cobre, bordando de hilo de oro el terciopelo? ¿Y la calle del Cairo, que es una calle egipcia como en Egipto, unos comprando albornoces, otros tejiendo la lana en el telar, unos pregonando sus confites, y otros trabajando de joyeros, de torneros, de alfareros, de jugueteros, y por todas partes, alquilando el pollino, los burreros burlones, y allá arriba, envuelta en velos, la mora hermosa, que mira desde su balcón de persianas caladas?

¡Oh, no hay tiempo! Tenemos que ir a ver la maravilla mayor, y el atrevimiento que ablanda al verlo el corazón, y hace sentir como deseo de abrazar a los hombres y de llamarlos hermanos. Volvamos al jardín. Entremos por el pórtico del Palacio de las Industrias. Pasemos, con los ojos cerrados, por la galería de las catorce puertas, donde cada palo exhibe sus trabajos mejores, y cada industria compuso la puerta de su departamento, la platería con platas y oros y dos columnas de piedra azul, la locería con porcelana y azulejos, la de muebles con madera esculpida como hojas de flor, y la de hierro con picos y martillos, y la de armas con ruedas, cureñas, balas y cañones, y así todas. Por un corredor que hace pensar en cosas grandes, se va a la escalera que lleva al balcón del monumento: se alzan los ojos: y se ve, llena de luz de sol, una sala de hierro en que podrían moverse a la vez dos mil caballos, en que podrían dormir treinta mil hombres. ¡Y toda está cubierta de máquinas, que dan vueltas, que aplastan, que silban, que echan luz, que atraviesan el aire calladas, que corren temblando por debajo de la tierra! En cuatro hileras están en el centro las máquinas mayores. De un horno rojo les viene la fuerza. Viene por correas, que no se ven de lo ligeras que andan. De cuatro filas de postes cuelgan las ruedas de las correas. Alrededor, unidas, están todas las máquinas del mundo, las que hacen polvo de acero, las que afilan las agujas. Unas mujeres de delantal colorado trabajan el papel holandés. Un cilindro, que parece un elefante que se mueve, está cortando sobres. Un mortero separa el grano de trigo de la cáscara. Un anillo de hierro está en el aire por la electricidad, sin nada que lo sujete. Allí se funden los metales con que se hacen las letras de imprimir, allí se hace el papel de tela o de madera, allí la prensa imprime el diario, lo echa del otro lado, lo devuelve, húmedo. Una máquina echa aire en el pozo de una mina, para que no se ahoguen los mineros. Otra aplasta la caña, y echa un chorro de miel. ¡Pues da ganas de llorar, el ver las máquinas desde el balcón! Rugen, susurran, es como la mar: el sol entra a torrentes. De noche, un hombre toca un botón, los dos alambres de la luz se juntan, y por sobre las máquinas, que parecen arrodilladas en la tiniebla, derrama la claridad, colgado de la bóveda, el ciclo eléctrico. Lejos, donde tiene Edison sus invenciones, se encienden de un chispazo veinte mil luces, como una corona.

Hay panoramas de París, y de Nápoles con su volcán, y del Mont Blanc, que da frío verlo, y de la rada de Río Janeiro. Hay otro que es en el centro como un puente de un buque, y parece por la pintura que está allí el buque entero, y el cielo y el mar. Hay el palacio de las pinturas finas de los acuarelistas, y otro, con adornos como de espejo, de los que pintan al pastel. Hay los dos pabellones de París, donde se aprende a cuidar una ciudad grande. Hay talleres por los arrabales de la Exposición, donde se ve, ¡para que el egoísta aprenda a ser bueno!, el trabajo del hombre en las minas de hulla, en el fondo del agua, en los tanques donde hierve, como fango, el oro. Hay, allá lejos, negras y feas, las hornallas donde echan el carbón para el vapor los hombres tiznados. Pero adonde todos van es al campo que tiene delante el palacio donde los soldados mancos y cojos cuidan la sepultura de piedra de Napoleón, rodeada de banderas rotas: ¡y en lo alto del palacio, la cúpula dorada! Todos van, a ver los pueblos extraños, a la Explanada de los Inválidos. De paso no más veremos el palacio donde está todo lo de pelear: el globo que va por el aire a ver por donde viene el enemigo: las palomas que saben volar con el recado tan arriba que no las alcanzan las balas: ¡y alguna les suele alcanzar, y la paloma blanca cae llena de sangre en la tierra! De paso veremos, en el pabellón de la República del África del Sur, el diamante imperial, que sacaron allá de la tierra, y es el más grande del mundo. Aquí están las tiendas de los soldados, con los fusiles a la puerta. Allí están, graciosas, las casas que los hombres buenos quieren hacer a los trabajadores, para que vean luz los domingos, y descansen en su casita limpia, cuando vienen cansados. Allí, con su torre como la flor de la magnolia, está la pagoda de Cambodia, la tierra donde ya no viven, porque murieron por la libertad, aquellos Kmers que hacían templos más altos que los montes. Allí está, con sus columnas de madera, el palacio de Cochinchina, y en el patio su estanque de peces dorados, y los marcos de las puertas labrados a punta de cuchillo, y, en el fondo, en la escalinata, dos dragones, con la boca abierta, de loza reluciente. Parece chino el palacio de Anam, con sus maderas pintadas de rojo y azul, y en el patio un dios gigante del bronce de ellos, que es como cera muy fina de color de avellana, y los techos y las columnas y las puertas talladas a hilos, como los nidos, o a hojas menudas, como la copa de los árboles. Y por sobre los templos hindús, con sus torres de colores y su monte de dioses de bronce a la puerta, dioses de vientre de oro y de ojos de esmalte, está, lleno de sedas y marfiles, de paños de plata bordados de zafiros, el Palacio Central de todas las tierras que tiene Francia en Asia: en una sala, al levantar una colgadura azul, ofrece una pipa de opio un elefante. Allá, entre las palmeras, brilla, blanco y como de encaje, el minarete del palacio de arquerías de Argel, por donde andan, como reyes presos, los árabes hermosos y callados. Con sus puertas de clavos y sus azoteas, lleno de moros tunecinos y hebreos de barba negra, bebiendo vino de oro en el café, comprando puñales con letras del Corán en la hoja, está, entre bosques de dátiles, el caserío de Túnez, hecho con piedras viejas y lozas rotas de Cartago. Un anamita solo, sentado en cuclillas, mira, con los ojos a medio cerrar, la pagoda de Angkor, la de la torre como la flor de magnolia, con el dios Buda arriba, el Buda de cuatro cabezas.

Y entre los palacios hay pueblos enteros de barro y de paja: el negro canaco en su choza redonda, el de Futa-Jalón cociendo el hierro en su horno de tierra, el de Kedugú, con su calzón de plumas, en la torre redonda en que se defiende del blanco: y al lado, de piedra y con ventanas de pelear, ¡la torre cuadrada en que veintiséis franceses echaron atrás a veinte mil negros, que no podían clavar su lanza de madera en la piedra dura! En la aldea de Anam, con las casas ligeras de techo de picos y corredores, se ve al cochinchino, sentado en la estera leyendo en su libro, que es una hoja larga, enrollada en un palo; y a otro, un actor, que se pinta la cara de bermellón y de negro; y al bonzo rezando, con la capucha por la cabeza y las manos en la falda. Los javaneses, de blusa y calzón ancho, viven felices, con tanto aire y claridad, en su kampong de casas de bambú: de bambú la cerca del pueblo, las casas y las sillas, el granero donde guardan el arroz, y el tendido en que se juntan los viejos a mandar en las cosas de la aldea, y las músicas con que van a buscar a las bailarinas descalzas, de casco de plumas y brazaletes de oro. El kabila, con su albornoz blanco, se pasea a la puerta de su casa de barro, baja y oscura para que el extranjero atrevido no entre a ver las mujeres de la casa, sentadas en el suelo, tejiendo en el telar, con la frente pintada de colores. Detrás está la tienda del kabila, que lleva a los viajes: el pollino se revuelca en el polvo: el hermano echa en un rincón la silla de cuero bordado de oro puro: el viejito a la puerta está montando en el camello a su nieto, que le hala la barba.

Y afuera, al aire libre, es como una locura. Parecen joyas que andan, aquellas gentes de traje de colores. Unos van al café moro, a ver a las moros bailar, con sus velos de gasa y su traje violeta, moviendo despacio los brazos, como si estuvieran dormidas. Otros van al teatro del kampong donde están en hileras unos muñecos de cucurucho, viendo con sus ojos de porcelana a las bayaderas javanesas, que bailan como si no pisasen, y vienen con los brazos abiertos, como mariposas. En un café de mesas coloradas, con letras moras en las paredes, los aissauas, que son como unos locos de religión, se sacan los ojos y se los dejan colgando, y mascan cristal, y comen alacranes vivos, porque dicen que su dios les habla de noche desde el cielo, y se los manda comer. Y en el teatro de los anamitas, los cómicos vestidos de panteras y de generales, cuentan, saltando y aullando, tirándose las plumas de la cabeza y dando vueltas, la historia del príncipe que fue de visita al palacio de un ambicioso, y bebió una taza de té envenenado. Pero ya es de noche, y hora de irse a pensar, y los clarines, con su corneta de bronce, tocan a retirada. Los camellos se echan a correr. El argelino sube al minarete, a llamar a la oración. El anamita saluda tres veces, delante de la pagoda. El negro canaco alza su lanza al cielo. Pasan, comiendo dulces, las bailarinas moras. Y el cielo, de repente, como en una llamarada, se enciende de rojo: ya es como la sangre: ya es como cuando el sol se pone: ya es del color del mar a la hora del amanecer: ya es de un azul como si se entrara por el pensamiento el cielo: ahora blanco, como plata: ahora violeta, como un ramo de lilas: ahora, con el amarillo de la luz, resplandecen las cúpulas de los palacios, como coronas de oro: allá abajo, en lo de adentro de las fuentes, están poniendo cristales de color entre la luz y el agua, que cae en raudales del color del cristal, y echa al cielo encendido sus florones de chispas. La torre, en la claridad, luce en el cielo negro como un encaje rojo, mientras pasan debajo de sus arcos los pueblos del mundo.

El camarón encantado

Cuento de magia del francés Laboulaye.

Allá por un pueblo del mar Báltico, del lado de Rusia, vivía el pobre Loppi, en un casuco viejo, sin más compañía que su hacha y su mujer. El hacha ¡bueno!; pero la mujer se llamaba Masicas, que quiere decir «fresa agria». Y era agria Masicas de veras, como la fresa silvestre. ¡Vaya un nombre: Masicas! Ella nunca se enojaba, por supuesto, cuando le hacían el gusto, o no la contradecían; pero si se quedaba sin el capricho, era de irse a los bosques por no oírla. Se estaba callada de la mañana a la noche, preparando el regaño, mientras Loppi andaba afuera con el hacha, corta que corta, buscando el pan: y en cuanto entraba Loppi, no paraba de regañarlo, de la noche a la mañana. Porque estaban muy pobres, y cuando la gente no es buena, la pobreza los pone de mal humor. De veras que era pobre la casa de Loppi: las arañas no hacían telas en sus rincones porque no había allí moscas que coger, y dos ratones que entraron extraviados, se murieron de hambre.

Un día estuvo Masicas más buscapleitos que de costumbre, y el buen leñador salió de la casa suspirando, con el morral vacío al hombro: el morral de cuero, donde echaba el pico de pan, o la col, o las papas que le daban de limosna. Era muy de mañanita, y al pasar cerca de un charco vio en la yerba húmeda uno que le pareció animal raro y negruzco, de muchas bocas, como muerto o dormido. Era grande por cierto: era un enorme camarón. «¡Al saco el camarón!: con esta cena le vuelve el juicio a esa hambrona de Masicas; ¿quién sabe lo que dice cuando tiene hambre?»Y echó el camarón en el saco.

Pero ¿qué tiene Loppi, que da un salto atrás, que le tiembla la barba, que se pone pálido? Del fondo del saco salió una voz tristísima: el camarón le estaba hablando:

—Párate, amigo, párate, y déjame ir. Yo soy el más viejo de los camarones: más de un siglo tengo yo: ¿qué vas a hacer con este carapacho duro? Sé bueno conmigo, como tú quieres que sean buenos contigo.

—Perdóname, camaroncito, que yo te dejaría ir; pero mi mujer está esperando su cena, y si le digo que encontré el camarón mayor del mundo, y que lo dejé escapar, esta noche sé yo a lo que suena un palo de escoba cuando se lo rompe su mujer a uno en las costillas.

—Y ¿por qué se lo has de decir a tu mujer?

—¡Ay, camaroncito!: eso me dices tú porque no sabes quién es Masicas. Masicas es una gran persona, que lo lleva a uno por la nariz, y uno se deja llevar: Masicas me vuelve del revés, y me saca todo lo que tengo en el corazón: Masicas sabe mucho.

—Pues mira, leñador, que yo no soy camarón como parezco, sino una maga de mucho poder, y si me oyes, tu mujer se contentará, y si no me oyes, toda la vida te has de arrepentir.

—Tú contenta a Masicas, y yo te dejaré ir, que por gusto a nadie le hago daño.

—Dime qué pescado le gusta más a tu mujer.

—Pues el que haya, camarón, que los pobres no escogen: lo que has de hacer es que no vuelva yo con el morral vacío.

—Pues ponme en la yerba, mete en el charco tu morral abierto, y di: «¡Peces, al morral!»

Y tantos peces entraron en el morral que casi se le iba Loppi de las manos. Las manos le bailaban a Loppi del asombro.

—Ya ves, leñador—le dijo el camarón,—que no soy desagradecido. Ven acá todas las mañanas, y en cuanto digas: «¡Al morral, peces!» tendrás el morral lleno, de los peces colorados, de los peces de plata, de los peces amarillos. Y si quieres algo más, ven y dime así:

«Camaroncito duro,

Sácame del apuro»:

y yo saldré, y veré lo que puedo hacer por ti. Pero mira, ten juicio, y no le digas a tu mujer lo que ha sucedido hoy.

—Probaré, señora maga, probaré—dijo el leñador; y puso en la yerba con mucho cuidado el camarón milagroso, que se metió de un salto en el agua.

Iba como la pluma Loppi, de vuelta a su casa. El morral no le pesaba, pero lo puso en el suelo antes de llegar a la puerta, porque ya no podía más de la curiosidad. Y empezaron los peces a saltar, primero un lucio como de una vara, luego una carpa, radiante como el oro, luego dos truchas, y un mundo de meros. Masicas abrazó a Loppi, y lo volvió a abrazar, y le dijo: «¡leñadorcito mío!»

—Ya ves, ya ves, Loppi, lo que nos sucede por haber oído a tu mujer y salir temprano a buscar fortuna. Anda a la huerta, anda, y tráeme unos ajos y cebollas, y tráeme unas setas: anda, anda al monte, leñadorcito, que te voy a hacer una sopa que no la come el rey. Y la carpa la asaremos: ni un regidor va a comer mejor que nosotros.

Y fue muy buena por cierto la comida, porque Masicas no hacía sino lo que quería Loppi, y Loppi estaba pensando en cuando la conoció, que era como una rosa fina, y no le hablaba del miedo. Pero al otro día no le hizo Masicas tantas fiestas al morral de pescados. Y al otro, se puso a hablar sola. Y el sábado, le sacó la lengua en cuanto lo vio venir. Y el domingo, se le fue encima a Loppi, que volvía con su morral a cuestas.

—¡Mal marido, mal hombre, mal compañero! ¡que me vas a matar a pescado! ¡que de verte el morral me da el alma vueltas!

—Y ¿qué quieres que te traiga, pues?—dijo el pobre Loppi.

—Pues lo que comen todas las mujeres de los leñadores honrados: una sopa buena y un trozo de tocino.

«Con tal—pensó Loppi—que la maga me quiera hacer este favor.»

Y al otro día a la mañanita fue al charco, y se puso a dar voces:

«Camaroncito duro,
Sácame del apuro.»

y el agua se movió, y salió una boca negra, y luego otra boca, y luego la cabeza, con dos ojos grandes que resplandecían.

—¿Qué quiere el leñador?

—Para mí, nada; nada para mí, camaroncito: ¿qué he de querer yo? Pero ya mi mujer se cansó del pescado, y quiere ahora sopa y un trozo de tocino.

—Pues tendrá lo que quiere tu mujer—respondió el camarón.—Al sentarte esta noche a la mesa, dale tres golpes con el dedo meñique, y di a cada golpe: «¡Sopa, aparece: aparece, tocino!»Y verás que aparecen. Pero ten cuidado, leñador, que si tu mujer empieza a pedir, no va a acabar nunca.

—Probaré, señora maga, probaré—dijo Loppi, suspirando.

Como una ardilla, como una paloma, como un cordero estuvo al otro día en la mesa Masicas, que comió sopa dos veces, y tocino tres, y luego abrazó a Loppi, y lo llamó: «Loppi de mi corazón».

Pero a la semana justa, en cuanto vio en la mesa el tocino y la sopa, se puso colorada de la ira, y le dijo a Loppi con los puños alzados:

—¿Hasta cuándo me has de atormentar, mal marido, mal compañero, mal hombre? ¿que una mujer como yo ha de vivir con caldo y manteca?

—Pero ¿qué quieres, amor mío, qué quieres?

—Pues quiero una buena comida, mal marido: un ganso asado, y unos pasteles para postres.

En toda la noche no cerró Loppi los ojos, pensando en el amanecer, y en los puños alzados de Masicas, que le parecieron un ganso cada uno. Y a paso de moribundo se fue arrimando al charco a los claros del día. Y las voces que daba parecían hilos, por lo tristes, por lo delgadas:

«Camaroncito duro,
Sácame del apuro.»

—¿Qué quiere el leñador?

—Para mí, nada: ¿qué he de querer yo? Pero ya mi mujer se está cansando del tocino y la sopa. Yo no, yo no me canso, señora maga. Pero mi mujer se ha cansado, y quiere algo ligero, así como un gansito asado, así como unos pastelitos.

—Pues vuélvete a tu casa, leñador, y no tienes que venir cuando tu mujer quiera cambiar de comida, sino pedírselo a la mesa, que yo le mandaré a la mesa que se lo sirva.

En un salto llegó Loppi a su casa, e iba riendo por el camino, y tirando por el aire el sombrero. Llena estaba ya la mesa de platos, cuando él llegó, con cucharas de hierro, y tenedores de tres puntas, y una jarra de estaño: y el ganso con papas, y un pudín de ciruelas. Hasta un frasco de anisete había en la mesa, con su forro de paja.

Pero Masicas estaba pensativa. Y a Loppi ¿quién le daba todo aquello? Ella quería saber: «¡Dímelo, Loppi!»Y Loppi se lo dijo, cuando ya no quedaba del anisete más que el forro de paja, y estaba Masicas más dulce que el anís. Pero ella prometió no decírselo a nadie: no había una vecina en doce leguas a la redonda.

A los pocos días, una tarde que Masicas había estado muy melosa, le contó a Loppi muchos cuentos y le acabó así el discurso:

—Pero, Loppi mío, ya tú no piensas en tu mujercita: comer, es verdad, come mejor que la reina; pero tu mujercita anda en trapos, Loppi, como la mujer de un pordiosero. Anda, Loppi, anda, que la maga no te tendrá a mal que quieras vestir bien a tu mujercita.

A Loppi le pareció que Masicas tenía mucha razón, y que no estaba bien sentarse a aquella mesa de lujo con el vestido tan pobre. Pero la voz se le resistía cuando a la mañanita llamó al camarón encantado:

«Camaroncito duro,
Sácame del apuro.»

El camarón entero sacó el cuerpo del agua.

—¿Qué quiere el leñador?

—Para mí, nada; ¿qué puedo yo querer? Pero mi mujer está triste, señora maga, porque se ve tan mal vestida, y quiere que su señoría me dé poder para tenerla con traje de señora.

El camarón se echó a reír, y estuvo riendo un rato, y luego dijo a Loppi: «Vuélvete a casa, leñador, que tu mujer tendrá lo que desea.»

—¡Oh, señor camarón! ¡oh, señora maga! ¡déjeme que le bese la patica izquierda, la que está del lado del corazón! ¡déjeme que se la bese!

Y se fue cantando un canto que le había oído a un pájaro dorado que le daba vueltas a una rosa: y cuando entró a su casa vio a una bella señora, y la saludó hasta los pies; y la señora se echó a reír, porque era Masicas, su linda Masicas, que estaba como un sol de la hermosura. Y se tomaron los dos de la mano, y bailaron en redondo, y se pusieron a dar brincos.

A los pocos días Masicas estaba pálida, como quien no duerme, y con los ojos colorados, como de mucho llorar. «Y dime, Loppi», le decía una tarde, con un pañuelo de encaje en la mano: «¿de qué me sirve tener tan buen vestido sin un espejo donde mirarme, ni una vecina que me pueda ver, ni más casa que este casuco? Loppi, dile a la maga que esto no puede ser.»Y lloraba Masicas, y se secaba los ojos colorados con su pañuelo de encaje: «Dile, Loppi, a la maga que me dé un castillo hermoso, y no le pediré nada más.»

—¡Masicas, tú estás loca! Tira de la cuerda y se reventará. Conténtate, mujer, con lo que tienes, que si no, la maga te castigará por ambiciosa.

—¡Loppi, nunca serás más que un zascandil! ¡El que habla con miedo se queda sin lo que desea! Háblale a la maga como un hombre. Háblale, que yo estoy aquí para lo que suceda.

Y el pobre Loppi volvió al charco, como con piernas postizas. Iba temblando todo él. ¿Y si el camarón se cansaba de tanto pedirle, y le quitaba cuanto le dio? ¿Y si Masicas lo dejaba sin pelo si volvía sin el castillo? Llamó muy quedito:

«Camaroncito duro,
Sácame del apuro.»

—¿Qué quiere el leñador?—dijo el camarón, saliendo del agua poco a poco.

—Nada para mí: ¿qué más podría yo querer? Pero mi mujer no está contenta y me tiene en tortura, señora maga, con tantos deseos.

—¿Y qué quiere la señora, que ya no va a parar de querer?

—Pues una casa, señora maga, un castillito, un castillo. Quiere ser princesa del castillo, y no volverá a pedir nada más.

—Leñador—dijo el camarón, con una voz que Loppi no le conocía:—tu mujer tendrá lo que desea.—Y desapareció en el agua de repente.

A Loppi le costó mucho trabajo llegar a su casa, porque estaba cambiado todo el país, y en vez de matorrales había ganados y siembras hermosas, y en medio de todo una casa muy rica con un jardín lleno de flores. Una princesa bajó a saludarlo a la puerta del jardín, con un vestido de plata. Y la princesa le dio la mano. Era Masicas: «Ahora sí, Loppi, que soy dichosa. Eres muy bueno, Loppi. La maga es muy buena.»Y Loppi se echó a llorar de alegría.

Vivía Masicas con todo el lujo de su señorío. Los barones y las baronesas se disputaban el honor de visitarla: el gobernador no daba orden sin saber si le parecía bien: no había en todo el país quien tuviera un castillo más opulento, ni coches con más oro, ni caballos más finos. Sus vacas eran inglesas, sus perros de San Bernardo, sus gallinas de Guinea, sus faisanes de Terán, sus cabras eran suizas. ¿Qué le faltaba a Masicas, que estaba siempre tan llena de pesar? Se lo dijo a Loppi, apoyando en su hombro la cabeza. Masicas quería algo más. Quería ser reina Masicas:«¿No ves que para reina he nacido yo? ¿No ves, Loppi mío, que tú mismo me das siempre la razón, aunque eres más terco que una mula? Ya no puedo esperar, Loppi. Dile a la maga que quiero ser reina.»

Loppi no quería ser rey. Almorzaba bien, comía mejor; ¿a qué los trabajos de mandar a los hombres? Pero cuando Masicas decía a querer, no había más remedio que ir al charco. Y al charco fue al salir el sol, limpiándose los sudores, y con la sangre a medio helar. Llegó. Llamó.

«Camaroncito duro,
Sácame del apuro.»

Vio salir del agua las dos bocas negras. Oyó que le decían «¿qué quiere el leñador?»pero no tenía fuerzas para dar su recado. Al fin dijo tartamudeando:

—Para mí, nada: ¿qué pudiera yo pedir? Pero se ha cansado mi mujer de ser princesa.

—¿Y qué quiere ahora ser la mujer del leñador?

—¡Ay, señora maga!: reina quiere ser.

—¿Reina no más? Me salvaste la vida, y tu mujer tendrá lo que desea. ¡Salud, marido de la reina!

Y cuando Loppi volvió a su casa, el castillo era un palacio, y Masica tenía puesta la corona. Los lacayos, los pajes, los chambelanes, con sus medias de seda y sus casaquines, iban detrás de la reina Masicas, cargándole la cola.

Y Loppi almorzó contento, y bebió en copa tallada su anisete más fino, seguro de que Masicas tenía ya cuanto podía tener. Y dos meses estuvo almorzando pechugas de faisán con vinos olorosos, y paseando por el jardín con su capa de armiño y su sombrero de plumas, hasta que un día vino un chambelán de casaca carmesí con botones de topacio, a decirle que la reina lo quería ver, sentada en su trono de oro.

—Estoy cansada de ser reina, Loppi. Estoy cansada de que todos estos hombres me mientan y me adulen. Quiero gobernar a hombres libres. Ve a ver a la maga por última vez. Ve: dile lo que quiero.

—Pero ¿qué quieres entonces, infeliz? ¿Quieres reinar en el cielo donde están los soles y las estrellas, y ser dueña del mundo?

—Que vayas te digo, y le digas a la maga que quiero reinar en el cielo, y ser dueña del mundo.

—Que no voy, te digo, a pedirle a la maga semejante locura.

—Soy tu reina, Loppi, y vas a ver a la maga, o mando que te corten la cabeza.

—Voy, mi reina, voy.—Y se echó al brazo el manto de armiño, y salió corriendo por aquellos jardines, con su sombrero de plumas. Iba como si le corrieran detrás, alzando los brazos, arrodillándose en el suelo, golpeándose la casaca bordada de colores: «¡Tal vez—pensaba Loppi—tal vez el camarón tenga piedad de mí!» Y lo llamó desde la orilla, con voz como un gemido:

«Camaroncito duro,
Sácame del apuro.»

Nadie respondió. Ni una hoja se movió. Volvió a llamar, con la voz como un soplo.

—¿Qué quiere el leñador?—respondió otra voz terrible.

—Para mí, nada: ¿qué he de querer para mí? Pero la reina, mi mujer, quiere que le diga a la señora maga su último deseo: el último, señora maga.

—¿Qué quiere ahora la mujer del leñador?

Loppi, espantado, cayó de rodillas.

—¡Perdón, señora, perdón! ¡Quiere reinar en el cielo, y ser dueña del mundo!

El camarón dio una vuelta en redondo, que le sacó al agua espuma, y se fue sobre Loppi, con las bocas abiertas:

—¡A tu rincón, imbécil, a tu rincón! ¡los maridos cobardes hacen a las mujeres locas! ¡abajo el palacio, abajo el castillo, abajo la corona! ¡A tu casuca con tu mujer, marido cobarde! ¡A tu casuca con el morral vacío!

Y se hundió en el agua, que silbó como cuando mojan un hierro caliente.

Loppi se tendió en la yerba, como herido de un rayo. Cuando se levantó, no tenía en la cabeza el sombrero de plumas, ni llevaba al brazo el manto de armiño, ni vestía la casaca bordada de colores. El camino era oscuro, y matorral, como antes. Membrillos empolvados y pinos enfermos eran la única arboleda. El suelo era, como antes, de pozos y pantanos. Cargaba a la espalda su morral vacío. Iba, sin saber que iba, mirando a la tierra.

Y de pronto sintió que le apretaban el cuello dos manos feroces.

—¿Estás aquí, monstruo? ¿Estás aquí, mal marido? ¡Me has arruinado, mal compañero! ¡Muere a mis manos, mal hombre!

—¡Masicas, que te lastimas! ¡Oye a tu Loppi, Masicas!

Pero las venas de la garganta de la mujer se hincharon, y reventaron, y cayó muerta, muerta de la furia. Loppi se sentó a sus pies, le compuso los harapos sobre el cuerpo, y le puso de almohada el morral vacío. Por la mañana, cuando salió el sol, Loppi estaba tendido junto a Masicas, muerto.

El Padre las Casas.

Cuatro siglos es mucho, son cuatrocientos años. Cuatrocientos años hace que vivió el Padre las Casas, y parece que está vivo todavía, porque fue bueno. No se puede ver un lirio sin pensar en el Padre las Casas, porque con la bondad se le fue poniendo de lirio el color, y dicen que era hermoso verlo escribir, con su túnica blanca, sentado en su sillón de tachuelas, peleando con la pluma de ave porque no escribía de prisa. Y otras veces se levantaba del sillón, como si le quemase: se apretaba las sienes con las dos manos, andaba a pasos grandes por la celda, y parecía como si tuviera un gran dolor. Era que estaba escribiendo, en su libro famoso de la Destrucción de las Indias, los horrores que vio en las Américas cuando vino de España la gente a la conquista. Se le encendían los ojos, y se volvía a sentar, de codos en la mesa, con la cara llena de lágrimas. Así pasó la vida, defendiendo a los indios.

Aprendió en España a licenciado, que era algo en aquellos tiempos, y vino con Colón a la isla Española en un barco de aquellos de velas infladas y como cáscara de nuez. Hablaba mucho a bordo, y con muchos latines. Decían los marineros que era grande su saber para un mozo de veinticuatro años. El sol, lo veía él siempre salir sobre cubierta. Iba alegre en el barco, como aquel que va a ver maravillas. Pero desde que llegó, empezó a hablar poco. La tierra, sí, era muy hermosa, y se vivía como en una flor: ¡pero aquellos conquistadores asesinos debían de venir del infierno, no de España! Español era él también, y su padre, y su madre; pero él no salía por las islas Lucayas a robarse a los indios libres: ¡porque en diez años ya no quedaba indio vivo de los tres millones, o más, que hubo en la Española!: él no los iba cazando con perros hambrientos, para matarlos a trabajo en las minas: él no les quemaba las manos y los pies cuando se sentaban porque no podían andar, o se les caía el pico porque ya no tenían fuerzas: él no los azotaba, hasta verlos desmayar, porque no sabían decirle a su amo donde había más oro: él no se gozaba con sus amigos, a la hora de comer, porque el indio de la mesa no pudo con la carga que traía de la mina, y le mandó cortar en castigo las orejas: él no se ponía el jubón de lujo, y aquella capa que llamaban ferreruelo, para ir muy galán a la plaza a las doce, a ver la quema que mandaba hacer la justicia del gobernador, la quema de los cinco indios. El los vio quemar, los vio mirar con desprecio desde la hoguera a sus verdugos; y ya nunca se puso más que el jubón negro ni cargó caña de oro, como los otros licenciados ricos y regordetes, sino que se fue a consolar a los indios por el monte, sin más ayuda que su bastón de rama de árbol.

Al monte se habían ido, a defenderse, cuantos indios de honor quedaban en la Española. Como amigos habían recibido ellos a los hombres blancos de las barbas: ellos les habían regalado con su miel y su maíz, y el mismo rey Behechío le dio de mujer a un español hermoso su hija Higuemota, que era como la torcaza y como la palma real: ellos les habían enseñado sus montañas de oro, y sus ríos de agua de oro, y sus adornos, todos de oro fino, y les habían puesto sobre la coraza y guanteletes de la armadura pulseras de las suyas, y collares de oro: ¡y aquellos hombres crueles los cargaban de cadenas; les quitaban sus indias, y sus hijos; los metían en lo hondo de la mina, a halar la carga de piedra con la frente; se los repartían, y los marcaban con el hierro, como esclavos!: en la carne viva los marcaban con el hierro. En aquel país de pájaros y de frutas los hombres eran bellos y amables; pero no eran fuertes. Tenían el pensamiento azul como el cielo, y claro como el arroyo; pero no sabían matar, forrados de hierro, con el arcabuz cargado de pólvora. Con huesos de frutas y con gajos de mamey no se puede atravesar una coraza. Caían, como las plumas y las hojas. Morían de pena, de furia, de fatiga, de hambre, de mordidas de perros. ¡Lo mejor era irse al monte, con el valiente Guaroa, y con el niño Guarocuya, a defenderse con las piedras, a defenderse con el agua, a salvar al reyecito bravo, a Guairocuya! El saltaba el arroyo, de orilla a orilla; él clavaba la lanza lejos, como un guerrero; a la hora de andar, a la cabeza iba él; se le oía la risa de noche, como un canto; lo que él no quería era que lo llevase nadie en hombros. Así iban por el monte, cuando se les apareció entre los españoles armados el Padre las Casas, con sus ojos tristísimos, en su jubón y su ferreruelo. El no les disparaba el arcabuz: él les abría los brazos. Y le dio un beso a Guarocuya.

Ya en la isla lo conocían todos, y en España hablaban de él. Era flaco, y de nariz muy larga, y la ropa se le caía del cuerpo, y no tenía más poder que el de su corazón; pero de casa en casa andaba echando en cara a los encomenderos la muerte de los indios de las encomiendas; iba a palacio, a pedir al gobernador que mandase cumplir las ordenanzas reales; esperaba en el portal de la audiencia a los oidores, caminando de prisa, con las manos a la espalda, para decirles que venía lleno de espanto, que había visto morir a seis mil niños indios en tres meses. Y los oidores le decían: «Cálmese, licenciado, que ya se hará justicia»: se echaban el ferreruelo al hombro, y se iban a merendar con los encomenderos, que eran los ricos del país, y tenían buen vino y buena miel de Alcarria. Ni merienda ni sueño había para las Casas: sentía en sus carnes mismas los dientes de los molosos que los encomenderos tenían sin comer, para que con el apetito les buscasen mejor a los indios cimarrones: le parecía que era su mano la que chorreaba sangre, cuando sabía que, porque no pudo con la pala, le habían cortado a un indio la mano: creía que él era el culpable de toda la crueldad, porque no la remediaba; sintió como que se iluminaba y crecía, y como que eran sus hijos todos los indios americanos. De abogado no tenía autoridad, y lo dejaban solo: de sacerdote tendría la fuerza de la Iglesia, y volvería a España, y daría los recados del cielo, y si la corte no acababa con el asesinato, con el tormento, con la esclavitud, con las minas, haría temblar a la corte. Y el día en que entró de sacerdote, toda la isla fue a verlo, con el asombro de que tomara aquella carrera un licenciado de fortuna: y las indias le echaron al pasar a sus hijitos, a que le besasen los hábitos.

Entonces empezó su medio siglo de pelea, para que los indios no fuesen esclavos; de pelea en las Américas; de pelea en Madrid; de pelea con el rey mismo: contra España toda, él solo, de pelea. Colón fue el primero que mandó a España a los indios en esclavitud, para pagar con ellos las ropas y comidas que traían a América los barcos españoles. Y en América había habido repartimiento de indios, y cada cual de los que vino de conquista, tomó en servidumbre su parte de la indiada, y la puso a trabajar para él, a morir para él, a sacar el oro de que estaban llenos los montes y los ríos. La reina, allá en España, dicen que era buena, y mandó a un gobernador que sacase a los indios de la esclavitud; pero los encomenderos le dieron al gobernador buen vino, y muchos regalos, y su porción en las ganancias, y fueron más que nunca los muertos, las manos cortadas, los siervos de las encomiendas, los que se echaban de cabeza al fondo de las minas. «Yo, he visto traer a centenares maniatadas a estas amables criaturas, y darles muerte a todas juntas, como a las ovejas.»Fue a Cuba de cura con Diego Velázquez, y volvió de puro horror, porque antes que para hacer casas, derribaban los árboles para ponerlos de leñas a las quemazones de los taínos. En una isla donde había quinientos mil, «vio con sus ojos»los indios que quedaban: once. Eran aquellos conquistadores soldados bárbaros, que no sabían los mandamientos de la ley, ¡y tomaban a los indios de esclavos, para enseñarles la doctrina cristiana, a latigazos y a mordidas! De noche, desvelado de la angustia, hablaba con su amigo Rentería, otro español de oro. ¡Al rey había que ir a pedir justicia, al rey Fernando de Aragón! Se embarcó en la galera de tres palos, y se fue a ver al rey.

Seis veces fue a España, con la fuerza de su virtud, aquel padre que «no probaba carne». Ni al rey le tenía él miedo, ni a la tempestad. Se iba a cubierta cuando el tiempo era malo; y en la bonanza se estaba el día en el puente, apuntando sus razones en papel de hilo, y dando a que le llenaran de tinta el tintero de cuerno, «porque la maldad no se cura sino con decirla, y hay mucha maldad que decir, y la estoy poniendo donde no me la pueda negar nadie, en latín y en castellano». Si en Madrid estaba el rey, antes que a la posada a descansar del viaje, iba al palacio. Si estaba en Viena, cuando el rey Carlos de los españoles era emperador de Alemania, se ponía un hábito nuevo, y se iba a Viena. Si era su enemigo Fonseca el que mandaba en la junta de abogados y clérigos que tenía el rey para las cosas de América, a su enemigo se iba a ver, y a ponerle pleito al Consejo de Indias. Si el cronista Oviedo, el de la «Natural Historia de las Indias», había escrito de los americanos las falsedades que los que tenían las encomiendas le mandaban poner, le decía a Oviedo mentiroso, aunque le estuviera el rey pagando por escribir las mentiras. Si Sepúlveda, que era el maestro del rey Felipe, defendía en sus «Conclusiones»el derecho de la corona a repartir como siervos, y a dar muerte a los indios, porque no eran cristianos, a Sepúlveda le decía que no tenían culpa de estar sin la cristiandad los que no sabían que hubiera Cristo, ni conocían las lenguas en que de Cristo se hablaba, ni tenían más noticia de Cristo que la que les habían llevado los arcabuces. Y si el rey en persona le arrugaba las cejas, como para cortarle el discurso, crecía unas cuantas pulgadas a la vista del rey, se le ponía ronca y fuerte la voz, le temblaba en el puño el sombrero, y al rey le decía, cara a cara, que el que manda a los hombres ha de cuidar de ellos, y si no los sabe cuidar, no los puede mandar, y que lo había de oír en paz, porque él no venía con manchas de oro en el vestido blanco, ni traía más defensa que la cruz.

O hablaba, o escribía, sin descanso. Los frailes dominicanos lo ayudaban, y en el convento de los frailes se estuvo ocho años, escribiendo. Sabía religión y leyes, y autores latinos, que era cuanto en su tiempo se aprendía; pero todo lo usaba hábilmente para defender el derecho del hombre a la libertad, y el deber de los gobernantes de respetárselo. Eso era mucho decir, porque por eso quemaban entonces a los hombres. Llorente, que ha escrito la «Vida de Las Casas» escribió también la «Historia de la Inquisición» que era quien quemaba: el rey iba de gala a ver la quemazón, con la reina y los caballeros de la corte: delante de los condenados venían cantando los obispos, con un estandarte verde: de la hoguera salía un humo negro. Y Fonseca y Sepúlveda querían que «el clérigo»las Casas dijese en sus disputas algún pecado contra la autoridad de la Iglesia, para que los inquisidores lo condenaran por hereje. Pero «el clérigo»le decía a Fonseca: «¡Lo que yo digo es lo que dijo en su testamento la buena reina Isabel; y tú me quieres mal y me calumnias, porque te quito el pan de sangre que comes, y acuso la encomienda de indios que tienes en América!»Y a Sepúlveda, que ya era confesor de Felipe II, le decía: «Tú eres disputador famoso, y te llaman el Livio de España por tus historias; pero yo no tengo miedo al elocuente que habla contra su corazón, y que defiende la maldad, y te desafío a que me pruebes en plática abierta que los indios son malhechores y demonios, cuando son claros y buenos como la luz del día, e inofensivos y sencillos como las mariposas.»Y duró cinco días la plática con Sepúlveda. Sepúlveda empezó con desdén, y acabó turbado. El clérigo lo oía con la cabeza baja y los labios temblorosos, y se le veía hincharse la frente. En cuanto Sepúlveda se sentaba satisfecho, como el que hincó el alfiler donde quiso, se ponía el clérigo en pie, magnífico, regañón, confuso, apresurado. «¡No es verdad que los indios de México mataran cincuenta mil en sacrificios al año, sino veinte apenas, que es menos de lo que mata España en la horca!» «¡No es verdad que sean gente bárbara y de pecados horribles, porque no hay pecado suyo que no lo tengamos más los europeos; ni somos nosotros quién, con todos nuestros cañones y nuestra avaricia, para comparamos con ellos en tiernos y amigables; ni es para tratado como a fiera un pueblo que tiene virtudes, y poetas, y oficios, y gobierno, y artes!» «¡No es verdad, sino, iniquidad, que el modo mejor que tenga el rey para hacerse de súbditos sea exterminarlos, ni el modo mejor de enseñar la religión a un indio sea echarlo en nombre de la religión a los trabajos de las bestias; y quitarle los hijos y lo que tiene de comer; y ponerlo a halar de la carga con la frente como los bueyes!»Y citaba versículos de la Biblia, artículos de la ley, ejemplos de la historia, párrafos de los autores latinos, todo revuelto y de gran hermosura, como caen las aguas de un torrente, arrastrando en la espuma las piedras y las alimañas del monte.

Solo estuvo en la pelea; solo cuando Fernando, que a nada se supo atrever, ni quería descontentar a los de la conquista, que le mandaban a la corte tan buen oro; solo cuando Carlos V, que de niño lo oyó con veneración, pero lo engañaba después, cuando entró en ambiciones que requerían mucho gastar, y no estaba para ponerse por las «cosas del clérigo» en contra de los de América, que le enviaban de tributo los galeones de oro y joyas; solo cuando Felipe II, que se gastó un reino en procurarse otro, y lo dejó todo a su muerte envenenado y frío, como el agujero en que ha dormido la víbora. Si iba a ver al rey, se encontraba la antesala llena de amigos de los encomenderos, todos de seda sombreros de plumas, con collares de oro de los indios americanos: al ministro no le podía hablar, porque tenía encomiendas él, y tenía minas, o gozaba los frutos de las que poseía en cabeza de otros. De miedo de perder el favor de la corte, no le ayudaban los mismos que no tenían en América interés. Los que más lo respetaban, por bravo, por justo, por astuto, por elocuente, no lo querían decir, o lo decían donde no los oyeran: porque los hombres suelen admirar al virtuoso mientras no los avergüenza con su virtud o les estorba las ganancias; pero en cuanto se les pone en su camino, bajan los ojos al verlo pasar, o dicen maldades de él, o dejan que otros las digan, o lo saludan a medio sombrero, y le van clavando la puñalada en la sombra. El hombre virtuoso debe ser fuerte de ánimo, y no tenerle miedo a la soledad, ni esperar a que los demás le ayuden, porque estará siempre solo: ¡pero con la alegría de obrar bien, que se parece al cielo de la mañana en la claridad!

Y como él era tan sagaz que no decía cosa que pudiera ofender al rey ni a la Inquisición, sino que pedía la bondad con los indios para bien del rey, y para que se hiciesen más de veras cristianos, no tenían los de la corte modo de negársele a las claras, sino que fingían estimarle mucho el celo, y una vez le daban el título de «Protector Universal de los Indios», con la firma de Fernando, pero sin modo de que le acatasen la autoridad de proteger; y otra, al cabo de cuarenta años de razonar, le dijeron que pusiera en papel las razones por que opinaba que no debían ser esclavos los indios; y otra le dieron poder para que llevase trabajadores de España a una colonia de Cumaná donde se había de ver a los indios con amor, y no halló en toda España sino cincuenta que quisieran ir a trabajar, los cuales fueron, con un vestido que tenía una cruz al pecho, pero no pudieron poner la colonia, porque el «adelantado» había ido antes que ellos con las armas, y los indios enfurecidos disparaban sus flechas de punta envenenada contra todo el que llevaba cruz. Y por fin le encargaron, como por entretenerlo, que pidiese las leyes que le parecían a él bien para los indios, «¡cuantas leyes quisiera, pues que por ley más o menos no hemos de pelear!», y él las escribía, y las mandaba el rey cumplir, pero en el barco iba la ley, y el modo de desobedecerla. El rey le daba audiencia, y hacía como que le tomaba consejo; pero luego entraba Sepúlveda, con sus pies blandos y sus ojos de zorra, a traer los recados de los que mandaban los galeones, Y lo que se hacía de verdad era lo que decía Sepúlveda. Las Casas lo sabía, lo sabía bien; pero ni bajó el tono, ni se cansó de acusar, ni de llamar crimen a lo que era, ni de contar en su «Descripción» las «crueldades», para que el rey mandara al menos que no fuesen tantas, por la vergüenza de que las supiera el mundo. El nombre de los malos no lo decía, porque era noble y les tuvo compasión. Y escribía como hablaba, con la letra fuerte y desigual, llena de chispazos de tinta, como caballo que lleva de jinete a quien quiere llegar pronto, y va levantando el polvo y sacando luces de la piedra.

Fue obispo por fin, pero no de Cusco, que era obispado rico, sino de Chiapas, donde por lo lejos que estaba el virrey, vivían los indios en mayor esclavitud. Fue a Chiapas, a llorar con los indios; pero no sólo a llorar, porque con lágrimas y quejas no se vence a los pícaros, sino a acusarlos sin miedo, a negarles la iglesia a los españoles que no cumplían con la ley nueva que mandaba poner libres a los indios, a hablar en los consejos del ayuntamiento, con discursos que eran a la vez tiernos y terribles, y dejaban a los encomenderos atrevidos como los árboles cuando ha pasado el vendabal. Pero los encomenderos podían más que él, porque tenían el gobierno de su lado; y le componían cantares en que le decían traidor y español malo; y le daban de noche músicas de cencerro, y le disparaban arcabuces a la puerta para ponerlo en temor, y le rodeaban el convento armados,—todos armados, contra un viejo flaco y solo. Y hasta le salieron al camino de Ciudad Real para que no volviera a entrar en la población. El venía a pie, con su bastón, y con dos españoles buenos, y un negro que lo quería como a padre suyo: porque es verdad que las Casas por el amor de los indios, aconsejó al principio de la conquista que se siguiese trayendo esclavos negros, que resistían mejor el calor; pero luego que los vio padecer, se golpeaba el pecho, y decía: «¡con mi sangre quisiera pagar el pecado de aquel consejo que di por mi amor a los indios!» Con su negro cariñoso venía, y los dos españoles buenos. Venía tal vez de ver cómo salvaba a la pobre india que se le abrazó a las rodillas a la puerta de su templo mexicano, loca de dolor porque los españoles le habían matado al marido de su corazón, que fue de noche a rezarles a los dioses: ¡y vio de pronto las Casas que eran indios los centinelas que los españoles le habían echado para que no entrase! ¡El les daba a los indios su vida, y los indios venían a atacar a su salvador, porque se lo mandaban los que los azotaban! Y no se quejó, sino que dijo así: «Pues por eso, hijos míos, os tengo de defender más, porque os tienen tan martirizados que no tenéis ya valor ni para agradecer.» Y los indios, llorando, se echaron a sus pies, y le pidieron perdón. Y, entró en Ciudad Real, donde los encomenderos lo esperaban, armados de arcabuz y cañón, como para ir a la guerra. Casi a escondidas tuvo que embarcarlo para España el virrey, porque los encomenderos lo querían matar. El se fue a su convento, a pelear, a defender, a llorar, a escribir. Y murió, sin cansarse, a los noventa y dos años.

Los zapaticos de rosa

A mademoiselle Marie: José Martí

Hay sol bueno y mar de espuma,
Y arena fina, y Pilar
Quiere salir a estrenar
Su sombrerito de pluma.

—«¡Vaya la niña divina!»
Dice el padre, y le da un beso:
«Vaya mi pájaro preso
A buscarme arena fina.»

—«Yo voy con mi niña hermosa»,
Le dijo la madre buena:
«¡No te manches en la arena
Los zapaticos de rosa!»

Fueron las dos al jardín
Por la calle del laurel:
La madre cogió un clavel
Y Pilar cogió un jazmín.

Ella va de todo juego,
Con aro, y balde, y paleta:
El balde es color violeta:
El aro es color de fuego.

Vienen a verlas pasar:
Nadie quiere verlas ir:
La madre se echa a reír,
Y un viejo se echa a llorar.

El aire fresco despeina
A Pilar, que viene y va
Muy oronda:—«¡Di, mamá!
¿Tú sabes qué cosa es reina?»

Y por si vuelven de noche
De la orilla de la mar,
Para la madre y Pilar
Manda luego el padre el coche.

Está la playa muy linda:
Todo el mundo está en la playa:
Lleva espejuelos el aya
De la francesa Florinda.

Está Alberto, el militar
Que salió en la procesión
Con tricornio y con bastón,
Echando un bote a la mar.

¡Y qué mala, Magdalena
Con tantas cintas y lazos,
A la muñeca sin brazos
Enterrándola en la arena!

Conversan allá en las sillas,
Sentadas con los señores,
Las señoras, como flores,
Debajo de las sombrillas.

Pero está con estos modos
Tan serios, muy triste el mar:
¡Lo alegre es allá, al doblar,
En la barranca de todos!

Dicen que suenan las olas
Mejor allá en la barranca,
Y que la arena es muy blanca
Donde están las niñas solas.

Pilar corre a su mamá:
—«¡Mamá, yo voy a ser buena:
Déjame ir sola a la arena:
Allá, tú me ves, allá!»

—«¡Esta niña caprichosa!
No hay tarde que no me enojes:
Anda, pero no te mojes
Los zapaticos de rosa.»

Le llega a los pies la espuma:
Gritan alegres las dos:
Y se va, diciendo adiós,
La del sombrero de pluma.

¡Se va allá, donde ¡muy lejos!
Las aguas son más salobres,
Donde se sientan los pobres,
Donde se sientan los viejos!

Se fue la niña a jugar,
La espuma blanca bajó,
Y pasó el tiempo, y pasó
Un águila por el mar,

Y cuando el sol se ponía
Detrás de un monte dorado,
Un sombrerito callado
Por las arenas venía.

Trabaja mucho, trabaja
Para andar: ¿qué es lo que tiene
Pilar que anda así, que viene
Con la cabecita baja?

Bien sabe la madre hermosa
Por qué le cuesta el andar:
—«¿Y los zapatos, Pilar,
Los zapaticos de rosa?

«¡Ah, loca! ¿en dónde estarán?
¡Di dónde, Pilar!»—«Señora»,
Dice una mujer que llora:
«¡Están conmigo: aquí están!

«Yo tengo una niña enferma
Que llora en el cuarto oscuro
Y la traigo al aire puro
A ver el sol, y a que duerma

«Anoche soñó, soñó
Con el cielo, y oyó un canto:
Me dio miedo, me dio espanto,
Y la traje, y se durmió.

«Con sus dos brazos menudos
Estaba como abrazando;
Y yo mirando, mirando
Sus piececitos desnudos.

«Me llegó al cuerpo la espuma,
Alcé los ojos, y vi
Esta niña frente a mí
Con su sombrero de pluma.

—«¡Se parece a los retratos
Tu niña!» dijo: «¿Es de cera?
¿Quiere jugar? ¡si quisiera!...
¿Y por qué está sin zapatos?»

«Mira: ¡la mano le abrasa,
Y tiene los pies tan fríos!
¡Oh, toma, toma los míos:
Yo tengo más en mi casa!»

«No sé bien, señora hermosa,
Lo que sucedió después:
¡Le vi a mi hijita en los pies
Los zapaticos de rosa!»

Se vio sacar los pañuelos
A una rusa y a una inglesa;
El aya de la francesa
Se quitó los espejuelos.

Abrió la madre los brazos:
Se echó Pilar en su pecho,
Y sacó el traje deshecho,
Sin adornos y sin lazos.

Todo lo quiere saber
De la enferma la señora:
¡No quiere saber que llora
De pobreza una mujer!

—«¡Sí, Pilar, dáselo! ¡y eso
También! ¡tu manta! ¡tu anillo!»
Y ella le dio su bolsillo,
Le dio el clavel, le dio un beso.

Vuelven calladas de noche
A su casa del jardín:
Y Pilar va en el cojín
De la derecha del coche.

Y dice una mariposa
Que vio desde su rosal
Guardados en un cristal
Los zapaticos de rosa.

La última página

Este es el número de La Edad de Oro, donde se ve lo viejo y lo nuevo del mundo, y se aprende cómo las cosas de guerra y de muerte no son tan bellas como las de trabajar: ¡a saber si el tiempo del Padre las Casas era mejor que el de la Exposición de París! ¿Y quién es mejor: Masicas, o Pilar? Sólo que en todo lo de esta vida hay siempre un desventurado. Y el desventurado de La Edad de Oro es el artículo sobre la Historia de la Cuchara, el Tenedor y el Cuchillo, que en cada número se anuncia muy orondo, como si fuera una maravilla, y luego sucede que no queda lugar para él. Lo que le está muy bien empleado, por pedante, y por andarse anunciando así. Las cosas buenas se deben hacer sin llamar al universo para que lo vea a uno pasar. Se es bueno porque sí; y porque allá adentro se siente como un gusto cuando se ha hecho un bien, o se ha dicho algo útil a los demás. Eso es mejor que ser príncipe: ser útil. Los niños debían echarse a llorar, cuando ha pasado el día sin que aprendan algo nuevo, sin que sirvan de algo.

¡Quién sabe si sirve, quién sabe, el artículo de la Exposición de París! Pero va a suceder como con la Exposición, que de grande que es no se la puede ver, toda, y la primera vez se sale de allí como con chispas y joyas en la cabeza, pero luego se ve más despacio, y cada hermosura va apareciendo entera y clara entre las otras. Hay que leerlo dos veces: y leer luego cada párrafo suelto: lo que hay que leer, sobre todo, con mucho cuidado, es lo de los pabellones de nuestra América. Una pena, tiene La Edad de Oro; y es que no pudo encontrar lámina del pabellón del Ecuador. ¡Está triste la mesa cuando falta uno de los hermanos!

Un paseo por la tierra de los anamitas

Cuentan un cuento de cuatro hindús ciegos, de allí del Indostán de Asia, que eran ciegos desde el nacer, y querían saber cómo era un elefante. «Vamos, dijo uno, adonde el elefante manso de la casa del rajá, que es príncipe generoso, y nos dejará saber cómo es.» Y a citas del príncipe se fueron, con su turbante blanco y su manto blanco; y oyeron en el camino rugir a la pantera y graznar al faisán de color de oro, que es como un pavo con dos plumas muy largas en la cola; y durmieron de noche en las ruinas de piedra de la famosa Jehanabad, donde hubo antes mucho comercio y poder; y pasaron por sobre un torrente colgándose mano a mano de una cuerda, que estaba a los dos lados levantada sobre una horquilla, como la cuerda floja en que bailan los gimnastas en los circos; y un carretero de buen corazón les dijo que se subieran en su carreta, porque su buey giboso de astas cortas era un buey bonazo, que debió ser algo así como abuelo en otra vida, y no se enojaba porque se le subieran los hombres encima, sino que miraba a los caminantes como convidándoles a entrar en el carro. Y así llegaron los cuatro ciegos al palacio del rajá, que era por fuera como un castillo, y por dentro como una caja de piedras preciosas, lleno todo de cojines y de colgaduras, y el techo bordado, y las paredes con florones de esmeraldas y zafiros, y las sillas de marfil, y el trono del rajá de marfil y de oro. «Venimos, señor rajá, a que nos deje ver con nuestras manos, que son los ojos de los pobres ciegos, cómo es de figura un elefante manso.» «Los ciegos son santos», dijo el rajá, «los hombres que desean saber son santos: los hombres deben aprenderlo todo por sí mismos, y no creer sin preguntar, ni hablar sin entender, ni pensar como esclavos lo que les mandan pensar otros: vayan los cuatro ciegos a ver con sus manos el elefante manso.» Echaron a correr los cuatro, como si les hubiera vuelto de repente la vista: uno cayó de nariz sobre las gradas del trono del rajá: otro dio tan recio contra la pared que se cayó sentado, viendo si se le había ido en el coscorrón algún retazo de cabeza: los otros dos, con los brazos abiertos, se quedaron de repente abrazados. El secretario del rajá los llevó adonde el elefante manso estaba, comiéndose su ración de treinta y nueve tortas de arroz y quince de maíz, en una fuente de plata con el pie de ébano; y cada ciego se echó, cuando el secretario dijo «¡ahora!», encima del elefante, que era de los pequeños y regordetes: uno se le abrazó por una pata: el otro se le prendió a la trompa, y subía en el aire y bajaba, sin quererla soltar: el otro le sujetaba la cola: otro tenía agarrada un asa de la fuente del arroz y el maíz. «Ya sé» decía el de la pata: «el elefante es alto y redondo, como una torre que se mueve.» «¡No es verdad!», decía el de la trompa: «el elefante es largo, y acaba en pico, como un embudo de carne.» «¡Falso y muy falso!», decía el de la cola: «el elefante es como un badajo de campana» «Todos se equivocan, todos; el elefante es de figura de anillo, y no se mueve», decía el del asa de la fuente. Y así son los hombres, que cada uno cree que sólo lo que él piensa y ve es la verdad, y dice en verso y en prosa que no se debe creer sino lo que él cree, lo mismo que los cuatro ciegos del elefante, cuando lo que se ha de hacer es estudiar con cariño lo que los hombres han pensado y hecho, y eso da un gusto grande, que es ver que todos los hombres tienen las mismas penas, y la historia igual, y el mismo amor, y que el mundo es un templo hermoso, donde caben en paz los hombres todos de la tierra, porque todos han querido conocer la verdad, y han escrito en sus libros que es útil ser bueno, y han padecido y peleado por ser libres, libres en su tierra, libres en el pensamiento.

También, y tanto como los más bravos, pelearon, y volverán a pelear, los pobres anamitas, los que viven de pescado y arroz y se visten de seda, allá lejos, en Asia, por la orilla del mar, debajo de China. No nos parecen de cuerpo hermoso, ni nosotros les parecemos hermosos a ellos: ellos dicen que es un pecado cortarse el pelo, porque la naturaleza nos dio pelo largo, y es un presumido el que se crea más sabio que la naturaleza, así que llevan el pelo en moño, lo mismo que las mujeres: ellos dicen que el sombrero es para que dé sombra, a no ser que se le lleve como señal de mando en la casa del gobernador, que entonces puede ser casquete sin alas: de modo que el sombrero anamita es como un cucurucho, con el pico arriba, y la boca muy ancha: ellos dicen que en su tierra caliente se ha de vestir suelto y ligero, de modo que llegue al cuerpo el aire, y no tener al cuerpo preso entre lanas y casimires, que se beben los rayos del sol, y sofocan y arden: ellos dicen que el hombre no necesita ser de espaldas fuertes, porque los cambodios son más altos y robustos que los anamitas, pero en la guerra los anamitas han vencido siempre a sus vecinos los cambodios; y que la mirada no debe ser azul, porque el azul engaña y abandona, como la nube del cielo y el agua del mar; y que el color no debe ser blanco, porque la tierra, que da todas las hermosuras, no es blanca, sino de los colores de bronce de los anamitas; y que los hombres no deben llevar barba, que es cosa de fieras: aunque los franceses, que son ahora los amos de Anam, responden que esto de la barba no es más que envidia, porque bien que se deja el anamita el poco bigote que tiene: ¿y en sus teatros, quién hace de rey, sino el que tiene la barba más larga? ¿y el mandarín, no sale a las tablas con bigotes de tigre? ¿y los generales, no llevan barba colorada? «¿Y para qué necesitamos tener los ojos más grandes», dicen los anamitas, «ni más juntos a la nariz?: con estos ojos de almendra que tenemos, hemos fabricado el Gran Buda de Hanoi, el dios de bronce, con cara que parece viva, y alto como una torre; hemos levantado la pagoda de Angkor, en un bosque de palmas, con corredores de a dos leguas, y lagos en los patios, y una casa en la pagoda para cada dios, y mil quinientas columnas, y calles de estatuas; hemos hecho en el camino de Saigón a Cholen, la pagoda donde duermen, bajo una corona de torres caladas, los poetas, que cantaron el patriotismo y el amor, los santos que vivieron entre los hombres con bondad y pureza, los héroes que pelearon por libertamos de los cambodios, de los siameses y de los chinos: y nada se parece tanto, a la luz como los colores de nuestras túnicas de seda. Usamos moño, y sombrero de pico, y calzones anchos, y blusón de color, y somos amarillos, chatos, canijos y feos; pero trabajamos a la vez el bronce y la seda: y cuando los franceses nos han venido a quitar nuestro Hanoi, nuestro Hue, nuestras ciudades de palacios de madera, nuestros puertos llenos de casas de bambú y de barcos de junco, nuestros almacenes de pescado y arroz, todavía, con estos ojos de almendra, hemos sabido morir, miles sobre miles, para cerrarles el camino. Ahora son nuestros amos; pero mañana ¡quién sabe!»

Y se pasean callados, a paso igual y triste, sin sorprenderse de nada, aprendiendo lo que no saben, con las manos en los bolsillos de la blusa: de la blusa azul, sujeta al cuello con un botón de cristal amarillo: y por zapato llevan una suela de cordón, atada al tobillo con cintas. Ese es el traje del pescador; del que fabrica las casas de caña, con el techo de paja de arroz; del marino ligero, en su barca de dos puntas; del ebanista, que maneja la herramienta con los pies y las manos, y embute los adornos de nácar en las camas y sillas de madera preciosa; del tejedor, que con los hilos de plata y de oro borda pájaros de tres cabezas, y leones con picos y alas, y cigüeñas con ojos de hombre, y dioses de mil brazos: ése es el traje del pobre cargador, que se muere joven del cansancio de halar la djirincka, que es el coche de dos ruedas, de que va halando el anamita pobre: trota, trota como un caballo: más que el caballo anda, y más aprisa: ¡y dentro, sin pena y sin vergüenza, va un hombre sentado!: como los caballos se mueren después, del mal de correr, los pobres cargadores. Y de beber clarete y borgoña, y del mucho comer, se mueren, colorados y gordos, los que se dejan halar en la djirincka, echándose aire con el abanico; los militares ingleses, los empleados franceses, los comerciantes chinos.

¿Y ese pueblo de hombres trotones es el que levantó las pagodas de tres pisos, con lagos en los patios, y casas para cada dios, y calles de estatuas; el que fabricó leones de porcelana y gigantes de bronce; el que tejió la seda con tanto color que centellea al sol, como una capa de brillantes? A eso llegan los pueblos que se cansan de defenderse: a halar como las bestias del carro de sus amos: y el amo va en el carro, colorado y gordo. Los anamitas están ahora cansados. A los pueblos pequeños les cuesta mucho trabajo vivir. El pueblo anamita se ha estado siempre defendiendo. Los vecinos fuertes, el chino y el siamés, lo han querido conquistar. Para defenderse del siamés, entró en amistades con el chino, que le dijo muchos amores, y lo recibió con procesiones y fuegos y fiestas en los ríos, y le llamó «querido hermano». Pero luego que entró en la tierra de Anam, lo quiso mandar como dueño, hace como dos mil años: ¡y dos mil años hace que los anamitas se están defendiendo de los chinos! Y con los franceses les sucedió así también, porque con esos modos de mando que tienen los reyes no llegan nunca los pueblos a crecer, y más allá, que es como en China, donde dicen que el rey es hijo del cielo, y creen pecado mirarlo cara a cara, aunque los reyes saben que son hombres como los demás, y pelean unos contra otros para tener más pueblos y riquezas: y los hombres mueren sin saber porqué, defendiendo a un rey o a otro. En una de esas peleas de reyes andaba por Anam un obispo francés, que hizo creer al rey vencido que Luis XVI de Francia le daría con qué pelear contra el que le quitó el mando al de Anam: y el obispo se fue a Francia con el hijo del rey, y luego vino solo, porque con la revolución que había en París no lo podía Luis XVI ayudar; juntó a los franceses que había por la India de Asia: entró en Anam; quitó el poder al rey nuevo; puso al rey de antes a mandar. Pero quien mandaba de veras eran los franceses, que querían para ellos todo lo del país, y quitaban lo de Anam para poner lo suyo, hasta que Anam vio que aquel amigo de afuera era peligroso, y valía más estar sin el amigo, y lo echó de una pelea de la tierra, que todavía sabía pelear: sólo que los franceses vinieron luego con mucha fuerza, y con cañones en sus barcos de combate, y el anamita no se pudo defender en el mar con sus barcos de junco, que no tenían cañones; ni pudo mantener sus ciudades, porque con lanzas no se puede pelear contra balas; y por Saigón, que fue por donde entró el francés, hay poca piedra con que fabricar murallas; ni estaba el anamita acostumbrado a ese otro modo de pelear, sino a sus guerras de hombre a hombre, con espada y lanza, pecho a pecho los hombres y los caballos. Pueblo a pueblo se ha estado defendiendo un siglo entero del francés, huyéndole unas veces, otras cayéndole encima, con todo el empuje de los caballos, y despedazándole el ejército: China le mandó sus jinetes de pelea, porque tampoco quieren los chinos al extranjero en su tierra, y echarlo de Anam era como echarlo de China: pero él francés es de otro mundo, que sabe más de guerras y de modos de matar; y pueblo a pueblo, con la sangre a la cintura, les ha ido quitando el país a los anamitas.

Los anamitas se pasean, callados, a paso igual y triste, con las manos en los bolsillos de la blusa azul. Trabajan. Parecen plateros finos en todo lo que hacen, en la madera, en el nácar, en la armería, en los tejidos, en las pinturas, en los bordados, en los arados. No aran con caballo ni con buey, sino con búfalo. La tela de los vestidos la pintan a mano. Con los cuchillos de tallar labran en la madera dura pueblos enteros, con la casa al fondo, y los barcos navegando en el río, y la gente a miles en los barcos, y árboles, y faroles, y puentes, y botes de pescadores, todo tan menudo como si lo hubieran hecho con la uña. La casa es como para enanos, y tan bien hecha que parece casa de juguete, toda hecha de piezas. Las paredes, las pintan: los techos, que son de madera, los tallan con mucha labor, como las paredes de afuera: por todos los rincones hay vasos de porcelana, y los grifos de bronce con las alas abiertas, y pantallas de seda bordada, con marcos de bambú. No hay casa sin su ataúd, que es allá un mueble de lujo, con los adornos de nácar: los hijos buenos le dan al padre como regalo un ataúd lujoso, y la muerte es allá como una fiesta, con su música de ruido y sus cantares de pagoda: no les parece que la vida es propiedad del hombre, sino préstamo que le hizo la naturaleza, y morir no es más que volver a la naturaleza de donde se vino, y en la que todo es como hermano del hombre; por lo que suele el que muere decir en su testamento que pongan un brazo o una pierna suya adonde lo puedan picar los pájaros, y devorarlo las fieras, y deshacerlo los animales invisibles que vuelan en el viento. Desde que viven en la esclavitud, van mucho los anamitas a sus pagodas, porque allí les hablan los sacerdotes de los santos del país, que no son los santos de los franceses: van mucho a los teatros, donde no les cuentan cosas de reír, sino la historia de sus generales y de sus reyes: ellos oyen encuclillados, callados, la historia de las batallas.

Por dentro es la pagoda como una cinceladura, con encajes de madera pintada de colores alrededor de los altares; y en las columnas sus mandamientos y sus bendiciones en letras plateadas y doradas; y los santos de oro, familias enteras de santos, en el altar tallado. Delante van y vienen los sacerdotes, con sus manteos de tisú precioso, o de seda verde y azul, y el bonete de tejido de oro, uno con la flor del loto, que es la flor de su dios, por lo hermosa y lo pura, y otro cargándole el manteo al de la flor, y otros cantando: detrás van los encapuchados, que son sacerdotes menores, con músicas y banderines, coreando la oración: en el altar, con sus mitras brillantes, ven la fiesta los dioses sentados. Buda es su gran dios, que no fue dios cuando vivió de veras, sino un príncipe bueno, tan fuerte de cuerpo que mano a mano echaba por tierra a leones jóvenes, y tan hermoso que lo quería como a su corazón el que lo veía una vez, y de tanto pensamiento que no podían los doctores discutir con él, porque de niño sabía más que los doctores más sabios y viejos. Y luego se casó, y quería mucho a su mujer y a su hijo; pero una tarde que salió en su carro de perlas y plata a pasear, vio a un viejo pobre, vestido de harapos, y volvió del paseo triste: y otra tarde vio a un moribundo, y no quiso pasear más: y otra tarde vio a un muerto, y su tristeza fue ya mucha: y otra vio a un monje que pedía limosnas, y el corazón le dijo que no debía andar en carro de plata y de perlas, sino pensar en la vida, que tenía tantas penas, y vivir solo, donde se pudiera pensar, y pedir limosna para los infelices, como el monje. Tres veces le dio en su palacio la vuelta a la cama de su mujer y de su hijo, como si fuera un altar, y sollozó: y sintió como que el corazón se le moría en el pecho. Pero se fue, en lo oscuro de la noche, al monte, a pensar en la vida, que tenía tanta pena, a vivir sin deseos y sin mancha, a decir sus pensamientos a los que se los querían oír, a pedir limosna para los pobres, como el monje. Y no comía, más que lo que un pájaro: y no bebía, más que para no morirse de sed: y no dormía, sino sobre la tierra de su cabaña: y no andaba, sino con los pies descalzos. Y cuando el demonio Mara le venía a hablar de la hermosura de su mujer, y de las gracias de su niño, y de la riqueza de su palacio, y de la arrogancia de mandar en su pueblo como rey, él llamaba a sus discípulos, para consagrarse otra vez ante ellos a la virtud: y el demonio Mara huía espantado. Esas son cosas que los hombres sueñan, y llaman demonios a los consejos malos que vienen de lado feo del corazón; sólo que como el hombre se ve con cuerpo y nombre, pone nombre y cuerpo, como si fuesen personas, a todos los poderes y fuerzas que imagina: ¡y ése es poder de veras, el que viene de lo feo del corazón, y dice al hombre que viva para sus gustos más que para sus deberes, cuando la verdad es que no hay gusto mayor, no hay delicia más grande, que la vida de un hombre que cumple con su deber, que está lleno alrededor de espinas!: ¿pero que es mas bello, ni da más aromas que una rosa? Del monte volvió Buda, porque pensó, después de mucho pensar, que con vivir sin comer y beber no se hacia bien a los hombres, ni con dormir en el suelo, ni con andar descalzo, sino que estaba la salvación en conocer las cuatro verdades, que dicen que la vida es toda de dolor, y que el dolor viene de desear, y que para vivir sin dolor es necesario vivir sin deseo, y que el dulce nirvana, que es la hermosura como de luz que le da al alma el desinterés, no se logra viviendo, como loco o glotón, para los gustos de lo material, y para amontonar a fuerza de odio y humillaciones el mando y la fortuna, sino entendiendo que no se ha de vivir para la vanidad, ni se ha de querer lo de otros y guardar rencor, ni se ha de dudar de la armonía del mundo o ignorar nada de él o mortificarse con la ofensa y la envidia, ni se ha de reposar hasta que el alma sea como una luz de aurora, que llena de claridad y hermosura al mundo, y llore y padezca por todo lo triste que hay en él, y se vea como médico y padre de todos los que tienen razón de dolor: es como vivir en un azul que no se acaba, con un gusto tan puro que debe ser lo que se llama gloria, y con los brazos siempre abiertos. Así vivió Buda, con su mujer y con su hijo, luego que volvió del monte. Después sus discípulos, que eran muchos, empezaron a vivir de lo que la gente les daba, porque les hablasen de las verdades de Buda, y de sus hazañas cuando era príncipe, y de cómo vivió en el monte; y el rey vio que en el nombre de Buda había poder, porque la gente miraba todo lo de Buda como cosa del cielo, tan hermoso que no podía ser hombre el que vivió y habló así. Mandó el rey juntar a los discípulos, para que pusiesen en libros la historia y los sermones y los consejos de Buda; y puso a los discípulos a sueldo, para que el pueblo viese juntos el poder del rey y el del cielo, de donde creía el pueblo que había venido al mundo Buda. Hubo unos discípulos que hicieron lo que el rey quería, y salieron con el ejército del rey a quitarles a los países de los alrededores la libertad, con el pretexto de que les iban a enseñar las verdades de Buda, que habían venido del cielo. Y hubo otros que dijeron que eso era engaño de los discípulos y robo del rey, y que la libertad de un pueblo pequeño es más necesaria al mundo que el poder de un rey ambicioso, y la mentira de los sacerdotes que sirven al rey por su dinero, y que si Buda hubiera vivido, habría dicho la verdad, que él no vino del cielo sino como vienen los hombres todos, que traen el cielo en sí mismos, y lo ven, como se ve el sol, cuando, por el cariño a los hombres y la honradez, llegan a ser como si no fuesen de carne y de hueso, sino de claridad, y al malo le tienen compasión, como a un enfermo a quien se ha de curar, y al bueno te dan fuerzas, para que no se canse de animar y de servir al mundo: ¡ése sí que es cielo, y gusto divino! Pero los discípulos que estaban con el rey pudieron más; y el rey les mandó hacer pagodas de muchas torres, donde ponían a Buda de dios en el altar, y los discípulos se mandaron hacer túnicas de seda y mantos con mucho oro y bonetes de picos, y a los discípulos más famosos los fueron enterrando en las pagodas, con sus estatuas sobre la sepultura, y les encendían luces de día y de noche, y la gente iba a arrodillarse delante de ellos, para que les consolaran las penas que da el mundo, y les dieran lo que deseaban tener en la tierra, y los recomendaran a Buda en la hora de morir. Miles de años han pasado, y hay miles de pagodas. Allí van los anamitas tristes, que ya no encuentran en la tierra ayuda, y la van a pedir a lo desconocido del cielo.

Y al teatro van para que no se les acabe la fuerza del corazón. ¡En el teatro no hay franceses! En el teatro les cuentan los cómicos las historias de cuando Anam era país grande, y de tanta riqueza que los vecinos lo querían conquistar; pero había muchos reyes, y cada rey quería las tierras de los otros, así que en las peleas se gastó el país, y los de afuera, los chinos, los de Siam, los franceses, se juntaban con el caído para quitar el mando al vencedor, y luego se quedaban de amos, y tenían en odio a los partidos de la pelea, para que no se juntasen contra el de afuera, como se debían juntar, y lo echaran por entrometido y alevoso, que viene como amigo, vestido de paloma, y en cuanto se ve en el país, se quita las plumas, y se le ve como es, tigre ladrón. En Anam el teatro no es de lo que sucede ahora, sino la historia del país; y la guerra que el bravo An-Yang le ganó al chino Chau-Tu; y los combates de las dos mujeres, Cheng Tseh y Cheng Urh, que se vistieron de guerreras, y montaron a caballo, y fueron de generales de la gente de Anam, y echaron de sus trincheras a los chinos; y las guerras de los reyes, cuando el hermano del rey muerto quería mandar en Anam, en lugar de su sobrino, o venía el rey de lejos a quitarle la tierra al rey Hue. Los anamitas, encuclillados, oyen la historia, que no cuentan los cómicos hablando o cantando, como en los dramas o, en las óperas, sino con una música de mucho ruido que no deja oír lo que dicen los cómicos, que vienen vestidos con túnicas muy ricas, bordadas de flores y pájaros que nunca se han visto, con cascos de oro muy labrados en la cabeza, y alas en la cintura, cuando son generales, y dos plumas muy largas en el casco, si son príncipes: y si son gente así, de mucho poder, no se sientan en las sillas de siempre, sino en sillas muy altas. Y cuentan, y pelean, y saludan, y conversan, y hacen que toman té, y entran por la puerta de la derecha, y salen por la puerta de la izquierda: y la música toca sin parar, con sus platillos y su timbalón y su clarín y su violinete; y es un tocar extraño, que parece de aullidos y de gritos sin arreglo y sin orden, pero se ve que tiene un tono triste cuando se habla de muerte, y otro como de ataque cuando viene un rey de ganar una batalla, y otro como de procesión de mucha alegría cuando se casa la princesa, y otro como de truenos y de ruido cuando entra, con su barba blanca, el gran sacerdote y cada tono lo adornan los músicos como les parece bien, inventando el acompañamiento según lo van tocando, de modo que parece que es música sin regla, aunque si se pone bien el oído se ve que la regla de ellos es dejarle la idea libre al que toca, para que se entusiasme de veras con los pensamientos del drama, y ponga en la música la alegría, o la pena, o la poesía, o la furia que sienta en el corazón, sin olvidarse del tono de la música vieja, que todos los de la orquesta tienen que saber, para que haya una guía en medio del desorden de su invención, que es mucho de veras, porque el que no conoce sus tonos no oye más que los tamborazos y la algarabía; y así sucede en los teatros de Anam que a un europeo le da dolor de cabeza, y le parece odiosa, la música que al anamita que está junto a él le hace reír de gusto, o llorar de la pena, según estén los músicos contando la historia del letrado pobre que a fuerza de ingenio se fue burlando de los consejeros del rey, hasta que el consejero llegó a ser el pobre,—o la otra historia triste del príncipe que se arrepintió de haber llamado al extranjero a mandar en su país, y se dejó morir de hambre a los pies de Buda, cuando no había remedio ya, y habían entrado a miles en la tierra cobarde los extranjeros ambiciosos, y mandaban en el oro y las fábricas de seda, y en el reparto de las tierras, y en el tribunal de la justicia los extranjeros, y los hijos mismos de la tierra ayudaban al extranjero a maltratar al que defendía con el corazón la libertad de la tierra: la música entonces toca bajo y despacio, y como si llorase, y como si se escondiese debajo de la tierra: y los actores, como si pasase un entierro, se cubren con las mangas del traje las caras. Y así es la música de sus dramas de historia, y de los de pelea, y de los de casamiento, mientras los actores gritan y andan delante de los músicos en el escenario, y los generales se echan por la tierra, para figurar que están muertos, o pasan la pierna derecha por sobre la espalda de una silla, para decir que van a montar a caballo, o entran por entre unas cortinas el novio y la princesa, para que se sepa que se acaban de casar. Porque el teatro es un salón abierto, sin las bambalinas ni bastidores, y sin aparatos ni pinturas: sino que cuando la escena va a cambiar, sale un regidor de blusa y turbante, y se lo dice al público, o pone una mesa, que quiere decir banquete, o cuelga una lanza al fondo, que quiere decir batalla, o sopla el alcohol que trae en la boca sobre una antorcha encendida, lo que quiere decir que hay incendio. Y este de la blusa, que anda poniendo y quitando, sale y entra entre los que hacen de príncipes de seda y generales de oro, de mil años atrás, cuando los parientes del príncipe Ly-Tieng-Vuong querían darle a beber una taza de té envenenado. Allá adentro, en lo que no se ve del teatro, hay como un mostrador, con cajas de pintarse y espejos en la pared, y un rosario de barbas, de donde el que hace de loco toma la amarilla, y la colorada el que hace de fiero, y la negra el que hace de rey hermoso, y el que hace de viejo toma la barba blanca. Y se pinta la cara el que hace de gobernador, de colorado y de negro. Por encima de todo, en lo más alto de la pared, hay una estatua de Buda. Al salir del teatro, los anamitas van hablando mucho, como enojados, como si quisieran echar a correr, y parece que quieren convencer a sus amigos cobardes, y que los amenazan. De la pagoda salen callados, con la cabeza baja, con las manos en los bolsillos de la blusa azul. Y si un francés les pregunta algo en el camino, le dicen en su lengua: «No sé». Y si un anamita les habla de algo en secreto, le dicen: «¡Quién sabe!»

Historia de la cuchara y el tenedor

¡Cuentan las cosas con tantas palabras raras, y uno no las puede entender!: como cuando le dicen ahora a uno en la Exposición de París: «Tome una djirincka—¡djirincka!—y vea en un momento todo lo de la Explanada»: ¡pero primero le tienen que decir a uno lo que es djirincka! Y por eso no entiende uno las cosas: porque no entiende uno las palabras en que se las dicen. Y luego, que no se lo han de decir a uno todo de la primera vez, porque es tanto que no se lo puede entender todo, como cuando entra uno en una catedral, que de grande que es no ve uno más que los pilares y los arcos, y la luz allá arriba, que entra como jugando por los cristales; y luego, cuando uno ha estado muchas veces, ve claro en la oscuridad, y anda como por una casa conocida. Y no es que uno no quiere saber; porque la verdad es que da vergüenza ver algo y no entenderlo, y el hombre no ha de descansar baste que no entienda todo lo que ve. La muerte es lo más difícil de entender; pero los viejos que han sido buenos dicen que ellos saben lo que es, y por eso están tranquilos, porque es como cuando va a salir el sol, y todo se pone en el mundo fresco y de unos colores hermosos. Y la vida no es difícil de entender tampoco. Cuando uno sabe para lo que sirve todo lo que da la tierra, y sabe lo que han hecho los hombres en el mundo, siente uno deseos de hacer más que ellos todavía: y eso es la vida. Porque los que se están con los brazos cruzados, sin pensar y sin trabajar, viviendo de lo que otros trabajan, ésos comen y beben como los demás hombres, pero en la verdad de la verdad, ésos no están vivos.

Los que están vivos de veras son los que nos hacen los cubiertos de comer, que parecen de plata, y no son de plata pura, sino de una mezcla de metales pobres, a la que le ponen encima con la electricidad uno como baño de plata. Esos sí que trabajan, y hay taller que hace al día cuatrocientas docenas de cubiertos, y tiene como más de mil trabajadores: y muchos son mujeres, que hacen mejor que el hombre todas las cosa de finura y elegancia. Nosotros, los hombres, somos como el león del mundo, y como el caballo de pelear, que no está contento ni se pone hermoso sino cuando huele batalla, y oye ruido de sables y cañones. La mujer no es como nosotros, sino como una flor, y hay que tratarla así, con mucho cuidado y cariño, porque si la tratan mal, se muere pronto, lo mismo que las flores. Para lo delicado tienen mujeres en esas obras de platería, para limar las piezas finas, para bordarlas como encaje, con una sierra que va cortando la plata en dibujos, como esas máquinas de labrar relojes y cestos y estantes de madera blanda. Pero para lo fuerte tienen hombres; para hervir los metales, para hacer ladrillos de ellos, para ponerlos en la máquina delgados como hoja de papel, para las máquinas de recortar en la hoja muchas cucharas y tenedores a la vez, para platearlos en la artesa, donde está la plata hecha agua, de modo que no se la ve, pero en cuanto pasa por la artesa la electricidad, se echa toda sobre las cucharas y los tenedores, que están dentro colgados en hilera de un madero, como las púas de un peine.

Y ya vamos contando la Historia de la Cuchara y el Tenedor. Antes hacían de plata pura todo lo de la mesa, y las jarras y fruteras que se hacen hoy en máquina: no más que para darle figura de jarra a un redondel de plata estaba el pobre hombre dándole con el martillo alrededor de una punta del yunque, hasta que empezaba a tener figura de jarrón, y luego lo hundía de un lado y lo iba anchando de otro, hasta que quedaba redondo de abajo y estrecho en la boca, y luego, a fuerza de mano, le iba bordando de adentro los dibujos y las flores. Ahora se hace con maquina todo eso, y de un vuelo de la rueda queda el redondel hecho un jarro hueco, y lo de mano no es más que lo último, cuando va al dibujo fino de los cinceladores. De esto se puede hablar aquí, porque donde hacen los jarros, hacen los cubiertos; y el metal, lo mismo tienen que hervirlo, y mezclarlo, y enfriarlo, y aplastarlo en láminas para hacer un jarrón que para hacer una cuchara de té. Es hermoso ver eso, y parece que está uno en las entrañas de la tierra, allá donde está el fuego como el mar, que rebosa a veces y quiere salir, que es cuando hay terremotos, y cuando echan humo y agua caliente y cenizas y lava los volcanes, como si se estuviera quemando por adentro el mundo. Eso parece el taller de platería cuando están derritiendo el metal. En un horno se cocinan las piedras, que dan humo y se van desmoronando, y parecen cera que se derrite, y como un agua turbia. En una caldera hierven juntos el níquel, el cobre y el zinc, y luego enfrían la mezcla de los tres metales, y la cortan en barras antes que se acabe de enfriar. No se sabe qué es; pero uno ve con respeto, y como con cariño, a aquellos hombres de delantal y cachucha que sacan con la pala larga de un horno a otro el metal hirviente; tienen cara de gente buena, aquellos hombres de cachucha: ya no es piedra el metal, como era cuando lo trajo el carretón, sino que lo que era piedra se ha hecho barro y ceniza con el calor del horno, y el metal está en la caldera, hirviendo con un ruido que parece susurro, como cuando se tiende la espuma por la playa, o sopla un aire de mañana en las hojas del bosque. Sin saber por qué, se calla uno, y se siente como más fuerte, en el taller de las calderas.

Y después, es como un paseo por una calle de máquinas. Todas se están moviendo a la vez. El vapor es el que las hace andar, pero no tiene cada máquina debajo la caldera del agua, que da el vapor: el vapor está allá, en lo hondo de la platería, y de allí mueve unas correas anchas, que hacen dar vueltas a las ruedas de andar, y en cuanto se mueve la rueda de andar en cada máquina, andan las demás ruedas. La primera máquina se parece a una prensa de enjugar la ropa, donde la ropa sale exprimida entre dos cilindros de goma: allí los cilindros no son de goma, sino de acero; y la barra de metal sale hecha una lámina, del grueso de un cartón: es un cartón de metal. Luego viene la agujereadora, que es una máquina con uno como mortero que baja y sube, como la encía de arriba cuando se come; y el mortero tiene muchas cuchillas en figura de martillo de cabeza larga y estrecha, o de una espumadera de mango fino y cabeza redonda, y cuando baja el mortero todas las cuchillas cortan la lámina a la vez, y dejan la lámina agujereada, y el metal de cada agujero cae a un cesto debajo: y ése es la cuchara, ése es el tenedor. Cada uno de esos pedazos de metal recortados y chatos de figura de martillo es un tenedor; cada uno de los de cabeza redonda, como una moneda muy grande, es una cuchara, ¿Que cómo se le sacan los dientes al tenedor? ¡Ah! esos recortes chatos, lo mismo que los de las cucharas, tienen que calentarse otra vez en el horno, porque si el metal no está caliente se pone tan duro que no se le puede trabajar, y para darle forma tiene que estar blando. Con unas tenazas van sacando los recortes del horno: los ponen en un molde de otra máquina que tiene un mortero de aplastar, y del golpe del mortero ya salen los recortes con figura, y se le ve al tenedor la punta larga y estrecha. Otra máquina más fina lo recorta mejor. Otra le marca los dientes, pero no sueltos ya, como están en el tenedor acabado, sino sujetos todavía. Otra máquina le recorta las uniones, y ya está el tenedor con sus dientes. Luego va a los talleres del trabajo fino. En uno le ponen el filete al mango. En otro le dan la curva, porque de las máquinas de los dientes salió chato, como una hoja de papel. En otra le liman y le redondean las esquinas. En otra lo cincelan si ha de ir adornado, o le ponen las iniciales, si lo quieren con letras. En otra lo pulen, que es cosa muy curiosa, parecida a la de las piedras de amolar, sólo que la máquina de pulir anda más de prisa, y la rueda es de alambres delgados como cabellos, como un cepillo que da vueltas, y muchas, como que da dos mil quinientas vueltas en un minuto. Y de allí sale el tenedor o la cuchara a la platería de veras, porque es donde les ponen el baño de la electricidad, y quedan como vestidos con traje de plata. Los cubiertos pobres, los que van a costar poco, no llevan más que un baño o dos: los buenos llevan tres, para que la plata les dure, aunque nunca dura tanto como la plata que se trabajaba antes con el martillo. Como las cucharas, pues: antes, para hacer una cuchara, no había máquinas de aplastar el metal, ni de sacarlo en láminas delgadas como ahora, sino que a martillazo puro tenía que irlo aplastando el platero, hasta que estaba como él lo quería, y recortaba la cuchara a fuerza de mano, y a muñeca viva le daba al mango el doblez, y para hacerle el hueco le daba golpes muy despacio, cada vez en un punto diferente, encima de un yunque que parecía de jugar, con la punta redonda, como un huevo, hasta que quedaba hueca por dentro la cuchara. Ahora la máquina hace eso. Ponen el recorte de figura de espumadera en uno como yunque, que por la cabeza, donde cae lo redondo, está vacío: de arriba baja con fuerza el mortero, que tiene por debajo un huevo de hierro, y mete lo redondo del recorte en lo hueco del yunque. Ya está la cuchara. Luego la liman, y la adornan, y la pulen como el tenedor, y la llevan al baño de plata: porque es un baño verdadero, en que la plata está en el agua, deshecha, con una mezcla que llaman cianuro de potasio—¡los nombres químicos son todos así!: y entra en el baño la electricidad, que es un poder que no se sabe lo que es, pero da luz, y calor, y movimiento, y fuerza, y cambia y descompone en un instante los metales, y a unos los separa, y a los otros los junta, como en este baño de platear que, en cuanto la electricidad entra y lo revuelve, echa toda la plata del agua sobre las cucharas y los tenedores colgados dentro de él. Los sacan chorreando. Los limpian con sal de potasa. Los tienen al calor sobre láminas de hierro caliente. Los secan bien en tinas de aserrín. Los bruñen en la máquina de cepillar. Con la badana les sacan brillo. Y nos los mandan a la casa, blancos como la luz, en su caja de terciopelo o de seda.

La muñeca negra

De puntillas, de puntillas, para no despertar a Piedad, entran en el cuarto de dormir el padre y la madre. Vienen riéndose, como dos muchachones. Vienen de la mano, como dos muchachos. El padre viene detrás, como si fuera a tropezar con todo. La madre no tropieza; porque conoce el camino. ¡Trabaja mucho el padre, para comprar todo lo de la casa, y no puede ver a su hija cuando quiere! A veces, allá en el trabajo, se ríe solo, o se pone de repente como triste, o se le ve en la cara como una luz: y es que está pensando en su hija: se le cae la pluma de la mano cuando piensa así, pero enseguida empieza a escribir, y escribe tan de prisa, tan de prisa, que es como si la pluma fuera volando. Y le hace muchos rasgos a la letra, y las oes le salen grandes como un sol, y las ges largas como un sable, y las eles están debajo de la línea, como si se fueran a clavar en el papel, y las eses caen al fin de la palabra, como una hoja de palma; ¡tiene que ver lo que escribe el padre cuando ha pensado mucho en la niña! El dice que siempre que le llega por la ventana el olor de las flores del jardín, piensa en ella. O a veces, cuando está trabajando cosas de números, o poniendo un libro sueco en español, la ve venir, venir despacio, como en una nube, y se le sienta al lado, le quita la pluma, para que repose un poco, le da un beso en la frente, le tira de la barba rubia, le esconde el tintero: es sueño no más, no más que sueño, como esos que se tienen sin dormir, en que ve uno vestidos muy bonitos, o un caballo vivo de cola muy larga, o un cochecito con cuatro chivos blancos, o una sortija con la piedra azul: sueño es no más, pero dice el padre que es como si lo hubiera visto, y que después tiene más fuerza y escribe mejor. Y la niña se va, se va despacio por el aire, que parece de luz todo: se va como una nube.

Hoy el padre no trabajó mucho, porque tuvo que ir a una tienda: ¿a qué iría el padre a una tienda?: y dicen que por la puerta de atrás entró una caja grande: ¿qué vendrá en la caja?: ¡a saber lo que vendrá!: mañana hace ocho años que nació Piedad. La criada fue al jardín, y se pinchó el dedo por cierto, por querer coger, para un ramo que hizo, una flor muy hermosa. La madre a todo dice que sí, y se puso el vestido nuevo, y le abrió la jaula al canario. El cocinero está haciendo un pastel, y recortando en figura de flores los nabos y las zanahorias, y le devolvió a la lavandera el gorro, porque tenía una mancha que no se veía apenas, pero, «¡hoy, hoy, señora lavandera, el gorro ha de estar sin mancha!» Piedad no sabía, no sabía. Ella sí vio que la casa estaba como el primer día de sol, cuando se va ya la nieve, y les salen las hojas a los árboles. Todos sus juguetes se los dieron aquella noche, todos. Y el padre llegó muy temprano del trabajo, a tiempo de ver a su hija dormida. La madre lo abrazó cuando lo vio entrar: ¡y lo abrazó de veras! Mañana cumple Piedad ocho años.

El cuarto está a media luz, una luz como la de las estrellas, que viene de la lámpara de velar, con su bombillo de color de ópalo. Pero se ve, hundida en la almohada, la cabecita rubia. Por la ventana entra la brisa, y parece que juegan, las mariposas que no se ven, con el cabello dorado. Le da en el cabello la luz. Y la madre y el padre vienen andando, de puntillas. ¡Al suelo, el tocador de jugar! ¡Este padre ciego, que tropieza con todo! Pero la niña no se ha despertado. La luz le da en la mano ahora; parece una rosa la mano. A la cama no se puede llegar; porque están alrededor todos los juguetes, en mesas y sillas En una silla está el baúl que le mandó en pascuas la abuela, lleno de almendras y de mazapanes: boca abajo está el baúl, como si lo hubieran sacudido, a ver si caía alguna almendra de un rincón, o si andaban escondidas por la cerradura algunas migajas de mazapán; ¡eso es, de seguro, que las muñecas tenían hambre! En otra silla está la loza, mucha loza y muy fina, y en cada plato una fruta pintada: un plato tiene una cereza, y otro un higo, y otro una uva: da en el plato ahora la luz, en el plato del higo, y se ven como chispas de estrella: ¿cómo habrá venido esta estrella a los platos?: «¡Es azúcar!» dice el pícaro padre: «¡Eso es, de seguro!»: dice la madre, «eso es que estuvieron las muñecas golosas comiéndose el azúcar.» El costurero está en otra silla, y muy abierto, como de quien ha trabajado de verdad; el dedal está machucado ¡de tanto coser!: cortó la modista mucho, porque del calicó que le dio la madre no queda más que un redondel con el borde de picos, y el suelo está por allí lleno de recortes, que le salieron mal a la modista, y allí está la chambra empezada a coser, con la aguja clavada, junto a una gota de sangre. Pero la sala, y el gran juego, está en el velador, al lado de la cama. El rincón, allá contra la pared, es el cuarto de dormir de las muñequitas de loza, con su cama de la madre, de colcha de flores, y al lado una muñeca de traje rosado, en una silla roja: el tocador está entre la cama y la cuna, con su muñequita de trapo, tapada hasta la nariz, y el mosquitero encima: la mesa del tocador es una cajita de cartón castaño, y el espejo es de los buenos, de los que vende la señora pobre de la dulcería, a dos por un centavo. La sala está en lo de delante del velador, y tiene en medio una mesa, con el pie hecho de un carretel de hilo, y lo de arriba de una concha de nácar, con una jarra mexicana en medio, de las que traen los muñecos aguadores de México: y alrededor unos papelitos doblados, que son los libros. El piano es de madera, con las teclas pintadas; y no tiene banqueta de tomillo, que eso es poco lujo, sino una de espaldar, hecha de la caja de una sortija, con lo de abajo forrado de azul; y la tapa cosida por un lado, para la espalda, y forrada de rosa; y encima un encaje. Hay visitas, por supuesto, y son de pelo de veras, con ropones de seda lila de cuartos blancos, y zapatos dorados: y se sientan sin doblarse, con los pies en el asiento: y la señora mayor, la que trae gorra color de oro, y está en el sofá, tiene su levantapiés, porque del sofá se resbala; y el levantapiés es una cajita de paja japonesa, puesta boca abajo: en un sillón blanco están sentadas juntas, con los brazos muy tiesos, dos hermanas de loza. Hay un cuadro en la sala, que tiene detrás, para que no se caiga, un pomo de olor: y es una niña de sombrero colorado, que trae en los brazos un cordero. En el pilar de la cama, del lado del velador, está una medalla de bronce, de una fiesta que hubo, con las cintas francesas: en su gran moña de los tres colores está adornando la sala el medallón, con el retrato de un francés muy hermoso, que vino de Francia a pelear porque los hombres fueran libres, y otro retrato del que inventó el pararrayos, con la cara de abuelo que tenla cuando pasó el mar para pedir a los reyes de Europa que lo ayudaran a hacer libre su tierra: ésa es la sala, y el gran juego de Piedad. Y en la almohada, durmiendo en su brazo, y con la boca desteñida de los besos, está su muñeca negra.

Los pájaros del jardín la despertaron por la mañanita. Parece que se saludan los pájaros, y la convidan a volar. Un pájaro llama, y otro pájaro responde. En la casa hay algo, porque los pájaros se ponen así cuando el cocinero anda por la cocina saliendo y entrando, con el delantal volándole por las piernas, y la olla de plata en las dos manos, oliendo a leche quemada y a vino dulce. En la casa hay algo: porque si no, ¿para qué está ahí, al pie de la cama, su vestidito nuevo, el vestidito color de perla, y la cinta lila que compraron ayer, y las medias de encaje? «Yo te digo, Leonor, que aquí pasa algo. Dímelo tú, Leonor, tú que estuviste ayer en el cuarto de mamá, cuando yo fui a paseo. ¡Mamá mala, que no te dejó ir conmigo, porque dice que te he puesto muy fea con tantos besos, y que no tienes pelo, porque te he peinado mucho! La verdad, Leonor: tú no tienes mucho pelo; pero yo te quiero así, sin pelo, Leonor: tus ojos son los que quiero yo, porque con los ojos me dices que me quieres: te quiero mucho, porque no te quieren: ¡a ver! ¡sentada aquí en mis rodillas, que te quiero peinar!: las niñas buenas se peinan en cuanto se levantan: ¡a ver, los zapatos, que ese lazo no está bien hecho!: y los dientes: déjame ver los dientes: las uñas: ¡Leonor, esas uñas no están limpias! Vamos, Leonor, dime la verdad: oye, oye a los pájaros que parece que tienen baile: dime, Leonor, ¿qué pasa en esta casa?» Y a Piedad se le cayó el peine de la mano, cuando le tenía ya una trenza hecha a Leonor; y la otra estaba toda alborotada. Lo que pasaba, allí lo veía ella. Por la puerta venía la procesión. La primera era la criada, con el delantal de rizos de los días de fiesta, y la cofia de servir la mesa en los días de visita: traía el chocolate, el chocolate con crema, lo mismo que el día de año nuevo, y los panes dulces en una cesta de plata: luego venía la madre, con un ramo de flores blancas y azules: ¡ni una flor colorada en el ramo, ni una flor amarilla!: y luego venía la lavandera, con el gorro blanco que el cocinero no se quiso poner, y un estandarte que el cocinero le hizo, con un diario y un bastón: y decía en el estandarte, debajo de una corona de pensamientos: «¡Hoy cumple Piedad ocho años!» Y la besaron, y la vistieron con el traje color de perla, y la llevaron, con el estandarte detrás, a la sala de los libros de su padre, que tenía muy peinada su barba rubia, como si se la hubieran peinado muy despacio, y redondéandole las puntas, y poniendo cada hebra en su lugar. A cada momento se asomaba a la puerta, a ver si Piedad venía: escribía, y se ponía a silbar: abría un libro, y se quedaba mirando a un retrato, a un retrato que tenía siempre en su mesa, y era como Piedad, una Piedad de vestido largo. Y cuando oyó ruido de pasos, y un vocerrón que venía tocando música en un cucurucho de papel, ¿quién sabe lo que sacó de una caja grande?: y se fue a la puerta con una mano en la espalda: y con el otro brazo cargó a su hija. Luego dijo que sintió como que en el pecho se le abría una flor, y como que se le encendía en la cabeza un palacio, con colgaduras azules de flecos de oro, y mucha gente con alas: luego dijo todo eso, pero entonces, nada se le oyó decir. Hasta que Piedad dio un salto en sus brazos, y se le quiso subir por el hombro, porque en un espejo había visto lo que llevaba en la otra mano el padre. «¡Es como el sol el pelo, mamá, lo mismo que el sol! ¡ya la vi, ya la vi, tiene el vestido rosado! ¡dile que me la dé, mamá: si es de peto verde, de peto de terciopelo! ¡como las mías son las medias, de encaje como las mías!» Y el padre se sentó con ella en el sillón, y le puso en los brazos la muñeca de seda y porcelana. Echó a correr Piedad, como si buscase a alguien. «¿Y yo me quedo hoy en casa por mi niña», le dijo su padre, «y mi niña me deja solo? «Ella escondió la cabecita en el pecho de su padre bueno. Y en mucho, mucho tiempo, no la levantó, aunque ¡de veras! le picaba la barba.

Hubo paseo por el jardín, y almuerzo con un vino de espuma debajo de la parra, y el padre estaba muy conversador, cogiéndole a cada momento la mano a su mamá, y la madre estaba como más alta, y hablaba poco, y era como música todo lo que hablaba. Piedad le llevó al cocinero una dalia roja, y se la prendió en el pecho del delantal: y a la lavandera le hizo una corona de claveles: y a la criada le llenó los bolsillos de flores de naranjo, y le puso en el pelo una flor, con sus dos hojas verdes. Y luego, con mucho cuidado, hizo un ramo de nomeolvides. «¿Para quién es ese ramo, Piedad?» «No sé, no sé para quién es: ¡quién sabe si es para alguien!» Y lo puso a la orilla de la acequia, donde corría como un cristal el agua. Un secreto le dijo a su madre, y luego le dijo: «¡Déjame ir!» Pero le dijo «caprichosa» su madre: «¿y tu muñeca de seda, no te gusta? mírale la cara, que es muy linda: y no le has visto los ojos azules». Piedad sí se los había visto; y la tuvo sentada en la mesa después de comer, mirándola sin reírse; y la estuvo enseñando a andar en el jardín. Los ojos era lo que le miraba ella: y le tocaba en el lado del corazón: «¡Pero, muñeca, háblame, háblame!» Y la muñeca de seda no le hablaba. «¿Conque no te ha gustado la muñeca que te compré, con sus medias de encaje y su cara de porcelana y su pelo fino?» «Sí, mi papá, sí me ha gustado mucho. Vamos, señora muñeca, vamos a pasear. Usted querrá coches, y lacayos, y querrá dulce de castañas, señora muñeca. Vamos, vamos a pasear.» Pero en cuanto estuvo Piedad donde no la veían, dejó a la muñeca en un tronco, de cara contra el árbol. Y se sentó sola, a pensar, sin levantar la cabeza, con la cara entre las dos manecitas. De pronto echó a correr, de miedo de que se hubiese llevado el agua el ramo de nomeolvides.

—«Pero, criada, llévame pronto!»—«¿Piedad, qué es eso de criada? ¡Tú nunca le dices criada así, como para ofenderla!»—«No, mamá, no: es que tengo mucho sueño: estoy muerta de sueño. Mira: me parece que es un monte la barba de papá: y el pastel de la mesa me da vueltas, vueltas alrededor, y se están riendo de mí las banderitas: y me parece que están bailando en el aire las flores de zanahoria: estoy muerta de sueño: ¡adiós, mi madre!: mañana me levanto muy tempranito: tú, papá, me despiertas antes de salir: yo te quiero ver siempre antes de que te vayas a trabajar: ¡oh, las zanahorias! ¡estoy muerta de sueño! ¡Ay, mamá, no me mates el ramo! ¡mira, ya me mataste mi flor!»—«¿Conque se enoja mi hija porque le doy un abrazo?»—«¡Pégame, mi mamá! ¡papá, pégame tú! es que tengo mucho sueño.» Y Piedad salió de la sala de los libros, con la criada que le llevaba la muñeca de seda. «¡Qué de prisa va la niña, que se va a caer! ¿Quién espera a la niña?»—«¡Quién sabe quien me espera!» Y no habló con la criada: no le dijo que le contase el cuento de la niña jorobadita que se volvió una flor: un juguete no más le pidió, y lo puso a los pies de la cama y le acarició a la criada la mano, y se quedó dormida. Encendió la criada la lámpara de velar, con su bombillo de ópalo: salió de puntillas: cerró la puerta con mucho cuidado. Y en cuanto estuvo cerrada la puerta, relucieron dos ojitos en el borde de la sábana: se alzó de repente la cubierta rubia: de rodillas en la cama, le dio toda la luz a la lámpara de velar: y se echó sobre el juguete que puso a los pies, sobre la muñeca negra. La besó, la abrazó, se la apretó contra el corazón: «Ven, pobrecita: ven, que esos malos te dejaron aquí sola: tú no estás fea, no, aunque no tengas más que una trenza: la fea es ésa, la que han traído hoy, la de los ojos que no hablan: dime, Leonor, dime, ¿tú pensaste en mí?: mira el ramo que te traje, un ramo de nomeolvides, de los más lindos del jardín: ¡así, en el pecho! ¡ésta es mi muñeca linda! ¿y no has llorado? ¡te dejaron tan sola! ¡no me mires así, porque voy a llorar yo! ¡no, tú no tienes frío! ¡aquí conmigo, en mi almohada, verás como te calientas! ¡y me quitaron, para que no me hiciera daño, el dulce que te traía! ¡así, así, bien arropadita! ¡a ver, mi beso, antes de dormirte! ¡ahora, la lámpara baja! ¡y a dormir, abrazadas las dos! ¡te quiero, porque no te quieren!»

Cuentos de elefantes

De África cuentan ahora muchas cosas extrañas, porque anda por allí la gente europea descubriendo el país, y los pueblos de Europa quieren mandar en aquella tierra rica, donde con el calor del sol crecen plantas de esencia y alimento, y otras que dan fibras de hacer telas, y hay oro y diamantes, y elefantes que son una riqueza, porque en todo el mundo se vende muy caro el marfil de sus colmillos. Cuentan muchas cosas del valor con que se defienden los negros, y de las guerras en que andan, como todos los pueblos cuando empiezan a vivir, que pelean por ver quién es más fuerte, o por quitar a su vecino lo que quieren tener ellos. En estas guerras quedan de esclavos los prisioneros que tomó en la pelea el vencedor, que los vende a los moros infames que andan por allá buscando prisioneros que comprar, y luego los venden en las tierras moras. De Europa van a África hombres buenos, que no quieren que haya en el mundo estas ventas de hombres; y otros van por el ansia de saber, y viven años entre las tribus bravas, hasta que encuentran una yerba rara, o un pájaro que nunca se ha visto, o el lago de donde nace un río: y otros van de tropa, a sueldo del Khedive que manda en Egipto, a ver como echan de la tierra a un peleador famoso que llaman el Mahdí, y dice que él debe gobernar, porque él es moro libre y amigo de los pobres, no como el Khedive, que manda como criado del Sultán turco extranjero, y alquila peleadores cristianos para pelear contra el moro del país, y quitar la tierra a los negros sudaneses. En esas guerras dicen que murió un inglés muy valiente, aquel «Gordon el chino», que no era chino, sino muy blanco y de ojos muy azules, pero tenía el apodo de chino, porque en China hizo muchas heroicidades, y aquietó a la gente revuelta con el cariño más que con el poder; que fue lo que hizo en el Sudán, donde vivía solo entre los negros del país, como su gobernador, y se les ponía delante a regañarlos como a hijos, sin más armas que sus ojos azules, cuando lo atacaban con las lanzas y las azagayas, o se echaba a llorar de piedad por los negros cuando en la soledad de la noche los veía de lejos hacerse señas, para juntarse en el monte, a ver cómo atacarían a los hombres blancos. El Mahdí pudo más que él, y dicen que Gordon ha muerto, o lo tiene preso el Mahdí. Mucha gente anda por África. Hay un Chaillu que escribió un libro sobre el mono gorila que anda en dos pies, y pelea a palos con los viajeros que lo quisieren cazar. Livingstone viajó sin miedo por lo más salvaje de África, con su mujer. Stanley está allá ahora, viendo cómo comercia, y salva del Mahdí, al gobernador Emín Pachá. Muchos alemanes y franceses andan allá explorando, descubriendo tierras, tratando y cambiando con los negros, y viendo cómo les quitan el comercio a los moros. Con los colmillos del elefante es con lo que comercian más, porque el marfil es raro y fino, y se paga muy caro por él. Ese de África es colmillo vivo; pero por Siberia sacan de los hielos colmillos del mamut, que fue el elefante peludo, grande como una loma, que ha estado en la nieve, en pie, cincuenta mil años. Y un inglés, Logan, dice que no son cincuenta mil, sino que esas capas de hielo se fueron echando sobre la tierra como un millón de años hace, y que desde entonces, desde hace un millón de años, están enterrados en la nieve dura los elefantes peludos.

Allí se estuvieron en los hielos duros de Siberia, hasta que un día iba un pescador por la orilla del río Lena, donde de un lado es de arena la orilla, y de otro es de capas de hielo, echadas una encima de otra como las hojas de un pastel, y tan perfectas que parecen cosa de hombre esas leguas de capas. Y el pescador iba cantando un cantar, en su vestido de piel, asombrado de la mucha luz, como si estuviese de fiesta en el aire un sol joven. El aire chispeaba. Se oían estallidos, como en el bosque nuevo cuando se abre una flor. De las lomas corría, brillante y pura, un agua nunca vista. Era que se estaban deshaciendo los hielos. Y allí, delante del pobre Shumarkoff, salían del monte helado los colmillos, gruesos como troncos de árboles, de un animal velludo, enorme, negro. Como vivo estaba, y en el hielo transparente se le veía el cuerpo asombroso. Cinco años tardó el hielo en derretirse alrededor de él, hasta que todo se deshizo, y el elefante cayó rodando a la orilla, con ruido de trueno. Con otros pescadores vino Shumarkoff a llevarse los colmillos, de tres varas de largo. Y los perros hambrientos le comieron la carne, que estaba fresca todavía, y blanda como carne nueva: de noche, en la oscuridad, de cien perros a la vez se oía el roer de los dientes, el gruñido de gusto, el ruido de las lenguas. Veinte hombres a la vez no podían levantar la piel crinuda, en la que era de a vara cada crin. Y nadie ha de decir que no es verdad, porque en el museo de San Petersburgo están todos los huesos, menos uno que se perdió; y un puñado de la lana amarillosa que tenía sobre el cuello. De entonces acá, los pescadores de Siberia han sacado de los hielos como dos mil colmillos de mamut.

A miles parece que andaban los mamuts, como en pueblos, cuando los hielos se despeñaron sobre la tierra salvaje, hace miles de años; y como en pueblos andan ahora, defendiéndose de los tigres y de los cazadores por los bosques de Asia y de África; pero ya no son velludos, como los de Siberia, sino que apenas tienen pelos por los rincones de su piel blanda y arrugada, que da miedo de veras, por la mucha fealdad, cuando lo cierto es que con el elefante sucede como con las gentes del mundo, que porque tienen hermosura de cara y de cuerpo las cree uno de alma hermosa, sin ver que eso es como los jarrones finos, que no tienen nada dentro, y una vez pueden tener olores preciosos, y otras peste, y otras polvo. Con el elefante no hay que jugar, porque en la hora en que se le enoja la dignidad, o le ofenden la mujer o el hijo, o el viejo, o el compañero, sacude la trompa como un azote, y de un latigazo echa por tierra al hombre más fuerte, o rompe un poste en astillas, o deja un árbol temblando. Tremendo es el elefante enfurecido, y por manso que sea en sus prisiones, siempre le llega, cuando calienta el sol mucho en abril, o cuando se cansa de su cadena, su hora de furor. Pero los que conocen bien al animal dicen que sabe de arrepentimiento y de ternura, como un cuento que trae un libro viejo que publicaron, allá al principiar este siglo, los sabios de Francia, donde está lo que hizo un elefante que mató a su cuidador, que allá llaman cornac, porque le había lastimado con el arpón la trompa; y cuando la mujer del cornac se le arrodilló desesperada delante con su hijito, y le rogó que los matase a ellos también, no los mató, sino que con la trompa le quitó el niño a la madre, y se lo puso sobre el cuello, que es donde los cornacs se sientan, y nunca permitió que lo montase más cornac que aquél.

La trompa es lo que más cuida de todo su cuerpo recio el elefante, porque con ella come y bebe, y acaricia y respira, y se quita de encima los animales que le estorban, y se baña. Cuando nada ¡y muy bien que nadan los elefantes! no se le ve el cuerpo, porque está en el agua todo, sino la punta de la trompa, con los dos agujeros en que acaban las dos canales que atraviesan la trompa a lo largo, y llegan por arriba a la misma nariz, que tiene como dos tapaderas, que abre y cierra según quiera recibir el aire, o cerrarle el camino a lo que en las canales pueda estar. Nadie diga que no es verdad, porque hay quien se ha puesto a contarlos: como cuarenta mil músculos tiene la trompa del elefante, la «proboscis», como dice la gente de libros: toda es de músculos, entretejidos como una red: unos están a la larga, de la nariz a la punta, y son para mover la trompa adonde el elefante quiere, y encogerla, enroscarla, subirla, bajarla, tenderla: otros son a lo ancho, y van de las canales a la piel, como los rayos de una rueda van del eje a la llanta: ésos son para apretar las canales o ensancharlas. ¿Qué no hace el elefante con su trompa? La yerba más fina la arranca del suelo. De la mano de un niño recoge un cacahuete. Se llena la trompa de agua, y la echa sobre la parte de su cuerpo en que siente calor. Los elefantes enseñados se quitan y se ponen la carga con la trompa. Un hilo levantan del suelo, y como un hilo levantan a un hombre. No hay más modo de acobardar a un elefante enfurecido que herirle de veras en la trompa. Cuando pelea con el tigre, que casi siempre lo vence, lo echa arriba y abajo con los colmillos, y hace por atravesarlo; pero la trompa la lleva en el aire. Del olor del tigre no más, brama con espanto el elefante: las ratas le dan miedo: le tiene asco y horror al cochino. ¡A cuanto cochino ve, trompazo! Lo que lo gusta es el vino bueno, y el arrak, que es el ron de la India, tanto que los cornacs le conocen el apetito, y cuando quieren que trabaje más de lo de costumbre, le enseñan una botella de arrak, que él destapa con la trompa luego, y bebe a sorbo tendido; sólo que el cornac tiene que andar con cuidado, y no hacerle esperar la botella mucho, porque le puede suceder lo que al pintor francés que, para pintar a un elefante mejor, le dijo a su criado que se lo entretuviese con la cabeza alta tirándole frutas a la trompa, pero el criado se divertía haciendo como que echaba al aire fruta sin tirarla de veras, hasta que el elefante se enojó, y se le fue encima a trompazos al pintor, que se levantó del suelo medio muerto, y todo lleno de pinturas. Es bueno el elefante de naturaleza, y se deja domar del hombre, que lo tiene de bestia de carga, y va sobre él, sentado en un camarín de colgaduras, a pelear en las guerras de Asia, o a cazar el tigre, como desde una torre segura. Los príncipes del Indostán van a sus viajes en elefantes cubiertos de terciopelos de mucho bordado y pedrería, y cuando viene de Inglaterra otro príncipe, lo pasean por las calles en el camarín de paño de oro que va meciéndose sobre el lomo de los elefantes dóciles, y el pueblo pone en los balcones sus tapices ricos, y llena las calles de hojas de rosa.

En Siam no es sólo cariño lo que le tienen al elefante, sino adoración, cuando es de piel clara, que allí creen divina, porque la religión siamesa les enseña que Buda vive en todas partes, y en todos los seres, y unas veces en unos y otras en otros, y como no hay vivo de más cuerpo que el elefante, ni color que haga pensar mas en la pureza que lo blanco, al elefante blanco adoran, como si en él hubiera más de Buda que en los demás seres vivos. Le tienen palacio, y sale a la calle entre hileras de sacerdotes, y le dan las yerbas más finas y el mejor arrak, y el palacio se lo tienen pintado como un bosque, para que no sufra tanto de su prisión, y cuando el rey lo va a ver es fiesta en el país, porque creen que el elefante es dios mismo, que va decir al rey el buen modo de gobernar. Y cuando el rey quiere regalar a un extranjero algo de mucho valor, manda hacer una caja de oro puro, sin liga de otro metal, con brillantes alrededor, y dentro pone, como una reliquia, recortes de pelo del elefante blanco. En África no los miran los pueblos del país como dioses, sino que les ponen trampas en el bosque, y se les echan encima en cuanto los ven caer, para alimentarse de la carne, que es fina y jugosa: o los cazan por engaño, porque tienen enseñadas a las hembras, que vuelven al corral por el amor de los hijos, y donde saben que andan una manada de elefantes libres les echan a las hembras a buscarlos, y la manada viene sin desconfianza detrás de las madres que vuelven adonde sus hijuelos: y allí los cazadores los enlazan, y los van domando con el cariño y la voz, hasta que los tienen ya quietos, y los matan para llevarse los colmillos.

Partidas enteras de gente europea están por África cazando elefantes; y ahora cuenta los libros de una gran cacería, donde eran muchos los cazadores. Cuentan que iban sentados a la mujeriega en sus sillas de montar, hablando de la guerra que hacen en el bosque las serpientes al león, y de una mosca venenosa que les chupa la piel a los bueyes hasta que se la seca y los mata, y de lo lejos que saben tirar la azagaya y la flecha los cazadores africanos; y en eso estaban, y en calcular cuándo llegarían a las tierras de Tippu Tib, que siempre tiene muchos colmillos que vender, cuando salieron de pronto a un claro de esos que hay en África en medio de los bosques, y vieron una manada de elefantes allí al fondo del claro, unos durmiendo de pie, contra los troncos de los árboles, otros paseando juntos y meciendo el cuerpo de un lado a otro, otros echados sobre la yerba, con las patas de atrás estiradas. Les cayeron encima todas las balas de los cazadores. Los echados se levantaron de un impulso. Se juntaron las parejas. Los dormidos vinieron trotando donde estaban los demás. Al pasar junto a la poza, se llenaban de un sorbo la trompa. Gruñían y tanteaban el aire con la trompa. Todos se pusieron alrededor de su jefe. Y la caza fue larga; los negros les tiraban lanzas y azagayas y flechas: los europeos escondidos en los yerbales, les disparaban de cerca los fusiles: las hembras huían, despedazando los cañaverales como si fueran yerbas de hilo: los elefantes huían de espaldas, defendiéndose con los colmillos cuando les venía encima un cazador. El más bravo le vino a un cazador encima, a un cazador que era casi un niño, y estaba solo atrás, porque cada uno había ido siguiendo a su elefante. Muy colmilludo era el bravo, y venía feroz. El cazador se subió a un árbol, sin que lo viese el elefante, pero él lo olió enseguida y vino mugiendo, alzó la trompa como para sacar de la rama al hombre, con la trompa rodeó el tronco, y lo sacudió como si fuera un rosal: no lo pudo arrancar, y se echó de ancas contra el tronco. El cazador, que ya estaba al caerse, disparó su fusil, y lo hirió en la raíz de la trompa. Temblaba el aire, dicen, de los mugidos terribles, y deshacía el elefante el cañaveral con las pisadas, y sacudía los árboles jóvenes, hasta que de un impulso vino contra el del cazador, y lo echó abajo. ¡Abajo el cazador, sin tronco a que sujetarse! Cayó sobre las patas de atrás del elefante, y se le agarró, en el miedo de la muerte, de una pata de atrás. Sacudírselo no podía el animal rabioso, porque la coyuntura de la rodilla la tiene el elefante tan cerca del pie que apenas le sirve para doblarla. ¿Y cómo se salva de allí el cazador? Corre bramando el elefante. Se sacude la pata contra el tronco más fuerte, sin que el cazador se le ruede, porque se le corre adentro y no hace más que magullarle las manos. ¡Pero se caerá por fin, y de una colmillada va a morir el cazador! Saca su cuchillo, y se lo clava en la pata. La sangre corre a chorros, y el animal enfurecido, aplastando el matorral, va al río, al río de agua que cura. Y se llena la trompa muchas veces, y la vacía sobre la herida, la echa con fuerza que lo aturde, sobre el cazador. Ya va a entrar más a lo hondo el elefante. El cazador le dispara las cinco balas de su revólver en el vientre, y corre, por si se puede salvar, a un árbol cercano, mientras el elefante, con la trompa colgando, sale a la orilla, y se derrumba.

Los dos ruiseñores

Versión libre de un cuento de Andersen

En China vive la gente en millones, como si fuera una familia que no acabase de crecer, y no se gobiernan por sí, como hacen los pueblos de hombres, sino que tienen de gobernante a un emperador, y creen que es hijo del cielo, porque nunca lo ven sino como si fuera el sol, con mucha luz por junto a él, y de oro el palanquín en que lo llevan, y los vestidos de oro. Pero los chinos están contentos con su emperador, que es un chino como ellos. ¡Lo triste es que el emperador venga de afuera, dicen los chinos, y nos coma nuestra comida, y nos mande matar porque queremos pensar y comer, y nos trate como a sus perros y como a sus lacayos! Y muy galán que era aquel emperador del cuento, que se metía de noche la barba larga en una bolsa de seda azul, para que no lo conocieran, y se iba por las casas de los chinos pobres, repartiendo sacos de arroz y pescado seco, y hablando con los viejos y los niños, y leyendo, en aquellos libros que empiezan por la última página, lo que Confucio dijo de los perezosos, que eran peor que el veneno de las culebras, y lo que dijo de los que aprenden de memoria sin preguntar por qué, que no son leones con alas de paloma, como debe el hombre ser, sino lechones flacos, con la cola de tirabuzón y las orejas caídas, que van donde el porquero les dice que vayan, comiendo y gruñendo. Y abrió escuelas de pintura, y de bordados, y de tallar la madera; y mandó poner preso al que gastase mucho en sus vestidos, y daba fiesta donde se entraba sin pagar, a oír las historias de las batallas y los cuentos hermosos de los poetas; y a los viejecitos los saludaba siempre como si fuesen padres suyos; y cuando los tártaros bravos entraron en China y quisieron mandar en la tierra, salió montado a caballo de su palacio de porcelana blanco y azul, y hasta que no echó al último tártaro de su tierra, no se bajó de la silla. Comía a caballo: bebía a caballo su vino de arroz: a caballo dormía. Y mandó por los pueblos unos pregoneros con trompetas muy largas, y detrás unos clérigos vestidos de blanco que iban diciendo así: «¡Cuando no hay libertad en la tierra, todo el mundo debe salir a buscarla a caballo!» Y por todo eso querían mucho los chinos a aquel emperador galán, aunque cuentan que eran muchas las golondrinas que dejaba sin nido, porque le gustaba mucho la sopa de nidos; y que una vez que otra se ponía a conversar con un frasco de vino de arroz: y lo encontraban tendido en la estera, con la barba revuelta en el suelo, y el vestido lleno de manchas. Esos días no salían las mujeres a la calle, y los hombres iban a su quehacer con la cabeza baja, como sí les diera vergüenza ver el sol. Pero eso no sucedía muchas veces, sino cuando se ponía triste porque los hombres no se querían bien ni hablaban la verdad: lo de siempre era la alegría, y la música, y el baile, y los versos, y el hablar de valor y de las estrellas: y así pasaba la vida del emperador, en su palacio de porcelana blanco y azul.

Hermosísimo era el palacio, y la porcelana hecha de la pasta molida del mejor polvo kaolín, que da una porcelana que parece luz, y suena como la música, y hace pensar en la aurora, y en cuando empieza a caer la tarde. En los jardines había naranjos enanos, con más naranjas que hojas; y peceras con peces de amarillo y carmín, con cinto de oro; y unos rosales con rosas rojas y negras, que tenían cada una su campanilla de plata, y daban a la vez música y olor. Y allá al fondo había un bosque muy grande y hermoso, que daba al mar azul, y en un árbol de los del bosque vivía un ruiseñor, que les cantaba a los pobres pescadores canciones tan lindas, que se olvidaban de ir a pescar; y se les veía sonreír del gusto, o llorar de contento, y abrir los brazos, y tirar besos al aire, como si estuviesen locos. «¡Es mejor el vino de la canción que el vino de arroz!» decían los pescadores. Y las mujeres estaban contentas, porque cuando el ruiseñor cantaba, sus maridos y sus hijos no bebían tanto vino de arroz. Y se olvidaban del canto los pescadores cuando no lo oían; pero en cuanto lo volvían a oír, decían, abrazándose como hermanos: «¡Qué hermoso es el canto del ruiseñor!»

Venían de afuera muchos viajeros a ver el país: y luego escribían libros de muchas hojas, en que contaban la hermosura del palacio y el jardín, y lo de los naranjos, y lo de los peces, y lo de las rosas rojinegras; pero todos los libros decían que el ruiseñor era lo más maravilloso: y los poetas escribían versos al ruiseñor que vivía en un árbol del bosque, y cantaba a los pobres pescadores los cantos que les alegraban el corazón: hasta que el emperador vio los libros, y del contento que tenía le dio con el dedo tres vueltas a la punta de la barba, porque era mucho lo que celebraban su palacio y su jardín; pero cuando llegó adonde hablaban del ruiseñor: «¿Qué ruiseñor es éste, dijo, que yo nunca he oído hablar de él? ¡Parece que en los libros se aprende algo! ¡Y esta gente de mi palacio de porcelana, que me dice todos los días que yo no tengo nada que aprender! ¡Venga ahora mismo el mandarín mayor!» Y vino, saludando hasta el suelo, el mandarín mayor, con su túnica de seda azul celeste, de florones de oro. «¡Puh! ¡puh!» contestaba el mandarín, hinchando la cabeza, a todos los que le hablaban. Pero al emperador no le decía ni «¡puh!» ni «¡pih!»; sino que se echaba a sus pies, con la frente en la estera, esperando, temblando, hasta que le decía «¡levántate!» el emperador.

—¡Levántate! ¿Qué pájaro es este de que habla este libro, que dicen que es lo más hermoso de todo mi país?

—Nunca he oído hablar de él, nunca—dijo el mandarín, arrodillándose en el aire, y con los brazos cruzados:—no ha sido presentado en palacio.

—¡Pues en palacio ha de estar esta noche! ¿Que el mundo entero sabe mejor que yo lo que tengo en mi casa?

—Nunca he oído hablar de él, nunca—dijo el mandarín: dio tres vueltas redondas, con los brazos abiertos, se echó a los pies del emperador, con la frente en la estera, y salió de espaldas, con los brazos cruzados, y arrodillándose en el aire.

Y el mandarín empezó a preguntar a todo el palacio por el pájaro. Y el emperador mandaba a cada media hora a buscar al mandarín.

—Si esta noche no está aquí el pájaro, mandarín, sobre las cabezas de los mandarines he de pasear esta noche.

—¡Tsing-pé! ¡Tsing-pé!—salió diciendo el mandarín mayor, que iba dando vueltas, con los brazos abiertos, escaleras abajo. Y los mandarines todos se echaron a buscar al pájaro, para que no pasease a la noche sobre sus cabezas el emperador. Hasta que fueron a la cocina del palacio, donde estaban guisando pescado en salsa dulce, e inflando bollos de maíz, y pintando letras coloradas en los pasteles de carne: y allí les dijo una cocinerita, de color de aceituna y de ojos de almendra, que ella conocía el pájaro muy bien, porque de noche iba por el camino del bosque a llevar las sobras de la mesa a su madre que vivía junto al mar, y cuando se cansaba al volver, debajo del árbol del ruiseñor descansaba, y era como si le conversasen las estrellas cuando cantaba el ruiseñor, y como si su madre le estuviera dando un beso.

—¡Oh, virgen china!—le dijo el mandarín:—¡digna y piadosa virgen!: en la cocina tendrás siempre empleo, y te concederé el privilegio de ver comer al emperador, si me llevas adonde el ruiseñor canta en el árbol, porque lo tengo que traer a palacio esta noche.

Y detrás de la cocinerita se pusieron a correr los mandarines, con las túnicas de seda cogidas por delante, y la cola del pelo bailándoles por la espalda: y se les iban cayendo los sombreros picudos. Bramó una vaca, y dijo un mandarincito joven:—«¡Oh, qué robusta voz! ¡qué pájaro magnífico!»—«Es una vaca que brama»,—dijo la cocinerita. Graznó una rana, y dijo el mandarincito:—«¡Oh, qué hermosa canción, que suena como las campanillas!»—«Es una rana que grazna», dijo la cocinerita. Y entonces rompió a cantar de veras el ruiseñor.

—¡Ese, ése es!—dijo la cocinerita, y les enseñó un pajarito, que cantaba en una rama.

—¡Ese!—dijo el mandarín mayor:—nunca creí que fuera una persona tan diminuta y sencilla: ¡nunca lo creí! O será, mandarines amigos ¡sí, debe ser! que al verse por primera vez frente a nosotros los mandarines, ha cambiado de color.

—¡Lindo ruiseñor!—decía la cocinerita:—el emperador desea oírte cantar esta noche.

—Y yo quiero cantar—le contestó el ruiseñor, soltando al aire un ramillete de arpegios.

—¡Suena como las campanillas, como las campanillas de plata!—dijo el mandarincito.

—¡Lindo ruiseñor! a palacio tienes que venir, porque en palacio es donde está el emperador.

—A palacio iré, iré—cantó el ruiseñor, con un canto como un suspiro:—¡pero mi canto suena mejor en los árboles del bosque!

El emperador mandó poner el palacio de lujo: y resplandecían con la luz de los faroles de seda y de papel los suelos y las paredes; las rosas rojinegras estaban en los corredores y los atrios, y resonaban sin cesar, entre el bullicio del gentío, las campanillas: en el centro mismo de la sala, donde se le veía más, estaba un paral de oro, para que el ruiseñor cantase en él: y a la cocinerita le dieron permiso para que se quedase en la puerta. La corte estaba de etiqueta mayor, con siete túnicas y la cabeza acabada de rapar. Y el ruiseñor cantó tan dulcemente que le corrían en hilo las lágrimas al emperador: y los mandarines, de veras, lloraban: y el emperador quiso que le pusieran al ruiseñor al cuello su chinela de oro: pero el ruiseñor metió el pico en la pluma del pecho, y dijo «gracias» en un trino tan rico y vigoroso, que el emperador no lo mandó matar porque no había querido colgarse la chinela. Y en su canto decía el ruiseñor: «No necesito la chinela de oro, ni el botón colorado, ni el birrete negro, porque ya tengo el premio más grande, que es hacer llorar a un emperador.»

Aquella noche, en cuanto llegaron a sus casas, todas las damas tomaron sorbos de agua, y se pusieron a hacer gárgaras y gorgoritos, y ya se creían muy finos ruiseñores. Y la gente de establo y cocina decía que estaba bien, lo que es mucho decir, porque ésa es gente que lo halla mal todo. Y el ruiseñor tenía su caja real, con permiso para volar dos veces al día, y una en la noche. Doce criados de túnica amarilla lo sujetaban cuando salía a volar, por doce hilos de seda. En la ciudad no se hablaba más que del canto, y en cuanto uno decía «rui...» el otro decía «...señor». Y llamaban «ruiseñor» a los niños que nacían, pero ninguno cantó nunca una nota.

Un día recibió el emperador un paquete que decía «El Ruiseñor» en la tapa, y creyó que era otro libro sobre el pájaro famoso; pero no era libro, sino un pájaro de metal que parecía vivo en su caja de oro, y por plumas tenía zafiros, diamantes y rubíes, y cantaba como el ruiseñor de verdad en cuanto le daban cuerda, moviendo la cola de oro y plata: llevaba al cuello una cinta con este letrero: «¡El ruiseñor del emperador de China es un aprendiz, junto al del emperador del Japón!»

«¡Hermoso pájaro es!» dijo toda la corte, y le pusieron el nombre de «gran pájaro internacional»: porque se usan estos nombres en China, pomposos y largos: pero cuando puso el emperador a cantar juntos al ruiseñor vivo y al artificial, no anduvo el canto bueno, porque el vivo cantaba como le nacía del corazón, sincero y libre, y el artificial cantaba a compás, y no salía del vals.

—¡A mi gusto! ¡esto es a mi gusto!—decía el maestro de música; y cantó solo el pájaro de las piedras, tan bien como el vivo. ¡Y luego, tan lleno de joyas que relumbraban, lo mismo que los brazaletes, y los joyeles, y los broches! Treinta y tres veces seguidas cantó la misma tonada sin cansarse, y el maestro de música y la corte entera lo hubieran oído con gusto una vez más, si no hubiese dicho el emperador que el vivo debía cantar algo. ¿El vivo? Lejos estaba, lejos de la corte y del maestro de música. Los vio entretenidos, y se les escapó por la ventana.

—¡Oh, pájaro desagradecido!—dijo el mandarín mayor, y dio tres vueltas redondas, y se cruzó de brazos.

—Pero mejor mil veces es este pájaro artificial—decía el maestro de música:—porque con el pájaro vivo, nunca se sabe cómo va a ser el canto, y con éste, se está seguro de lo que va a ser: con éste todo está en orden, y se le puede explicar al pueblo las reglas de la música.

Y el emperador dio permiso para que el domingo sacase el maestro al pájaro a cantar delante del pueblo, que parecía muy contento, y alzaba el dedo y decía que el con la cabeza; pero un pobre pescador dijo «que él había oído el ruiseñor del bosque, y que éste no era como aquél, porque le faltaba algo de adentro, que él no sabía lo que era». El emperador mandó desterrar al ruiseñor vivo, y al otro de la caja se lo pusieron a la cabecera, en un cojín de seda, con muchos presentes de joyas y de argentería, y lo llamaban por título de corte «cantor de alcoba y pájaro continental, que mueve la cola como el emperador se la manda mover.» Y el maestro de música se sintió tan feliz que escribió un libro de veinticinco tomos sobre el ruiseñor artificial, con muchos esdrújulos y palabras de extraña sabiduría; y la corte entera dijo que lo había leído y entendido, de miedo de que los tuviesen por gente fofa y de poca educación, y de que el emperador se pasease sobre sus cabezas.

Pasó un año, y emperador, corte y país conocían como cosa de sí mismos cada gorjeo y vuelta del «pájaro continental»; y como que lo podían entender, lo declaraban magnífico ruiseñor. Cantaban su vals los cortesanos todos. Y los chicuelos de la calle. Y el emperador lo cantaba también, y lo bailaba, cuando estaba solo con su vino de arroz. Era un vals el imperio, que andaba a compás, con mucho orden, al gusto del maestro de música. Hasta que una noche, cuando estaba el pájaro en lo mejor del canto, y el emperador lo oía, tendido en su cama de randas y colgaduras, saltó un resorte de la máquina del ruiseñor; como huesos que se caen sonaron las ruedas, y paró la música. Se echó de la cama el emperador, y mandó llamar a un médico. El médico no supo qué hacer: y vino el relojero. El relojero, mal que bien, puso las ruedas locas en su lugar, pero encargó que usasen del pájaro muy poco, porque estaban gastados los cilindros, y el ruiseñor aquel no podía en verdad cantar más de una vez al año. El maestro de música le echó encima un discurso al relojero, y le dijo traidor, y venal, y chino espurio, y espía de los tártaros, porque decía que el pájaro continental no podía cantar más que una vez. En la puerta iba ya el relojero, y todavía le estaba diciendo el maestro de música malas palabras: «¡traidor! ¡venal! ¡chino espurio! ¡espía de los tártaros!» Porque estos maestros de música de las cortes no quieren que la gente honrada diga la verdad desagradable a sus amos.

Cinco años después había mucha tristeza en la China, porque estaba al morir el pobre emperador, tanto que tenían nombrado ya al nuevo, aunque el pueblo agradecido no quería oír hablar de él, y se apretaba a preguntar por el enfermo a las puertas del mandarín, que los miraba de arriba abajo, y decía: «¡Puh!» «¡Puh!» repetía la pobre gente, y se iba a su casa llorando.

Pálido y frío estaba en su cama de randas y colgaduras el emperador, y los mandarines todos lo daban por muerto, y se pasaban el día dando las tres vueltas con los brazos abiertos, delante del que debía subir al trono. Comían muchas naranjas, y bebían té con limón. En los corredores habían puesto tapices, para que no sonara el paso. No se oía en el palacio sino un ruido de abejas.

Pero el emperador no estaba muerto todavía. Al lado de su cama estaba el pájaro roto. Por una ventana abierta entraba la luz de la luna sobre el pájaro roto, y el emperador mudo y lívido. Sintió el emperador un peso extraño sobre su pecho, y abrió los ojos para ver. Vio a la Muerte, sentada sobre su pecho. Tenía en las sienes su corona imperial, y en una mano su espada de mando y en la otra mano su hermosa bandera. Y por entre las colgaduras vio asomar muchas cabezas raras, bellas unas y como con luz, otras feas y de color de fuego. Eran las buenas y las malas acciones del emperador, que le estaban mirando a la cara. «¿Te acuerdas?» le decían las malas acciones. «¿Te acuerdas?» le decían las buenas acciones. «¡Yo no me acuerdo de nada, de nada!» decía el emperador: «¡música, música! ¡tráiganme la tambora mandarina, la que hace más ruido, para no oír lo que me dicen mis malas acciones!» Pero las acciones seguían diciendo: «¿Te acuerdas? ¿Te acuerdas?» «¡Música, música!» gritaba el emperador: «¡oh, hermano pájaro de oro, canta, te ruego que cantes! ¡yo te he dado regalos ricos de oro! ¡yo te he colgado al cuello mi chinela de oro! ¡te ruego que cantes!» Pero el pájaro no cantaba. No había uno que supiera darle cuerda. No daba una sola nota.

Y la Muerte seguía mirando al emperador con sus ojos huecos y fríos, y en el cuarto había una calma espantosa, cuando de pronto entró por la ventana el son de una dulce música. Afuera, en la rama de un árbol, estaba cantando el ruiseñor vivo. Le habían dicho que estaba muy enfermo el emperador, y venía a cantarle de fe y de esperanza. Y según iba cantando eran menos negras las sombras, y corría la sangre más caliente en las venas del emperador, y revivían sus carnes moribundas. La Muerte misma escuchaba, y le dijo: «¡Sigue, ruiseñor, sigue!» Y por un canto, le dio la Muerte la corona de oro: y por otro, la espada de mando: y por otro canto más, le dio la hermosa bandera. Y cuando ya la Muerte no tenía ni la bandera, ni la espada, ni la corona del emperador, cantó el pájaro de la hermosura del camposanto, donde la rosa blanca crece, y da el laurel sus aromas a la brisa, y dan brillo y salud a la yerba las lágrimas de los dolientes.

Y tan hermoso vio la Muerte en el canto a su jardín, que lo quiso ir a ver, y se levantó del pecho del emperador, y desapareció como un vapor por la ventana.

—¡Gracias, gracias, pájaro celeste!—decía el emperador.—Yo te desterré de mi reino, y tú destierras a la muerte de mi corazón. ¿Cómo te puedo yo pagar?

—Tú me pagaste ya, emperador, cuando te hice llorar con mi canto: las lágrimas que arranca a las almas de los hombres son el único premio digno del pájaro cantor. Duerme, emperador, duerme: yo cantaré para ti.

Y con sus trinos y arpegios se fue durmiendo el enfermo en un rueño de salud. Cuando despertó, entraba el sol, como oro vivo, por la ventana. Ni uno solo de sus criados, ni un solo mandarín, había venido a verlo. Lo creían muerto todos. El ruiseñor no más estaba junto a su cama: el ruiseñor, cantando.

—¡Siempre estarás junto a mí! ¡En el palacio vivirás, y cantarás cuando quieras! ¡Yo romperé al pájaro artificial en mil pedazos!

—No lo rompas en mil pedazos, emperador: él te sirvió bien mientras pudo: yo no puedo vivir en el palacio, ni fabricar entre los cortesanos mi nido. Yo vendré al árbol que cae a tu ventana, y te cantaré en la noche, para que tengas sueños felices. Te cantaré de los malos y de los buenos, y de los que gozan y de los que sufren. Los pescadores me esperan, emperador, en sus casas pobres de la orilla del mar. El ruiseñor no puede ser infiel a los pescadores. Yo te vendré a cantar en la noche si me prometes una cosa.

—¡Todo te lo prometo!—dijo el emperador, que se había levantado de su cama, y tenía puesta la túnica imperial, y en la mano su gran espada de oro.

—¡No digas que tienes un pájaro amigo que te lo cuenta todo, porque le envenenarán el aire al pájaro!—Y salió volando el ruiseñor, y echando al aire un ramillete de arpegios.

Los mandarines entraron de repente en el cuarto, detrás del mandarín mayor, a ver al emperador muerto. Y lo vieron de pie, con su túnica imperial; con la mano de la espada puesta al corazón. Y se oía, como una risa, el canto del ruiseñor.

—¡Tsing-pé! ¡Tsing-pé!—dijo el gran mandarín, y dio dieciocho vueltas seguidas con los brazos abiertos, y se echó por tierra, con la frente a los pies del emperador. Y a los mandarines, arrodillados en el aire, les temblaba en la nuca la cola.

La galería de las máquinas

Los niños han leído mucho el número pasado de La Edad de Oro, y son graciosas las cartas que mandan, preguntando si es verdad todo lo que dice el artículo de la Exposición de París. Por supuesto que es verdad. A los niños no se les ha de decir más que la verdad, y nadie debe decirles lo que no sepa que es como se lo está diciendo, porque luego los niños viven creyendo lo que les dijo el libro o el profesor, y trabajan y piensan como si eso fuera verdad, de modo que si sucede que era falso lo que les decían, ya les sale la vida equivocada, y no pueden ser felices con ese modo de pensar, ni saben como son las cosas de veras, ni pueden volver a ser niños, y empezar a aprenderlo todo de nuevo.

¿Que si es verdad todo lo de la Exposición? Una señora buena le armó una trampa al hombre de La Edad de Oro. Iban hablando del artículo, y ella le dijo: «Yo he estado en Paris.» «¡Ah, señora, qué vergüenza entonces! ¡qué habrá dicho del artículo!» «No: yo he estado en París, porque he leído su artículo.»Y otro señor bueno, que está en París, dice «que a él no lo engañan, que La Edad de Oro estuvo en París sin que él la viera, porque él se pasaba la vida en la Exposición y todo lo que había en la Exposición que ver está en La Edad de Oro.»

Pero el señor bueno dice que faltó un grabado, para que los niños vieran bien toda la riqueza de aquellos palacios; y es el grabado de la «Galería de las Máquinas», que era el corredor adonde daban las puertas diferentes de las industrias del mundo, y allá al fondo tenía el edificio más hermoso, donde estaban en hilera, como elefantes arrodillados, las máquinas de todo lo que el hombre sabe hacer. Quien ha visto todo aquello, vuelve diciendo que se siente como más alto. Y como La Edad de Oro quiere que los niños sean fuertes, y bravos, y de bueno estatura aquí está, para que les ayude a crecer el corazón, el grabado de La Galería de las Máquinas.

La última página

Los padres se lo quieren dar todo a sus hijos, y si ven un caballo hermoso, con la cola que le reluce y el pelo como seda, no piensan en montarse ellos, como señorones, y salir trotando por la alameda, donde van de paseo por la tarde los coches y los jinetes, sino que piensan en sus hijos los padres, y se ponen a trabajar todavía más, para comprarle al hijito el caballo hermoso. Si pasa un niño en un velocípedo, con su vestido de terciopelo y su cachucha, y tan de prisa que todo el mundo se para a verlo, el padre no piensa en comprarse un velocípedo él, sino en que su hijito estará lindo de veras cuando vaya como el niño de terciopelo y la cachucha, en sus dos ruedas que dan como una luz cuando andan, y van casi tan de prisa como la luz, que es lo que anda más pronto en el mundo. La luz no se ve, y es verdad, como que si se acabase la luz, se rompería el mundo en pedazos, como se rompen allá por el cielo las estrellas que se enfrían. Así hay muchas cosas que son verdad aunque no se las vea. Hay gente loca, por supuesto, y es la que dice que no es verdad sino lo que se ve con los ojos. ¡Como si alguien viera el pensamiento, ni el cariño, ni lo que, allá dentro de su cabeza canosa, va hablándose el padre, para cuando haya trabajado mucho, y tenga con qué comprarle caballos como la seda o velocípedos como la luz a su hijo!

El hombre de La Edad de Oro es así, lo mismo que los padres: un padrazo es el hombre de La Edad de Oro: como una estatua que hay del río Nilo, donde hace de río un viejo muy barbón, y encima de él saltan, y juegan, y dan vueltas de cabeza los muchachos traviesos, lo que no quiere decir, por supuesto, que el río Nilo sea un viejo de verdad, ni que sus cien hijos jugaran así encima de él, sino que el río Nilo es como un padre para toda aquella gente de las tierras de Egipto, porque les humedece los sembrados cada vez que baja de los montes con mucha agua, y así las siembras les dan mucho fruto: por eso quieren al río los egipcios como si fuera persona, y lo pintan tan viejo, porque desde hace miles de años ya hablaban del Nilo los libros de entonces, que estaban escritos en unas tiras largas que hacían de una yerba, y luego las enrollaban alrededor de una varilla, y las metían en su nicho, como los que tienen ahora los escritorios para guardar los papeles. Y los egipcios le rezaban al Nilo, como si fuera un dios, y le componían versos y cantos; y como que nada les parecía mejor que una joven hermosa, sacaban de su casa una vez al año a la egipcia más linda, y la echaban al agua, como regalo al río viejo, para que se contentase para el año, con aquella hija que le daban, y bajase del monte con más agua que nunca.

Así son los padres buenos, que creen que todos los niños son sus hijos, y andan como el río Nilo, cargados de hijos que no se ven, y son los niños del mundo, los niños que no tienen padre, los niños que no tienen quien les dé velocípedos, ni caballo, ni cariño, ni un beso. Y así es el hombre de La Edad de Oro, que en cada número quisiera poner el mundo para los niños, a más de su corazón; pero en la imprenta dicen que el corazón cabe siempre, y el mundo no, ni el artículo de La Luz Eléctrica, que cuenta cómo se hace la luz, y qué cosa es la electricidad, y cómo se enciende y se apaga, y muchas cosas que parecen sueño, o cosa de lo más hondo y hermoso del cielo: porque la luz eléctrica es como la de las estrellas, y hace pensar en que las cosas tienen alma, como dijo en sus versos latinos un poeta, Lucrecio, que hubo en Roma, y en que ha de parar el mundo, cuando sean buenos todos los hombres, en una vida de mucha dicha y claridad, donde no haya odio ni ruido, ni noche ni día, sino un gusto de vivir, queriéndose todos como hermanos, y en el alma una fuerza serena, como la de la luz eléctrica. Con todo eso, no cupo el artículo, y hubo que escribir otro más corto, que es ese que habla de la caza del elefante, y el modo con que venció el niño cazador al elefante fuerte. Nadie diga que el cambio no fue bueno. Se ha de conocer las fuerzas del mundo para ponerlas a trabajar, y hacer que la electricidad que mata en un rayo, alumbre en la luz. Pero el hombre ha de aprender a defenderse y a inventar, viviendo al aire libre, y viendo la muerte de cerca, como el cazador del elefante. La vida de tocador no es para hombres. Hay que ir de vez en cuando a vivir en lo natural, y a conocer la selva.$body1$,
  false
),
(
  'c0000001-0000-4000-8000-000000000003',
  'Platero y yo',
  'Juan Ramón Jiménez',
  'book',
  'intermediate',
  11822,
  'Spanish',
  '/covers/platero-y-yo.svg',
  array['Book']::text[],
  $prev2$I. PLATERO

PLATERO es pequeño, peludo, suave; tan blando por fuera, que se diría todo de algodón, que no lleva huesos. Sólo los espejos de azabache de sus ojos son duros cual dos escarabajos de cristal negro.

Lo dejo suelto, y se va al prado, y acaricia tibiamente con su hocico, rozándolas apenas, las florecillas rosas, celestes y gualdas... Lo llamo dulcemente: "¿Platero?", y viene a mí con un trotecillo alegre que parece que se ríe, en no sé qué cascabeleo ideal...

Come cuanto le doy. Le gustan las naranjas mandarinas, las uvas moscateles, todas de ámbar, los higos morados, con su cristalina gotita de miel...

Es tierno y mimoso igual que un niño, que una niña...; pero fuerte y seco como de piedra. Cuando paso, sobre él, los domingos, por las últimas callejas del pueblo, los hombres d$prev2$,
  '1 hour',
  $body2$I. PLATERO

PLATERO es pequeño, peludo, suave; tan blando por fuera, que se diría todo de algodón, que no lleva huesos. Sólo los espejos de azabache de sus ojos son duros cual dos escarabajos de cristal negro.

Lo dejo suelto, y se va al prado, y acaricia tibiamente con su hocico, rozándolas apenas, las florecillas rosas, celestes y gualdas... Lo llamo dulcemente: "¿Platero?", y viene a mí con un trotecillo alegre que parece que se ríe, en no sé qué cascabeleo ideal...

Come cuanto le doy. Le gustan las naranjas mandarinas, las uvas moscateles, todas de ámbar, los higos morados, con su cristalina gotita de miel...

Es tierno y mimoso igual que un niño, que una niña...; pero fuerte y seco como de piedra. Cuando paso, sobre él, los domingos, por las últimas callejas del pueblo, los hombres del campo, vestidos de limpio y despaciosos, se quedan mirándolo:

—Tiene acero...

Tiene acero. Acero y plata de luna, al mismo tiempo.

II. PAISAJE GRANA

La cumbre. Ahí está el ocaso, todo empurpurado, herido por sus propios cristales, que le hacen sangre por doquiera. A su esplendor, el pinar verde se agria, vagamente enrojecido; y las hierbas y las florecillas, encendidas y transparentes, embalsaman el instante sereno de una esencia mojada, penetrante y luminosa.

Yo me quedo extasiado en el crepúsculo. Platero, granas de ocaso sus ojos negros, se va, manso, a un charco de aguas de carmín, de rosa, de violeta; hunde suavemente su boca en los espejos, que parece que se hacen líquidos al tocarlos él; y hay por su enorme garganta como un pasar profuso de umbrías aguas de sangre.

El paraje es conocido, pero el momento lo trastorna y lo hace extraño, ruinoso y monumental. Se dijera, a cada instante, que vamos a descubrir un palacio abandonado... La tarde se prolonga más allá de sí misma, y la hora, contagiada de eternidad, es infinita; pacífica, insondable...

—Anda, Platero...

III. ALEGRÍA

Platero juega con Diana, la bella perra blanca que se parece a la luna creciente, con la vieja cabra, gris, con los niños...

Salta Diana, ágil y elegante, delante del burro, sonando su leve campanilla, y hace como que le muerde los hocicos. Y Platero, poniendo las orejas en punta, cual dos cuernos de pita, la embiste blandamente y la hace rodar sobre la hierba en flor.

La cabra va al lado de Platero, rozándose a sus patas, tirando, con los dientes, de la punta de las espadañas de la carga. Con una clavellina o con una margarita en la boca, se pone frente a él, le topa en el testuz, y brinca luego, y bala alegremente, mimosa igual que una mujer...

Entre los niños, platero es de juguete. ¡Con qué paciencia sufre sus locuras! ¡Cómo va despacito, deteniéndose, haciéndose el tonto, para que ellos no se caigan! ¡Cómo los asusta, iniciando, de pronto, un trote falso!

¡Claras tardes del otoño moguereño! Cuando el aire puro de Octubre afila los límpidos sonidos, sube del valle un alborozo idílico de balidos, de rebuznos, de risas de niños, de ladridos y de campanillas...

IV. MARIPOSAS BLANCAS

La noche cae, brumosa ya y morada. Vagas claridades malvas y verdes perduran tras la torre de la iglesia. El camino sube, lleno de sombras, de campanillas, de fragancia de hierba, de canciones, de cansancio y de anhelo. De pronto, un hombre obscuro, con una gorra y un pincho, roja un instante la cara fea por la luz del cigarro, baja a nosotros de una casucha miserable, perdida entre sacas de carbón. Platero se amedrenta.

—¿Va algo?

—Vea usted... Mariposas blancas...

El hombre quiere clavar su pincho de hierro en el seroncillo, y yo lo evito. Abro la alforja y él no ve nada. Y el alimento ideal pasa, libre y cándido, sin pagar su tributo a los Consumos...

V. LA PRIMAVERA

/* ¡Ay, qué relumbres y olores! ¡Ay, cómo ríen los prados! ¡Ay, qué alboradas se oyen!

Romance popular. */

En mi duermevela matinal, me malhumora una endiablada chillería de chiquillos. Por fin, sin poder dormir más, me echo, desesperado, de la cama. Entonces, al mirar el campo por la ventana abierta, me doy cuenta de que los que alborotan son los pájaros.

Salgo al huerto y doy gracias al Dios del día azul. ¡Libre concierto de picos, fresco y sin fin! La golondrina riza, caprichosa, su canto en el pozo; silba el mirlo sobre la naranja caída; de fuego, la oropéndola charla en el chaparro; el chamariz, ríe larga y menudamente en la cima del eucalipto; y, en el pino grande, los gorriones discuten desaforadamente.

¡Cómo está la mañana! El sol pone en la tierra su alegría de plata y de oro; mariposas de cien colores juegan por todas partes, entre las flores, por la casa, en el manantial. Por doquiera, el campo se abre en estallidos, en crujidos, en un hervidero de vida sana y nueva.

Parece que estuviéramos dentro de un g r a n panal de luz, que fuese el interior de una inmensa y, cálida rosa encendida.

VI. ¡ANGELUS!

Mira, Platero, qué de rosas caen por todas partes: rosas azules, rosas, blancas, sin color... Diríase que el cielo se deshace en rosas. Mira cómo se me llenan de rosas la frente, los hombros, las, manos... ¿Qué haré yo con tantas rosas?

¿Sabes tú, quizás, de dónde es esta blanda flora, que yo no sé de dónde es, que enternece, cada día, el paisaje y lo deja dulcemente rosado, blanco y celeste—, mas rosas, más rosas—, como un cuadro de Fra Angelico, el que pintaba el cielo de rodillas?

De las siete galerías del Paraíso se creyera que tiran rosas a la tierra. Cual en una nevada tibia y vagamente colorida, se quedan las rosas en la torre, en el tejado, en Jos árboles. Mira: todo lo fuerte se hace, con su adorno, delicado. Más rosas, más rosas, más rosas...

Parece, Platero, mientras suena el Angelus, que esta vida nuestra pierde su fuerza cotidiana, y que otra fuerza de adentro, más altiva, más constante y más pura, hace que todo, como en surtidores de gracia, suba a las estrellas, que se encienden ya entre las rosas... Más rosas.... Tus ojos, que tú no ves, Platero, y que alzas mansamente al cielo, son dos bellas rosas.

VII. EL LOCO

Vestido de luto, con mi barba nazarena y mi breve sombrero negro, debo cobrar un extraño aspecto cabalgando en la blandura gris de Platero.

Cuando, yendo a las viñas, cruzo las últimas calles, blancas de cal con sol, los chiquillos gitanos, aceitosos y peludos, fuera de los harapos verdes, rojos y amarillos, las tensas barrigas tostadas, corren detrás de nosotros, chillando largamente:

—¡El loco! ¡El loco! ¡El loco!

...Delante está ya el campo verde. Frente al cielo inmenso y puro, de un incendiado añil, mis ojos—¡tan lejos de mis oídos!—se abren noblemente, recibiendo en su calma esa placidez sin nombre, esa serenidad armoniosa y divina que vive en el sinfín del horizonte...

Y quedan, allá lejos, por las altas eras, unos agudos gritos, velados finamente, entrecortados, jadeantes, aburridos:

—¡El lo...co! ¡El io...co!

VIII. LA FLOR DEL CAMINO

Qué pura, Platero, y qué bella es esta flor del camino! Pasan a su lado todos los tropeles—los toros, las cabras, los potros, los hombres—, y ella, tan tierna y tan débil, sigue enhiesta, malva y fina, en su vallado triste, sin contaminarse de impureza alguna.

Todos los días, cuando, al empezar la cuesta, tomamos el atajo, tú la has visto en su puesto verde. Ya tiene a su lado un pajarillo, que se levanta—¿por qué?—al acercarnos; o está llena, cual una breve copa, del agua clara de una nube de verano; ya consiente el robo de una abeja o el voluble adorno de una mariposa.

Esta flor vivirá pocos días, Platero, pero su recuerdo ha de ser eterno. Será su vivir como un día de tu primavera, como una primavera de mi vida. ¡Ay! ¿Qué le diera yo al otoño, Platero, a cambio de esta flor divina, para que ella fuese, diariamente, el ejemplo sencillo de la nuestra?

IX. RONSARD

Libre ya Platero del cabestro, y paciendo entre las castas margaritas del pradecillo, me he echado yo bajo un pino, he sacado de la alforja moruna un breve libro y, abriéndolo por una señal, me he puesto a leer en alta voz:

/* Comme on voit sur la branche au mois de mai la rose En sa belle jeunesse, en sa première fleur, Rendre le ciel jaloux de... */

Arriba, por las ramas últimas, salta y pía un leve pajarillo, que el sol hace, cual toda la verde cima suspirante, de oro. Entre vuelo y gorjeo, se oye el partirse de las semillas que el pájaro se está almorzando.

/* ...jaloux de sa vive couleur... */

Una cosa enorme y tibia avanza, de pronto, como una proa viva, sobre mi hombro... Es Platero, que, sugestionado, sin duda, por la lira de Orfeo, viene a leer conmigo. Leernos:

/* ...vive couleur, Quand l'aube de ses pleurs au point du jour l'a... */

Pero el pajarillo, que debe digerir aprisa, tapa la palabra con una nota falsa.

Ronsard se debe haber reído en el infierno...

X. LA LUNA

Platero acababa de beberse dos cubos de agua con estrellas en el pozo del corral, y volvía a la cuadra, lento y distraído entre los altos girasoles. Yo le aguardaba en la puerta, echado en el quicio de cal y envuelto en la tibia fragancia de los heliotropos.

Sobre el tejadillo, húmedo de las blanduras de septiembre, dormía el campo lejano, que mandaba un fuerte aliento de pinos. Una gran nube negra, como una gigantesca gallina que hubiese puesto un huevo de oro, puso la luna sobre una colina.

Yo le dije a la luna:

/* ...Ma sola ha questa luna in ciel, che da nessuno cader fu vista mai se non in sogno. */

Platero la miraba fijamente y sacudía, con un duro ruido blando, una oreja. Me miraba absorto, y sacudía la otra...

XI. EL CANARIO VUELA

Un día, el canario verde, no sé cómo ni por qué, voló de su jaula. Era un canario viejo, recuerdo triste de una muerta, al que yo no había dado libertad por miedo de que se muriera de hambre o de frío, o de que se lo comieran los gatos.

Anduvo toda la mañana entre los granados del huerto, en el pino de la puerta, por las lilas. Los niños estuvieron, toda la mañana también, sentados en la galería, absortos en los breves vuelos del pajarillo amarillento. Libre, Platero, holgaba junto a los rosales, jugando con una mariposa.

A la tarde, el canario se vino al tejado de la casa grande, y allí se quedó largo tiempo, latiendo en el suave sol que declinaba. De pronto, y sin saber nadie cómo ni por qué, apareció en la jaula, otra vez alegre.

¡Qué alborozo en el jardín! Los niños saltaban, tocando las palmas, arrebolados y rientes como auroras; Diana, loca, los seguía, ladrándole a su propia y riente campanilla; Platero, contagiado, en un oleaje de carnes de plata, igual que un chivillo, hacía corvetas, giraba sobre sus patas, en un vals tosco, y, poniéndose en las manos, daba coces al aire claro y tibio...

XII. SUSTO

Era la comida de los niños. Soñaba la lámpara su rosada lumbre tibia sobré el mantel de nieve, y los geranios rojos y las pintadas manzanas coloreaban de una áspera alegría aquel sencillo idilio de caras inocentes. Las niñas comían como mujeres; los niños discutían como algunos hombres. Al fondo, dando el pecho a un pequeñuelo, la madre, joven, rubia y bella, los miraba sonriendo. Por la ventana del jardín, la clara noche de estrellas temblaba, dura y fría.

De pronto, Blanca huyó, como un débil rayo, a los brazos de la madre. Hubo un súbito silencio, y luego, en un estrépito de sillas caídas, todos corrieron tras de ella, con un raudo alborotar, mirando, espantados, a la ventana.

¡El tonto de Platero! Puesta en el cristal su cabezota blanca, agigantada por la sombra, los cristales y el miedo, contemplaba, quieto y triste, el dulce comedor encendido.

XIII. LA ESPINA

Entrando en la dehesa, Platero ha comenzado a cojear. Me he echado al suelo...

—Pero, hombre, ¿qué te pasa? Platero ha dejado la mano derecha un poco levantada, mostrando la ranilla, sin fuerza y sin peso, sin tocar casi con el casco la arena ardiente del camino.

Con una solicitud mayor, sin duda, que la del viejo Darbón, su médico, le he doblado la mano y le he mirado la ranilla roja. Una espina larga y verde, de naranjo sano, está clavada en ella como un redondo puñalillo de esmeralda. Estremecido del dolor de Platero, he tirado de la espina; y me lo he llevado al pobre al arroyo de los lirios amarillos, para que el agua corriente le lama, con su larga lengua pura, la heridilla.

Después, hemos seguido hacia la mar blanca, yo delante, él detrás, cojeando todavía y dándome suaves topadas en la espalda...

XIV. JUEGOS DEL ANOCHECER

Cuando, en el crepúsculo del pueblo, Platero y yo entramos, ateridos, por la obscuridad morada de la calleja miserable que da al río seco, los niños pobres juegan a asustarse, fingiéndose mendigos. Uno se echa un saco a la cabeza, otro dice que no ve, otro se hace el cojo...

Después, en ese brusco cambiar de la infancia, como llevan unos zapatos y un vestido, y como sus madres, ellas sabrán cómo, les han dado algo de comer, se creen unos príncipes:

—Mi padre tiene un reloj de plata.

—Y el mío, un caballo.

—Y el mío, una escopeta.

Reloj que levantará a la madrugada, escopeta que no matará el hambre, caballo que llevará a la miseria...

El corro, luego. Entre tanta negrura, una niña, con voz débil, hilo de cristal acuoso en la sombra, canta entonadamente, cual una princesa:

/* Yo soy la viudita del Conde de Oré... */

...¡Sí, sí! ¡Cantad, soñad, niños pobres! Pronto, al amanecer vuestra adolescencia, la primavera os asustará, como un mendigo, enmascarada de invierno.

—Vamos, Platero...

XV. AMISTAD

Nos entendemos bien. Yo lo dejo ir a su antojo, y él me lleva siempre adonde quiero.

Sabe Platero que, al llegar al pino de la Corona, me gusta acercarme a su tronco y acariciárselo, y mirar al cielo al través de su enorme y clara copa; sabe que me deleita la veredilla que va, entre céspedes, a la fuente vieja; que es para mí una fiesta ver el río desde la colina de los pinos, evocadora, de un paraje clásico. Como me adormile, seguro, sobre él, mi despertar se abre siempre a uno de tales amables espectáculos.

Yo trato a Platero cual si fuese un niño. Si el camino se torna fragoso y le peso un poco, me bajo para aliviarlo. Lo beso, lo engaño, lo hago rabiar... Él comprende bien que lo quiero, y no me guarda rencor. Es tan igual a mí, que he llegado a creer que sueña mis propios sueños.

Platero se me ha rendido como una adolescente apasionada. De nada protesta. Sé que soy su felicidad. Hasta huye de los burros y de los hombres...

XVI. LA NOVIA

El claro viento del mar sube por la cuesta roja, llega al prado del cabezo, ríe entre las tiernas florecillas blancas; después, se enreda por los pinetes sin limpiar y mece las encendidas telarañas celestes, rosas, de oro... Toda la tarde es ya viento marino. Y el sol y el viento ¡dan un blando bienestar al corazón!

Platero me lleva, contento, ágil, dispuesto. Se dijera que no le peso. Subimos, como si fuésemos cuesta abajo, a la colina. A lo lejos, una cinta brillante, incolora, vibra, entre Los últimos pinos, en un aspecto de paisaje isleño. En los prados verdes, allá abajo, saltan los asnos trabados, de mata en mata.

Un estremecimiento primaveral vaga por las cañadas. De pronto, Platero, yergue las orejas, dilata las levantadas narices, replegándolas hasta los ojos y dejando ver las grandes habichuelas de sus dientes amarillos. Está respirando largamente, de los cuatro vientos, no sé qué honda esencia que debe transirle el corazón. Sí. Ahí tiene ya, en otra colina, fina y gris sobre el cielo azul, a la amada. Y dobles rebuznos, sonoros y largos, rompen con su trompetería la hora luminosa y caen luego en gemelas cataratas.

He tenido que contrariar los instintos amables de mi pobre Platero. La bella novia del campo lo ve pasar, triste como él, con sus ojazos de azabache cargados de estampas. ¡Inútil pregón misterioso, que ruedas brutalmente por las margaritas!

Y Platero trota indócil, intentando a cada instante volverse, con un reproche en su trotecillo menudo:

—Parece mentira, parece mentira, parece mentira...

XVII. CALOSFRÍO

La luna viene con nosotros, grande, redonda, pura. En los prados soñolientos se ven, vagamente, no sé qué cabras negras, entre las zarzamoras... Alguien se esconde, tácito, a nuestro pasar... Sobre el vallado, un almendro inmenso, níveo de flor y de luna, revuelta la copa con una nube blanca, cobija el camino asaeteado de estrellas de Marzo... Un olor penetrante a naranjas..., humedad y silencio... La cañada de las Brujas...

—¡Platero, qué... frío!

Platero, no sé si con su miedo o con el mío, trota, entra en el arroyo, pisa la luna y la hace pedazos. Es como si un enjambre de claras rosas de cristal se enredara, queriendo retenerlo, a su trote...

Y trota Platero, cuesta arriba, encogida la grupa cual si alguien le fuese a alcanzar, sintiendo ya la tibieza suave del pueblo que se acerca...

XVIII. ELLA Y NOSOTROS

Platero; acaso ella se iba—¿adonde?—en aquel tren negro y soleado que, por la vía alta, cortándose sobre los nubarrones blancos, huía hacia el norte.

Yo estaba abajo, contigo, en el trigal amarillo y ondeante, goteado todo de sangre de amapolas, que ya Julio coronaba de ceniza. Y las nubecillas de vapor celeste—¿te acuerdas?—entristecían un momento el sol y las flores, rodando vanamente hacia la nada...

¡Breve cabeza rubia, velada de negro! Era como el retrato de la ilusión en el marco fugaz de la ventanilla.

Tal vez ella pensara:—¿Quiénes serán ese hombre enlutado y ese burrillo de plata?

¡Quiénes íbamos a ser! Nosotros... ¿verdad, Platero?

XIX. LA COZ

Íbamos al cortijo de Montemayor, al herradero de los novillos. El patio empedrado, sombrío bajo el inmenso y ardiente cielo azul de la tardecita, vibraba sonoro del relinchar de los caballos pujantes, del reir fresco de las mujeres, de los afilados ladridos inquietos de los perros. Platero, en un rincón, se impacientaba.

—Pero, hombre—le dije—, si tú no puedes venir con nosotros; si eres muy chico...

Se ponía tan loco, que le pedí al tonto que se subiera en él y lo llevara con nosotros.

Por el campo claro, ¡qué alegre cabalgar! Estaban las marismas risueñas y ceñidas de oro, con el sol en sus espejos rotos, que doblaban los molinos cerrados. Entre el redondo trote duro de los caballos, Platero alzaba su raudo trotecillo agudo, que necesitaba multiplicar insistentemente para no quedarse solo en el camino. De pronto, sonó como un tiro de pistola. Platero le había rozado la grupa a un fino potro tordo con su boca, y el potro le había respondido con una rápida coz. Nadie hizo caso, pero yo le vi a Platero una mano corrida de sangre. Eché pie a tierra y, con una espina y una crin, le prendí la vena rota. Luego le dije al tonto que se lo llevara a casa. Se volvieron los dos, lentos y tristes, por el arroyo seco que baja del pueblo, volviendo la cabeza al brillante huir de nuestro tropel.

Cuando, de vuelta del cortijo, fuí a ver a Platero, me lo encontré mustio y doloroso.

—¿Ves—le suspiré—que tú no puedes ir a ninguna parte con los hombres?

XX. ASNOGRAFÍA

Leo en un Diccionario: "Asnografía": s. f.: se dice, irónicamente, por descripción del asno.

¡Pobre asno! ¡Tan bueno, tan noble, tan agudo como eres! Irónicamente.,.. ¿Por qué? ¿Ni una descripción seria mereces, tú, cuya descripción cierta sería un cuento de primavera? ¡Si al hombre que es bueno debieran decirle asno! ¡Si al asno que es malo debieran decirle hombre! Irónicamente... De ti, tan intelectual, amigo del viejo y del niño, del arroyo y de la mariposa, del sol y del perro, de la flor y de la luna, paciente y reflexivo, melancólico y amable, Marco Aurelio de los prados...

Platero, que sin duda comprende, me mira fijamente con sus ojazos brillantes, de una blanda dureza, en los que el sol brilla, pequeñito y chispeante en un breve y convexo firmamento negro. ¡Ay! ¡Si su peluda cabezota idílica supiera que yo le hago justicia, que yo soy mejor que esos hombres que escriben Diccionarios, casi tan bueno como él!

Y he escrito al margen del libro; "Asnografía: s. f.: se debe decir, con ironía, ¡claro está!, por descripción del hombre imbécil que escribe Diccionarios."

XXI. EL VERANO

Platero va chorreando sangre, una sangre espesa y morada, de las picaduras, de los tábanos. La chicharra sierra un pino, al que nunca se llega... Al abrir los ojos, después de un sueño instantáneo, el paisaje de arena se me torna blanco, frío en su ardor, espectral..

Están los jarales bajos constelados de sus grandes flores vagas, rosas de humo, de gasa, de papel de seda, con sus cuatro lágrimas de carmín; y una calina que asfixia, enyesa los pinos chatos. Un pájaro nunca visto, amarillo con lunares negros, se eterniza, mudo, en una rama.

Los guardas de los huertos suenan el latón para asustar los rabúos, que vienen, en grandes bandos celestes, por naranjas... Cuando llegamos a la sombra del nogal grande, rajo dos sandías, que abren su escarcha grana y rosa en un largo crujido fresco. Yo me como la mía lentamente, oyendo, a lo lejos, las vísperas del pueblo. Platero se bebe la carne de azúcar de la suya, como si fuese agua.

XXII. BARBÓN

Darbón, el médico de Platero, es grande como el buey pío, rojo como una sandía. Pesa once arrobas. Cuenta, según él, tres duros de edad.

Cuando habla, le faltan notas, cual a los pianos viejos; otras veces, en lugar de palabra, le sale un escape de aire. Y estas pifias llevan un acompañamiento de inclinaciones de cabeza, de manotadas ponderativas, de vacilaciones chochas, de quejumbres de garganta y salivas en el pañuelo, que no hay más que pedir. Un amable concierto para antes de la cena.

No le queda muela ni diente y casi sólo come migajón de pan, que amasa primero en la mano. Hace una bola y ¡a la boca roja! Allí la tiene, revolviéndola, una hora. Luego, otra bola, y otra. Masca con las encías, y la barba le llega a la aguileña nariz.

Digo que es grande como el buey pío. En la puerta de la herrería, tapa la casa. Pero se enternece, igual que un niño, con Platero. Y si ve una flor o un pajarillo, se ríe de pronto, abriendo toda su boca, con una gran risa sostenida, que acaba siempre en llanto. Luego, ya sereno, mira del lado del cementerio viejo:

—Mi niña, mi pobrecita niña...

XXIII. LA ARRULLADORA

La chiquilla del carbonero, guapa y sucia cual una moneda, bruñidos los negros ojos y reventando sangre los labios prietos entre la tizne, está a la puerta de la choza, sentada en una teja, durmiendo al hermanito.

Vibra la hora de Mayo, ardiente y clara como un sol por dentro. En la paz brillante, se oye el hervor de la olla que cuece en el campo, la brama de la dehesa, la alegría del viento del mar en la maraña de los eucaliptos.

Sentida y dulce, la carbonera canta:

/* Mi niño se va a dormir en gracia de la Pastora... */

Pausa. El viento...

/* ...y por dormirse mi niño, se duerme la arrulladora... */

El viento... Platero, que anda, manso, entre los pinos quemados, se llega, poco a poco... Luego se echa en la tierra fosca y, a la larga copla de madre, se adormila, igual que un niño.

XXIV. EL CANTO DEL GRILLO

Platero y yo conocemos bien, de nuestras correrías nocturnas, el canto del grillo.

El primer canto del grillo, en el crepúsculo, es vacilante, bajo y áspero. Muda de tono, aprende de si mismo y, poco a poco, va subiendo, va poniéndose en su sitio, como si fuera buscando la armonía del lugar y de la hora. De pronto, ya las estrellas en el cielo verde y transparente, cobra el canto un dulzor melodioso de cascabel libre.

Las frescas brisas moradas van y vienen; se abren del todo las flores de la noche y vaga por el llano una esencia pura y divina, de confundidos prados azules, celestes y terrestres. Y el canto del grillo se exalta, llena todo el campo, es cual la voz de la sombra. No vacila ya, ni se calla. Como surtiendo de sí propio, cada nota es gemela de la otra, en una hermandad de obscuros cristales.

Pasan, serenas, las horas. No hay guerra en el mundo y duerme bien el labrador, viendo el cielo en el fondo alto de su sueño. Tal vez el amor, entre las enredaderas de una tapia, anda extasiado, los ojos en los ojos. Los habares mandan al pueblo mensajes de fragancia tierna, cual en una libre adolescencia candorosa y sutil. Y los trigos ondean, verdes de luna, suspirando al viento de las dos, de las tres, de las cuatro... El canto del grillo, de tanto sonar, se ha perdido...

¡Aquí está! ¡Oh canto del grillo por la madrugada, cuando, corridos de calosfríos, Platero y yo nos vamos a la cama por las sendas blancas de relente! La luna, se cae, rojiza y soñolienta. Ya el canto está borracho de luna, embriagado de estrellas, romántico, misterioso, profuso. Es cuando unas grandes nubes luctuosas, bordeadas de un malva azul y triste, sacan el día de la mar, lentamente...

XXV. CORPUS

Entrando por la calle de la Fuente, de vuelta del huerto, las Campanas, que ya habíamos oído tres veces desde los arroyos, conmueven, con su pregonera coronación de bronce, el blanco pueblecillo. Su repique voltea y voltea entre el chispeante y estruendoso subir de los cohetes y la chillona metalería de la música.

La calle, recién encalada y ribeteada de almagra, verdea toda, vestida de chopos y juncias. Lucen las ventanas colgaduras de damasco granate, de seda amarilla, de celeste raso, y, en las casas en que hay luto, de lana cándida, con cintas negras. Por las últimas casas, en la vuelta del Porche, aparece, tarda, la Cruz de los espejos, que, entre los destellos del poniente, recoge ya la luz de los cirios rojos. Lentamente, pasa la procesión. La bandera carmín, y San Roque, patrón de los panaderos, cargado de tiernas roscas; la bandera glauca, y San Telmo, patrón de los marineros, con su navío de plata en las manos; la bandera gualda, y San Isidro, patrón de los labradores, con su yuntita de bueyes, y más banderas de colores, y más Santos, y luego, Santa Ana, dando lección a la Virgen, y San José, pardo, y la Inmaculada, azul... Al fin, entre la guardia civil, la Custodia, ornada de espigas granadas y de esmeraldinas uvas agraces su calada platería, despaciosa en su nube celeste de incienso.

En la tarde que cae, se alza, claro, el latín andaluz de los salmos. El sol, ya rosa, quiebra su rayo bajo, que viene por la calle del Río, en la cargazón de oro de las viejas capas pluviales. Arriba, en derredor de la torre escarlata, sobre el ópalo terso de la hora serena de Junio, las palomas tejen sus altas guirnaldas de nieve encendida...

Platero, entonces, rebuzna. Y su mansedumbre se asocia, con la campana, con el cohete, con el latín y con la música, al claro misterio del día, y el rebuzno se le endulza, altivo, y, rastrero, se le diviniza...

XXVI. LA CUADRA

Cuando, al mediodía, voy a ver a Platero, un transparente rayo del sol de las doce enciende un gran lunar de oro en la plata blanda de su lomo. Bajo su barriga, por el obscuro suelo, vagamente verde, el techo viejo llueve claras monedas de fuego.

Diana, que está echada entre las patas de Platero, viene a mí bailando y me pone sus manos en el pecho, anhelando lamerme la boca con su lengua rosa. Subida en lo más alto del pesebre, la cabra me mira curiosa, doblando la fina cabeza de un lado y de otro, con una femenina distinción. Entretanto, Platero, que, antes de entrar yo, me había ya saludado con un levantado rebuzno, quiere romper su cuerda, duro y alegre al mismo tiempo:

Por el tragaluz, que trae el irisado tesoro del cenit, me voy un momento, rayo de sol arriba, al cielo, desde aquel idilio. Luego, subiéndome a una piedra, miro el campo.

El paisaje verde nada en la lumbrarada florida y soñolienta, y en el azul limpio que encuadra el muro astroso, suena, dejada y dulce, una campana.

XXVII. EL PERRO SARNOSO

Venía, a Veces, flaco y anhelante, a la casa del huerto. El pobre andaba siempre huido, acostumbrado a los gritos y a las pedreas. Los mismos perros le enseñaban los colmillos. Y se iba otra vez, en él sol del mediodía, lento y triste, monte abajo.

Aquella tarde, llegó detrás de Diana. Cuando yo salía, el guarda, que en un arranque de mal corazón había sacado la escopeta, disparó contra él. No tuve tiempo de evitarlo. El pobre perro, con el tiro en las entrañas, giró vertiginosamente un momento, en un redondo aullido agudo, y cayó muerto bajo una acacia.

Platero miraba al perro fijamente, erguida la cabeza. Diana, temerosa, andaba escondiéndose de uno en otro. El guarda, arrepentido quizás, daba largas razones no sabía a quién, indignándose sin poder, queriendo acallar su remordimiento. Un velo parecía enlutecer el sol; un velo grande, como el velo pequeñito que nubló el ojo sano del perro asesinado. Abatidos por el viento del mar, los eucaliptos lloraban más reciamente en el hondo silencio aplastante que la siesta tendía por el campo de oro, sobre el perro muerto.

XXVIII. TORMENTA

Miedo. Aliento contenido. Sudor frío. El terrible cielo bajo ahoga el amanecer. (No hay por dónde escapar.) Silencio... El amor se para. Tiembla la culpa. El remordimiento cierra los ojos. Más silencio...

El trueno, sordo, retumbante, interminable, como una enorme carga de piedra que cayera del cenit al pueblo, recorre, largamente, la mañana desierta. (No hay por dónde huir.) Todo lo débil—flores, pájaros—, desaparece de la vida.

Tímido, el espanto mira; por la ventana entreabierta a Dios, que se alumbra trágicamente. Allá en oriente, entre desgarrones de nubes, se ven malvas y rosas tristes, sucios, fríos, que no pueden vencer la negrura.

¡Angelus! Un Angelus duro y abandonado, solloza entre el tronido. ¿El último Angelus del mundo? Y se quiere que la campana acabe pronto, o que suene más, mucho más, que ahogue la tormenta. Y se va de un lado a otro, y se implora, y no se sabe lo que se quiere...

(No hay por dónde escapar.) Los corazones están yertos. Los niños lloran...

—¿Qué será de Platero, tan solo allá en la indefensa cuadra del corral?

XXIX. PASAN LOS PATOS

He ido a darle agua a Platero. En la noche serena, toda de nubes blancas y de estrellas, se oye, allá arriba, desde el silencio del corral, un incesante pasar de claros silbidos.

Son los patos. Van tierra adentro, huyendo de la tempestad marina. De vez en cuando, como si nosotros hubiéramos ascendido o como si ellos hubiesen bajado, se escuchan los ruidos más leves de sus alas, de sus picos...

Horas y horas, los silbidos seguirán pasando, en un huir interminable.

Platero, de vez en cuando, deja de beber y levanta, como yo, la cabeza a las estrellas, con una blanda nostalgia infinita...

XXX. SIESTA

Qué triste belleza, amarilla y descolorida, la del sol de la tarde, cuando me despierto bajo la higuera!

Una brisa seca, embalsamada de derretida jara, me acaricia el sudoroso despertar. Las grandes hojas, levemente movidas, del blando árbol viejo, me enlutan o me deslumbran. Parece que me mecieran suavemente en una cuna que fuese del sol a la sombra, de la sombra al sol.

Lejos, en el pueblo desierto, las campanas de las tres sueñan las vísperas, tras el oleaje de cristal del aire. Oyéndolas, Platero, que me ha robado una gran sandía de dulce escarcha grana, de pie, inmóvil, me mira con sus enormes ojos vacilantes.

Frente a sus ojos cansados, mis ojos se me cansan otra vez... Torna la brisa, cual una mariposa que quisiera volar y a la que, de pronto, se le doblaran las alas... las alas... mis párpados flojos, que, de pronto, se cerraran...

XXXI. LA TÍSICA

Estaba derecha en una triste silla, blanca la cara y mate, cual un nardo ajado, enmedio de la encalada y fría alcoba. Le había mandado el médico salir al campo, a que le diera el sol de Marzo; pero la pobre no podía.

—Cuando llego al p u e n t e—me dijo—, ¡ya ve usted, señorito, ahí al lado que está!, me ahogo...

La voz pueril, delgada y rota, se le caía, cansada, como se cae, a veces, la brisa en el estío.

Yo le ofrecí a Platero para que diese un paseíto. Subida en él, ¡qué risa la de su aguda cara de muerta, toda ojos negros y dientes blancos!

...Las mujeres se asomaban a las puertas a vernos pasar. Iba Platero despacio, como sabiendo que llevaba encima un frágil lirio de cristal. La niña, con su hábito cándido, transfigurada por la fiebre y la alegría, parecía un ángel que entraba en el pueblo, camino del cielo del sur.

XXXII. PASEO

Por los hondos caminos del estío, colgados de tiernas madreselvas, ¡cuan dulcemente vamos! Yo leo, o canto, o digo versos al cielo. Platero mordisquea la hierba escasa de los vallados en sombra, la flor empolvada de las malvas, las vinagreras amarillas. Está parado más tiempo que andando. Yo lo dejo...

El cielo azul, azul, azul, asaeteado de mis ojos en arrobamiento, se levanta, sobre los almendros cargados, a sus últimas glorias. Todo el campo, silencioso y ardiente, brilla. En el río, una velita blanca se eterniza, sin viento. Hacia los montes, la compacta humareda de un incendio alza sus redondas nubes negras.

Pero nuestro caminar es bien corto. Es como un día suave e indefenso, enmedio de la vida múltiple. ¡Ni la apoteosis del cielo, ni el ultramar a que va el río, ni siquiera la tragedia de las llamas!

Cuando, entre un olor a naranjas, se oye el hierro alegre y fresco de la noria, Platero rebuzna y retoza alegremente. ¡Qué sencillo placer diario! Ya en la alberca, yo lleno mi vaso y bebo aquella nieve líquida. Platero sume en el agua umbría su boca, y bebe, aquí y allá, en lo más limpio, avaramente...

XXXIII. CARNAVAL

Qué guapo está hoy Platero! Es lunes de Carnaval, y los niños, que se han vestido de máscara, le han puesto el aparejo moruno, todo bordado en rojo, azul, blanco y amarillo, de cargados arabescos.

Agua, sol y frío. Los redondos papelillos de colores van rodando paralelamente por la acera, al viento agudo de la tarde, y las máscaras, ateridas, hacen bolsillos de cualquier cosa para las manos azules.

Cuando hemos llegado a la plaza, unas mujeres vestidas de locas, con largas camisas blancas y guirnaldas de hojas verdes en los negros y sueltos cabellos, han cogido a Platero en medio de su corro bullanguero, y han girado alegremente en torno de él.

Platero, indeciso, yergue las orejas, alza la cabeza, y, como un alacrán cercado por el fuego, intenta, nervioso, huir por doquiera. Pero, como es tan pequeño, las locas no le temen y siguen girando, cantando y riendo a su alrededor. Los chiquillos, viéndolo cautivo, rebuznan para que él rebuzne. Toda la plaza es ya un concierto altivo de metal amarillo, de rebuznos, de risas, de coplas, de panderetas y de almireces...

Por fin, Platero, decidido, igual que un hombre, rompe el corro y se viene a mí trotando y llorando, caído el lujoso aparejo. Como yo, no quiere nada con el Carnaval... No servimos para estas cosas...

XXXIV. EL POZO

El pozo! Platero, ¡qué palabra tan honda, tan verdinegra, tan fresca, tan sonora! Parece que es la palabra la que taladra, girando, la tierra obscura, hasta llegar al agua.

Mira; la higuera adorna y desbarata el brocal. Dentro, al alcance de la mano, ha abierto, entre los ladrillos con verdín, una flor azul de olor penetrante. Una golondrina tiene, más abajo, el nido. Luego, tras un pórtico de sombra fría, hay un palacio de esmeralda, y un lago, que, al arrojarle una piedra a su quietud, se enfada y gruñe. Y el cielo, al fin.

(La noche entra, y la luna se inflama allá en el fondo, adornada de volubles estrellas. ¡Silencio! Por los caminos se ha ido la vida a lo lejos. Por el pozo se escapa el alma a lo hondo. Se ve por él como el otro lado del crepúsculo. Y parece que va a salir de su boca un gigante, dueño de todos los secretos. ¡Oh laberinto quieto y mágico, parque umbrío y fragante, magnético salón encantado!)

—Oye, Platero, si algún día me echo a este pozo, no será por matarme, créelo, sino por coger más pronto las estrellas.

Platero rebuzna, sediento y anhelante. Del pozo sale, asustada, revuelta y silenciosa, una golondrina.

XXXV. NOCTURNO

Del pueblo en fiesta, rojamente iluminado hacia el cielo, vienen agrios valses nostálgicos en el viento suave. La torre se ve, lívida, muda y dura, en un errante limbo violeta, azulado, pajizo... Y allá, tras las bodegas obscuras del arrabal, la luna caída, amarilla y soñolienta, se pone, sobre el río.

El campo está solo con sus árboles y con la sombra de sus árboles. Hay un canto roto de grillo, una conversación sonámbula de aguas ocultas, una blandura húmeda, como si se deshiciesen las estrellas... Platero, desde la tibieza de su cuadra, rebuzna tristemente.

La cabra andará despierta, y su campanilla insiste agitada, dulce luego. Al fin, se calla... A lo lejos, hacia Montemayor, rebuzna otro asno... Otro, luego, por el Vallejuelo... Ladra un perro...

Es la noche tan clara, que las flores del jardín se ven de su color, como en el día. Por la última casa de la calle de la Fuente, bajo una roja y vacilante farola, tuerce la esquina un hombre solitario... ¿Yo? No, yo, en la fragante penumbra, celeste, móvil y dorada, que hacen la luna, las lilas, la brisa y la sombra, escucho mi hondo corazón sin par...

La esfera gira, blandamente...

XXXVI. EL NIÑO TONTO

Siempre que volvíamos por la calle de San José, estaba el niño tonto a la puerta de su casa, sentado en su sillita, mirando el pasar de los otros. Era uno de esos pobres niños a quienes no llega nunca el don de la palabra ni el regalo de la gracia; niño alegre él y triste de ver; todo para su madre, nada para los demás.

Un día, cuando pasó por la calle blanca aquel mal viento negro, no estaba el niño en su puerta. Cantaba un pájaro en el solitario umbral, y yo me acordé de Curros, padre más que poeta, que, cuando se quedó sin su niño, le preguntó por él a la mariposa gallega:

/* Volvoreta d' aliñas douradas... */

Ahora que viene la primavera, pienso en el niño tonto, que desde la calle de San José se fué al cielo. Estará sentado en su sillita, al lado de las rosas, viendo con sus ojos, abiertos otra vez, el dorado pasar de los gloriosos.

XXXVII. DOMINGO

La pregonera vocinglería de la esquila de vuelta, cercana ya, ya distante, resuena en el cielo de la mañana de fiesta como si todo el azul fuera de cristal. Y el campo, un poco enfermo ya, parece que se dora de las notas caídas del alegre revuelo florido.

Todos, hasta el guarda, se han ido al pueblo para ver la procesión. Nos hemos quedado solos Platero y yo. ¡Qué paz! ¡Qué pureza! ¡Qué bienestar! Dejo a Platero en el prado alto, y yo me echo, bajo un pino, lleno de pájaros que no se van, a leer. Omar Khayyam...

En el silencio que queda entre los repiques, el hervidero interno de la mañana de Septiembre cobra presencia y sonido. Las avispas orinegras vuelan en torno de la parra cargada de sanos racimos moscateles, y las mariposas, que andan confundidas con las flores, parece que se ríen al revolar. Es la soledad como un gran pensamiento de luz.

De vez en cuando, Platero deja de comer, y me mira—Yo, de vez en cuando, dejo de leer, y miro a Platero...

XXXVIII. LA CARRETILLA

En el arroyo grande, que la lluvia había dilatado hasta la viña, nos encontramos, atascada, una vieja carretilla, toda perdida bajo su carga de hierba y de naranjas. Una niña, rota y sucia, lloraba sobre una rueda, queriendo ayudar con el empuje de su pecho en flor al borriquillo, más pequeño ¡ay! y más flaco que Platero. Y el borriquillo se destrozaba contra el viento, intentando, inútilmente, arrancar del fango la carreta, al grito sollozante de la chiquilla. Era vano su esfuerzo, como el de los niños valientes, como el vuelo de esas brisas cansadas del verano que se caen, en un desmayo, entre las flores.

Acaricié a Platero y, como pude, lo enganché a la carretilla, delante del borrico miserable. Le obligué, entonces, con un cariñoso imperio, y Platero, de un tirón, sacó carretilla y rucio del atolladero, y les subió la cuesta.

¡Qué sonreir el de la chiquilla! Fué como si el sol de la tarde, que se rompía, al ponerse entre las nubes de agua, en amarillos cristales, le encendiese una aurora tras sus tiznadas lágrimas.

Con su llorosa alegría me ofreció dos escogidas naranjas. Las tomé, agradecido, y le di una al borriquillo débil; como dulce consuelo; otra a Platero, como premio áureo.

XXXIX. RETORNO

Veníamos los dos, cargados, de los montes: Platero, de almoraduj; yo, de lirios amarillos.

Caía la tarde de Abril. Todo lo que en el poniente había sido cristal de oro, era luego cristal de plata, una alegoría, lisa y luminosa, de azucenas de cristal. Después el vasto cielo fué cual un zafiro transparente, trocado en esmeralda. Yo volvía triste.

Cerca ya, la torre del pueblo, coronada de refulgentes azulejos, cobraba, en el levantamiento de la hora pura, un aspecto monumental. Era, de cerca, como una Giralda vista de lejos, y mi nostalgia de ciudades, aguda con la primavera, encontraba en ella un consuelo melancólico.

Retorno... ¿adonde?, ¿de qué?, ¿para qué?... Pero los lirios que venían conmigo olían más en la frescura tibia de la noche que se entraba; olían con un olor más penetrante y, al mismo tiempo, más vago, que salía de la flor sin verse la flor, que embriagaba el cuerpo y el alma desde la sombra solitaria.

—¡Alma mía, lirio en la sombra!—dije. Y pensé, de pronto, en Platero, que, aunque iba debajo de mí, se me había olvidado.

XL. EL PASTOR

En la colina, que la hora morada va tornando obscura y medrosa, el pastorcillo, negro contra el verde ocaso de cristal, silba en su pito, bajo el temblor de Venus. Enredadas en las flores que huelen más y ya no se ven, cuyo aroma las exalta hasta darles forma en la sombra en que están perdidas; tintinean, paradas, las esquilas claras y dulces del rebaño, disperso un momento, antes de entrar al pueblo, en el paraje conocido.

—Zeñorito, zi eze burro juera mío...

El chiquillo, más moreno y más idílico en la hora dudosa, recogiendo en los ojos rápidos cualquier brillantez del instante, parece uno de aquellos rapaces que pintó Bartolomé Esteban Murillo.

Yo le daría el burro... Pero, ¿qué iba yo a hacer sin ti, Platerillo?

La luna, que sube, redonda, sobre la ermita de Montemayor, se ha ido derramando suavemente por el prado, donde aún yerran vagas claridades del día; y el suelo florido parece ahora de ensueño, no sé qué encaje primitivo y bello; y las rocas son más grandes y más inminentes y más tristes; y llora más el agua del regato escondido...

Y el pastorcillo grita, codicioso, ya lejos:

—¡Je! Zi eze burro juera mío...

XLI. CONVALECENCIA

Desde la débil iluminación amarilla de mi cuarto de convaleciente, blando de alfombras y tapices, oigo pasar por la calle nocturna, como en un sueño con relente de estrellas, ligeros burros que retornan del campo, niños que juegan y gritan.

Se adivinan cabezotas obscuras de asnos, y cabecitas finas de niños, que, entre los rebuznos, cantan, con cristal y plata, coplas de Navidad. El pueblo se siente envuelto en una humareda de castañas tostadas, en un vaho de establos, en un humo de hogares en paz...

Y mi alma se derrama, purificadera, como si un raudal de aguas celestes le surtiera de la peña en sombra del corazón. ¡Anochecer de redenciones! ¡Hora íntima, fría y tibia a un tiempo, llena de claridades infinitas!

Las campanas, allá arriba, allá fuera, repican entre las estrellas. Contagiado, Platero rebuzna en su cuadra, que parece que está muy lejos... Yo lloro, débil, conmovido y solo, igual que Fausto...

XLII. LA NIÑA CHICA

La niña chica era la gloria de Platero. En cuanto la veía venir hacia él, entre las lilas, con su vestídillo blanco y su sombrero de arroz, llamándolo, mimosa:—Platero, Platerillo!—, el asnucho quería partir la cuerda, y saltaba, igual que un niño, y rebuznaba loco.

Ella, en una confianza ciega, pasaba una vez y otra bajo él, y le pegaba pataditas, y le dejaba la mano, nardo cándido, en aquella bocaza rosa, almenada de grandes dientes amarillos; o, cogiéndole las orejas, que él ponía a su alcance, lo llamaba con todas las variaciones mimosas de su nombre: ¡Platero! ¡Platerón! ¡Platerillo! ¡Platerete!

En los largos días en que la niña navegó en su cuna alba, río abajo, hacia la muerte, nadie se acordaba de Platero. Ella, en su delirio, lo llamaba, triste: ¡Platerillo...! Desde la casa obscura y llena de suspiros, se oía, a veces, la lejana llamada lastimera del amigo. ¡Oh, estío melancólico!

¡Qué lujo puso Dios en ti, tarde del entierro! Septiembre, rosa y oro, declinaba. Desde el cementerio ¡cómo resonaba la campana de vuelta en el ocaso abierto, camino de la gloria!... Volví por las tapias, solo y mustio, entré en la casa por la puerta del corral, y, huyendo de los hombres, me fuí a la cuadra y me senté a llorar con Platero.

XLIII. EL OTOÑO

Ya el sol, Platero, empieza a sentir pereza de salir de sus sábanas, y los labradores madrugan más que él. Es verdad que está desnudo y que hace fresco.

¡Cómo sopla el Norte! Mira, por el suelo, las ramitas caídas; es el viento tan agudo, tan derecho, que están todas paralelas, apuntadas al Sur.

El arado va, como una tosca arma de guerra, a la labor alegre de la paz, Platero; y en la ancha senda húmeda, los árboles amarillos, seguros de verdecer, alumbran, a un lado y otro, vivamente, como suaves hogueras de oro claro, nuestro rápido caminar.

XLIV. SARITO

Para la vendimia, estando yo una tarde roja en la viña del arroyo, las mujeres me dijeron que un negrito preguntaba por mí.

Iba yo hacia la era, cuando él venía ya vereda abajo:

—¡Sarito!

Era Sarito, el criado de Rosalina, mi novia portorriqueña. Se había escapado de Sevilla para torear por los pueblos, y venía de Niebla, andando, el capote, dos veces grana, al hombro, con hambre y sin dinero.

Los vendimiadores lo miraban de reojo, en un mal disimulado desprecio; las mujeres, más por los hombres que por ellas, lo evitaban. Antes, al pasar por el lagar, se había peleado ya con un muchacho que le había partido una oreja de un mordisco.

Yo le sonreía y le hablaba afable. Sarito, no atreviéndose a acariciarme a mí mismo, acariciaba a Platero, que andaba por allí comiendo uva, y me miraba, en tanto, noblemente...

XLV. TARDE DE OCTUBRE

Han pasado las vacaciones, y, con las primeras hojas gualdas, los niños han vuelto al colegio. Soledad. El sol de la casa parece vacío. En la ilusión suenan gritos lejanos y remotas risas...

Sobre los rosales, aún con flor, cae la tarde, lentamente. Las lumbres del ocaso prenden las últimas rosas, y el jardín, alzando como una llama de fragancia hacia el incendio del Poniente, huele todo a rosas quemadas. Silencio.

Platero, aburrido como yo, no sabe qué hacer. Poco a poco se viene a mí, duda un poco, y, al fin, confiado, se entra conmigo por la casa...

XLVI. EL LORO

Estábamos jugando con Platero y con el loro, en el huerto de mi amigo, el médico francés, cuando una mujer joven, desordenada y ansiosa, llegó, cuesta abajo, hasta nosotros. Antes de llegar, avanzando el negro mirar angustiado hasta mí, me había suplicado:

—Señorito: ¿está ahí ese médico?

Tras ella venían ya unos chiquillos astrosos, que, a cada instante, jadeando, miraban camino arriba; al fin, varios hombres que traían a otro, lívido y decaído. Era un cazador furtivo de esos que cazan venados en el coto de Doñana. La escopeta, una absurda escopeta vieja amarrada con tomiza, se le había reventado, y el cazador traía el tiro en un brazo.

Mi amigo se llegó, cariñoso, al herido, le levantó unos míseros trapos que le habían puesto, le lavó la sangre y le fué tocando huesos y músculos. De vez en cuando me miraba y me decía:

—Ce n'est rien...

La tarde caía. Llegaba de Huelva un olor a marisma, a brea, a pescado... Los naranjos redondeaban, sobre el poniente rosa, sus terciopelos de esmeralda. En una lila, lila y verde, el loro, verde y rojo, iba y venía, curioseándonos con sus ojitos redondos.

Al pobre cazador se le llenaban de sol las lágrimas saltadas; a veces, dejaba oir un ahogado grito. Y el loro:

—Ce n'est rien...

Mi amigo ponía al herido algodones y vendas...

El pobre hombre:

-¡Ay!

Y el loro, entre las lilas:

—Ce n'est rien... Ce n'est rien.

XLVII. ANOCHECER

En el recogimiento pacífico y rendido de los crepúsculos del pueblo, ¡qué poesía cobra la adivinación de lo lejano, el confuso recuerdo de lo apenas conocido! Es un encanto contagioso que retiene todo el pueblo como enclavado en la cruz de un triste y largo pensamiento.

Hay un olor al nutrido grano limpio que, bajo las frescas estrellas, amontona en las eras sus vagas colinas amarillentas. Los trabajadores canturrean por lo bajo, en un soñoliento cansancio. Sentadas en los zaguanes, las viudas piensan en los muertos, que duermen tan cerca, detrás de los corrales. Los niños corren, de una sombra a otra, como de un árbol a otro los pájaros...

Acaso, entre la luz umbrosa que perdura en las fachadas de cal de las casas humildes, pasan vagas siluetas terrosas, calladas, dolientes—un mendigo nuevo, un portugués que va hacia las rozas, un ladrón acaso—, que contrastan, en su obscura apariencia medrosa, con la mansedumbre que el crepúsculo malva, lento y místico, pone en las cosas conocidas... Los niños se alejan, y en el misterio de las puertas sin luz, se hablan de unos hombres que "sacan el unto para curar a la hija del rey, que está hética..."

XLVIII. EL ROCÍO

Platero—le dije a mi burrillo—; vamos a esperar las Carretas. Traen el rumor del lejano bosque de Doñana, el misterio del pinar de las Animas, la frescura de las Madres y de los dos Frenos, el olor de la Rocina...

Me lo llevé, guapo y lujoso, a que piropeara a las muchachas, por la calle de la Fuente, en cuyos aleros de cal se moría, en una alta cinta rosa, el vacilante sol de la tarde. Luego nos pusimos en el vallado de los Hornos, desde donde se ve todo el camino de los Llanos.

Venían ya, cuesta arriba, las Carretas. La suave llovizna de todos los Rocíos caía sobre las viñas verdes, de una pasajera nube malva. Pero la gente no levantaba siquiera los ojos al agua.

Pasaron, primero, en burros, muías y caballos ataviados a la moruna, las alegres parejas de novios, ellos alegres, valientes ellas. El rico y vivo tropel iba, volvía, se alcanzaba incesantemente en una locura sin sentido. Seguía luego el carro de los borrachos, estrepitoso, agrio y trastornado; detrás, las carretas, como lechos, colgadas de blanco, con las muchachas, morenas y floridas, sentadas bajo el dosel, repicando panderetas y chillando sevillanas. Más caballos, más burros... Y el mayordomo—¡Viva la Virgen del Rocío! Vivaaaaa...!—cano, seco y rojo, con el sombrero ancho a la espalda y la vara de oro descansada en el estribo. Al fin, mansamente tirado por dos grandes bueyes píos, que parecían obispos con sus frontales de colorines y espejos, el Sin Pecado, malva y de plata en su carro blanco, todo en flor, como un cargado jardín mustio.

Se oía ya la música, ahogada entre el campaneo, los cohetes, el duro herir de los cascos herrados en las piedras...

Platero, entonces, dobló sus manos, y, como una mujer, se arrodilló, blando, humilde y consentido.

XLIX. LOS GORRIONES

La mañana de Santiago está nublada de blanco y gris, como guardada en algodón. Todos se han ido a misa. Nos hemos quedado en el jardín los gorriones, Platero y yo.

¡Los gorriones! Bajo las redondas nubes, que, a veces, llueven unas gotas finas, ¡cómo entran y salen en la enredadera, cómo chillan, cómo se cogen de los picos! Este cae sobre una rama, se va y la deja temblando; el otro bebe en un charquito del brocal del pozo, que tiene en sí un pedazo de cielo; aquél ha saltado al tejadillo lleno de flores casi secas, que el día pardo aviva.

¡Benditos pájaros, sin fiesta fija! Con la libre monotonía de lo nativo, de lo verdadero, nada, a no ser una dicha vaga, les dicen a ellos las campanas. Contentos, sin fatales obligaciones, sin esos olimpos ni esos avernos que extasían o que amedrentan a los pobres hombres esclavos, sin más moral que la suya, son mis hermanos, mis dulces hermanos.

Viajan sin dinero y sin maletas; mudan de casa cuando se les antoja; presumen un arroyo, presienten una fronda, y sólo tienen que abrir sus alas para conseguir la felicidad; no saben de lunes ni de sábados; se bañan en todas partes, a cada momento; aman el amor sin nombre, la amada universal.

Y cuando las gentes, ¡las pobres gentes!, se van a misa, los domingos, ellos, en un alegre ejemplo, se vienen de pronto, con su algarabía fresca y jovial, al jardín de las casas cerradas, en las que algún poeta, que ya conocen bien, y algún burrillo tierno, los contemplan fraternales.

L. IDILIO DE NOVIEMBRE

Cuando, anochecido, vuelve Platero del campo, con su blanda carga de ramas de pino para el horno, casi desaparece bajo la amplia verdura rendida. Su paso es menudo, fino, juguetón... Parece que no anda. En punta las orejas, se diría un caracol debajo de su casa.

Las ramas verdes, ramas que, erguidas, tuvieron en ellas el sol, los chamarices, el viento, la luna, los cuervos—¡qué horror! ¡ahí han estado, Platero!—, se caen, pobres, hasta el polvo blanco de las sendas secas del crepúsculo.

Una fría dulzura malva lo nimba todo. Y en el campo, que va ya a Diciembre, la tierna humildad del burro, cargado empieza a parecer divina...

LI. EL CANARIO SE MUERE

Mira, Platero; el canario de los niños ha amanecido hoy muerto en su jaula de plata. Es verdad que el pobre estaba ya muy viejo... El invierno, tú te acuerdas bien, lo pasó silencioso, con la cabeza, escondida en el plumón. Y al entrar esta primavera, cuando el sol hacía jardín la estancia abierta y abrían las mejores rosas del patio, él quiso también engalanar la vida nueva, y cantó; pero su voz era quebradiza y asmática, como la voz de una flauta cascada.

El mayor de los niños, que lo cuidaba, viéndolo yerto en el fondo de la jaula, se ha apresurado, lloroso, a decir:

—¡Pues no le ha faltado nada; ni comida, ni agua!

No. No le ha faltado nada, Platero. Se ha muerto porque sí—diría Campoamor, otro canario viejo...

Platero, ¿habrá un paraíso de los pájaros? ¿Habrá un vergel verde sobre el cielo azul, todo en flor de rosales áureos, con almas de pájaros blancos, rosas, celestes, amarillos?

Oye; a la noche, los niños, tú y yo bajaremos el pájaro muerto al jardín. La luna está ahora llena, y a su pálida plata, el pobre cantor, en la mano cándida de Blanca, parecerá el pétalo mustio de un lirio amarillento. Y lo enterraremos debajo del rosal grande.

Esta misma primavera, Platero, hemos de ver al pájaro salir del corazón de una rosa blanca. El aire fragante se pondrá canoro, y habrá por el sol de Abril un errar encantado de alas invisibles y un reguero secreto de trinos claros de oro puro.

LII. LOS FUEGOS

Para Septiembre, en las noches de velada, nos poníamos en el cabezo que hay detrás de la casa del huerto, a sentir el pueblo en fiesta desde aquella paz fragante que emanaban los nardos de la alberca.

Ya tarde, ardían los fuegos. Primero eran sordos estampidos enanos; luego, cohetes sin cola, que se abrían arriba, en un suspiro, cual un ojo estrellado que viese, un instante, rojo, morado, azul, el campo; y otros cuyo esplendor caía como una doncellez desnuda que se doblara de espaldas, como un sauce de sangre que gotease flores de luz. ¡Oh, qué pavos reales encendidos, qué macizos aéreos de claras rosas, qué faisanes de fuego por jardines de estrellas!

Platero, cada vez que sonaba un estampido, se estremecía, azul, morado, rojo, en el súbito iluminarse del espacio, y en la claridad vacilante yo veía sus grandes ojos negros que me miraban asustados.

Cuando, como remate, entre el lejano vocerío del pueblo, subía al cielo la áurea corona giradora del castillo, Platero huía entre las cepas, como alma que lleva el diablo, rebuznando enloquecido, hacia los tranquilos pinos en sombra.

LIII. EL RACIMO OLVIDADO

Después de las largas lluvias de Octubre, en el oro celeste del día abierto, nos fuimos todos a las viñas. Platero llevaba la merienda y los sombreros de los niños en un cobujón del seroncillo, y en el otro, de contrapeso, tierna, blanca y rosa, como una flor de albérchigo, a Blanca..

¡Qué encanto el del campo renovado! Iban los arroyos rebosantes, estaban blandamente aradas las tierras, y en los chopos marginales, festoneados todavía de amarillo, se veían ya los pájaros, negros.

De pronto, los niños, uno tras otro, corrieron, gritando:

—¡Un racimo! ¡Un racimo!

En una cepa vieja, cuyos largos sarmientos enredados mostraban aún algunas renegridas y rojizas hojas secas, encendía el picante sol un claro y sano racimo de ámbar. ¡Todos lo querían! Victoria, que lo cogió, lo defendía a su espalda. Entonces yo se lo pedí, y ella, con esa dulce obediencia voluntaria que presta al hombre la niña que va para mujer, me lo cedió de buen grado.

Tenía el racimo cinco grandes uvas. Le di una a Victoria, una a Blanca, una a Lola, una a Pepe, y la última, entre las risas y las palmas de todos, a Platero, que la cogió, brusco, con sus dientes enormes.

LIV. NOCHE PURA

Las almenadas azoteas blancas se cortan secamente sobre el alegre cielo azul, gélido y estrellado. El Norte silencioso acaricia, vivo, con su pura agudeza.

Todos creen que tienen frío y se esconden en las casas, y las cierran. Nosotros, Platero, vamos a ir despacio, tú con tu lana y con mi manta, yo con mi alma, por el limpio pueblo solitario.

¡Qué fuerza de adentro me eleva, cual si fuese yo una torre de piedra tosca con remate de plata! ¡Mira cuánta estrella! De tantas como son, marean. Se diría que el cielo le está rezando a la tierra un encendido rosario de amor ideal.

¡Platero, Platero! Diera yo toda mi vida y anhelara que tú quisieras dar la tuya, por la pureza de esta alta noche de Enero, sola, clara y dura!

LV. EL ALBA

En las lentas madrugadas de invierno, cuando los gallos alertas ven las primeras rosas del alba y las saludan, galantes, Platero, harto de dormir, rebuzna largamente. ¡Cuan dulce su lejano despertar, en la luz celeste que entra por las rendijas de la alcoba! Yo, deseoso también del día, pienso en el sol desde mi lecho mullido.

Y pienso en lo que habría sido del pobre Platero si en vez de caer en mis manos de poeta hubiese caído en las de uno de esos carboneros que van, todavía de noche, por la dura escarcha de los caminos solitarios, a robar los pinos de los montes, o en las de uno de esos gitanos astrosos que pintan los burros y les dan arsénico y les ponen alfileres en las orejas para qué no se les caigan.

Platero rebuzna de nuevo. ¿Sabrá que pienso en él? ¿Qué me importa? En la ternura del amanecer, su recuerdo me es grato como el alba. Y, gracias a Dios, él tiene una cuadra tibia y blanda como una cuna, amable como mi pensamiento.

LVI. NAVIDAD

La candela en el campo!... Es tarde de Nochebuena, y un sol opaco y débil clarea apenas en el cielo crudo, sin nubes, todo gris en vez de todo azul. De pronto, es un estridente crujido de ramas verdes que empiezan a arder; luego, el humo apretado, blanco como armiño, y la llama, al fin, que limpia el humo y puebla el aire de lenguas momentáneas.

¡Oh, la llama en el viento! Espíritus rosados, amarillos, malvas, azules, se pierden no sé donde, subiendo a un secreto cielo bajo; ¡y dejan un olor de ascua en el frió! ¡Campo, tibio ahora, de Diciembre! ¡Invierno con cariño! ¡Nochebuena de los felices!

Las jaras vecinas se derriten. El paisaje, a través del aire caliente, tiembla y se purifica como si fuese de cristal errante. Y los niños del casero, que no tienen Nacimiento, se vienen alrededor de la candela, pobres y tristes, a calentarse las manos arrecidas, y echan en las brasas bellotas y castañas, que saltan, en un tiro.

Y se alegran luego, y saltan sobre el fuego, que ya la noche va enrojeciendo, y cantan:

/* ...Camina,: María, camina, José... */

Yo les traigo a Platero, para que juegue con ellos.

LVII. EL INVIERNO

Dios está en su palacio de cristal. Quiero decir que llueve, Platero. Llueve. Y las últimas flores que el otoño dejó obstinadamente prendidas a sus ramas exangües, se cargan de diamantes. En cada diamante, un cielo, un palacio de cristal, un Dios. Mira, esta rosa; tiene dentro otra rosa de agua; y al sacudirla, ¿ves?, se le cae la nueva flor brillante, como su alma, y se queda mustia y triste, igual que la mía.

El agua debe ser tan alegre como el sol. Mira, si no, cuál corren felices, los niños, bajo ella, recios y colorados, con las piernas al aire. Ve cómo los gorriones se entran todos, en bullanguero bando súbito, en la hiedra, en la escuela, Platero, como dice Darbón, tu médico.

Llueve. Hoy no vamos al campo. Es día de contemplaciones. Mira cómo corren las canales del tejado. Mira cómo se limpian las hojas verdes, cómo torna a navegar por la cuneta el barquillo de los niños, parado ayer entre la hierba. Mira ahora, en este sol instantáneo y débil, cuan bello el arco iris que sale de la iglesia y muere, en una vaga irisación, a nuestro lado.

LVIII. IDILIO DE ABRIL

Los niños han ido con Platero al arroyo de los chopos, y ahora lo traen trotando, entre juegos y risas, todo cargado de flores amarillas. Allá abajo les ha llovido—aquella nube fugaz que veló el campo verde con sus hilos de oro y plata—. Y sobre la empapada lana del asnucho las mojadas campanillas gotean todavía.

¡Idilio fresco, alegre, sentimental! ¡Hasta el rebuzno de Platero se hace tierno bajo la dulce carga llovida! De cuando en cuando, vuelve la cabeza y arranca las flores a que su boca alcanza. Las campanillas, níveas y gualdas, le cuelgan, un momento, entre el blanco babear verdoso y luego se le van a la barrigota cinchada. ¡Quién, como tú, Platero, pudiera comer flores,... y que no le hicieran daño!

¡Tarde equívoca de Abril!... Los ojos brillantes y vivos de Platero copian todo el paisaje de sol y de lluvia. En ocaso, sobre el campo de San Juan, se ve llover, deshilachada, otra nube rosa...

LIX. LIBERTAD

Llamó mi atención, perdida por las flores de la vereda, un encendido pajarillo que, sobre el húmedo prado verde, abría sin cesar su preso vuelo policromo. Nos acercamos despacio, yo delante, Platero detrás. Había por allí un bebedero sombrío, y unos muchachos traidores le tenían puesta una red a los pájaros. El triste reclamillo se levantaba hasta su pena, llamando, sin querer, a sus hermanos del cielo.

La mañana era clara, pura, traspasada de azul. Caía del pinar vecino un leve concierto de trinos exaltados, que venía y se alejaba, sin irse, en el manso y áureo viento playero que ondulaba las copas. ¡Pobre concierto inocente, tan cerca del mal corazón!

Monté en Platero, y, obligándolo con las piernas, subimos, en un agudo trote, al pinar. En llegando bajo la umbría cúpula frondosa, batí palmas, canté, grité. Platero, contagiado, rebuznaba una vez y otra, rudamente. Y los ecos respondían, secos y sonoros, como en el fondo de un gran pozo. Los pájaros se fueron a otro pinar, cantando.

Platero, entre las lejanas maldiciones de los chiquillos violentos, rozaba su cabezota peluda, contra mi corazón, dándome las gracias hasta lastimarme el pecho.

LX. LA MUERTE

Encontré a Platero echado en su cama de paja, blandos los ojos y tristes. Fuí a él, lo acaricié, hablándole, y quise que se levantara...

El pobre se removió todo bruscamente, y dejó una mano arrodillada... No podía... Entonces le tendí su mano en el suelo, lo acaricié de nuevo con ternura, y mandé venir a su médico. El viejo Barbón, así que lo hubo visto, sumió la enorme boca desdentada hasta la nuca y meció sobre el pecho la cabeza congestionada, igual que un péndulo.

—Nada bueno, ¿eh?

No sé qué contestó.-. Que el infeliz seiba... Nada... Que un dolor... Que no sé qué raíz mala... La tierra, entre la hierba...

A mediodía, Platero estaba muerto. La barriguilla de algodón se le había hinchado como el mundo, y sus patas, rígidas y descoloridas, se elevaban al cielo. Parecía su pelo rizoso ese pelo de estopa apelillada de las muñecas viejas, que se cae, al pasarle la mano, en una polvorienta tristeza...

Por la cuadra en silencio, encendiéndose cada vez que pasaba por el rayo de sol de la ventanilla, revolaba una bella mariposa de tres colores...

LXI. NOSTALGIA

Platero, tú nos ves, ¿verdad?

¿Verdad que ves cómo se ríe en paz, clara y fría, el agua de la noria el huerto; cuál vuelan, en la luz última, las afanosas abejas, en torno del romero verde y malva, rosa y oro por el sol que aún enciende la colina?

Platero, tú nos ves, ¿verdad?

¿Verdad que ves pasar por la cuesta roja de la Fuente Vieja los borriquillos de las lavanderas, cansados, cojos, tristes en la inmensa pureza que une tierra y cielo en un solo cristal de esplendor?

Platero, tú nos ves, ¿verdad?

¿Verdad que ves a los niños corriendo, arrebatados, entre las jaras, que tienen posadas en sus ramas sus propias flores, liviano enjambre de vagas mariposas blancas, goteadas de carmín?

Platero, tú nos ves, ¿verdad?

Platero, ¿verdad que tú nos ves? Sí, tú me ves. Y yo oigo en el poniente despejado, endulzando todo el valle de las viñas, tu tierno rebuzno lastimero...

LXII. EL BORRIQUETE

Puse en el borriquete de madera la silla, el bocado y el ronzal del pobre Platero, y lo llevé todo al granero grande, al rincón en donde están las cunas olvidadas de los niños. El granero es ancho, silencioso, soleado. Desde él se ve todo el campo moguereño: el Molino de viento, rojo, a la izquierda; enfrente, embozado en pinos, Montemayor, con su ermita blanca; tras de la iglesia, el recóndito huerto de la Pina; en el Poniente, el mar, alto y brillante en las mareas del estío.

Por las vacaciones, los niños se van a jugar al granero. Hacen coches, con interminables tiros de sillas caídas; hacen teatros, con periódicos pintados de almagra, iglesias, colegios...

A veces, se suben en el borriquete sin alma, y con un jaleo inquieto y raudo de pies y manos, trotan por el prado de sus sueños:

—¡Arre, Platero! ¡Arre, Platero!

LXIII. MELANCOLÍA

Esta tarde he ido con los niños a visitar la sepultura de Platero, que está en el huerto de la Pina, al pie del pino paternal. En torno, Abril había adornado la tierra húmeda de grandes lirios amarillos.

Cantaban los chamarices allá arriba, en la cúpula verde, toda pintada de cenit azul, y su trino menudo, florido y reidor, se iba en el aire de oro de la tarde tibia, como un claro sueño de amor nuevo.

Los niños, así que iban llegando, dejaban de gritar. Quietos y serios, sus ojos brillantes en mis ojos, me llenaban de preguntas ansiosas.

—¡Platero amigo!—le dije yo a la tierra—; si, como pienso, estás ahora en un prado del cielo y llevas sobre tu lomo peludo a los ángeles adolescentes, ¿me habrás, quizá, olvidado? Platero, dime: ¿te acuerdas aún de mi?

Y, cual contestando mi pregunta, una leve mariposa blanca, que antes no había visto, revolaba insistentemente, igual que un alma, de lirio a lirio...

MOGUER, 1907.

A

PLATERO

EN EL CIELO DE MOGUER.

Dulce Platero trotón, burrillo mío, que llevaste mi alma tantas veces—¡sólo mi alma!—por aquellos hondos caminos de nopales, de malvas y de madreselvas; a ti este libro que habla de ti, ahora que puedes entenderlo.

Va a tu alma, que ya pace en el Paraíso, por el alma de aquellos paisajes moguereños, qué también habrá subido al cielo con la tuya; lleva montada en su lomo de papel a la mía, que, caminando entre zarzas en flor a su ascensión, se hace más buena, más pacífica, más pura cada día.

Sí. Yo sé que, a la caída de la tarde, cuando, entre las oropéndolas y los azahares, llego, lento y pensativo, por el naranjal solitario, al pino que arrulla tu muerte, tú, Platero, feliz en tu prado de rosas eternas, me verás detenerme ante los lirios amarillos que ha brotado tu descompuesto corazón.

FIN$body2$,
  false
),
(
  'c0000001-0000-4000-8000-000000000004',
  'El Capitán Veneno',
  'Pedro Antonio de Alarcón',
  'book',
  'intermediate',
  20976,
  'Spanish',
  '/covers/el-capitan-veneno.svg',
  array['Book']::text[],
  $prev3$PARTE PRIMERA HERIDAS EN EL CUERPO

I. UN POCO DE HISTORIA POLÍTICA

La tarde del 26 de Marzo de 1848 hubo tiros y cuchilladas en Madrid entre un puñado de paisanos, que, al expirar, lanzaban el hasta entonces extranjero grito de ¡Viva la República!, el Ejército de la Monarquía española (traído o creado por Ataulfo, reconstituido por D. Pelayo y reformado por Trastamara), de que a la sazón era jefe visible, en nombre de Doña Isabel II, el Presidente del Consejo de Ministros y Ministro de la Guerra, D. Ramón María Narváez...

Y basta con esto de historia y de política, y pasemos a hablar de cosas menos sabidas y más amenas, a que dieron origen o coyuntura aquellos lamentables acontecimientos.

II. NUESTRA HEROÍNA

En el piso bajo de la izquierda de una humilde pero graciosa y limpia casa de$prev3$,
  '2 hours',
  $body3$PARTE PRIMERA HERIDAS EN EL CUERPO

I. UN POCO DE HISTORIA POLÍTICA

La tarde del 26 de Marzo de 1848 hubo tiros y cuchilladas en Madrid entre un puñado de paisanos, que, al expirar, lanzaban el hasta entonces extranjero grito de ¡Viva la República!, el Ejército de la Monarquía española (traído o creado por Ataulfo, reconstituido por D. Pelayo y reformado por Trastamara), de que a la sazón era jefe visible, en nombre de Doña Isabel II, el Presidente del Consejo de Ministros y Ministro de la Guerra, D. Ramón María Narváez...

Y basta con esto de historia y de política, y pasemos a hablar de cosas menos sabidas y más amenas, a que dieron origen o coyuntura aquellos lamentables acontecimientos.

II. NUESTRA HEROÍNA

En el piso bajo de la izquierda de una humilde pero graciosa y limpia casa de la calle de Preciados, calle muy estrecha y retorcida en aquel entonces, y teatro de la refriega en tal momento, vivían solas, esto es, sin la compañía de hombre ninguno, tres buenas y piadosas mujeres, que mucho se diferenciaban entre sí en cuanto al ser físico y estado social, puesto que éranse que se eran una señora mayor, viuda, guipuzcoana, de aspecto grave y distinguido; una hija suya, joven, soltera, natural de Madrid, y bastante guapa, aunque de tipo diferente al de la madre (lo cual daba a entender que había salido en todo a su padre), y una doméstica, imposible de filiar o describir, sin edad, figura ni casi sexo determinables, bautizada, hasta cierto punto, en Mondoñedo, y a la cual ya hemos hecho demasiado favor (como también se lo hizo aquel señor Cura) con reconocer que pertenecía a la especie humana...

La mencionada joven parecía el símbolo o representación, viva y con faldas, del sentido común: tal equilibrio había entre su hermosura y su naturalidad, entre su elegancia y su sencillez, entre su gracia y su modestia. Facilísimo era que pasase inadvertida por la vía pública, sin alborotar a los galanteadores de oficio, pero imposible que nadie dejara de admirarla y de prendarse de sus múltiples encantos, luego que fijase en ella la atención.

No era, no (o, por mejor decir, no quería ser), una de esas beldades llamativas, aparatosas, fulminantes, que atraen todas las miradas no bien se presentan en un salón, teatro, o paseo, y que comprometen o anulan al pobrete que las acompaña, sea novio, sea marido, sea padre, sea el mismísimo Preste Juan de las Indias... Era un conjunto sabio y armónico de perfecciones físicas y morales, cuya prodigiosa regularidad no entusiasmaba al pronto, como no entusiasman la paz y el orden; o como acontece con los monumentos bien proporcionados, donde nada nos choca ni maravilla hasta que formamos juicio de que, si todo resulta llano, fácil y natural, consiste en que todo es igualmente bello. Dijérase que aquella diosa honrada de la clase media había estudiado su modo de vestirse, de peinarse, de mirar, de moverse, de conllevar, en fin, los tesoros de su espléndida juventud, en tal forma y manera, que no se la creyese pagada de sí misma, ni presuntuosa, ni incitante, sino muy diferente de las deidades por casar que hacen feria de sus hechizos y van por esas calles de Dios diciendo a todo el mundo: Esta casa se vende... o se alquila.

Pero no nos detengamos en floreos ni dibujos, que es mucho lo que tenemos que referir, y poquísimo el tiempo de que disponemos.

III. NUESTRO HEROE

Los republicanos disparaban contra la tropa desde la esquina de la calle de Peregrinos, y la tropa disparaba contra los republicanos desde la Puerta del Sol, de modo y forma que las balas de una y otra procedencia pasaban por delante de las ventanas del referido piso bajo, si ya no era que iban a dar en los hierros de sus rejas, haciéndoles vibrar con estridente ruido e hiriendo de rechazo persianas, maderas y cristales.

Igualmente profundo, aunque vario en su naturaleza y expresión, era el terror que sentían la madre... y la criada. Temía la noble viuda, primero por su hija, después por el resto del género humano, y en último término por sí propia; y temía la gallega, ante todo, por su querido pellejo; en segundo lugar, por su estómago y por el de sus amas, pues la tinaja del agua estaba casi vacía y el panadero no había parecido con el pan de la tarde y, en tercer lugar, un poquitillo por los soldados o paisanos hijos de Galicia que pudieran morir o perder algo en la contienda.—Y no hablamos del terror de la hija, porque, ya lo neutralizase la curiosidad, ya no tuviese acceso en su alma, más varonil que femenina, era el caso que la gentil doncella, desoyendo consejos y órdenes de su madre, y lamentos o aullidos de la criada, ambas escondidas en los aposentos interiores, se escurría de vez en cuando a las habitaciones que daban a la calle, y hasta abría las maderas de alguna reja, para formar exacto juicio del ser y estado de la lucha.

En una de estas asomadas, peligrosas por todo extremo, vio que las tropas habían ya avanzado hasta la puerta de aquella casa, mientras que los sediciosos retrocedían hasta la plaza de Santo Domingo, no sin continuar haciendo fuego por escalones, con admirable serenidad y bravura.—Y vio asimismo que a la cabeza de los soldados, y aun de los oficiales y jefes, se distinguía, por su enérgica y denodada actitud y por las ardorosas frases con que los arengaba a todos, un hombre como de cuarenta años, de porte fino y elegante, y delicada y bella, aunque dura, fisonomía; delgado y fuerte como un manojo de nervios; más bien alto que bajo, y vestido medio de paisano, medio de militar. Queremos decir que llevaba gorra de cuartel con tres galoncillos de la insignia de Capitán; levita y pantalón civiles, de paño negro; sable de oficial de infantería, y canana y escopeta de cazador..., no del Ejército, sino de conejos y perdices.

Mirando y admirando estaba precisamente la madrileña a tan singular personaje, cuando los republicanos hicieron una descarga sobre él, por considerarlo sin duda más temible que todos los otros, o suponerlo general, ministro o cosa así, y el pobre capitán, o lo que fuera, cayó al suelo, como herido de un rayo y con la faz bañada en sangre, en tanto que los revoltosos huían alegremente muy satisfechos de su hazaña, y que los soldados echaban a correr detrás de ellos, anhelando vengar al infortunado caudillo...

Quedó, pues, la calle sola y muda, y, en medio de ella, tendido y desangrándose, aquel buen caballero, que acaso no había expirado todavía, y a quien manos solícitas y piadosas pudieran tal vez librar de la muerte...—La joven no vaciló un punto: corrió adonde estaban su madre y la doméstica; explicoles el caso; díjoles que en la calle de Preciados no había ya tiros; tuvo que batallar, no tanto con los prudentísimos reparos de la generosa guipuzcoana, como con el miedo puramente animal de la informe gallega, y a los pocos minutos las tres mujeres transportaban en peso a su honesta casa, y colocaban en la alcoba de honor de la salita principal, sobre la lujosa cama de la viuda, el insensible cuerpo de aquel que, si no fue el verdadero protagonista de la jornada del 26 de Marzo, va a serlo de nuestra particular historia.

IV. EL PELLEJO PROPIO Y EL AJENO

Poco tardaron en conocer las caritativas hembras que el gallardo Capitán no estaba muerto, sino meramente privado de conocimiento y sentidos por resultas de un balazo que le había dado de refilón en la frente, sin profundizar casi nada en ella. Conocieron también que tenía atravesada y acaso fracturada la pierna derecha, y que no debía descuidarse ni por un momento aquella herida, de la cual fluía mucha sangre. Conocieron, en fin, que lo único verdaderamente útil y eficaz que podían hacer por el desventurado era llamar en seguida a un facultativo...

—Mamá—dijo la valerosa joven,—a dos pasos de acá, en la acera de enfrente, vive el doctor Sánchez... ¡Que Rosa vaya y le haga venir! Todo es asunto de un momento, y sin que en ello se corra ningún peligro...

En esto sonó un tiro muy próximo, al que siguieron cuatro o seis, disparados a tiempo y a mayor distancia. Después volvió a reinar silencio.

—¡Yo no voy!—gruñó la criada.—Esos que oyéronse ahora fueron también tiros, y las señoras no querrán que me fusilen al cruzar la calle.

—¡Tonta! ¡En la calle no ocurre nada!—replicó la joven, quien acababa de asomarse a una de las rejas.

—¡Quítate de ahí, Angustias!—gritó la madre, reparando en ello.

—El tiro que sonó primero—prosiguió diciendo la llamada Angustias,—y a que han contestado las tropas de la Puerta del Sol, debió de dispararlo desde la buhardilla del número 19 un hombre muy feo, a quien estoy viendo volver a cargar el trabuco... Las balas, por consiguiente pasan muy altas, y no hay peligro ninguno en atravesar nuestra calle. ¡En cambio, fuera la mayor de las infamias que dejásemos morir a este desgraciado por ahorrarnos una ligera molestia!

—Yo iré a llamar al médico—dijo la madre, acabando de vendar a su modo la pierna rota del Capitán.

—¡Eso no!—gritó la hija, entrando en la alcoba.—¿Qué se diría de mí? ¡Iré yo, que soy más joven y ando más de prisa! ¡Bastante has padecido tú ya en este mundo con las dichosas guerras!

—Pues, sin embargo, ¡tú no vas!—replicó imperiosamente la madre.

—¡Ni yo tampoco!—añadió la criada.

—¡Mamá, déjame ir! ¡Te lo pido por la memoria de mi padre! ¡Yo no tengo alma para ver desangrarse a este valiente, cuando podemos salvarlo! ¡Mira, mira de qué poco le sirven tus vendas!... La sangre gotea ya por debajo de los colchones.

—¡Angustias! ¡Te he dicho que no vas!

—No iré, si no quieres: pero, madre mía, piensa en que mi pobre padre, tu noble y valeroso marido, no habría muerto, como murió, desangrado, en medio de un bosque, la noche de una acción, si alguna mano misericordiosa hubiese restañado la sangre de sus heridas...

—¡Angustias!

—¡Mamá!... ¡Déjame! ¡Yo soy tan aragonesa como mi padre, aunque he nacido en este pícaro Madrid!—Además, no creo que a las mujeres se nos haya otorgado ninguna bula, dispensándonos de tener tanta vergüenza y tanto valor como los hombres.

Así dijo aquella buena moza; y no se había repuesto su madre del asombro, acompañado de sumisión moral o involuntario aplauso, que le produjo tan soberano arranque, cuando Angustias estaba ya cruzando impávidamente la calle de Preciados.

V. TRABUCAZO

¡Mire usted, señora! ¡Mire qué hermosa va!—exclamó la gallega, batiendo palmas y contemplando desde la reja a nuestra heroína...

Pero, ¡ay!, en aquel mismo instante sonó un tiro muy próximo; y como la pobre viuda, que también se había acercado a la ventana, viera a su hija detenerse y tentarse la ropa, lanzó un grito desgarrador, y cayó de rodillas, casi privada de sentido.

—¡No diéronle! ¡No diéronle!—gritaba en tanto la sirvienta.—¡Ya entra en la casa de enfrente! Repórtese la señora...

Pero ésta no la oía. Pálida como una difunta, luchaba con su abatimiento, hasta que, hallando fuerzas en el propio dolor, alzose medio loca y corrió a la calle..., en medio de la cual se encontró con la impertérrita Angustias, que ya regresaba seguida del médico.

Con verdadero delirio se abrazaron y besaron madre e hija, precisamente sobre el arroyo de sangre vertida por el Capitán, y entraron al fin en la casa, sin que en aquellos primeros momentos se enterase nadie de que las faldas de la joven estaban agujereadas por el alevoso trabucazo que le disparó el hombre de la buhardilla al verla atravesar la calle...

La gallega fue quien, no sólo reparó en ello, sino quien tuvo la crueldad de pregonarlo.

—¡Diéronle!—¡Diéronle!—exclamó con su gramática de Mondoñedo.—¡Bien hice yo en no salir! ¡Buenos forados habrían abierto las balas en mis tres refajos!

Imaginémonos un punto el renovado terror de la pobre madre, hasta que Angustias la convenció de que estaba ilesa. Básteos saber que, según iremos viendo, la infeliz guipuzcoana no había de gozar hora de salud desde aquel espantoso día... Y acudamos ahora al malparado Capitán, a ver qué juicio forma de sus heridas el diligente y experto doctor Sánchez.

VI. DIAGNÓSTICO Y PRONÓSTICO

Envidiable reputación tenía aquel facultativo, y justificola de nuevo en la rápida y feliz primera cura que hizo a nuestro héroe, restañando la sangre de sus heridas con medicinas caseras, y reduciéndole y entablillándole la fractura de la pierna sin más auxiliares que las tres mujeres. Pero como expositor de su ciencia, no se lució tanto, pues el buen hombre adolecía del vicio de Pero Grullo.

Desde luego respondió de que el Capitán no moriría, "dado que saliese antes de veinticuatro horas de aquel profundo amodorramiento", indicio de una grave conmoción cerebral causada por la lesión que en la frente le había producido un proyectil oblicuo (disparado con arma de fuego, sin quebrantarle, aunque sí contundiéndole, el hueso frontal), "precisamente en el sitio en que tenía la herida, a consecuencia de nuestras desgraciadas discordias civiles y de haberse mezclado aquel hombre en ellas"; añadiendo en seguida, por vía de glosa, que si la susodicha conmoción cerebral no cesaba dentro del plazo marcado, el Capitán moriría sin remedio, "en señal de haber sido demasiado fuerte el golpe del proyectil; y que, respecto a si cesaría o no cesaría la tal conmoción antes de las veinticuatro horas, se reservaba su pronóstico hasta la tarde siguiente".

Dichas estas verdades de a folio, recomendó muchísimo, y hasta con pesadez (sin duda por conocer bien a las hijas de Eva), que cuando el herido recobrase el conocimiento no le permitieran hablar, ni le hablaran ellas de cosa alguna, por urgente que les pareciese entrar en conversación con él; dejó instrucciones verbales y recetas escritas para todos los casos y accidentes que pudieran sobrevenir; quedó en volver al otro día, aunque también hubiese tiros, a fuer de hombre tan cabal como buen médico y como inocente orador, y se marchó a su casa, por si le llamaban para otro apuro semejante; no, empero, sin aconsejar a la conturbada viuda que se acostara temprano, pues no tenía el pulso en caja, y era muy posible que le entrase una poca fiebre al llegar la noche... (que ya había llegado).

VII. EXPECTACIÓN

Serían las tres de la madrugada, y la noble señora, aunque, en efecto, se sentía muy mal, continuaba a la cabecera de su enfermo huésped, desatendiendo los ruegos de la infatigable Angustias, quien no sólo velaba también, sino que todavía no se había sentado en toda la noche.

Erguida y quieta como una estatua, permanecía la joven al pie del ensangrentado lecho, con los ojos fijos en el rostro blanco y afilado, semejante al de un Cristo de marfil, de aquel valeroso guerrero a quien admiró tanto por la tarde, y de esta manera esperaba con visible zozobra a que el sinventura despertara de aquel profundo letargo, que podía terminar en la muerte.

La dichosísima gallega era quien roncaba, si había que roncar, en la mejor butaca de la sala, con la vacía frente clavada en las rodillas, por no haber caído en la cuenta de que aquella butaca tenía un espaldar muy a propósito para reclinar en él el occipucio.

Varias observaciones o conjeturas habían cruzado la madre y la hija, durante aquella larga velada, acerca de cuál podría ser la calidad originaria del Capitán, cuál su carácter, cuáles sus ideas y sentimientos. Con la nimiedad de atención que no pierden las mujeres ni aun en las más terribles y solemnes circunstancias, habían reparado en la finura de la camisa, en la riqueza del reloj, en la pulcritud de la persona y de las coronitas de marqués de los calcetines del paciente. Tampoco dejaron de fijarse en una muy vieja medalla de oro que llevaba al cuello bajo sus vestiduras, ni en que aquella medalla representaba a la Virgen del Pilar de Zaragoza; de todo lo cual se alegraron sobre manera, sacando en limpio que el Capitán era persona de clase y de buena y cristiana educación. Lo que naturalmente respetaron fue el interior de sus bolsillos, donde tal vez habría cartas o tarjetas que declarasen su nombre y las señas de su casa; declaraciones que esperaban en Dios podría hacerles él mismo cuando recobrase el conocimiento y la palabra, en señal de que le quedaban días que vivir...

Mientras tanto, y aunque la refriega política había concluido por entonces, quedando victoriosa la monarquía, oíase de tiempo en tiempo, ora algún tiro remoto y sin contestación, como solitaria protesta de tal o cual republicano no convertido por la metralla, ora el sonoro trotar de las patrullas de caballería que rondaban, asegurando el orden público; rumores ambos lúgubres y fatídicos, muy tristes de escuchar desde la cabecera de un militar herido y casi muerto.

VIII. INCONVENIENTES DE LA "GUÍA DE FORASTEROS"

Así las cosas, y a poco de sonar las tres y media en el reloj del Buen Suceso, el Capitán abrió súbitamente los ojos; paseó una hosca mirada por la habitación, fijola sucesivamente en Angustias y en su madre, con cierta especie de terror pueril, y balbuceó desapaciblemente:

—¿Dónde diablos estoy?

La joven se llevó un dedo a los labios, recomendándole que guardara silencio; pero a la viuda le había sentado muy mal la segunda palabra de aquella interrogación, y apresurose a responder:

—Está usted en lugar honesto y seguro, o sea en casa de la generala Barbastro, Condesa de Santurce, servidora de usted.

—¡Mujeres! ¡Qué diantre!...—tartamudeó el Capitán, entornando los ojos como si volviese a su letargo...

Pero muy luego se notó que ya respiraba con la libertad y fuerza del que duerme tranquilo.

—¡Se ha salvado!—dijo Angustias muy quedamente.—Mi padre estará contento de nosotros.

—Rezando estaba por su alma...—contestó la madre.—¡Aunque ya ves que el primer saludo de nuestro enfermo nos ha dejado mucho que desear!

—Me sé de memoria—profirió con lentitud el Capitán, sin abrir los ojos—el Escalafón del Estado Mayor General del Ejército español, inserto en la Guía de Forasteros, y en él no figura, ni ha figurado en este siglo ningún general Barbastro.

—¡Le diré a usted!... exclamó vivamente la viuda.—Mi difunto marido...

—No le contestes ahora mamá,—interrumpió la joven, sonriéndose.—Está delirando, y hay que tener cuidado con su pobre cabeza. ¡Recuerda los encargos del doctor Sánchez!

El Capitán abrió sus hermosos ojos; miró a Angustias muy fijamente, y volvió a cerrarlos, diciendo con mayor lentitud:

—¡Yo no deliro nunca, señorita! ¡Lo que pasa es que digo siempre la verdad a todo el mundo, caiga que caiga!

Y dicho esto, sílaba por sílaba, suspiró profundamente, como muy fatigado de haber hablado tanto, y comenzó a roncar de un modo sordo, cual si agonizase.

—¿Duerme usted, Capitán?—le preguntó muy alarmada la viuda. El herido no respondió.

IX. MÁS INCONVENIENTES DE LA "GUÍA DE FORASTEROS"

—Dejémosle que repose...—dijo Angustias en voz baja, sentándose al lado de su madre.—Y supuesto que ahora no puede oírnos, permíteme, mamá, que te advierta una cosa... Creo que no has hecho bien en contarle que eres Condesa y Generala...

—¿Por qué?

—Porque..., bien lo sabes, no tenemos recursos suficientes para cuidar y atender a una persona como ésta, del modo que lo harían Condesas y Generalas de verdad.

—¿Qué quiere decir de verdad?—exclamó vivamente la guipuzcoana.—¿También tú vas a poner en duda mi categoría? ¡Yo soy tan Condesa como la del Montijo, y tan Generala como la de Espartero!

—Tienes razón; pero hasta que el Gobierno resuelva en este sentido el expediente de tu viudedad, seguiremos siendo muy pobres...

—¡No tan pobres! Todavía me quedan mil reales de los pendientes de esmeraldas, y tengo una gargantilla de perlas con broches de brillantes, regalo de mi abuelo, que vale más de quinientos duros, con los cuales nos sobra para vivir hasta que se resuelva mi expediente, que será antes de un mes, y para cuidar a este hombre como Dios manda, aunque la rotura de la pierna le obligue a estar acá dos o tres meses... Ya sabes que el Oficial del Consejo opina que me alcanzan los beneficios del artículo 10 del Convenio de Vergara; pues, aunque tu padre murió con anterioridad, consta que ya estaba de acuerdo con Maroto...

—Santurce... Santurce... Tampoco figura este condado en la Guía de Forasteros—murmuró borrosamente el Capitán, sin abrir los ojos.

Y luego, sacudiendo de pronto su letargo, y llegando hasta incorporarse en la cama, dijo con voz entera y vibrante, como si ya estuviese bueno:

—¡Vamos claros, señora! Yo necesito saber dónde estoy y quiénes son ustedes... ¡A mí no me gobierna ni me engaña nadie! ¡Diablo, y cómo me duele esta pierna!

—Señor Capitán, ¡usted nos insulta!—exclamó la Generala destempladamente.

—¡Vaya, Capitán! Estese usted quieto y calle...—dijo al mismo tiempo Angustias con suavidad, aunque con enojo.—Su vida correrá mucho peligro si no guarda usted silencio o si no permanece inmóvil. Tiene usted rota la pierna derecha, y una herida en la frente, que le ha privado a usted de sentido más de diez horas...

—¡Es verdad!—exclamó el raro personaje, llevándose las manos a la cabeza y tentando las vendas que le había puesto el médico.—¡Esos pícaros me han herido!—Pero, ¿quién ha sido el imprudente que me ha traído a una casa ajena, teniendo yo la mía, y habiendo hospitales militares y civiles?—¡A mí no me gusta incomodar a nadie, ni deber favores, que maldito si merezco ni quiero merecer!—Yo estaba en la calle de Preciados...

—Y en la calle de Preciados está usted número 14, cuarto bajo...—interrumpió la guipuzcoana, desentendiéndose de las señas que le hacía su hija para que callase. ¡Nosotras no necesitamos que nos agradezca usted cosa alguna, pues no hemos hecho ni haremos más que lo que manda Dios y la caridad ordena!—Por lo demás, está usted en una casa decente. Yo soy doña Teresa Carrillo de Albornoz y Azpeitia, viuda del general carlista D. Luis Gonzaga de Barbastro, convenido en Vergara... (¿Entiende usted? Convenido en Vergara, aunque fuese de un modo virtual, retrospectivo e implícito, como en mis instancias se dice.) El cual debió su título de Conde de Santurce a un real nombramiento de don Carlos V, que tiene que revalidar doña Isabel II, al tenor del artículo 10 del Convenio de Vergara. ¡Yo no miento nunca, ni uso nombres supuestos, ni me propongo con usted otra cosa que cuidarlo y salvar su vida, ya que la Providencia me ha confiado este encargo!...

—Mamá, no le des cuerda...—observó Angustias.—Ya ves que, en lugar de aplacarse, se dispone a contestarte con mayor ímpetu...

—¡Y es que el pobre está malo... y tiene la cabeza débil! ¡Vamos, señor Capitán! Tranquilízese usted y mire por su vida...

Tal dijo la noble doncella con su gravedad acostumbrada. Pero el Capitán no se amansó por ello, sino que la miró de hito en hito con mayor furia, como acosado jabalí a quien arremete nuevo y más temible adversario, y exclamó valerosísimamente:

X. EL CAPITÁN SE DEFINE A SÍ PROPIO

—¡Señorita!... En primer lugar, yo no tengo la cabeza débil, ni la he tenido nunca, y prueba de ello es que no ha podido atravesármela una bala. En segundo lugar, siento muchísimo que me hable usted con tanta conmiseración y blandura, pues yo no entiendo de suavidades, zalamerías ni melindres. Perdone usted la rudeza de mis palabras, pero cada uno es como Dios lo ha criado, y a mí no me gusta engañar a nadie. ¡No sé por qué ley de mi naturaleza prefiero que me peguen un tiro a que me traten con bondad! Advierto a ustedes, por consiguiente, que no me cuiden con tanto mimo, pues me harán reventar en esta cama en que me ha atado mi mala ventura... Yo no he nacido para recibir favores, ni para agradecerlos o pagarlos; por lo cual he procurado siempre no tratar con mujeres, ni con niños, ni con santurrones, ni con ninguna otra gente pacífica y dulzona... Yo soy un hombre atroz, a quien nadie ha podido aguantar, ni de muchacho, ni de joven, ni de viejo, que principio a ser... ¡A mí me llaman en todo Madrid el Capitán Veneno! Conque pueden ustedes acostarse, y disponer, en cuanto sea de día, que me conduzcan en una camilla al Hospital general. He dicho.

—¡Jesús, qué hombre!—exclamó la horrorizada Dª. Teresa.

—¡Así deben ser todos!—respondió el Capitán.—¡Mejor andaría el mundo, o ya se habría parado hace mucho tiempo!

Angustias volvió a sonreírse.

—¡No se sonría usted, señorita; que eso es burlarse de un pobre enfermo, incapacitado de huir para librarla a usted de su presencia!—continuó diciendo el herido con algún asomo de melancolía.—¡Harto sé que les pareceré a ustedes muy mal criado; pero crean que no lo siento mucho! ¡Sentiría, por el contrario, que me estimasen ustedes digno de aprecio, y que luego me acusasen de haberlas tenido en un error! ¡Oh! Si yo cogiera al infame que me ha traído a esta casa, nada más que a fastidiar a ustedes y a deshonrarme...

—Trajímosle en peso yo y la señora y la señorita...—pronunció la gallega, a quien habían despertado y atraído las voces de aquel energúmeno.—El señor estaba desangrándose a la puerta de casa, y entonces la señorita se ha condolido de él. Yo también me condolí algo. Y como también se había condolido la señora, cargamos entre las tres con el señor, que ¡vaya si pesa, tan cenceño como parece!

El Capitán había vuelto a amostazarse al ver en escena a otra mujer; pero la relación de la gallega le impresionó tanto, que no pudo menos de exclamar:

—¡Lástima que no hayan ustedes hecho esta buena obra por un hombre mejor que yo! ¿Qué necesidad tenían de conocer al empecatado Capitán Veneno?

Doña Teresa miró a su hija, como para significarle que aquel hombre era mucho menos malo y feroz de lo que él creía, y se halló con que Angustias seguía sonriéndose con exquisita gracia, en señal de que opinaba lo mismo.

Entretanto, la elegíaca gallega decía lacrimosamente:

—¡Pues más lástima le daría al señor si supiese que la señorita fue en persona a llamar al médico para que curase esos dos balazos, y que, cuando la pobre iba por mitad del arroyo, tiráronle un tiro que... mire usted... le ha agujereado la basquiña!

—Yo no se lo hubiera contado a usted nunca, señor Capitán, por miedo de irritarlo...—expuso la joven, entre modesta y burlona, o sea bajando los ojos y sonriendo con mayor gracia que antes.—Pero como esta Rosa se lo habla todo, no puedo menos de suplicar a usted me perdone el susto que causé a mi querida madre, y que todavía tiene a la pobre con calentura.

El Capitán estaba espantado, con la boca abierta, mirando alternativamente a Angustias, a Dª. Teresa y a la criada, y cuando la joven dejó de hablar, cerró los ojos, dio una especie de rugido y exclamó, levantando al cielo los puños:

—¡Ah, crueles! ¡Cómo siento el puñal en la herida! ¿Conque las tres os habéis propuesto que sea vuestro esclavo o vuestro hazmerreír? ¿Conque tenéis empeño en hacerme llorar o decir ternezas? ¿Conque estoy perdido si no logro escaparme? ¡Pues me escaparé! ¡No faltaba más sino que, al cabo de mis años, viniera yo a ser juguete de la tiranía de tres mujeres de bien! ¡Señora!—prosiguió con gran énfasis, dirigiéndose a la viuda.—¡Si ahora mismo no se acuesta usted, y no toma, después de acostada, una taza de tila con flor de azahar, me arranco todos estos vendajes y trapajos, y me muero en cinco minutos, aunque Dios no quiera!—En cuanto a usted, señorita Angustias, hágame el favor de llamar al sereno, y decirle que vaya en casa del Marqués de los Tomillares, Carrera de San Francisco, número... y le participe que su primo D. Jorge de Córdoba le espera en esta casa gravemente herido.—En seguida se acostará usted también, dejándome en poder de esta insoportable gallega, que me dará de vez en cuando agua con azúcar, único socorro que necesitaré hasta que venga mi primo Álvaro.—Conque lo dicho, señora Condesa; principie usted por acostarse.

La madre y la hija se guiñaron, y la primera respondió apaciblemente:

—Voy a dar a usted ejemplo de obediencia y de juicio.—Buenas noches, señor Capitán; hasta mañana.

—También yo quiero ser obediente...—añadió Angustias, después de apuntar el verdadero nombre del Capitán Veneno y las señas de la casa de su primo.—Pero como tengo mucho sueño, me permitirá usted que deje para mañana el enviar ese atento recado al señor Marqués de los Tomillares. Buenos días, señor don Jorge: hasta luego. ¡Cuidadito con no moverse!

—¡Yo no me quedo sola con este señor!—gritó la gallega.—¡Su genio de demonio póneme el cabello de punta, y háceme temblar como una cervata!

—Descuida, hermosa...—respondió el Capitán;—que contigo seré más dulce y amable que con tu señorita.

Doña Teresa y Angustias no pudieron menos de soltar la carcajada al oír esta primera salida de buen humor de su inaguantable huésped.

Y véase por qué arte y modo escenas tan lúgubres y trágicas como las de aquella tarde y aquella noche, vinieron a tener por remate y coronamiento un poco de júbilo y alegría. ¡Tan cierto resulta que en este mundo todo es fugaz y transitorio, así la felicidad como el dolor, o, por mejor decir, que de tejas abajo no hay bien ni mal que cien años dure!

PARTE SEGUNDA

VIDA DEL HOMBRE MALO

I. LA SEGUNDA CURA

A las ocho de la mañana siguiente, que, por la misericordia de Dios, no ofreció ya señales de barricadas ni de tumulto (misericordia que había de durar hasta el 7 de Mayo de aquel mismo año, en que ocurrieron las terribles escenas de la Plaza Mayor), hallábase el doctor Sánchez en casa de la llamada Condesa de Santurce poniendo el aparato definitivo en la pierna rota del Capitán Veneno.

A éste le había dado aquella mañana por callar. Sólo había abierto hasta entonces la boca, antes de comenzarse la dolorosa operación, para dirigir dos breves y ásperas interpelaciones a doña Teresa y a Angustias, contestando a sus afectuosos buenos días.

Dijo a la madre:

—¡Por los clavos de Cristo, señora! ¿Para qué se ha levantado usted estando mala? ¿Para que sean mayores mi sofocación y mi vergüenza? ¿Se ha propuesto usted matarme a fuerza de cuidados?

Y dijo a Angustias:

—¿Qué importa que yo esté mejor o peor? ¡Vamos al grano! ¿Ha enviado usted a llamar a mi primo para que me saquen de aquí y nos veamos todos libres de impertinencias y ceremonias?

—¡Sí, señor Capitán Veneno! Hace media hora que la portera le llevó recado...—contestó muy tranquilamente la joven, arreglándole las almohadas.

En cuanto a la inflamable Condesa, excusado es decir que había vuelto a picarse con su huésped al oír aquellos nuevos exabruptos. Resolvió, por tanto, no dirigirle más la palabra, y se limitó a hacer hilas y vendas y a preguntar una vez y otra, con vivo interés, al impasible doctor Sánchez, cómo encontraba al herido (sin dignarse nombrar a éste), y si llegaría a quedarse cojo, y si a las doce podría tomar caldo de pollo y jamón, y si era cosa de enarenar la calle para que no le molestara el ruido de los coches, etcétera, etc.

El facultativo, con su ingenuidad acostumbrada, aseguró que del balazo de la frente nada había ya que temer, gracias a la enérgica y saludable naturaleza del enfermo, en quien no quedaba síntoma alguno de conmoción ni fiebre cerebral; pero su diagnóstico no fue tan favorable respecto de la fractura de la pierna. Calificola nuevamente de grave y peligrosísima, por estar la tibia muy destrozada, y recomendó a D. Jorge absoluta inmovilidad si quería librarse de una amputación, y aun de la misma muerte...

Habló el Doctor en términos tan claros y rudos, no sólo por falta de arte para disfrazar sus ideas, sino porque ya había formado juicio del carácter voluntarioso y turbulento de aquella especie de niño consentido. Pero a fe que no consiguió asustarlo: antes bien le arrancó una sonrisa de incredulidad y de mofa.

Las asustadas fueron las tres buenas mujeres: doña Teresa por pura humanidad; Angustias por cierto empeño hidalgo y de amor propio que ya tenía en curar y domesticar a tan heroico y raro personaje, y la criada por terror instintivo a todo lo que fuera sangre, mutilación y muerte.

Reparó el Capitán en la zozobra de sus enfermeras, y saliendo de la calma con que estaba soportando la curación, dijo furiosamente al doctor Sánchez:

—¡Hombre! ¡Podía usted haberme notificado a solas todas esas sentencias! ¡El ser buen médico no releva de tener buen corazón!—Dígolo, porque ya ve usted qué cara tan larga y tan triste ha hecho poner a mis tres Marías!

Aquí tuvo que callar el paciente, dominado por el terrible dolor que le causó el médico al juntarle el hueso partido.

—¡Bah, bah!—continuó luego.—¡Para que yo me quedase en esta casa!... ¡Precisamente no hay nada que me subleve tanto como ver llorar a las mujeres!

El pobre Capitán se calló otra vez, y mordiose los labios algunos instantes, aunque sin lanzar ni un suspiro...

Era indudable que padecía mucho.

—Por lo demás, señora...—concluyó dirigiéndose a Dª Teresa,—¡figúraseme que no hay motivo para que me eche usted esas miradas de odio, pues ya no puede tardar en venir mi primo Álvaro, y las librará a ustedes del Capitán Veneno...! Entonces verá este señor Doctor... (¡cáspita, hombre, no apriete usted tanto!), qué bonitamente, sin pararse en eso de la inmovilidad (¡caracoles, qué mano tan dura tiene usted!), me llevan cuatro soldados a mi casa en una camilla, y terminan todas estas escenas de convento de monjas! ¡Pues no faltaba más! ¡Calditos a mí! ¡A mí sustancia de pollo! ¡A mí enarenarme la calle! ¿Soy yo acaso algún militar de alfeñique, para que se me trate con tantos mimos y ridiculeces?

Iba a responder doña Teresa, apelando al ímpetu belicoso en que consistía su única debilidad (y sin hacerse cargo, por supuesto, de que el pobre D. Jorge estaba sufriendo horriblemente), cuando, por fortuna, llamaron a la puerta, y Rosa anunció al Marqués de los Tomillares.

—¡Gracias a Dios!—exclamaron todos a un mismo tiempo, aunque con diverso tono y significado.

Y era que la llegada del Marqués había coincidido con la terminación de la cura.

Don Jorge sudaba de dolor.

Diole Angustias un poco de agua y vinagre, y el herido respiró alegremente, diciendo:

—Gracias, prenda.

En esto llegó el Marqués a la alcoba, conducido por la Generala.

II. IRIS DE PAZ

Era D. Álvaro de Córdoba y Álvarez de Toledo un hombre sumamente distinguido, todo afeitado, y afeitado ya a aquella hora; como de sesenta años de edad; de cara redonda, pacífica y amable, que dejaba traslucir el sosiego y benignidad de su alma, y tan pulcro, simétrico y atildado en el vestir, que parecía la estatua del método y del orden.

Y cuenta que iba muy conmovido y atropellado por la desgracia de su pariente; pero ni aun así se mostró descompuesto ni faltó en un ápice a la más escrupulosa cortesía. Saludó correctísimamente a Angustias, al Doctor y hasta un poco a la gallega, aunque ésta no le había sido presentada por la señora de Barbastro, y entonces, y sólo entonces, dirigió al Capitán una larga mirada de padre austero y cariñoso, como reconviniéndole y consolándole a la par, y aceptando, ya que no el origen, las consecuencias de aquella nueva calaverada.

Entretanto Dª. Teresa, y sobre todo la locuacísima Rosa (que cuidó mucho de nombrar varias veces a su ama con los dos títulos en pleito), enteraron velis nolis al ceremonioso Marqués de todo lo acontecido en la casa y sus cercanías desde que la tarde anterior sonó el primer tiro hasta aquel mismísimo instante, sin omitir la repugnancia de D. Jorge a dejarse cuidar y compadecer por las personas que le habían salvado la vida.

Luego que dejaron de hablar la Generala y la gallega, interrogó el Marqués al doctor Sánchez, el cual le informó acerca de las heridas del Capitán en el sentido que ya conocemos, insistiendo en que no debía trasladársele a otro punto, so pena de comprometer su curación y hasta su vida.

Por último: el buen D. Álvaro se volvió hacia Angustias en ademán interrogante, o sea explorando si quería añadir alguna cosa a la relación de los demás; y, viendo que la joven se limitaba a hacer un leve saludo negativo, tomó su excelencia las precauciones nasales y laríngeas, así como la expedita y grave actitud de quien se dispusiese a hablar en un senado (era senador), y dijo entre serio y afable...

(Pero este discurso debe ir en pieza separada, por si alguna vez lo incluyen en las Obras completas del Marqués, quien también era literato... de los apellidados "de orden".)

III. PODER DE LA ELOCUENCIA

—Señores: en medio de la tribulación que nos aflige, y prescindiendo de consideraciones políticas acerca de los tristísimos acontecimientos de ayer, paréceme que en modo alguno podemos quejarnos...

—¡No te quejes tú, si es que nada te duele!... Pero ¿cuándo me toca a mí hablar?—interrumpió el Capitán Veneno.

—¡A ti nunca, mi querido Jorge!—le respondió el Marqués suavemente.—Te conozco demasiado para necesitar que me expliques tus actos positivos o negativos. ¡Bástame con el relato de estos señores!

El Capitán, en quien ya se había notado el profundo respeto... o desprecio con que sistemáticamente se abstenía de llevar la contraria a su ilustre primo, cruzó los brazos a lo filósofo, clavó la vista en el techo de la alcoba, y se puso a silbar el himno de Riego.

—Decía...—prosiguió el Marqués—que de lo peor ha sucedido lo mejor. La nueva desgracia que se ha buscado mi incorregible y muy amado pariente don Jorge de Córdoba, a quien nadie mandaba echar su cuarto a espadas en el jaleo de ayer tarde (pues que está de reemplazo, según costumbre, y ya podía haber escarmentado de meterse en libros de caballerías), es cosa que tiene facilísimo remedio, o que lo tuvo, felizmente, en el momento oportuno, gracias al heroísmo de esta gallarda señorita, a los caritativos sentimientos de mi señora la generala de Barbastro, Condesa de Santurce, a la pericia del digno doctor en medicina y cirugía Sr. Sánchez, cuya fama érame conocida hace muchos años, y al celo de esta diligente servidora...

Aquí la gallega se echó a llorar.

—Pasemos a la parte dispositiva...—continuó el Marqués, en quien, por lo visto, predominaba el órgano de la clasificación y el deslinde, y que, de consiguiente, hubiera podido ser un gran perito agrónomo.—Señoras y señores: supuesto que, a juicio de la ciencia, de acuerdo con el sentido común, fuera muy peligroso mover de ese hospitalario lecho a nuestro interesante enfermo y primo hermano mío don Jorge de Córdoba, me resigno a que continúe perturbando esta sosegada vivienda hasta tanto que pueda ser trasladado a la mía o a la suya. Pero entiéndase que todo ello es partiendo de la base, ¡oh querido pariente!, de que tu generoso corazón y el ilustre nombre que llevas sabrán hacerte prescindir de ciertos resabios de colegio, cuartel o casino, y ahorrar descontentos y sinsabores a la respetable dama y a la digna señorita que, eficazmente secundadas por su activa y robusta doméstica, te libraron de morir en mitad de la calle...—¡No me repliques! ¡Sabes que yo pienso mucho las cosas antes de proveer, y que nunca revoco mis propios autos! Por lo demás, la señora Generala y yo hablaremos a solas (cuando le sea cómodo, pues yo no tengo nunca prisa) acerca de insignificantes pormenores de conducta, que darán forma natural y admisible a lo que siempre será, en el fondo, una gran caridad de su parte...—Y, como quiera que ya he dilucidado por medio de este ligero discurso, para el cual no venía preparado, todos los aspectos y fases de la cuestión, ceso por ahora en el ejercicio de la palabra. He dicho.

El Capitán seguía silbando el himno de Riego, y aun creemos que el de Bilbao y el de Maella, con los iracundos ojos fijos en el techo de la alcoba, que no sabemos como no principió a arder o no se vino al suelo.

Angustias y su madre, al ver derrotado a su enemigo, habían procurado dos o tres veces llamarle la atención, a fin de calmarlo o consolarlo con su mansa y benévola actitud; pero él les había contestado por medio de rápidos y agrios gestos, muy parecidos a juramentos de venganza, tornando en seguida a su patriótica música, con expresión más viva y ardorosa.

Dijérase que era un loco en presencia de su loquero; pues no otro oficio que este último representaba el Marqués en aquel cuadro.

IV. PREÁMBULOS INDISPENSABLES

Retirose en esto el doctor Sánchez, quien, a fuer de experimentado fisiólogo y psicólogo, todo lo había comprendido y calificado, cual si se tratase de autómatas y no de personas, y entonces el Marqués pidió de nuevo a la viuda que le concediese unos minutos de audiencia particular.

Doña Teresa le condujo a su gabinete, situado al extremo opuesto de la sala, y, una vez establecidos allí en sendas butacas los dos sexagenarios, comenzó el hombre de mundo por pedir agua templada con azúcar, alegando que le fatigaba hablar dos veces seguidas, desde que pronunció en el senado un discurso de tres días en contra de los ferrocarriles y telégrafos; pero, en realidad, lo que se propuso al pedir el agua, fue dar tiempo a que la guipuzcoana le explicase qué generalato y qué condado eran aquellos de que el buen señor no tenía anterior noticia, y que hacían mucho al caso, dado que iban a tratar de dinero.

¡Pueden imaginarse los lectores con cuánto gusto se explayaría la pobre mujer en tal materia, a poco que le hurgó D. Álvaro!... Refirió su expediente de pe a pa, sin olvidar aquello del derecho virtual, retrospectivo e implícito... a tener que comer, que le asistía, con sujeción al artículo 10 del Convenio de Vergara; y cuando ya no le quedó más que decir y comenzó a abanicarse en señal de tregua, apoderose de la palabra el Marqués de los Tomillares, y habló en los términos siguientes:

(Pero bueno será que vaya también por separada su interesante relación, modelo de análisis expositivo, que podrá figurar en la Sección vigésima de sus obras titulada Cosas de mis parientes, amigos y servidores.)

V. HISTORIA DEL CAPITÁN

—Tiene usted, señora Condesa, la mala fortuna de albergar en su casa a uno de los hombres más enrevesados e inconvenientes que Dios ha echado al mundo. No diré yo que me parezca enteramente un demonio; pero sí que se necesita ser de pasta de ángeles, o quererlo, como yo lo quiero, por ley natural y por lástima, para aguantar sus impertinencias, ferocidades y locuras. ¡Bástele a usted saber que las gentes disipadas y poco asustadizas con quienes se reúne en el Casino y en los cafés, le han puesto por mote el Capitán Veneno, al ver que siempre está hecho un basilisco y dispuesto a romperse la crisma con todo bicho viviente por un quítame allá esas pajas! Úrgeme, sin embargo, advertir a usted para su tranquilidad personal y la de su familia, que es casto y hombre de honor y vergüenza, no sólo incapaz de ofender el pudor de ninguna señora, sino excesivamente huraño y esquivo con el bello sexo. Digo más: en medio de su perpetua iracundia, todavía no ha hecho verdadero daño a nadie, como no sea a sí propio, y por lo que a mí toca, ya habrá usted visto que me trata con un acatamiento y el cariño debidos a una especie de hermano mayor o segundo padre... Pero, aun así y todo, repito que es imposible vivir a su lado, según lo demuestra el hecho elocuentísimo de que, hallándonos él soltero y yo viudo, y careciendo el uno y el otro de más parientes, arrimos o presuntos y eventuales herederos, no habite en mi demasiado anchurosa casa, como habitaría el muy necio si lo deseare; pues yo, por naturaleza y educación, soy muy sufrido, tolerante y complaciente con las personas que respetan mis gustos, hábitos, ideas, horas, sitios y aficiones. Esta misma blandura de mi carácter es a todas luces lo que nos hace incompatibles en la vida íntima, según han demostrado ya diferentes ensayos; pues a él le exasperan las formas suaves y corteses, las escenas tiernas y cariñosas, y todo lo que no sea rudo, áspero, fuerte y belicoso. ¡Ya se ve! Criose sin madre y hasta sin nodriza... (Su madre murió al darlo a luz, y su padre, por no lidiar con amas de leche, le buscó una cabra..., por lo visto montés, que se encargase de amamantarlo.) Se educó en colegios como interno, desde el punto y hora que le destetaron; pues su padre, mi pobre hermano Rodrigo, se suicidó al poco tiempo de enviudar. Apuntole el bozo haciendo la guerra en América, entre salvajes, y de allí vino a tomar partido en nuestra discordia civil de los siete años. Ya sería general, si no hubiese reñido con todos sus superiores desde que le pusieron los cordones de cadete, y los pocos grados y empleos que ha obtenido hasta ahora, le han costado prodigios de valor y no sé cuántas heridas; sin lo cual no habría sido propuesto para recompensa por sus jefes, siempre enemistados con él a causa de las amargas verdades que acostumbra a decirles. Ha estado en arresto diez y seis veces, y cuatro en diferentes castillos; todas ellas por insubordinación. ¡Lo que nunca ha hecho ha sido pronunciarse! Desde que se acabó la guerra, se halla constantemente de reemplazo; pues, si bien he logrado, en mis épocas de favor político, proporcionarle tal o cual colocación en oficinas militares, regimientos, etc., a las veinticuatro horas ha vuelto a ser enviado a su casa. Dos Ministros de la Guerra han sido desafiados por él; y no le han fusilado todavía, por respeto a mi nombre y a su indisputable valor. Sin embargo de todos estos horrores, y en vista de que había jugado al tute, en el pícaro Casino del Príncipe, su escaso caudal, y de que la paga de reemplazo no le bastaba para vivir con arreglo a su clase, ocurrióseme, hace siete años, la peregrina idea de nombrarle Contador de mi casa y hacienda, rápidamente desvinculadas por la muerte sucesiva de los tres últimos poseedores (mi padre y mis hermanos Alfonso y Enrique), y muy decaídas y arruinadas a consecuencia de estos mismos frecuentes cambios de dueño. ¡La Providencia me inspiró sin duda alguna pensamiento tan atrevido! Desde aquel día mis asuntos entraron en orden y prosperidad: antiguos e infieles administradores perdieron su puesto o se convirtieron en santos, y al año siguiente se habían duplicado mis rentas, casi cuadruplicadas en la actualidad, por el desarrollo que Jorge ha dado a la ganadería... ¡Puedo decir que hoy tengo los mejores carneros del Bajo Aragón, y todos están a la orden de usted! Para realizar tales prodigios, hale bastado a ese tronera con una visita que giró a caballo por todos mis estados (llevando en la mano el sable, a guisa de bastón), y con una hora que va cada día a las oficinas de mi casa. Devenga allí un sueldo de treinta mil reales; y no le doy más, porque todo lo que le sobra, después de comer y vestir, únicas necesidades que tiene (y esas con sobriedad y modestia), lo pierde al tute el último día de cada mes... De su paga de reemplazo no hablemos, dado que siempre está afecta a las costas de alguna sumaria por desacato a la autoridad... En fin: a pesar de todo, yo le amo y compadezco, como a un mal hijo..., y, no habiendo logrado tenerlos buenos ni malos en mis tres nupcias, y debiendo de ir a parar a él, por ministerio de la ley, mi título nobiliario, pienso dejarle todo mi saneado caudal; cosa que el muy necio no se imagina, y que Dios me libre de que llegue a saber; pues, de saberlo, dimitiría su cargo de Contador, o trataría de arruinarme, para que nunca le juzgara interesado personalmente en mis aumentos. ¡Creerá sin duda el desdichado, fundándose en apariencias y murmuraciones calumniosas, que pienso testar en favor de cierta sobrina de mi última consorte, y yo le dejo en su equivocación, por las razones antedichas!... ¡Figúrese usted, pues, su chasco el día que herede mis nueve milloncejos! ¡Y qué ruido meterá con ellos en el mundo! ¡Tengo la seguridad de que, a los tres meses, o es Presidente del Consejo de Ministros y Ministro de la Guerra, o lo ha pasado por las armas el general Narváez! Mi mayor gusto hubiera sido casarlo, a ver si el matrimonio lo amansaba y domesticaba y yo le debía, lateralmente, más dilatadas esperanzas de sucesión para mí título de Marqués; pero ni Jorge puede enamorarse, ni lo confesaría aunque se enamorara, ni mujer ninguna podría vivir con semejante erizo... Tal es, imparcialmente retratado, nuestro famoso Capitán Veneno; por lo que suplico a usted tenga paciencia para aguantarlo algunas semanas, en la seguridad de que yo sabré agradecer todo lo que hagan ustedes por su salud y por su vida, como si lo hicieran por mí mismo.

El Marqués sacó y desdobló el pañuelo, al terminar esta parte de su oración, y se lo pasó por la frente, aunque no sudaba... Volvió en seguida a doblarlo simétricamente, se lo metió en el bolsillo posterior izquierdo de su levita, aparentó beber un sorbo de agua, y dijo así, cambiando de actitud y de tono.

VI. LA VIUDA DEL CABECILLA

—Hablemos ahora de pequeñeces, impropias, hasta cierto punto, de personas de nuestra posición; pero en que hay que entrar forzosamente. La fatalidad, señora Condesa, ha traído a esta casa, e impide salir de ella en cuarenta o cincuenta días, a un extraño para ustedes, y un desconocido, a un don Jorge de Córdoba, de quien nunca habían oído hablar, y que tiene un pariente millonario... Usted no es rica, según acaba de contarme...

—¡Lo soy!—interrumpió valientemente la guipuzcoana.

—No lo es usted...; cosa que la honra mucho, puesto que su magnánimo esposo se arruinó defendiendo la más noble causa... ¡Yo, señora, soy también algo carlista!

—¡Aunque fuera usted el mismísimo don Carlos! ¡Hábleme de otro asunto, o demos por terminada esta conversación! ¡Pues no faltaba más, sino que yo aceptara el dinero ajeno para cumplir con mis deberes de cristiana!

—Pero, señora, usted no es médico, ni boticario, ni...

—¡Mi bolsillo es todo eso para su primo de usted! Las muchas veces que mi esposo cayó herido defendiendo a don Carlos (menos la última, que, indudablemente en castigo de estar ya de acuerdo con el traidor Maroto, no halló quien le auxiliara, y murió desangrado en medio de un bosque), fue socorrido por campesinos de Navarra y Aragón, que no aceptaron reintegro ni regalo alguno... ¡Lo mismo haré yo con don Jorge de Córdoba, y quiera o no quiera su millonaria familia!

—Sin embargo, Condesa, yo no puedo aceptar...—observó el Marqués, entre complacido y enojado.

—¡Lo que no podrá usted nunca es privarme de la alta honra que el cielo me deparó ayer! Contábame mi difunto esposo que, cuando un buque mercante o de guerra descubre en la soledad del mar y salva de la muerte a algún náufrago, se recibe a este a bordo con honores reales, aunque sea el más humilde marinero. La tripulación sube a las vergas; tiéndese rica alfombra en la escala de estribor, y la música y los tambores baten la Marcha Real de España... ¿Sabe usted por qué? ¡Porque en aquel náufrago ve la tripulación a un enviado de la Providencia! ¡Pues lo mismo haré yo con su primo de usted! ¡Yo pondré a sus plantas toda mi pobreza por vía de alfombra, como pondría miles de millones si los tuviese!

—¡Generala!—exclamó el Marqués, llorando a lágrima viva.—¡Permítame usted besarle la mano!

—¡Y permite, querida mamá, que yo te abrace llena de orgullo!—añadió Angustias, que había oído toda la conversación desde la puerta de la sala.

Doña Teresa se echó también a llorar, al verse tan aplaudida y celebrada. Y como la gallega, reparando en que otros gemían, no desperdiciara tampoco la ocasión de sollozar (sin saber por qué), armose allí tal confusión de pucheros, suspiros y bendiciones, que más vale volver la hoja, no sea que los lectores salgan también llorando a moco tendido, y yo me quede sin público a quien seguir contando mi pobre historia...

VII. LOS PRETENDIENTES DE ANGUSTIAS

¡Jorge!—dijo el Marqués al Capitán Veneno, penetrando en la alcoba con aire de despedida.—¡Ahí te dejo! La señora Generala no ha consentido en que corran a nuestro cargo ni tan siquiera el médico y la botica; de modo que vas a estar aquí como en casa de tu propia madre, si viviese. Nada te digo de la obligación en que te hallas de tratar a estas señoras con afabilidad y buenos modos, al tenor de tus buenos sentimientos, de que no dudo, y de los ejemplos de urbanidad y cortesía que te tengo dados; pues es lo menos que puedes y debes hacer en obsequio de personas tan principales y caritativas. A la tarde volveré yo por aquí, si mi señora la Condesa me da permiso para ello, y haré que te traigan ropa blanca, las cosas más urgentes que tengas que firmar, y cigarillos de papel. Dime si quieres algo más de tu casa o de la mía.

—¡Hombre!—respondió el Capitán.—Ya que eres tan bueno, tráeme un poco de algodón en rama y unos anteojos ahumados.

—¿Para qué?

—El algodón, para taparme las orejas y no oír palabras ociosas, y las gafas ahumadas, para que nadie lea en mis ojos las atrocidades que pienso.

—¡Vete al diantre!—respondió el Marqués, sin poder conservar su gravedad, como tampoco pudieron refrenar la risa Dª. Teresa ni Angustias.

Y, con esto, se despidió de ellas el potentado, dirigiéndoles las frases más cariñosas y expresivas, cual si llevara ya mucho tiempo de conocerlas y tratarlas.

—¡Excelente persona!—exclamó la viuda, mirando de reojo al Capitán.

—¡Muy buen señor!—dijo la gallega, guardándose una moneda de oro que el Marqués le había regalado.

—¡Un zascandil!—gruñó el herido, encarándose con la silenciosa Angustias.—¡Así es como las señoras mujeres quisieran que fuesen todos los hombres! ¡Ah, traidor! ¡Seráfico! ¡Cumplimentero! ¡Marica! ¡Tertuliano de monjas! ¡No me moriré yo sin que me pague esta mala partida que me ha jugado hoy, al dejarme en poder de mis enemigos! ¡En cuanto me ponga bueno, me despediré de él y de su oficina, y pretenderé una plaza de comandante de presidios, para vivir entre gentes que no me irriten con alardes de honradez y sensibilidad! Oiga usted, señorita Angustias: ¿quiere usted decirme por qué se está riendo de mí? ¿Tengo yo alguna danza de monos en la cara?

—¡Hombre! Me río pensando en lo muy feo que va usted a estar con los anteojos ahumados.

—¡Mejor que mejor! Así se librará V. del peligro de enamorarse de mí!—respondió furiosamente el Capitán.

Angustias soltó la carcajada; doña Teresa se puso verde, y la gallega rompió a decir, con la velocidad de diez palabras por segundo:

—¡Mi señorita no acostumbra a enamorarse de nadie! Desde que estoy acá ha dado calabazas a un boticario de la calle Mayor, que tiene coche; al abogado del pleito de la señora, que es millonario, aunque algo más viejo que usted, y a tres o cuatro paseantes del Buen Retiro...

—¡Cállate, Rosa!—dijo melancólicamente la madre.—¿No conoces que esas son... flores que nos echa el caballero Capitán? Por fortuna ya me ha explicado su señor primo todo lo que me importaba saber respecto del carácter de nuestro amabilísimo huésped! Me alegro, pues, de verle de tan buen humor; y ¡así esta pícara fatiga me permitiese a mi bromear también!

El Capitán se había quedado bastante mohino, y como excogitando alguna disculpa o satisfacción que dar a madre e hija. Pero sólo le ocurrió decir, con voz y cara de niño enfurruñado que se viene a razones:

—Angustias, cuando me duela menos esta condenada pierna, jugaremos al tute arrastrado... ¿Le parece a usted bien?

—Será para mí un señalado honor...—contestó la joven, dándole la medicina que le tocaba en aquel instante.—¡Pero cuente usted ahora, señor Capitán Veneno, con que le acusaré a usted las cuarenta!

Don Jorge la miró con ojos estúpidos y sonrió dulcemente por la primera vez de su vida.

PARTE TERCERA

HERIDAS EN EL ALMA

I. ESCARAMUZAS

Entre conversaciones y pendencias por este orden, pasaron quince o veinte días, y adelantó mucho la curación del Capitán. En la frente sólo le quedaba ya una breve cicatriz, y el hueso de la pierna se iba consolidando.

—¡Este hombre tiene carne de perro!—solía decir el facultativo.

—¡Gracias por el favor, matasanos de Lucifer!—respondía el Capitán en son de afectuosa franqueza.—¡Cuando salga a la calle, he de llevarlo a usted a los toros y a las riñas de gallos; pues es usted todo un hombre!... ¡Cuidado si tiene hígados para remendar cuerpos rotos!

Doña Teresa y su huésped habían acabado por tomarse mucho cariño, aunque siempre estaban peleándose. Negábale todos los días D. Jorge que tuviese hechura la concesión de la viudedad, lo cual sacaba de sus casillas a la guipuzcoana; pero a renglón seguido le invitaba a sentarse en la alcoba, y le decía que, ya que no con los títulos de General ni de Conde, había oído citar varias veces en la guerra civil al cabecilla Barbastro como a uno de los jefes carlistas más valientes y distinguidos y de sentimientos más humanos y caballerosos... Pero, cuando la veía triste y taciturna, por consecuencia de sus cuidados y achaques, se guardaba de darle bromas sobre el expediente, y la llamaba con toda naturalidad Generala y Condesa; cosa que la restablecía y alegraba en el acto; si ya no era que, como nacido en Aragón, y para recordar a la pobre viuda sus amores con el difunto carlista, le tarareaba jotas de aquella tierra, que acababan por entusiasmarla y por hacerla llorar y reír juntamente.

Estas amabilidades del Capitán Veneno, y sobre todo, el canto de la jota aragonesa, eran privilegio exclusivo en favor de la madre; pues tan luego que Angustias se acercaba a la alcoba, cesaban completamente, y el enfermo ponía cara de turco. Dijérase que odiaba de muerte a la hermosa joven, tal vez por lo mismo que nunca lograba disputar con ella, ni verla incomodada, ni que tomase por lo serio las atrocidades que él le decía, ni sacarla de aquella seriedad un poco burlona que el cuitado calificaba de constante insulto.

Era de notar, sin embargo, que cuando alguna mañana tardaba Angustias en entrar a darle los buenos días, el pícaro de D. Jorge preguntaba cien veces en su estilo de hombre tremendo:

—¿Y ésa? ¿Y doña Náuseas? ¿Y esa remolona? ¿No ha despertado aún su señoría? ¿Por qué ha permitido que se levante usted tan temprano, y no ha venido ella a traerme el chocolate? Dígame usted, señora doña Teresa: ¿está mala acaso la joven princesa de Santurce?

Todo esto, si se dirigía a la madre; y, si era a la gallega, decíale con mayor furia:

—¡Oye y entiende, monstruo de Mondoñedo! Dile a tu insoportable señorita que son las ocho y tengo hambre. ¡Que no es menester que venga tan peinada y reluciente como de costumbre! ¡Que de todos modos la detestaré con mis cinco sentidos! ¡Y, en fin, que, si no viene pronto, hoy no habrá tute!

El tute era una comedia, y hasta un drama diario. El Capitán lo jugaba mejor que Angustias; pero Angustias tenía más suerte, y los naipes acababan por salir volando hacia el techo o hacia la sala, desde las manos de aquel niño cuarentón, que no podía aguantar la graciosísima calma con que le decía la joven:

—¿Ve usted, señor Capitán Veneno, cómo soy yo la única persona que ha nacido en el mundo para acusarle a usted las cuarenta?

II. SE PLANTEA LA CUESTIÓN

Así las cosas, una mañana, sobre si debían abrirse o no los cristales de la reja de la alcoba, por hacer un magnífico día de primavera, mediaron entre D. Jorge y su hermosa enemiga palabras tan graves como las siguientes:

EL CAPITÁN.—¡Me vuelve loco el que no me lleve usted nunca la contraria, ni se incomode al oírme decir disparates! ¡Usted me desprecia! ¡Si fuera usted hombre, juro que habíamos de andar a cuchilladas!

ANGUSTIAS.—Pues si yo fuese hombre, me reiría de todo ese geniazo, lo mismo que me río siendo mujer. Y, sin embargo, seríamos buenos amigos.

EL CAPITÁN.—¡Amigos usted y yo! ¡Imposible! Usted tiene el don infernal de dominarme y exasperarme con su prudencia; yo no llegaría a ser nunca amigo de usted, sino su esclavo; y, por no serlo, le propondría a usted que nos batiéramos a muerte. Todo esto... siendo usted hombre. Siendo mujer como lo es...

ANGUSTIAS.—¡Continúe! ¡No me escatime galanterías!

EL CAPITÁN.—¡Sí, señora! ¡Voy a hablarle con toda franqueza! Yo he tenido siempre aversión instintiva a las mujeres, enemigas naturales de la fuerza y de la dignidad del hombre, como lo acreditan Eva, Armida, aquella otra bribona que peló a Sansón, y muchas otras que cita mi primo. Pero, si hay algo que me asuste más que una mujer, es una señora, y, sobre todo, una señorita inocente y sensible, con ojos de paloma y labios de rosicler, con talle de serpiente del Paraíso y voz de sirena engañadora, con manecitas blancas como azucenas que oculten garras de tigre, y lágrimas de cocodrilo, capaces de engañar y perder a todos los santos de la corte celestial... Así es que mi sistema constante se ha reducido a huir de ustedes... Porque, dígame qué armas tiene un hombre de mi hechura para tratar con una tirana de veinte abriles, cuya fuerza consiste en su propia debilidad. ¿Es decorosamente posible pegarle a una mujer? ¡De ningún modo! Pues, entonces, ¿qué camino le queda a uno, cuando conozca que tal o cual mocosilla, muy guapa y puesta en sus puntos, lo domina y gobierna, y lo lleva y lo trae como a un zarandillo?

ANGUSTIAS.—¡Lo que yo hago cuando usted me dice estas atrocidades tan graciosas! ¡Agradecerlas... y sonreír! Porque ya habrá usted observado que yo no soy llorona...; razón por la cual, en su retrato de las Angustias sobra aquello de las lágrimas de cocodrilo...

EL CAPITÁN.—¿Está usted viendo? ¡Esa respuesta no la daría Lucifer! ¡Sonreír! ¡Reírse de mí, es lo que hace usted continuamente! ¡Pues bien! Decía, cuando usted me ha clavado ese nuevo puñal, que de todas las damiselas que había temido encontrar en el mundo, la más terrible, la más odiosa para un hombre de mi temple...—perdóneme la franqueza—¡es usted! ¡Yo no recuerdo haber experimentado nunca la ira que siento cuando usted se sonríe al verme furioso! ¡Paréceme como que duda usted de mi valor, de la sinceridad de mis arrebatos, de la energía de mi carácter!

ANGUSTIAS.—Pues óigame usted a mí, ahora, y crea que le hablo con entera verdad. Muchos hombres he conocido ya en el mundo; alguno que otro me ha solicitado; de ninguno me he prendado todavía... Pero si yo hubiera de enamorarme con el tiempo, sería de algún indio bravo por el estilo de usted. ¡Tiene usted un genio hecho de molde para el mío!

EL CAPITÁN.—¡Vaya usted a los mismísimos diablos! ¡Generala! ¡Condesa! ¡Llame usted a su hija, y dígale que no me queme la sangre! En fin; ¡mejor es que no juguemos al tute! Conozco que no puedo con usted... Llevo algunas noches de no dormir, pensando en nuestros altercados, en las cosas duras que me obliga usted a decirle, en las irritantes bromas que me contesta, y en lo imposible que es el que usted y yo vivamos en paz, a pesar de lo muy agradecido que estoy a... la casa. ¡Ah! ¡Más me hubiera valido que me dejase usted morir en mitad de la calle!... ¡Es muy triste aborrecer, o no poder tratar como Dios manda a la persona que nos ha salvado la vida exponiendo la suya! ¡Afortunadamente, pronto podré mover esta pícara pierna; me iré a mi cuartito de la calle de Tudescos, a la oficina de mi seráfico pariente y a mi Casino de mi alma, y cesará este martirio a que me ha condenado usted con su cara, su cuerpo y sus acciones de serafín, y con su frialdad, sus bromas y su sonrisa de demonio! ¡Pocos días nos quedan de vernos!... Ya discurriré yo alguna manera de seguir tratando a solas a su mamá de usted, ora sea en casa de mi primo, ora por cartas, ora citándonos para tal o cual iglesia... Pero lo que es a usted, gloria mía, ¡no volveré a acercarme hasta que sepa que se ha casado!... ¿Qué digo? Entonces menos que nunca! En resumen... ¡déjeme usted en paz, o écheme mañana solimán en el chocolate!

El día que D. Jorge de Córdoba pronunció estas palabras, Angustias no se sonrió, sino que se puso grave y triste...

Reparó en ello el Capitán, y diose prisa a taparse el rostro con el embozo de la cama, murmurando para sí mismo:

—¡Me he fastidiado con decir que no quiero jugar al tute! Pero, ¿cómo volverme atrás? ¡Sería deshonrarme! ¡Nada! ¡Trague usted quina, señor Capitán Veneno! ¡Los hombres deben ser hombres!

Angustias, que había salido ya de la alcoba, no se enteró del arrepentimiento y tristeza que se revolcaban bajo las ropas de aquel lecho.

III. LA CONVALECENCIA

Sin novedad alguna que de notar sea, transcurrieron otros quince días, y llegó aquel en que nuestro héroe debía de abandonar el lecho, bien que con orden terminante de no moverse de una silla y de tener extendida sobre otra la pierna mala.

Sabedor de ello el Marqués de los Tomillares, cuya visita no había faltado ninguna mañana a D. Jorge, o, más bien dicho, a sus adorables enfermeras, con quienes se entendía mejor que con su áspero y rabioso primo, le envió a éste, al amanecer, un magnífico sillón-cama, de roble, acero y damasco, que había hecho construir con la anticipación debida.

Aquel lujoso mueble era toda una obra maestra, excogitada y dirigida por el minucioso aristócrata: estaba provisto de grandes ruedas que facilitarían la conducción del enfermo de una parte a otra, y articulado por medio de muchos resortes, que permitían darle forma, ora de lecho militar, ora de butaca más o menos trepada, con apoyo, en este último caso, para extender la pierna derecha, y con su mesilla, su atril, su pupitre, su espejo y otros adminículos de quita y pon, admirablemente acondicionados.

A las señoras les mandó, como todos los días, delicadísimos ramos de flores, y además, por extraordinario, un gran ramillete de dulces y doce botellas de Champagne, para que celebrasen la mejoría de su huésped. Regaló un hermoso reloj al médico y veinticinco duros a la criada, y con todo ello se pasó en aquella casa un verdadero día de fiesta, a pesar de que la respetable guipuzcoana estaba cada vez peor de salud.

Las tres mujeres se disputaron la dicha de pasear al Capitán Veneno en el sillón-cama: bebieron Champagne y comieron dulces, así los enfermos como los sanos, y aun el representante de la Medicina. El Marqués pronunció un largo discurso en favor de la institución del matrimonio, y el mismo D. Jorge se dignó reír dos o tres veces, haciendo burla de su pacientísimo primo, y cantar en público (o sea delante de Angustias) algunas coplas de jota aragonesa.

IV. MIRADA RETROSPECTIVA

Verdad es que desde la célebre discusión sobre el bello sexo, el Capitán había cambiado algo, ya que no de estilo ni de modales, a lo menos de humor... ¡Y quién sabe si de ideas y sentimientos! Conocíase que las faldas le causaban menos horror que al principio, y todos habían observado que aquella confianza y benevolencia que ya le merecía la señora de Barbastro iban trascendiendo a sus relaciones con Angustias.

Continuaba, eso sí, por terquedad aragonesa, más que por otra cosa, diciéndose su mortal enemigo, y hablándole con aparente acritud y a voces, como si estuviera mandando soldados; pero sus ojos la seguían y se posaban en ella con respeto, y, si por acaso se encontraba con la mirada (cada vez más grave y triste desde aquel día) de la impávida y misteriosa joven, parecían inquirir afanosamente qué gravedad y tristura eran aquéllas.

Angustias había dejado por su parte de provocar al Capitán y de sonreírse cuando le veía montar en cólera. Servíalo en silencio, y en silencio soportaba sus desvíos más o menos amargos y sinceros, hasta que él se ponía también grave y triste, y le preguntaba con cierta llaneza de niño bueno:

—¿Qué tiene usted? ¿Se ha incomodado conmigo? ¿Principia ya a pagarme el aborrecimiento de que tanto le he hablado?

—¡Dejémonos de tonterías, Capitán!—contestaba ella.—¡Demasiado hemos disparatado ya los dos..., hablando de cosas muy formales!

—¿Se declara usted, pues, en retirada?

—En retirada... ¿de qué?

—¡Toma! ¡Usted lo sabrá! ¿No me la echó de tan valiente y batalladora el día que me llamó indio bravo?

—Pues no me arrepiento de ello, amigo mío... Pero basta de despropósitos, y hasta mañana.

—¿Se va usted? ¡Eso no vale! ¡Eso es huir!—solía decirle entonces el muy taimado.

—¡Como usted quiera!...—respondía Angustias encogiéndose de hombros.—El caso es que me retiro...

—Y ¿qué voy a hacer ahora aquí, solo, toda la santa noche? ¡Repare usted en que son las siete!

—Ésa no es cuenta mía. Puede usted rezar, o dormirse, o hablar con mamá... Yo tengo que seguir arreglando el baúl de papeles de mi difunto padre... ¿Por qué no pide usted una baraja a Rosa, y hace solitarios?

—¡Sea usted franca!—exclamó un día el impenitente solterón, devorando con los ojos las blanquísimas y hoyosas manos de su enemiga.—¿Me guarda usted rencor porque, desde aquella mañana, no hemos vuelto a jugar al tute?

—¡Muy al contrario! ¡Alégrome de que hayamos dejado también esa broma!—respondió Angustias, escondiendo las manos en los bolsillos de la bata.

—Pues entonces, alma de Dios, ¿que quiere usted?

—Yo, señor don Jorge, no quiero nada.

—¿Por qué no me llama usted ya "Señor Capitán Veneno"?

—Porque he conocido que no merece usted ese nombre.

—¡Hola! ¡Hola! ¿Volvemos a las suavidades y a los elogios?—¿Qué sabe usted cómo soy yo por dentro?

—Lo que sé es que no llegará usted nunca a envenenar a nadie...

—¿Por qué? ¿Por cobardía?

—No, señor; sino porque es usted un pobre hombre, con muy buen corazón, al cual le ha puesto cadenas y mordaza, no sé si por orgullo o por miedo a su propia sensibilidad... Y, si no, que se lo pregunten a mi madre...

—¡Vaya! ¡vaya! ¡doblemos esa hoja! ¡Guárdese usted sus celebraciones como se guarda sus manecitas de marfil! ¡Esta chiquilla se ha propuesto volverme del revés!

—¡Mucho ganaría usted en que me lo propusiera y lo lograra, pues el revés de usted es el derecho! Pero no estamos en ese caso... ¿Qué tengo yo que ver en sus negocios?

—¡Trueno de Dios! ¡Pudo usted hacerse esa pregunta la tarde que se dejó fusilar por salvarme la vida!—exclamó D. Jorge con tanto ímpetu como si, en vez del agradecimiento, hubiese estallado en su corazón una bomba.

Angustias le miró muy contenta, y dijo con noble fogosidad:

—No estoy arrepentida de aquella acción: pues si mucho le admiré a usted al verlo batirse la tarde del 26 de Marzo, más le he admirado al oírlo cantar, en medio de sus dolores, la jota aragonesa, para distraer y alegrar a mi pobre madre.

—¡Eso es! Búrlese usted ahora de mi mala voz!

—¡Jesús, qué diantre de hombre!—¡Yo no me burlo de usted, ni el caso lo merece! ¡Yo he estado a punto de llorar, y he bendecido a usted desde lejos, cada vez que le he oído cantar aquellas coplas!...

—¡Lagrimitas!—¡Peor que peor!—¡Ah, señora doña Angustias! ¡Con usted hay que tener mucho cuidado!—¡Usted se ha propuesto hacerme decir ridiculeces y majaderías impropias de un hombre de carácter, para reírse luego de mí, y declararse vencedora!—Afortunadamente, estoy sobre aviso, y tan luego como me vea próximo a caer en sus redes, echaré a correr con la pierna rota y todo, y no pararé hasta Pekín!—¡Usted debe ser lo que llaman una coqueta!

—¡Y usted es un desventurado!

—¡Mejor para mí!

—¡Un hombre injusto, un salvaje, un necio...!

—¡Apriete usted! ¡Apriete usted!—¡Así me gusta!—¡Al fin vamos a pelearnos una vez!

—¡Un desagradecido!

—¡Eso no, caramba! ¡Eso no!

—Pues bien: ¡guárdese usted su agradecimiento, que yo, gracias a Dios, para nada lo necesito! Y, sobre todo, hágame el obsequio de no volver a sacarme estas conversaciones...

Tal dijo Angustias, volviéndole la espalda con verdadero enojo.

Y así quedaba siempre, de obscuro y embrollado, el importantísimo punto que, sin saberlo, discutían aquellos dos seres desde que se vieron por primera vez..., y que muy pronto iba a ponerse más claro que el agua.

V. PERIPECIA

El tan celebrado y jubiloso día en que se levantó el Capitán Veneno había de tener un fin asaz lúgubre y lamentable, cosa muy frecuente en la humana vida, según que más atrás, y por razones inversas a las de ahora, dijimos filosóficamente.

Estaba anocheciendo: el médico y el Marqués acababan de retirarse, y Angustias y Rosa habían salido también, por consejo de la muy complacida guipuzcoana, a rezar una Salve a la Virgen del Buen Suceso, que aún tenía entonces su iglesia en la Puerta del Sol, cuando el Capitán, a quien ya habían acostado de nuevo, oyó sonar la campanilla de la calle; y que Dª. Teresa abría el ventanillo y preguntaba: "¿Quién es?" y que luego decía, abriendo la puerta: "¿Cómo había yo de figurarme que viniese usted a estas horas? ¡Pase usted por aquí!"; y que una voz de hombre exclamaba, alejándose hacia las habitaciones interiores: "Siento mucho, señora..."

El resto de la frase se perdió en la distancia, y así quedó todo por algunos minutos, hasta que sonaron otra vez pasos, y oyóse al mismo hombre que decía, como despidiéndose: "Celebraré que usted se mejore y tranquilice...," y a doña Teresa que contestaba: "Pierda usted cuidado..."; después de lo cual volvió a sentirse abrir y cerrar la puerta, y reinó en la casa profundo silencio.

Conoció el Capitán que algún desagrado había ocurrido a la viuda, y hasta esperó que entrase a contárselo; pero al ver que no acontecía así, dedujo que el negocio sería del orden de los secretos domésticos, y abstúvose de interpelarla a voces, aunque le pareció oírla suspirar en el inmediato pasillo...

Volvieron a llamar en esto a la puerta de la calle, e instantáneamente la abrió doña Teresa, lo cual demostraba que no había dado un paso desde que se marchó la visita; y entonces se oyeron estas exclamaciones de Angustias:

—¿Por qué nos aguardabas con el picaporte en la mano?—¡Mamá!—¿Qué tienes? ¿Por qué lloras? ¿Por qué no me respondes?—¡Estás mala!—¡Jesús, Dios mío! ¡Rosa! ¡Ve corriendo y llama al doctor Sánchez! ¡Mi mamá se muere!—¡Ven! ¡Espera! Ayúdame a llevarla al sofá de la sala...—¿No ves que se está cayendo?—¡Pobre Madre mía! ¡Madre de mi alma! ¿Qué tienes, que no puedes andar?

Efectivamente: D. Jorge, desde la alcoba, vio entrar en la sala a doña Teresa casi arrastrando, colgada del cuello de su hija y de la criada, y con la cabeza caída sobre el pecho.

Acordose entonces Angustias de que el Capitán estaba en el mundo, y dio un grito furioso, encarose con él, y le dijo:

—¿Qué le ha hecho usted a mi madre?

—¡No! ¡No!... ¡Pobrecito! ¡Él no sabe nada!...—se apresuró a decir la enferma con amoroso acento.—Me he puesto mala yo sola... Ya se me va pasando...

El Capitán estaba rojo de indignación y de vergüenza.

—¡Ya lo está usted oyendo, señorita Angustias!—exclamó al fin en son muy amargo y triste.—¡Me ha calumniado usted inhumanamente! Pero, ¡ah! no... ¡Yo soy quien me he calumniado a mí mismo desde que estoy acá! ¡Merecida tengo esa injusticia de usted! ¡Doña Teresa!... ¡No haga usted caso de esa ingrata, y dígame que ya está buena del todo, o reviento aquí, donde me veo atado por el dolor y crucificado por mi enemiga!

A todo esto, la viuda, había sido colocada en el sofá, y Rosa atravesaba la calle en busca del doctor.

—Perdóneme usted, Capitán—dijo Angustias.—Considere que es mi madre, y que me la he encontrado muriéndose lejos de usted, a cuyo lado la dejé hace quince minutos... ¿Es que ha venido alguien durante mi ausencia?

El Capitán iba a responder que sí, cuando Dª. Teresa había ya contestado apresuradamente:

—¡No! ¡Nadie!... ¿No es verdad que nadie, señor don Jorge? Estas son cosas de nervios..., vapores..., ¡vejeces, y nada más que vejeces! Ya estoy bien, hija mía.

Llegado que hubo el médico, y tan pronto como pulsó a la viuda (a quien media hora antes dejó tan contenta y en casi regular estado), dijo que había que acostarla inmediatamente, y que tendría que guardar cama algún tiempo, hasta que cesase la gran conmoción nerviosa que acababa de experimentar... En seguida manifestó en secreto a Angustias y a D. Jorge que el mal de doña Teresa radicaba en el corazón, de lo cual tenía completa evidencia desde que la pulsó por primera vez la tarde del 26 de Marzo, y que semejantes afecciones, aunque no eran fáciles de curar enteramente, podían conllevarse largo tiempo a fuerza de reposo, bienestar, alegría moderada, buen trato y no sé cuántos otros prodigios..., cuya base principal era el dinero.

—¡El 26 de Marzo!—murmuró el Capitán.—¡Es decir, que yo tengo la culpa de todo lo que ocurre!

—¡La tengo yo!—dijo Angustias, como hablando consigo misma.

—¡No busquen ustedes la causa de las causas!—expuso melancólicamente el doctor Sánchez.—Para que haya culpa, tiene que preceder intención, y ustedes son incapaces de haber querido perjudicar a doña Teresa.

Los dos amnistiados se miraron con angelical asombro, al ver que la ciencia se devanaba los sesos para sacar deducciones tan obvias o tan impías; y, fijando luego su consideración en lo que verdaderamente les importaba entonces, dijéronse a un mismo tiempo:

—¡Hay que salvarla!

Aquello era principiar a entenderse.

VI

Catástrofe

Así que se marchó el médico, y después de largo debate, se tomó el acuerdo de poner la cama de la viuda en el gabinete, que, como ya hemos dicho, estaba situado en un extremo de la sala, frente por frente de la alcoba ocupada por D. Jorge.

—De esta manera—dijo la prudentísima Angustias—podréis veros y charlar los dos enfermicos, y nos será fácil a Rosa y a mí atender a ambos desde la sala, la noche que a cada una nos toque velaros.

Aquella noche se quedó Angustias, y nada ocurrió de particular. Doña Teresa se sosegó mucho a la madrugada, y dormitó cosa de una hora. El médico la encontró muy aliviada a la mañana siguiente; y, como pasó también el día cada vez más tranquila, la segunda noche se retiró Angustias a su cuarto después de las dos, cediendo a las tiernas súplicas de su madre y a las imperiosas órdenes del Capitán, y Rosa se quedó de enfermera... en la misma butaca, en la misma postura y con los mismos ronquidos que veló a D. Jorge la noche que lo hirieron.

Serían las tres y media de la mañana cuando nuestro caviloso héroe, que no dormía, oyó que D. Teresa respiraba muy trabajosamente y lo nombraba con voz entrecortada y sorda.

—Vecina, ¿me llama usted?—preguntó D. Jorge, disimulando su inquietud.

—Sí..., Capitán...—respondió la enferma.—Despierte usted con cuidado a Rosa, de modo que no lo oiga mi hija. Yo no puedo alzar más la voz...

—Pero ¿qué es eso? ¿Se siente usted mal?

—¡Muy mal! Y quiero hablar con usted a solas antes de morirme... Haga usted que Rosa lo coloque en el sillón de ruedas, y lo traiga aquí... Pero procure que no despierte mi pobre Angustias...

El Capitán ejecutó punto por punto lo que le decía Dª. Teresa, y al cabo de pocos instantes se hallaba a su lado.

La pobre viuda tenía una fiebre muy alta, y se ahogaba de fatiga. En su lívido rostro se veía ya impresa la indeleble marca de la muerte.

El Capitán estaba aterrado por la primera vez de su vida.

—Déjanos, Rosa...; pero no despiertes a la señorita Angustias!... ¡Dios querrá dejarme vivir hasta que amanezca, y entonces la llamaré para que nos despidamos!... Oiga usted, Capitán... ¡Me muero!

—¡Qué se ha de morir usted, señora!—respondió D. Jorge, estrechando la ardiente mano de la enferma.—Ésta es una congoja como la de ayer tarde... ¡Y, además, yo no quiero que se muera usted!

—Me muero, Capitán... Lo conozco... Inútil fuera llamar al médico... Llamaremos al confesor..., ¡eso sí!..., aunque se asuste mi pobre hija... Pero será cuando usted y yo acabemos de hablar... ¡Porque lo urgente ahora es que hablemos nosotros dos sin testigos!...

—¡Pues ya estamos hablando!—respondió el Capitán, atusándose los bigotes en señal de miedo.—¡Pídame usted la poca y mala sangre con que entré en esta casa y la mucha y muy rica que he criado en ella, y toda la derramaré con gusto!...

—Ya lo sé... Ya lo sé, amigo mío... usted es muy honrado, y nos quiere... Pues bien, mi querido Capitán; sépalo usted todo...

—Ayer tarde vino mi procurador, y me dijo que el Gobierno había decretado en contra el expediente de mi viudedad.

—¡Demonio! ¿Y por esa friolera se apura usted?—¡Me ha denegado a mí el Gobierno tantas instancias!

—Ya no soy ni Condesa ni Generala...—continuó la viuda.—¡Tenía usted mucha razón cuando me escatimaba esos títulos!

—¡Mejor que mejor! ¡Yo no soy tampoco General ni Marqués, y mi abuelo era lo uno y lo otro! Estamos iguales.

—Bien; pero es el caso que yo... yo... ¡estoy completamente arruinada! Mi padre y mi marido gastaron, defendiendo a D. Carlos, todo lo que tenían... Hasta hoy he vivido con el producto de mis alhajas, y hace ocho días vendí la última...: una gargantilla de perlas muy hermosa... ¡Rubor me causa hablar a usted de estas miserias!...

—¡Hable usted, señora! ¡Hable usted! ¡Todos hemos pasado apuros!—¡Si supiera usted los atranques en que a mí me ha metido el pícaro tute!

—¡Pero es que mi atranque no tiene remedio! Todos mis recursos y todo el porvenir de mi hija estaban cifrados en esa viudedad, que con el tiempo hubiera sido la orfandad de Angustias... Y hoy... la desgraciada no tiene porvenir, ni presente, ni dinero para enterrarme... Porque ha de saber usted que el abogado que me asesoraba, herido en su orgullo, de resultas de haberlo desdeñado la chica, o deseoso de aumentar nuestra desgracia, a fin de rendir la voluntad de Angustias y obligarla a casarse con él..., me envió anteanoche la cuenta de sus honorarios, al mismo tiempo que la fatal noticia... El procurador traía también la relación de los suyos, y me habló un lenguaje tan cruel, de parte del abogado, mezclando las palabras "desconfianza"..., "insolvencia"..., "ejecución", y yo no sé qué otras, que cegué y no vi, tiré de la gaveta, y le entregué todo lo que me pedía; es decir, todo lo que me quedaba, lo que me habían dado por la gargantilla de perlas, mi último dinero, mi último pedazo de pan... por consiguiente, desde anteanoche es Angustias tan pobre como las infelices que piden de puerta en puerta... ¡Y ella lo ignora! ¡Ella duerme tranquila en este instante! ¿Cómo, pues, no he de estar muriéndome?... ¡Lo raro es que no me muriera anteanoche!

—¡Pues no se muera por tan poca cosa!—repuso el Capitán con sudores de muerte, pero con la más noble efusión.—Ha hecho usted muy bien en hablarme... ¡Yo me sacrificaré viviendo entre faldas como un despensero de monjas!—¡Estaría escrito!—Cuando me ponga bueno, en lugar de irme a mi casa, traeré aquí mi ropa, mis armas y mis perros, y viviremos todos juntos hasta la consumación de los siglos...

—¡Juntos!—respondió lúgubremente la guipuzcoana.—¿Pues no oye usted que me estoy muriendo? ¿No lo ve usted? ¿Cree usted que yo le hubiera hablado de mis apuros pecuniarios, a no estar segura de que dentro de pocas horas me habré muerto?

—Entonces, señora... ¿qué es lo que quiere usted de mí?—preguntó horrorizado D. Jorge de Córdoba.—Porque dicho se está que para dispensarme el honor y el gusto de pedirme, o de encargarme que le pida a mi primo ese pobre barro que se llama dinero, no estaría usted pasando tanta fatiga, sabiendo lo mucho que estimamos a Vds., y conociéndonos, como creo que nos conoce...—¡Dinero no ha de faltarles a Vds. nunca, mientras yo viva! Por tanto, otra cosa es lo que usted quiere de mí, y le suplico que, antes de decir una palabra más, piense en la solemnidad de las circunstancias y en otras consideraciones muy atendibles.

—No le comprendo a usted, ni yo misma sé lo que quiero...—respondió Dª. Teresa con la sinceridad de una santa.—Pero póngase usted en mi lugar. Soy madre...; adoro a mi hija; voy a dejarla sola en el mundo...; no veo a mi lado en la hora de la muerte, ni tengo sobre el haz de la tierra persona alguna a quien encomendársela, como no sea a usted, que, en medio de todo, le demuestra cariño... En verdad, yo no sé de qué modo podrá usted favorecerla... ¡El dinero solo es muy frío, muy repugnante, muy horrible!... ¡Pero más horrible es todavía que mi pobre Angustias se vea obligada a ganarse con sus manos el sustento, a ponerse a servir, a pedir limosna!...—Justifícase, por consiguiente, que, al sentir que me muero, le haya llamado a usted para despedirme, y que, con las manos cruzadas y llorando por la última vez en mi vida, le diga a usted, desde el borde del sepulcro: "¡Capitán: sea usted el tutor, sea usted el padre, sea usted un hermano de mi pobre huérfana!... ¡Ampárela! ¡Ayúdela! ¡Defienda su vida y su honra! ¡Qué no se muera de hambre ni de tristeza! ¡Qué no esté sola en el mundo!... ¡Figúrese usted que hoy le nace una hija!"

—¡Gracias a Dios!—exclamó D. Jorge, dando palmotadas en los brazos del sillón de ruedas.—¡Haré por Angustias todo eso y mucho más! ¡Pero he pasado un rato cruel, creyendo iba usted a pedirme que me casara con la muchacha!

—¡Señor don Jorge de Córdoba! ¡Eso no lo pide ninguna madre! Ni mi Angustias toleraría que yo dispusiese de su noble y valeroso corazón!—dijo doña Teresa con tal dignidad, que el Capitán se quedó yerto de espanto.

Recobrose al cabo el pobre hombre, y expuso con la humildad del más cariñoso hijo, besando las manos de la moribunda:

—¡Perdón! ¡Perdón, señora! ¡Yo soy un insensato, un monstruo, un hombre sin educación que no sabe explicarse!... Mi ánimo no ha sido ofender a usted ni a Angustias... Lo que he querido advertir a usted lealmente, es que yo haría muy desgraciada a esa hermosa joven, modelo de virtudes, si llegase a casarme con ella; que yo no he nacido para amar ni para que me amen, ni para vivir acompañado, ni para tener hijos, ni para nada que sea dulce, tierno y afectuoso... Yo soy independiente como un salvaje, como una fiera, y el yugo del matrimonio me humillaría, me desesperaría, me haría dar botes que llegaran al cielo.—Por lo demás, ni ella me quiere, ni yo la merezco, ni hay para que hablar de este asunto.—En cambio, ¡hágame usted el favor de creer, por esta primera lágrima que derramo desde que soy hombre, y por estos primeros besos de mis labios, que todo lo que yo pueda agenciar en el mundo, y mis cuidados, y mi vigilancia, y mi sangre, serán para Angustias, a quien estimo, y quiero, y amo, y debo la vida..., y hasta quizá el alma!—Lo juro por esta santa medalla que mi madre llevó siempre al cuello... Lo juro por...—Pero ¡usted no me oye!... ¡Usted no me contesta! ¡Usted no me mira!—¡Señora! ¡Generala! ¡Doña Teresa!... ¿Se siente usted peor? ¡Ah, Dios mío! ¡Si me parece que se ha muerto! ¡Diablo y demonio! ¡Y yo sin poder moverme! ¡Rosa! ¡Rosa! ¡Agua! ¡Vinagre! ¡Un confesor! ¡Una cruz, y yo le recomendaré el alma como pueda!... Pero aquí tengo mi medalla... ¡Virgen Santísima! ¡Recibe en tu seno a mi segunda madre! Pues, señor, ¡estoy fresco! ¡Pobre Angustias! ¡Pobre de mí! ¡En buena me he metido por salir a cazar revolucionarios!

Todas aquellas exclamaciones estaban muy en su lugar. Doña Teresa había muerto al sentir en su mano los besos y las lágrimas del Capitán Veneno, y una sonrisa de suprema felicidad vagaba todavía por los entreabiertos labios del cadáver.

VII. MILAGROS DEL DOLOR

A los gritos del consternado huésped, seguidos de lastimeros ayes de la criada, despertó Angustias...—Medio se vistió, llena de espanto, y corrió hacia la habitación de su madre... Pero en la puerta halló atravesada la silla de ruedas de D. Jorge, el cual, con los brazos abiertos y los ojos casi fuera de las órbitas, le cerraba el paso, diciendo:

—¡No entre usted, Angustias! ¡No entre usted, o me levanto, aunque me muera!

—¡Mi pobre mamá! ¡Mi madre de mi alma!—¡Déjeme usted ver a mi madre!...—gimió la infeliz, pugnando por entrar.

—¡Angustias! ¡En el nombre de Dios, no entre ahora! Ya entraremos luego juntos... ¡Deje usted descansar un momento a la que tanto ha padecido!

—¡Mi madre ha muerto!—exclamó Angustias, cayendo de rodillas junto al sillón del Capitán.

—¡Pobre hija mía! ¡Llora conmigo cuanto quieras!—respondió D. Jorge, atrayendo hacia su corazón la cabeza de la pobre huérfana, y acariciándole el pelo con la otra mano.—¡Llora con el que no había llorado nunca, hasta hoy, que llora por ti... y por ella!...

Era tan extraordinaria y prodigiosa aquella emoción en un hombre como el Capitán Veneno, que Angustias, en medio de su horrible desgracia, no pudo menos de significarle aprecio, y gratitud, poniéndole una mano sobre el corazón...

Y así estuvieron abrazados algunos instantes aquellos dos seres que la felicidad nunca hubiera hecho amigos.

PARTE CUARTA

DE POTENCIA A POTENCIA

I. DE CÓMO EL CAPITÁN LLEGÓ A HABLAR SOLO

Quince días después del entierro de doña Teresa Carrillo de Albornoz, a eso de las once de una espléndida mañana del mes de las flores, víspera o antevíspera de San Isidro, nuestro amigo el Capitán Veneno se paseaba muy de prisa por la sala principal de la casa mortuoria, apoyado en dos hermosas y desiguales muletas de ébano y plata, regalo del marqués de los Tomillares; y aunque el mimado convaleciente estaba allí solo, y no había nadie ni en el gabinete ni en la alcoba, hablaba de vez en cuando a media voz, con la rabia y desabrimiento de costumbre.

—¡Nada! ¡Nada!... ¡Está visto!—exclamó por último, parándose en mitad de la habitación.—¡La cosa no tiene remedio! ¡Ando perfectísimamente! ¡Y hasta creo que andaría mejor sin estos palitroques! Es decir, que ya puedo marcharme a mi casa...

Aquí lanzó un gran resoplido, como si suspirase a su manera, y murmuró cambiando de tono:

—¡Puedo! ¡He dicho puedo!... ¿Qué es poder? Antes pensaba yo que el hombre podía hacer todo lo que quería, y ahora veo que ni tan siquiera puede querer lo que le acomoda... ¡Pícaras mujeres! ¡Bien me lo había yo temido desde que nací! ¡Y bien me lo figuré en cuanto me vi rodeado de faldas la noche del 26 de Marzo! ¡Inútil fue tu precaución, padre mío, de hacerme amamantar por una cabra! ¡Al cabo de los años mil, he venido a caer en manos de estas sayonas que te obligaron a suicidarte!... Pero ¡ah!, ¡yo me escaparé, aunque me deje el corazón en sus uñas!

En seguida miró el reloj, suspiró de nuevo, y dijo muy quedamente, como reservándose de sí propio:

—¡Las once y cuarto, y todavía no la he visto, aunque estoy levantado desde las seis!... ¡Qué tiempos aquellos en que me traía el chocolate y jugábamos al tute! Ahora siempre que llamo, entra la gallega... ¡Reventada sea "tan digna servidora", que diría el necio de mi primo! Pero, en cambio, luego darán las doce, y me avisarán que está el almuerzo... Iré al comedor, y me encontraré allí con una estatua vestida de luto, que ni habla, ni ríe, ni llora, ni come, ni bebe, ni sabe nada de lo que ocurre, nada de lo que su madre me contó aquella noche, nada de lo que va a suceder, si Dios no lo remedia... ¡Cree la muy orgullosa que está en su casa, y todo su afán es que acabe de ponerme bueno y me marche, para que mi compañía no la desdore en la opinión de las gentes! ¡Infeliz! ¿Cómo sacarla de su error? ¿Cómo decirle que la tengo engañada; que su madre no me entregó ningún dinero; que, desde hace quince días, todo lo que se gasta acá sale de mi propio bolsillo?—¡Ah! ¡Eso nunca! ¡Primero me dejo matar que decirle tal cosa!—Pero ¿qué hago? ¿Cómo no darle, antes o después, cuentas verdaderas o fingidas? ¿Cómo seguir así indefinidamente?—¡Ella no lo consentirá! ¡Ella me llamará a capítulo cuando gradúe que debe de habérseme acabado lo que suponga que poseía su madre, y entonces se armará en esta casa la de Dios es Cristo!

Por aquí iba en sus pensamientos don Jorge de Córdoba, cuando sonaron unos golpecitos en la puerta principal de la sala, seguidos de estas palabras de Angustias:

—¿Se puede entrar?

—¡Entre usted con cinco mil de a caballo!—gritó el Capitán, loco de alegría, corriendo a abrir la puerta y olvidando todas sus alarmas y reflexiones.—¡Ya era tiempo de que me hiciese usted una visita como antiguamente!—¡Aquí tiene usted al oso enjaulado y aburrido, deseando tener con quien pelear! ¿Quiere usted que echemos una mano al tute? Pero... ¿qué pasa? ¿Por qué me mira usted con esos ojos?

—Sentémonos y hablemos, Capitán...—dijo gravemente Angustias, cuyo hechicero rostro, pálido como la cera, expresaba la más honda emoción.

Don Jorge se retorció los bigotes, según hacía siempre que barruntaba tempestad, y sentose en el filo de una butaca, mirando a un lado y otro con aire y desasosiego de reo en capilla.

La joven tomó asiento muy cerca de él; reflexionó unos instantes, o bien reunió fuerzas para la ya presentida borrasca, y expuso al fin con imponderable dulzura:

II. BATALLA CAMPAL

—Señor de Córdoba: la mañana en que murió mi bendita madre, y cuando, cediendo a ruegos de usted, me retiraba a mi aposento, después de haberla amortajado, por haberse empeñado usted en quedarse solo a velarla, con una piedad y una veneración que no olvidaré jamás...

—¡Vamos, vamos, Angustias!...—¿Quién dijo miedo?—¡Cara feroz al enemigo!—¡Tenga usted valor para sobreponerse a esas cosas!

—Sabe usted que no me ha faltado hasta hoy...—respondió la joven con mayor calma.—Pero no se trata ahora de esta pena, con la cual vivo y viviré perpetuamente en santa paz, y a cuyo dulce tormento no renunciaría por nada del mundo... Se trata de contrariedades de otra índole, en que por fortuna caben alteraciones, y que van a tener en seguida total remedio...

—¡Quiéralo Dios!—rezó el capitán, viendo cada vez más cerca el nublado.

—Decía...—continuó Angustias—que aquella mañana me habló usted, sobre poco más o menos, así: "Hija mía..."

—¡Hombre! ¡Qué cosas dice uno! ¡Yo la llamé a usted "hija mía"!

—Déjame proseguir, señor don Jorge. "Hija mía...—exclamó usted con una voz que me llegó al alma:—en nada tiene usted que pensar por ahora más que en llorar y en pedir a Dios por su madre... Sabe usted que he asistido a tan santa mujer en sus últimos momentos... Con este motivo, me ha enterado de todos sus asuntos y hecho entrega del dinero que poseía, para que yo corra con entierro, lutos y demás, como tutor de usted, que me ha nombrado privadamente, y para librarla de cuidados en los primeros días de su dolor... Cuando se tranquilice usted, ajustaremos cuentas..."

—¿Y qué?—interrumpió el Capitán, frunciendo muchísimo el entrecejo, como si, a fuerza de parecer terrible, quisiese cambiar la efectividad de las cosas.—¿No he cumplido bien tales encargos? ¿He hecho alguna locura? ¿Cree usted que he despilfarrado su herencia?... ¿No era justo costear entierro mayor a aquella ilustre señora? O ¿acaso le ha referido a usted ya algún chismoso que le he puesto en la sepultura una gran lápida con sus títulos de Generala y de Condesa? Pues lo de la lápida ha sido capricho mío personal, y tenía pensado rogar a usted que me permitiera pagarla de mi dinero! ¡No he podido resistir a la tentación de proporcionar a mi noble amiga el gusto y la gala de usar entre los muertos los dictados que no le permitieron llevar los vivos!

—Ignoraba lo de la lápida...—profirió Angustias con religiosa gratitud, cogiendo y estrechando una mano de don Jorge, a pesar de los esfuerzos que hizo éste por retirarla.—¡Dios se lo pague a usted!—¡Acepto ese regalo, en nombre de mi pobre madre y en el mío!—Pero, aun así y todo, ha hecho usted muy mal, sumamente mal, en engañarme respecto de otros puntos; y, si antes me hubiera enterado de ello, antes habría venido a pedirle a usted cuentas.

—¿Y podrá saberse, mi querida señorita, en qué la he engañado a usted?—se atrevió todavía a preguntar D. Jorge, no concibiendo que Angustias supiese cosas que sólo a él, y momentos antes de expirar, había referido doña Teresa.

—Me engañó usted aquella triste mañana...—respondió severamente la joven,—al decirme que mi madre le había entregado no sé qué cantidad...

—¿Y en qué se funda vuestra señoría para desmentir con esa frescura a todo un Capitán de ejército, a un hombre honrado, a una persona mayor?—gritó con fingida vehemencia D. Jorge, procurando meter la cosa a barato y armar camorra para salir de aquel mal negocio.

—Me fundo—respondió Angustias sosegadamente—en la seguridad, adquirida después, de que mi madre no tenía ningún dinero cuando cayó en cama.

—¿Cómo que no? ¡Estas chiquillas se lo quieren saber todo! ¿Pues ignora usted que doña Teresa acababa de enajenar una joya de muchísimo mérito?...

—Sí... sí... ¡ya sé!... Una gargantilla de perlas con broches de brillantes..., por la cual le dieron quinientos duros...

—¡Justamente! ¡Una gargantilla de perlas... como nueces, de cuyo importe nos queda todavía mucho oro que ir gastando!... ¿Quiere usted que se lo entregue ahora mismo? ¿Desea usted encargarse ya de la administración de su hacienda? ¿Tal mal le va con mi tutoría?

—¡Qué bueno es usted, Capitán!... Pero ¡que imprudente a la vez!—repuso la joven.—Lea usted esta carta, que acabo de recibir, y verá dónde estaban los quinientos duros desde la tarde en que mi madre cayó herida de muerte...

El Capitán se puso más colorado que una amapola; pero aun sacó fuerzas de flaqueza, y exclamó, echándola de muy furioso...

—¡Conque es decir que yo miento! ¡Conque un papelucho merece más crédito que yo! ¡Conque de nada me sirve toda una vida de formalidad, en que he tenido palabra de rey!

—Le sirve a usted, señor D. Jorge, para que yo le agradezca más y más el que, por mí, y sólo por mí, haya faltado esta vez a esa buena costumbre...

—¡Veamos qué dice la carta!—replicó el Capitán, por ver si hallaba en ella medio de cohonestar la situación.—¡Probablemente será alguna pamplina!

La carta era del abogado o asesor de la difunta Generala, y decía así:

"Señorita Doña Angustias Barbastro.

"Muy señora mía y estimada amiga:

"Acabo de recibir extraoficialmente la triste noticia del óbito de su señora madre (Q. S. G. H.), y acompaño a usted en su legítimo sentimiento, deseándole fuerzas físicas y morales para sufrir tan inapelable y rudo golpe de la Superioridad que regula los destinos humanos.

"Dicho esto, que no es fórmula oratoria de cortesía, sino expresión del antiguo y alegado afecto que le profesa mi alma, tengo que cumplir con usted otro deber sagrado, cuyo tenor es el siguiente:

"El procurador o agente de negocios de su difunta madre, al notificarme hoy la penosa nueva, me ha dicho que, cuando, hace dos semanas, fue a poner en su conocimiento la desfavorable resolución del expediente de la viudedad, y a presentarle las notas de nuestros honorarios, tuvo ocasión de comprender que la señora poseía apenas el dinero suficiente para satisfacerlos, como por desventura los satisfizo en el acto, con un apresuramiento en que creí ver nuevas señales del amargo desvío que ya me había usted demostrado con anterioridad...

"Ahora bien, mi querida Angustias: atorméntame mucho la idea de si estará usted pasando apuros y molestias en tan agravantes circunstancias, por la exagerada presteza con que su mamá me hizo efectiva aquella suma (reducido precio de las seis solicitudes, cuyo borrador le escribí y hasta copié en limpio), y pido a usted su consentimiento previo para devolver el dinero, y aun para agregar todo lo demás que usted necesite y yo posea.

"No es culpa mía si no tengo personalidad suficiente ni otros títulos que un amor tan grande como sin correspondencia, al hacer a usted semejante ofrecimiento, que le suplico acepte, en debida forma, de su apasionado y buen amigo, atento y seguro servidor, que besa sus pies,

"Tadeo Jacinto de Pajares."

—¡Mire usted aquí un abogado a quien yo le voy a cortar el pescuezo!—exclamó D. Jorge, levantando la carta sobre su cabeza.—¡Habrá infame! ¡Habrá judío! ¡Habrá canalla!... Asesina a la buena señora hablándole de insolvencia, y de ejecución, al pedirle los honorarios, para ver si la obligaba a darle la mano de usted; y ahora quiere comprar esa misma mano con el dinero que le sacó por haber perdido el asunto de la viudedad... ¡Nada, nada! ¡Corro en su busca! ¡A ver! ¡Alárgueme usted esas muletas!—¡Rosa! ¡mi sombrero!... (Es decir: ve a mi casa y di que te lo den.) O si no, tráeme (que ahí estará en la alcoba) mi gorra de cuartel... ¡y el sable!—Pero no... ¡no traigas el sable! ¡Con las muletas me basta y sobra para romperle la cabeza!

—Márchate, Rosa..., y no hagas caso; que éstas son chanzas del Sr. D. Jorge...—expusó Angustias, haciendo pedazos la carta.—Y usted Capitán, siéntese y óigame...—se lo suplico.—Yo desprecio al señor abogado con todos sus mal adquiridos millones, y ni le he contestado, ni le contestaré.—¡Cobarde y avaro, imaginó desde luego que podría hacer suya a una mujer como yo, sólo con defender de balde en las oficinas nuestra mala causa!...—No hablemos más, ni ahora ni nunca, del indigno viejo...

—¡Pues no hablemos tampoco de ninguna otra cosa!—añadió el ladino Capitán, logrando alcanzar las muletas y comenzando a pasearse aceleradamente cual si huyera de la interrumpida discusión.

—Pero, amigo mío...—observó con sentido acento la joven.—Las cosas no pueden quedar así...

—¡Bien! ¡Bien! Ya hablaremos de eso. Lo que ahora interesa es almorzar, pues yo tengo muchísima hambre... Y ¡qué fuerte me ha dejado la pierna ese zorro viejo de doctor! ¡Ando como un gamo! Dígame usted, cara de cielo, ¿a cómo estamos hoy?

—¡Capitán!—exclamó Angustias con enojo.—¡No me moveré de esta silla hasta que me oiga usted, y resolvamos el asunto que aquí me ha traído!

—¿Qué asunto? ¡Vaya!... ¡Déjeme usted a mi de canciones!... Y, a propósito de canciones... ¡Juro a usted no volver a cantar en toda mi vida la jota aragonesa! ¡Pobre Generala! ¡Cómo se reía al oírme!

—¡Señor de Córdoba!...—insistió Angustias con mayor acritud.—¡Vuelvo a suplicar a usted que preste alguna atención a un caso en que están comprometidas mi honra y mi dignidad!...

—¡Para mí no tiene usted nada comprometido!—respondió D. Jorge, tirando al florete con la más corta de las muletas.—¡Para mí es usted la mujer más honrada y digna que Dios ha criado!

—¡No basta serlo para usted! ¡Es necesario que opine lo mismo todo el mundo! Siéntese usted, pues, y escúcheme, o envío a llamar a su señor primo, el cual, a fuer de hombre de conciencia, pondrá término a la vergonzosa situación en que me hallo.

—¡Le digo a usted que no me siento! Estoy harto de camas, de butacas y de sillas... Sin embargo, puede usted hablar cuanto guste...—replicó D. Jorge, dejando de tirar al florete; pero quedándose en primera guardia.

—Poco será lo que le diga...—profirió Angustias, volviendo a su grave entonación,—y ese poco... ya se le habrá ocurrido a usted desde el primer momento. Señor Capitán: hace quince días que sostiene usted esta casa; usted pagó el entierro de mi madre; usted me ha costeado los lutos; usted me ha dado el pan que he comido... Hoy no puedo abonarle lo que lleva gastado, como se lo abonaré con el tiempo...; pero sepa usted que desde ahora mismo...

—¡Rayos y culebrinas! ¡Pagarme usted a mí! ¡Pagarme ella!...—gritó el Capitán con tanto dolor como furia, levantando en alto las muletas, hasta llegar con la mayor al techo de la sala.—¡Esta mujer se ha propuesto matarme!—¡Y para eso quiere que la oiga!...—¡Pues no la oigo a usted! ¡Se acabó la conferencia!—¡Rosa! ¡El almuerzo!—Señorita: en el comedor la aguardo...—Hágame el obsequio de no tardar mucho.

—¡Buen modo tiene usted de respetar la memoria de mi madre! ¡Bien cumple los encargos que le hizo en favor de esta pobre huérfana! ¡Vaya un interés que se toma por mi honor y por mi reposo!...—exclamó Angustias con tal majestad, que D. Jorge se detuvo como el caballo a quien refrenan; contempló un momento a la joven; arrojó las muletas lejos de sí; volvió a sentarse en la butaca, y dijo, cruzándose de brazos:

—¡Hable usted hasta la consumación de los siglos!

—Decía...—continuó Angustias, así que se hubo serenado—que desde hoy cesará la absurda situación creada por la imprudente generosidad de usted. Ya está usted bueno, y puede trasladarse a su casa...

—¡Bonito arreglo!—interrumpió don Jorge, tapándose luego la boca como arrepentido de la interrupción.

—¡El único posible!—replicó Angustias.

—¿Y qué hará usted en seguida, alma de Dios?—gritó el Capitán.—¿Vivir del aire, como los camaleones?

—Yo... ¡figúrese usted!... Venderé casi todos los muebles y ropas de la casa...

—¡Que valen cuatro cuartos!—volvió a interrumpir D. Jorge, paseando una mirada despreciativa por las cuatro paredes de la habitación, no muy desmanteladas, a la verdad.

—¡Valgan lo que valieren!—repuso la huérfana con mansedumbre.—Ello es que dejaré de vivir a costa de su bolsillo de usted, o de la caridad de su señor primo.

—¡Eso no! ¡canastos! ¡Eso no! Mi primo no ha pagado nada!—rugió el Capitán con suma nobleza.—¡Pues no faltaba más, estando yo en el mundo!—Cierto es que el pobre Álvaro...—yo no quiero quitarle su mérito,—en cuanto supo la fatal ocurrencia se brindó a todo..., es decir, ¡a muchísimo más de lo que usted puede figurarse!... Pero yo le contesté que la hija de la condesa de Santurce sólo podía admitir favores (o sea hacerlos ella misma, en el mero hecho de admitirlos) de su tutor D. Jorge de Córdoba, a cuyos cuidados la confió la difunta.—El hombre conoció la razón, y entonces me reduje a pedirle prestados, nada más que prestados, algunos maravedises, a cuenta del sueldo que gano en su contaduría.—Por consiguiente, señorita Angustias, puede usted tranquilizarse en ese particular, aunque tenga más orgullo que D. Rodrigo en la horca.

—Me es lo mismo...—balbuceó la joven—supuesto que yo he de pagar al uno o al otro, cuando...

—¿Cuando qué?—¡Ésa es toda la cuestión!—Dígame usted cuándo...

—¡Hombre!... Cuando, a fuerza de trabajar, y con la ayuda de Dios misericordioso, me abra camino en esta vida...

—¡Caminos, canales y puertos!—voceó el Capitán.—¡Vamos, señora! ¡No diga usted simplezas!—¡Usted trabajar! ¡Trabajar con esas manos tan bonitas, que no me cansaba de mirar cuando jugábamos al tute!—Pues, ¿a qué estoy yo en el mundo, si la hija de doña Teresa Carrillo, ¡de mi única amiga!, ha de coger una aguja, o una plancha, o un demonio, para ganarse un pedazo de pan?

—Bien: dejemos todo eso a mi cuidado y al tiempo...—replicó Angustias, bajando los ojos.—Pero, entretanto quedamos en que usted me dispensará el favor de marcharse hoy...—¿No es verdad que se marchará usted?

—¡Dale que dale!—Y ¿por qué ha de ser verdad? ¿Por qué he de irme, si no me va mal aquí?

—Porque ya está usted bueno; ya puede andar por la calle, como anda por la casa, y no parece bien que sigamos viviendo juntos...

—¡Pues figúrese usted que esta casa fuera de huéspedes!... ¡Ea! ¡Ya lo tiene usted arreglado todo! ¡Así no hay que vender muebles ni nada! Yo le pago a usted mi pupilaje; ustedes me cuidan... ¡y en paz! Con los dos sueldos que reúno hay de sobra para que todos lo pasemos muy bien, puesto que en adelante no me formarán causas por desacato, ni volveré a perder nada al tute, como no sea la paciencia... cuando me gane usted muchos juegos seguidos... ¿Quedamos conformes?

—¡No delire usted, Capitán!—profirió Angustias, con voz melancólica.—Usted no ha entrado en esta casa como pupilo ni nadie creería que estaba usted en ella en tal concepto; ni yo quiero que lo esté... ¡No tengo yo edad ni condiciones para ama de huéspedes!... Prefiero ganar un jornal cosiendo o bordando.

—¡Y yo prefiero que me ahorquen!—gritó el Capitán.

—Es usted muy compasivo...—prosiguió la huérfana,—y le agradezco con toda mi alma lo que padece al ver que en nada puede ayudarme... Pero ésta es la vida, éste es el mundo, ésta es la ley de la sociedad.

—¿Qué me importa a mí la sociedad?

—¡A mí me importa mucho! Entre otras razones, porque sus leyes son un reflejo de la ley de Dios.

—¡Conque es ley de Dios que yo no pueda mantener a quien quiero!

—Lo es, señor Capitán, en el mero hecho de estar la sociedad dividida en familias...

—¡Yo no tengo familia, y, por consiguiente, puedo disponer libremente de mi dinero!

—Pero yo no debo aceptarlo. La hija de un hombre de bien que se apellidaba Barbastro, y de una mujer de bien que se apellidaba Carrillo, no puede vivir a expensas de un cualquiera...

—¡Luego yo soy para usted un cualquiera!...

—Y un cualquiera de los peores... para el caso de que se trata, supuesto que es usted soltero, todavía joven, y nada santo... de reputación.

—¡Mire usted, señorita!—exclamó resueltamente el Capitán, después de breve pausa, como quien va a epilogar y resumir una intrincada controversia.—La noche que ayudé a bien morir a su madre de usted le dije honradamente y con mi franqueza habitual (para que aquella buena señora no se muriese en un error, sino a sabiendas de lo que pasaba), que yo, el Capitán Veneno, pasaría por todo en este mundo, menos por tener mujer e hijos.—¿Lo quiere usted más claro?

—¿Y a mí qué me cuenta usted?—respondió Angustias con tanta dignidad como gracia.—¿Cree usted, por ventura, que yo le estoy pidiendo indirectamente su blanca mano?

—¡No, señora!—se apresuró a contestar D. Jorge, ruborizándose hasta lo blanco de los ojos.—¡La conozco a usted demasiado para suponer tal majadería!—Además, ya hemos visto que usted desprecia novios millonarios, como el abogado de la famosa carta...—¿Qué digo? La propia doña Teresa me dio la misma contestación que usted, cuando le revelé mi inquebrantable propósito de no casarme nunca... Pero yo le hablo a usted de esto para que no extrañe ni lleve a mal el que, estimándola a usted como la estimo, y queriéndola como la quiero... (¡porque yo la quiero a usted muchísimo más de lo que se figura!), no corte por lo sano y diga: "¡Basta de requilorios, hija del alma! ¡Casémonos, y aquí paz y después gloria!"

—¡Es que no bastaría que usted lo dijese!...—contestó la joven con heroica frialdad.—Sería menester que usted me gustara.

—¿Estamos ahí ahora?—bramó el Capitán, dando un brinco.—Pues ¿acaso no le gusto yo a usted?

—¿De dónde saca usted semejante probabilidad, caballero don Jorge?—repuso Angustias implacablemente.

—¡Déjeme usted a mí de probabilidades ni de latines!—tronó el pobre discípulo de Marte.—¡Yo sé lo que me digo! ¡Lo que aquí pasa, hablando mal y pronto, es que no puedo casarme con usted, ni vivir de otro modo en su compañía, ni abandonarla a su triste suerte!... Pero créame usted, Angustias: ni usted es una extraña para mí, ni yo lo soy para usted..., ¡y el día que yo supiera que usted ganaba ese jornal que dice; que usted servía en una casa ajena; que usted trabajaba con sus manecitas de nácar..., que usted tenía hambre..., o frío, o... (¡Jesús! ¡No quiero pensarlo!), le pegaba fuego a Madrid, o me saltaba la tapa de los sesos!—Transija usted, pues; y, ya que no acepte el que vivamos juntos como dos hermanos (porque el mundo lo mancha todo con sus ruines pensamientos), consienta que le señale una pensión anual, como la señalan los Reyes o los ricos a las personas dignas de protección y ayuda...

—Es que usted, señor don Jorge, no tiene nada de rico ni de Rey.

—¡Bueno! Pero usted es para mí una reina, y debo y quiero pagarle el tributo voluntario con que suelen sostener los buenos súbditos a los reyes proscritos...

—Basta de reyes y de reinas, mi Capitán...—prosiguió Angustias con el triste reposo de la desesperación.—Usted no es, ni puede ser para mi otra cosa que un excelente amigo de los buenos tiempos, a quien siempre recordaré con gusto. Digámonos adiós, y déjeme siquiera la dignidad en la desgracia.

—¡Eso es! ¡Y yo, entretanto, me bañaré en agua de rosas, con la idea de que la mujer que me salvó la vida, exponiendo la suya, está pasando las de Caín! ¡Yo tendré la satisfacción de pensar en que la única hija de Eva de quien he gustado, a quien he querido, a quien... adoro con toda mi alma, carece de lo más necesario, trabaja para alimentarse malamente, vive en una guardilla, y no recibe de mí ningún socorro, ningún consuelo!...

—¡Señor Capitán!—interrumpió Angustias solemnemente.—Los hombres que no pueden casarse, y que tienen la nobleza de reconocerlo y de proclamarlo, no deben hablar de adoración a las señoritas honradas. Conque lo dicho: mande usted por un carruaje, despidámonos como personas decentes, y ya sabrá usted de mí cuando me trate mejor la fortuna.

—¡Ay, Dios mío de mi alma! ¡Qué mujer ésta!—clamó el Capitán, tapándose el rostro con las manos.—¡Bien me lo temí todo desde que le eché la vista encima! ¡Por algo dejé de jugar al tute con ella! ¡Por algo he pasado tantas noches sin dormir!—¿Hase visto apuro semejante al mío? ¿Cómo la dejo desamparada y sola, si la quiero más que a mi vida? ¿Ni cómo me caso con ella, después de tanto como he declamado contra el matrimonio? ¿Qué dirían de mí en el Casino? ¿Qué dirían los que me encontrasen en la calle con una mujer de bracete, o en casa, dándole la papilla a un rorro?—¡Niños a mí! ¡Yo bregar con muñecos! ¡Yo oírlos llorar! ¡Yo temer a todas horas que estén malos, que se mueran, que se los lleve el aire!—Angustias... ¡créame usted por Jesucristo vivo! ¡Yo no he nacido para esas cosas!—¡Viviría tan desesperado, que, por no verme y oírme, pediría usted a voces el divorcio o quedarse viuda!...—¡Ah! ¡Tome usted mi consejo! ¡No se case conmigo, aunque yo quiera!

—Pero, hombre...—expuso la joven, retrepándose en su butaca con admirable serenidad. ¡Usted se lo dice todo!—¿De dónde saca usted que yo deseo que nos casemos; que yo aceptaría su mano; que yo no prefiero vivir sola, aunque para ello tenga que trabajar día y noche, como trabajan otras muchas huérfanas?

—¿Que de dónde lo saco?—respondió el Capitán con la mayor ingenuidad del mundo.—¡De la naturaleza de las cosas! ¡De que los dos nos queremos! ¡De que los dos nos necesitamos! ¡De que no hay otro arreglo para que un hombre como yo y una mujer como usted vivan juntos!—¿Cree usted que yo no lo conozco; que no lo había pensado ya; que a mí me son indiferentes su honra y su nombre?—Pero he hablado por hablar, por huir de mi propia convicción, por ver si escapaba al terrible dilema que me quita el sueño, y hallaba un modo de no casarme con usted..., como al cabo tendré que casarme, si se empeña en quedarse sola...

—¡Sola! ¡Sola!...—repitió donosamente Angustias.—Y ¿por qué no mejor acompañada? ¿Quién le dice a usted que no encontraré yo con el tiempo un hombre de mi gusto, que no tenga horror al matrimonio?

—¡Angustias! ¡Doblemos esa hoja!—gritó el Capitán, poniéndose de color de azufre.

—¿Por qué doblarla?

—¡Doblémosla, digo!...; y sepa usted desde ahora, que me comeré el corazón del temerario que la pretenda... Pero hago muy mal en incomodarme sin fundamento alguno... ¡No soy tan tonto que ignore lo que nos sucede!... ¿Quiere usted saberlo? Pues es muy sencillo. ¡Los dos nos queremos!... Y no me diga usted que me equivoco, ¡porque eso sería faltar a la verdad! Y allá va la prueba. ¡Si usted no me quisiera a mí, no la querría yo a usted!... ¡Lo que yo hago es pagar! ¡Y le debo a usted tanto!... ¡Usted, después de haberme salvado la vida, me ha asistido como una Hermana de la Caridad; usted ha sufrido con paciencia todas las barbaridades que, por librarme de su poder seductor, le he dicho durante cincuenta días; usted ha llorado en mis brazos cuando se murió su madre; usted me está aguantando hace una hora!... En fin... ¡Angustias!... Transijamos... Partamos la diferencia... ¡Diez años de plazo le pido a usted! Cuando yo cumpla el medio siglo, y sea ya otro hombre, enfermo, viejo y acostumbrado a la idea de la esclavitud, nos casaremos sin que nadie se entere, y nos iremos fuera de Madrid, al campo, donde no haya público, donde nadie pueda burlarse del antiguo Capitán Veneno... Pero, entretanto, acepte usted, con la mayor reserva, sin que lo sepa alma viviente, la mitad de mis recursos... Usted vivirá aquí, y yo en mi casa. Nos veremos... siempre delante de testigos: por ejemplo, en alguna tertulia formal. Todos los días nos escribiremos. Yo no pasaré jamás por esta calle, para que la maledicencia no murmure..., y, únicamente el día de Finados, iremos juntos al cementerio, con Rosa, a visitar a doña Teresa...

Angustias no pudo menos de sonreírse al oír este supremo discurso del buen Capitán. Y no era burlona aquella sonrisa, sino gozosa, como un deseado albor de esperanza, como el primer reflejo del tardío astro de la felicidad, que ya iba acercándose a su horizonte... Pero, mujer al cabo, aunque tan digna y sincera como la que más, supo reprimir su naciente alegría, y dijo con simulada desconfianza y con la entereza propia de un recato verdaderamente pudoroso:

—¡Hay que reírse de las extravagantes condiciones que pone usted a la concesión de su no solicitado anillo de boda!—¡Es usted cruel en regatear al menesteroso limosnas que tiene la altivez de no pedir, y que por nada de este mundo aceptaría! Pues añada usted que, en la presente ocasión, se trata de una joven..., no fea ni desvergonzada, a quien está usted dando calabazas hace una hora, como si ella le hubiese requerido de amores.—Terminemos, por consiguiente, tan odiosa conversación, no sin que antes lo perdone yo a usted y hasta le dé las gracias por su buena, aunque mal expresada voluntad... ¿Llamo ya a Rosa para que vaya por el coche?

—¡Todavía no, cabeza de hierro! ¡Todavía no!—respondió el Capitán, levantándose con aire muy reflexivo, como si estuviese buscando forma a un pensamiento abstruso y delicado.—Ocúrreseme otro medio de transacción, que será el último...; ¿entiende usted, señora aragonesa? ¡El último que este otro aragonés se permitirá indicarle!...—Mas, para ello, necesito que antes me responda usted con lealtad a una pregunta..., después de haberme alargado las muletas, a fin de marcharme sin hablar más palabra, en el caso de que se niegue usted a lo que pienso proponerle...

—Pregunte usted y proponga...—dijo Angustias, alargándole las muletas con indescriptible donaire.

Don Jorge se apoyó, o, mejor dicho, se irguió sobre ellas, y, clavando en la joven una mirada pesquisidora, rígida, imponente, la interrogó con voz de magistrado:

—¿Le gusto a usted? ¿Le parezco aceptable, presciendiendo de estos palitroques, que tiraré muy pronto? ¿Tenemos base sobre que tratar? ¿Se casaría usted conmigo inmediatamente, si yo me resolviera a pedirle su mano, bajo la anunciada condición, que diré luego?

Angustias conoció que se jugaba el todo por el todo... Pero, aun así, púsose también de pie, y dijo con su nunca desmentido valor:

—Señor don Jorge: esa pregunta es una indignidad, y ningún caballero la hace a las que considera señoras. ¡Basta ya de ridiculeces!... ¡Rosa! ¡Rosa! El señor de Córdoba te llama...

Y, hablando así, la magnánima joven se encaminó hacia la puerta principal de la habitación, después de hacer una fría reverencia al endiablado Capitán.

Éste la atajó en mitad de su camino, gracias a la más larga de sus muletas, que extendió horizontalmente hasta la pared, como un gladiador que se va a fondo, y entonces exclamó con humildad inusitada:

—¡No se marche usted, por la memoria de aquella que nos ve desde el cielo! ¡Me resigno a que no conteste usted a mi pregunta, y paso a proponerle la transacción!... ¡Estará escrito que no se haga más que lo que usted quiera! Pero tú, Rosita, ¡márchate con cinco mil demonios, que ninguna falta nos haces aquí!

Angustias que pugnaba por apartar la valla interpuesta a su paso, se detuvo al oír la sentida invocación del Capitán, y mirole fijamente a los ojos, sin volver hacia él más que la cabeza y con un indefinible aire de imperio, de seducción y de impasibilidad.—¡Nunca la había visto D. Jorge tan hermosa ni tan expresiva! ¡Entonces sí que parecía una reina!

—Angustias...—continuó diciendo, o más bien tartamudeando aquel héroe de cien combates, de quien tanto se prendó la joven madrileña al verlo revolverse como un león entre cientos de balas.—¡Bajo una condición precisa, inmutable, cardinal, tengo el honor de pedirle su mano, para que nos casemos cuando usted diga; mañana..., hoy..., en cuanto arreglemos los papeles..., lo más pronto posible; pues yo no puedo vivir ya sin usted!...

La joven dulcificó su mirada, y comenzó a pagar a D. Jorge aquel verdadero heroísmo con una sonrisa tierna y deliciosa.

—¡Pero repito que es bajo una condición!...—se apresuró a añadir el pobre hombre, conociendo que la mirada y la sonrisa de Angustias empezaba a trastornarlo y derretirlo.

—¿Bajo qué condición?—preguntó la joven con hechicera calma, volviéndose del todo hacia él, y fascinándole con los torrentes de luz de sus negros ojos.

—¡Bajo la condición—balbuceó el catecúmeno—de que si tenemos hijos... los echaremos a la Inclusa! ¡Oh! ¡Lo que es en esto no cederé jamás! ¿Acepta usted? ¡Dígame que sí, por María Santísima!

—Pues ¿no he de aceptar, señor Capitán Veneno?—respondió Angustias soltando la carcajada.—¡Usted mismo irá a echarlos!... ¿Qué digo?... ¡Iremos los dos juntos! ¡Y los echaremos sin besarlos ni nada! ¡Jorge!... ¿Crees tú que los echaremos?

Tal dijo Angustias, mirando a D. Jorge de Córdoba con angelical arrobamiento.

El pobre Capitán se sintió morir de ventura; un río de lágrimas brotó de sus ojos, y exclamó estrechando entre sus brazos a la gallarda huérfana:

—¡Conque estoy perdido!

—¡Completísimamente perdido, señor Capitán Veneno!—replicó Angustias.—Así, pues, vamos a almorzar; luego jugaremos al tute; y, a la tarde, cuando venga el Marqués, le preguntaremos si quiere ser padrino de nuestra boda, cosa que el buen señor está deseando, en mi concepto, desde la primera vez que nos vio juntos.

III. ETIAMSI OMNES

Una mañana del mes de Mayo de 1852, es decir, cuatro años después de la escena que acabamos de reseñar, cierto amigo nuestro (el mismo que nos ha referido la presente historia) paró su caballo a la puerta de una antigua casa con honores de palacio, situada en la Carrera de San Francisco de la villa y corte; entregó las bridas al lacayo que lo acompañaba, y preguntó al levitón animado que le salió al encuentro en el portal:

—¿Está en su oficina D. Jorge de Córdoba?

—El caballero—dijo en asturiano la interrogada pieza de paño—pregunta, a lo que imagino, por el excelentísimo señor Marqués de los Tomillares...

—¿Cómo así? ¿Mi querido Jorge es ya Marqués?—replicó el apeado jinete.—¿Murió al fin el bueno de don Álvaro? ¡No extrañe usted que lo ignorase, pues anoche llegué a Madrid, después de año y medio de ausencia!...

—El señor marqués don Álvaro—dijo solemnemente el servidor, quitándose la galoneada tartera que llevaba por gorra—falleció hace ocho meses, dejando por único y universal heredero a su señor primo y antiguo Contador de esta casa, don Jorge de Córdoba, actual Marqués de los Tomillares...

—Pues bien: hágame usted el favor de avisar que le pasen recado de que aquí está su amigo T...

—Suba el caballero... En la biblioteca lo encontrará. Su Excelencia no gusta de que le anunciemos las visitas, sino de que dejemos entrar a todo el mundo como a Pedro por su casa.

—Afortunadamente...—exclamó para sí el visitante, subiendo la escalera—yo me sé de memoria la casa, aunque no me llamo Pedro... ¡Conque en la biblioteca!..., ¿eh? ¡Quién había de decir que el Capitán Veneno se metiese a sabio!

Recorrido que hubo aquella persona varias habitaciones, encontrando al paso a nuevos sirvientes que se limitaban a repetirle: El señor está en la biblioteca..., llegó al fin a la historiada puerta de tal aposento, la abrió de pronto, y quedó estupefacto al ver el grupo que se ofreció ante su vista.

En medio de la estancia hallábase un hombre puesto a cuatro pies sobre la alfombra: encima de él estaba montado un niño como de tres años, espoleándole con los talones, y otro niño como de año y medio, colocado delante de su despeinada cabeza, le tiraba de la corbata, como de un ronzal, diciéndole borrosamente:

—¡Arre, mula!$body3$,
  false
),
(
  'c0000001-0000-4000-8000-000000000005',
  'Cuentos de amor, de locura y de muerte',
  'Horacio Quiroga',
  'book',
  'intermediate',
  49119,
  'Spanish',
  '/covers/cuentos-de-amor-locura-muerte.svg',
  array['Book']::text[],
  $prev4$UNA ESTACION DE AMOR

Primavera

Era el martes de carnaval. Nébel acababa de entrar en el corso, ya al oscurecer, y mientras deshacía un paquete de serpentinas, miró al carruaje de delante. Extrañado de una cara que no había visto la tarde anterior, preguntó a sus compañeros:

—¿Quién es? No parece fea.

—¡Un demonio! Es lindísima. Creo que sobrina, o cosa así, del doctor Arrizabalaga. Llegó ayer, me parece...

Nébel fijó entonces atentamente los ojos en la hermosa criatura. Era una chica muy joven aún, acaso no más de catorce años, pero completamente núbil. Tenía, bajo el cabello muy oscuro, un rostro de suprema blancura, de ese blanco mate y raso que es patrimonio exclusivo de los cutis muy finos. Ojos azules, largos, perdiéndose hacia las sienes en el cerco de sus negras pestañas. Acaso$prev4$,
  '4 hours',
  $body4$UNA ESTACION DE AMOR

Primavera

Era el martes de carnaval. Nébel acababa de entrar en el corso, ya al oscurecer, y mientras deshacía un paquete de serpentinas, miró al carruaje de delante. Extrañado de una cara que no había visto la tarde anterior, preguntó a sus compañeros:

—¿Quién es? No parece fea.

—¡Un demonio! Es lindísima. Creo que sobrina, o cosa así, del doctor Arrizabalaga. Llegó ayer, me parece...

Nébel fijó entonces atentamente los ojos en la hermosa criatura. Era una chica muy joven aún, acaso no más de catorce años, pero completamente núbil. Tenía, bajo el cabello muy oscuro, un rostro de suprema blancura, de ese blanco mate y raso que es patrimonio exclusivo de los cutis muy finos. Ojos azules, largos, perdiéndose hacia las sienes en el cerco de sus negras pestañas. Acaso un poco separados, lo que da, bajo una frente tersa, aire de mucha nobleza o de gran terquedad. Pero sus ojos, así, llenaban aquel semblante en flor con la luz de su belleza. Y al sentirlos Nébel detenidos un momento en los suyos, quedó deslumbrado.

—¡Qué encanto!—murmuró, quedando inmóvil con una rodilla sobre al almohadón del surrey. Un momento después las serpentinas volaban hacia la victoria. Ambos carruajes estaban ya enlazados por el puente colgante de cintas, y la que lo ocasionaba sonreía de vez en cuando al galante muchacho.

Mas aquello llegaba ya a la falta de respeto a personas, cochero y aún carruaje: sobre el hombro, la cabeza, látigo, guardabarros, las serpentinas llovían sin cesar. Tanto fué, que las dos personas sentadas atrás se volvieron y, bien que sonriendo, examinaron atentamente al derrochador.

—¿Quiénes son?—preguntó Nébel en voz baja.

—El doctor Arrizabalaga; cierto que no lo conoces. La otra es la madre de tu chica... Es cuñada del doctor.

Como en pos del examen, Arrizabalaga y la señora se sonrieran francamente ante aquella exuberancia de juventud, Nébel se creyó en el deber de saludarlos, a lo que respondió el terceto con jovial condescencia.

Este fué el principio de un idilio que duró tres meses, y al que Nébel aportó cuanto de adoración cabía en su apasionada adolescencia. Mientras continuó el corso, y en Concordia se prolonga hasta horas increíbles, Nébel tendió incesantemente su brazo hacia adelante, tan bien, que el puño de su camisa, desprendido, bailaba sobre la mano.

Al día siguiente se reprodujo la escena; y como esta vez el corso se reanudaba de noche con batalla de flores, Nébel agotó en un cuarto de hora cuatro inmensas canastas. Arrizabalaga y la señora se reían, volviéndose a menudo, y la joven no apartaba casi sus ojos de Nébel. Este echó una mirada de desesperación a sus canastas vacías; mas sobre el almohadón del surrey quedaban aún uno, un pobre ramo de siemprevivas y jazmines del país. Nébel saltó con él por sobre la rueda del surrey, dislocóse casi un tobillo, y corriendo a la victoria, jadeante, empapado en sudor y el entusiasmo a flor de ojos, tendió el ramo a la joven. Ella buscó atolondradamente otro, pero no lo tenía. Sus acompañantes se rían.

—¡Pero loca!—le dijo la madre, señalándole el pecho—¡ahí tienes uno!

El carruaje arrancaba al trote. Nébel, que había descendido del estribo, afligido, corrió y alcanzó el ramo que la joven le tendía, con el cuerpo casi fuera del coche.

Nébel había llegado tres días atrás de Buenos Aires, donde concluía su bachillerato. Había permanecido allá siete años, de modo que su conocimiento de la sociedad actual de Concordia era mínimo. Debía quedar aún quince días en su ciudad natal, disfrutados en pleno sosiego de alma, si no de cuerpo; y he ahí que desde el segundo día perdía toda su serenidad. Pero en cambio ¡qué encanto!

—¡Qué encanto!—se repetía pensando en aquel rayo de luz, flor y carne femenina que había llegado a él desde el carruaje. Se reconocía real y profundamente deslumbrado—y enamorado, desde luego.

¡Y si ella lo quisiera!... ¿Lo querría? Nébel, para dilucidarlo, confiaba mucho más que en el ramo de su pecho, en la precipitación aturdida con que la joven había buscado algo para darle. Evocaba claramente el brillo de sus ojos cuando lo vió llegar corriendo, la inquieta espectativa con que lo esperó, y—en otro orden, la morbidez del joven pecho, al tenderle el ramo.

¡Y ahora, concluído! Ella se iba al día siguiente a Montevideo. ¿Qué le importaba lo demás, Concordia, sus amigos de antes, su mismo padre? Por lo menos iría con ella hasta Buenos Aires.

Hicieron, efectivamente, el viaje juntos, y durante él, Nébel llegó al más alto grado de pasión que puede alcanzar un romántico muchacho de 18 años, que se siente querido. La madre acogió el casi infantil idilio con afable complacencia, y se reía a menudo al verlos, hablando poco, sonriendo sin cesar, y mirándose infinitamente.

La despedida fué breve, pues Nébel no quiso perder el último vestigio de cordura que le quedaba, cortando su carrera tras ella.

Volverían a Concordia en el invierno, acaso una temporada. ¿Iría él? "¡Oh, no volver yo!" Y mientras Nébel se alejaba, tardo, por el muelle, volviéndose a cada momento, ella, de pecho sobre la borda, la cabeza un poco baja, lo seguía con los ojos, mientras en la planchada los marineros levantaban los suyos risueños a aquel idilio—y al vestido, corto aún, de la tiernísima novia.

Verano

El 13 de junio Nébel volvió a Concordia, y aunque supo desde el primer momento que Lidia estaba allí, pasó una semana sin inquietarse poco ni mucho por ella. Cuatro meses son plazo sobrado para un relámpago de pasión, y apenas si en el agua dormida de su alma, el último resplandor alcanzaba a rizar su amor propio. Sentía, sí, curiosidad de verla. Pero un nimio incidente, punzando su vanidad, lo arrastró de nuevo. El primer domingo, Nébel, como todo buen chico de pueblo, esperó en la esquina la salida de misa. Al fin, las últimas acaso, erguidas y mirando adelante, Lidia y su madre avanzaron por entre la fila de muchachos.

Nébel, al verla de nuevo, sintió que sus ojos se dilataban para sorber en toda su plenitud la figura bruscamente adorada. Esperó con ansia casi dolorosa el instante en que los ojos de ella, en un súbito resplandor de dichosa sorpresa, lo reconocerían entre el grupo.

Pero pasó, con su mirada fría fija adelante.

—Parece que no se acuerda más de ti—le dijo un amigo, que a su lado había seguido el incidente.

—¡No mucho!—se sonrió él.—Y es lástima, porque la chica me gustaba en realidad.

Pero cuando estuvo solo se lloró a sí mismo su desgracia. ¡Y ahora que había vuelto a verla! ¡Cómo, cómo la había querido siempre, él que creía no acordarse más! ¡Y acabado! ¡Pum, pum, pum!—repetía sin darse cuenta, con la costumbre del chico.—¡Pum! ¡todo concluído!

De golpe: ¿Y si no me hubiera visto?... ¡Claro! ¡pero claro! Su rostro se animó de nuevo, acogiéndose con plena convicción a una probabilidad como esa, profundamente razonable.

A las tres golpeaba en casa del doctor Arrizabalaga. Su idea era elemental: consultaría con cualquier mísero pretexto al abogado, y entretanto acaso la viera. Una súbita carrera por el patio respondió al timbre, y Lidia, para detener el impulso, tuvo que cogerse violentamente a la puerta vidriera. Vió a Nébel, lanzó una exclamación, y ocultando con sus brazos la liviandad doméstica de su ropa, huyó más velozmente aún.

Un instante después la madre abría el consultorio, y acogía a su antiguo conocido con más viva complacencia que cuatro meses atrás. Nébel no cabía en sí de gozo, y como la señora no parecía inquietarse por las preocupaciones jurídicas de Nébel, éste prefirió también un millón de veces tal presencia a la del abogado.

Con todo, se hallaba sobre ascuas de una felicidad demasiado ardiente y, como tenía 18 años, deseaba irse de una vez para gozar a solas, y sin cortedad, su inmensa dicha.

—¡Tan pronto, ya!—le dijo la señora.—Espero que tendremos el gusto de verlo otra vez... ¿No es verdad?

—¡Oh, sí, señora!

—En casa todos tendríamos mucho placer... ¡supongo que todos! ¿Quiere que consultemos?—se sonrió con maternal burla.

—¡Oh, con toda el alma!—repuso Nébel.

—¡Lidia! ¡Ven un momento! Hay aquí una persona a quien conoces.

Nébel había sido visto ya por ella; pero no importaba.

Lidia llegó cuando él estaba de pie. Avanzó a su encuentro, los ojos centelleantes de dicha, y le tendió un gran ramo de violetas, con adorable torpeza.

—Si a usted no le molesta—prosiguió la madre—podría venir todos los lunes... ¿qué le parece?

—¡Que es muy poco, señora!—repuso el muchacho—Los viernes también... ¿me permite?

La señora se echó a reir.

—¡Qué apurado! Yo no sé... veamos qué dice Lidia. ¿Qué dices, Lidia?

La criatura, que no apartaba sus ojos rientes de Nébel, le dijo ¡sí! en pleno rostro, puesto que a él debía su respuesta.

—Muy bien: entonces hasta el lunes, Nébel.

Nébel objetó:

—¿No me permitiría venir esta noche? Hoy es un día extraordinario...

—¡Bueno! ¡Esta noche también! Acompáñalo, Lidia.

Pero Nébel, en loca necesidad de movimiento, se despidió allí mismo, y huyó con su ramo cuyo cabo había deshecho casi, y con el alma proyectada al último cielo de la felicidad.

II

Durante dos meses, todos los momentos en que se veían, todas las horas que los separaban, Nébel y Lidia se adoraron. Para él, romántico hasta sentir el estado de dolorosa melancolía que provoca una simple garúa que agrisa el patio, la criatura aquella, con su cara angelical, sus ojos azules y su temprana plenitud, debía encarnar la suma posible de ideal. Para ella, Nébel era varonil, buen mozo e inteligente. No había en su mutuo amor más nube para el porvenir que la minoría de edad de Nébel. El muchacho, dejando de lado estudios, carreras y superfluidades por el estilo, quería casarse. Como probado, no había sino dos cosas: que a él le era absolutamente imposible vivir sin su Lidia, y que llevaría por delante cuanto se opusiese a ello. Presentía—o más bien dicho, sentía—que iba a escollar rudamente.

Su padre, en efecto, a quien había disgustado profundamente el año que perdía Nébel tras un amorío de carnaval, debía apuntar las íes con terrible vigor. A fines de Agosto, habló un día definitivamente a su hijo:

—Me han dicho que sigues tus visitas a lo de Arrizabalaga. ¿Es cierto? Porque tú no te dignas decirme una palabra.

Nébel vió toda la tormenta en esa forma de dignidad, y la voz le tembló un poco.

—Si no te dije nada, papá, es porque sé que no te gusta que hable de eso.

—¡Bah! cómo gustarme, puedes, en efecto, ahorrarte el trabajo... Pero quisiera saber en qué estado estás. ¿Vas a esa casa como novio?

—Sí.

—¿Y te reciben formalmente?

—C-creo que sí.

El padre lo miró fijamente y tamborileó sobre la mesa.

—¡Está bueno! ¡Muy bien!... Oyeme, porque tengo el deber de mostrarte el camino. ¿Sabes tú bien lo que haces? ¿Has pensado en lo que puede pasar?

—¿Pasar?... ¿qué?

—Que te cases con esa muchacha. Pero fíjate: ya tienes edad para reflexionar, al menos. ¿Sabes quién es? ¿De dónde viene? ¿Conoces a alguien que sepa qué vida lleva en Montevideo?

—¡Papá!

—¡Sí, qué hacen allá! ¡Bah! no pongas esa cara... No me refiero a tu... novia. Esa es una criatura, y como tal no sabe lo que hace. ¿Pero sabes de qué viven?

—¡No! Ni me importa, porque aunque seas mi padre...

—¡Bah, bah, bah! Deja eso para después. No te hablo como padre sino como cualquier hombre honrado pudiera hablarte. Y puesto que te indigna tanto lo que te pregunto, averigua a quien quiera contarte, qué clase de relaciones tiene la madre de tu novia con su cuñado, pregunta!

—¡Sí! Ya sé que ha sido...

—Ah, ¿sabes que ha sido la querida de Arrizabalaga? ¿Y que él u otro sostienen la casa en Montevideo? ¡Y te quedas tan fresco!

—¡...!

—¡Sí, ya sé, tu novia no tiene nada que ver con esto, ya sé! No hay impulso más bello que el tuyo... Pero anda con cuidado, porque puedes llegar tarde!... ¡No, no, cálmate! No tengo ninguna idea de ofender a tu novia, y creo, como te he dicho, que no está contaminada aún por la podredumbre que la rodea. Pero si la madre te la quiere vender en matrimonio, o más bien a la fortuna que vas a heredar cuando yo muera, díle que el viejo Nébel no está dispuesto a esos tráficos, y que antes se lo llevará el diablo que consentir en eso. Nada más te quería decir.

El muchacho quería mucho a su padre a pesar del carácter duro de éste; salió lleno de rabia por no haber podido desahogar su ira, tanto más violenta cuanto que él mismo la sabía injusta. Hacía tiempo ya que no ignoraba esto: la madre de Lidia había sido querida de Arrizabalaga en vida de su marido, y aún cuatro o cinco años después. Se veían aún de tarde en tarde, pero el viejo libertino, arrebujado ahora en sus artritis de enfermizo solterón, distaba mucho de ser respecto de su cuñada lo que se pretendía; y si mantenía el tren de madre e hija, lo hacía por una especie de compasión de ex amante, rayana en vil egoísmo, y sobre todo para autorizar los chismes actuales que hinchaban su vanidad.

Nébel evocaba a la madre; y con un extremecimiento de muchacho loco por las mujeres casadas, recordaba cierta noche en que hojeando juntos y reclinados una Illustration, había creído sentir sobre sus nervios súbitamente tensos, un hondo hálito de deseo que surgía del cuerpo pleno que rozaba con él. Al levantar los ojos, Nébel había visto la mirada de ella, en lánguida imprecisión de mareo, posarse pesadamente sobre la suya.

¿Se había equivocado? Era terriblemente histérica, pero con rara manifestación desbordante; los nervios desordenados repiqueteaban hacia adentro, y de aquí la súbita tenacidad en un disparate, el brusco abandono de una convicción; y en los prodromos de las crisis, la obstinación creciente, convulsiva, edificándose a grandes bloques de absurdos. Abusaba de la morfina, por angustiosa necesidad y por elegancia. Tenía treinta y siete años; era alta, con labios muy gruesos y encendidos, que humedecía sin cesar. Sin ser grandes, los ojos lo parecían por un poco hundidos y tener pestañas muy largas; pero eran admirables de sombra y fuego. Se pintaba. Vestía, como la hija, con perfecto buen gusto, y era ésta, sin duda, su mayor seducción. Debía de haber tenido, como mujer, profundo encanto; ahora la histeria había trabajado mucho su cuerpo—siendo, desde luego, enferma del vientre. Cuando el latigazo de la morfina pasaba, sus ojos se empañaban, y de la comisura de los labios, del párpado globoso, pendía una fina redecilla de arrugas. Pero a pesar de ello, la misma histeria que le deshacía los nervios era el alimento, un poco mágico, que sostenía su tonicidad.

Quería entrañablemente a Lidia; y con la moral de las histéricas burguesas, hubiera envilecido a su hija para hacerla feliz—esto es, para proporcionarle aquello que habría hecho su propia felicidad.

Así, la inquietud del padre de Nébel a este respecto tocaba a su hijo en lo más hondo de sus cuerdas de amante. ¿Cómo había escapado Lidia? Porque la limpidez de su cutis, la franqueza de su pasión de chica que surgía con adorable libertad de sus ojos brillantes, eran, ya no prueba de pureza, sino de escalón de noble gozo por el que Nébel ascendía triunfal a arrancar de una manotada a la planta podrida la flor que pedía por él.

Esta convicción era tan intensa, que Nébel jamás la había besado. Una tarde, después de almorzar, en que pasaba por lo de Arrizabalaga, había sentido loco deseo de verla. Su dicha fué completa, pues la halló sola, en batón, y los rizos sobre las mejillas. Como Nébel la retuvo contra la pared, ella, riendo y cortada, se recostó en el muro. Y el muchacho, a su frente, tocándola casi, sintió en sus manos inertes la alta felicidad de un amor inmaculado, que tan fácil le habría sido manchar.

¡Pero luego, una vez su mujer! Nébel precipitaba cuanto le era posible su casamiento. Su habilitación de edad, obtenida en esos días, le permitía por su legítima materna afrontar los gastos. Quedaba el consentimiento del padre, y la madre apremiaba este detalle.

La situación de ella, sobrado equívoca en Concordia, exigía una sanción social que debía comenzar, desde luego, por la del futuro suegro de su hija. Y sobre todo, la sostenía el deseo de humillar, de forzar a la moral burguesa, a doblar las rodillas ante la misma inconveniencia que despreció.

Ya varias veces había tocado el punto con su futuro yerno, con alusiones a "mi suegro"... "mi nueva familia"... "la cuñada de mi hija". Nébel se callaba, y los ojos de la madre brillaban entonces con más fuego.

Hasta que un día la llama se levantó. Nébel había fijado el 18 de octubre para su casamiento. Faltaba más de un mes aún, pero la madre hizo entender claramente al muchacho que quería la presencia de su padre esa noche.

—Será difícil—dijo Nébel después de un mortificante silencio—. Le cuesta mucho salir de noche... No sale nunca.

—¡Ah!—exclamó sólo la madre, mordiéndose rápidamente el labio. Otra pausa siguió, pero ésta ya de presagio.

—Porque usted no hace un casamiento clandestino ¿verdad?

—¡Oh!—se sonrió difícilmente Nébel—. Mi padre tampoco lo cree.

—¿Y entonces?

Nuevo silencio cada vez más tempestuoso.

—¿Es por mí que su señor padre no quiere asistir?

—¡No, no señora!—exclamó al fin Nébel, impaciente—. Está en su modo de ser... Hablaré de nuevo con él, si quiere.

—¿Yo, querer?—se sonrió la madre dilatando las narices—. Haga lo que le parezca... ¿Quiere irse, Nébel, ahora? No estoy bien.

Nébel salió, profundamente disgustado. ¿Qué iba a decir a su padre? Éste sostenía siempre su rotunda oposición a tal matrimonio, y ya el hijo había emprendido las gestiones para prescindir de ella.

—Puedes hacer eso, mucho más, y todo lo que te dé la gana. ¡Pero mi consentimiento para que esa entretenida sea tu suegra, ¡jamás!

Después de tres días Nébel decidió aclarar de una vez ese estado de cosas, y aprovechó para ello un momento en que Lidia no estaba.

—Hablé con mi padre—comenzó Nébel—y me ha dicho que le será completamente imposible asistir.

La madre se puso un poco pálida, mientras sus ojos, en un súbito fulgor, se estiraban hacia las sienes.

—¡Ah! ¿Y por qué?

—No sé—repuso con voz sorda Nébel.

—Es decir... ¿que su señor padre teme mancharse si pone los pies aquí?

—No sé—repitió él con inconsciente obstinación.

—¡Es que es una ofensa gratuita la que nos hace ese señor! ¿Qué se ha figurado?—añadió con voz ya alterada y los labios temblantes.—¿Quién es él para darse ese tono?

Nébel sintió entonces el fustazo de reacción en la cepa profunda de su familia.

—¡Qué es, no sé!—repuso con la voz precipitada a su vez—pero no sólo se niega a asistir, sino que tampoco da su consentimiento.

—¿Qué? ¿qué se niega? ¿Y por qué? ¿Quién es él? ¡El más autorizado para esto!

Nébel se levantó:

—Señora...

Pero ella se había levantado también.

—¡Sí, él! ¡Usted es una criatura! ¡Pregúntele de dónde ha sacado su fortuna, robada a sus clientes! ¡Y con esos aires! ¡Su familia irreprochable, sin mancha, se llena la boca con eso! ¡Su familia!... ¡Dígale que le diga cuántas paredes tenía que saltar para ir a dormir con su mujer, antes de casarse! ¡Sí, y me viene con su familia!... ¡Muy bien, váyase; estoy hasta aquí de hipocresías! ¡Que lo pase bien!

III

Nébel vivió cuatro días vagando en la más honda desesperación. ¿Oué podía esperar después de lo sucedido? Al quinto, y al anochecer, recibió una esquela:

"Octavio: Lidia está bastante enferma, y sólo su presencia podría calmarla.

María S. de Arrizabalaga."

Era una treta, no tenía duda. Pero si su Lidia en verdad...

Fué esa noche y la madre lo recibió con una discreción que asombró a Nébel, sin afabilidad excesiva, ni aire tampoco de pecadora que pide disculpa.

—Si quiere verla...

Nébel entró con la madre, y vió a su amor adorado en la cama, el rostro con esa frescura sin polvos que dan únicamente los 14 años, y el cuerpo recogido bajo las ropas que disimulaban notablemente su plena juventud.

Se sentó a su lado, y en balde la madre esperó a que se dijeran algo: no hacían sino mirarse y reir.

De pronto Nébel sintió que estaban solos, y la imagen de la madre surgió nítida: "se va para que en el transporte de mi amor reconquistado, pierda la cabeza y el matrimonio sea así forzoso". Pero en ese cuarto de hora de goce final que le ofrecían adelantado y gratis a costa de un pagaré de casamiento, el muchacho, de 18 años, sintió—como otra vez contra la pared—el placer sin la más leve mancha, de un amor puro en toda su aureola de poético idilio.

Sólo Nébel pudo decir cuán grande fué su dicha recuperada en pos del naufragio. El también olvidaba lo que fuera en la madre explosión de calumnia, ansia rabiosa de insultar a los que no lo merecen. Pero tenía la más fría decisión de apartar a la madre de su vida una vez casados. El recuerdo de su tierna novia, pura y riente en la cama de que se había destendido una punta para él, encendía la promesa de una voluptuosidad íntegra, a la que no había robado ni el más pequeño diamante.

A la noche siguiente, al llegar a lo de Arrizabalaga, Nébel halló el zaguán oscuro. Después de largo rato, la sirvienta entreabrió la vidriera:

—No están las señoras.

—¿Han salido?—preguntó extrañado.

—No, se van a Montevideo... Han ido al Salto a dormir abordo.

—¡Ah!—murmuró Nébel aterrado. Tenía una esperanza aún.

—¿El doctor? ¿Puedo hablar con él?

—No está, se ha ido al club después de comer...

Una vez solo en la calle oscura, Nébel levantó y dejó caer los brazos con mortal desaliento: ¡Se acabó todo! Su felicidad, su dicha reconquistada un día antes, perdida de nuevo y para siempre! Presentía que esta vez no había redención posible. Los nervios de la madre habían saltado a la loca, como teclas, y él no podía hacer ya nada más.

Comenzaba a lloviznar. Caminó hasta la esquina, y desde allí, inmóvil bajo el farol, contempló con estúpida fijeza la casa rosada. Dió una vuelta a la manzana, y tornó a detenerse bajo el farol. ¡Nunca, nunca!

Hasta las once y media hizo lo mismo. Al fin se fué a su casa y cargó el revólver. Pero un recuerdo lo detuvo: meses atrás había prometido a un dibujante alemán que antes de suicidarse—Nébel era adolescente—iría a verlo. Uníalo con el viejo militar de Guillermo una viva amistad, cimentada sobre largas charlas filosóficas.

A la mañana siguiente, muy temprano, Nébel llamaba al pobre cuarto de aquél. La expresión de su rostro era sobrado explícita.

—¿Es ahora?—le preguntó el paternal amigo, estrechándole con fuerza la mano.

—¡Pst! ¡De todos modos!...—repuso el muchacho, mirando a otro lado.

El dibujante, con gran calma, le contó entonces su propio drama de amor.

—Vaya a su casa—concluyó—y si a las once no ha cambiado de idea, vuelva a almorzar conmigo, si es que tenemos qué. Después hará lo que quiera. ¿Me lo jura?

—Se lo juro—contestó Nébel, devolviéndole su estrecho apretón con grandes ganas de llorar.

En su casa lo esperaba una tarjeta de Lidia:

"Idolatrado Octavio: Mi desesperación no puede ser más grande, pero mamá ha visto que si me casaba con usted me estaban reservados grandes dolores, he comprendido como ella que lo mejor era separarnos y le jura no olvidarlo nunca

tu Lidia."

—¡Ah, tenía que ser así!—clamó el muchacho, viendo al mismo tiempo con espanto su rostro demudado en el espejo.—¡La madre era quien había inspirado la carta, ella y su maldita locura! Lidia no había podido menos que escribir, y la pobre chica, trastornada, lloraba todo su amor en la redacción. ¡Ah! ¡Si pudiera verla algún día, decirle de qué modo la he querido, cuánto la quiero ahora, adorada del alma!

Temblando fué hasta el velador y cogió el revólver, pero recordó su nueva promesa, y durante un rato permaneció inmóvil, limpiando obstinadamente con la uña una mancha del tambor.

Otoño

Una tarde, en Buenos Aires, acababa Nébel de subir al tramway, cuando el coche se detuvo un momento más del conveniente, y aquél, que leía, volvió al fin la cabeza. Una mujer con lento y difícil paso avanzaba. Tras una rápida ojeada a la incómoda persona, reanudó la lectura. La dama se sentó a su lado, y al hacerlo miró atentamente a Nébel. Este, aunque sentía de vez en cuando la mirada extranjera posada sobre él, prosiguió su lectura; pero al fin se cansó y levantó el rostro extrañado.

—Ya me parecía que era usted—exclamó la dama—aunque dudaba aún... No me recuerda, ¿no es cierto?

—Sí—repuso Nébel abriendo los ojos—la señora de Arrizabalaga...

Ella vió la sorpresa de Nébel, y sonrió con aire de vieja cortesana que trata aún de parecer bien a un muchacho.

De ella, cuando Nébel la conoció once años atrás, sólo quedaban los ojos, aunque más hundidos, y apagados ya. El cutis amarillo, con tonos verdosos en las sombras, se resquebrajaba en polvorientos surcos. Los pómulos saltaban ahora, y los labios, siempre gruesos, pretendían ocultar una dentadura del todo cariada. Bajo el cuerpo demacrado se veía viva a la morfina corriendo por entre los nervios agotados y las arterias acuosas, hasta haber convertido en aquel esqueleto, a la elegante mujer que un día hojeó la Illustration a su lado.

—Sí, estoy muy envejecida... y enferma; he tenido ya ataques a los riñones... y usted—añadió mirándolo con ternura—¡siempre igual! Verdad es que no tiene treinta años aún... Lidia también está igual.

Nébel levantó los ojos:

—¿Soltera?

—Sí... ¡Cuánto se alegrará cuando le cuente! ¿Por qué no le da ese gusto a la pobre? ¿No quiere ir a vernos?

—Con mucho gusto—murmuró Nébel.

—Sí, vaya pronto; ya sabe lo que hemos sido para... En fin, Boedo, 1483; departamento 14... Nuestra posición es tan mezquina...

—¡Oh!—protestó él, levantándose para irse. Prometió ir muy pronto.

Doce días después Nébel debía volver al ingenio, y antes quiso cumplir su promesa. Fué allá—un miserable departamento de arrabal.—La señora de Arrizabalaga lo recibió, mientras Lidia se arreglaba un poco.

—¡Conque once años!—observó de nuevo la madre.—¡Cómo pasa el tiempo! ¡Y usted que podría tener una infinidad de hijos con Lidia!

—Seguramente—sonrió Nébel, mirando a su rededor.

—¡Oh! ¡no estamos muy bien! Y sobre todo como debe estar puesta su casa... Siempre oigo hablar de sus cañaverales... ¿Es ese su único establecimiento?

—Sí,... en Entre Ríos también...

—¡Qué feliz! Si pudiera uno... Siempre deseando ir a pasar unos meses en el campo, y siempre con el deseo!

Se calló, echando una fugaz mirada a Nébel. Este con el corazón apretado, revivía nítidas las impresiones enterradas once años en su alma.

—Y todo esto por falta de relaciones... ¡Es tan difícil tener un amigo en esas condiciones!

El corazón de Nébel se contraía cada vez más, y Lidia entró.

Estaba también muy cambiada, porque el encanto de un candor y una frescura de los catorce años, no se vuelve a hallar más en la mujer de veintiséis. Pero bella siempre. Su olfato masculino sintió en la mansa tranquilidad de su mirada, en su cuello mórbido, y en todo lo indefinible que denuncia al hombre el amor ya gozado, que debía guardar velado para siempre, el recuerdo de la Lidia que conoció.

Hablaron de cosas muy triviales, con perfecta discreción de personas maduras. Cuando ella salió de nuevo un momento, la madre reanudó:

—Sí, está un poco débil... Y cuando pienso que en el campo se repondría en seguida... Vea, Octavio: ¿me permite ser franca con usted? Ya sabe que lo he querido como a un hijo... ¿No podríamos pasar una temporada en su establecimiento? ¡Cuánto bien le haría a Lidia!

—Soy casado—repuso Nébel.

La señora tuvo un gesto de viva contrariedad, y por un instante su decepción fué sincera; pero en seguida cruzó sus manos cómicas:

—¡Casado, usted! ¡Oh, qué desgracia, qué desgracia! ¡Perdóneme, ya sabe!... No sé lo que digo... ¿Y su señora vive con usted en el ingenio?

—Sí, generalmente... Ahora está en Europa.

—¡Qué desgracia! Es decir... ¡Octavio!—añadió abriendo los brazos con lágrimas en los ojos:—a usted le puedo contar, usted ha sido casi mi hijo... ¡Estamos poco menos que en la miseria! ¿Por qué no quiere que vaya con Lidia? Voy a tener con usted una confesión de madre—concluyó con una pastosa sonrisa y bajando la voz:—usted conoce bien el corazón de Lidia, ¿no es cierto?

Esperó respuesta, pero Nébel permaneció callado.

—¡Sí, usted la conoce! ¿Y cree que Lidia es mujer capaz de olvidar cuando ha querido?

Ahora había reforzado su insinuación con una leve guiñada. Nébel valoró entonces de golpe el abismo en que pudo haber caído antes. Era siempre la misma madre, pero ya envilecida por su propia alma vieja, la morfina y la pobreza. Y Lidia... Al verla otra vez había sentido un brusco golpe de deseo por la mujer actual de garganta llena y ya estremecida. Ante el tratado comercial que le ofrecían, se echó en brazos de aquella rara conquista que le deparaba el destino.

—¿No sabes, Lidia?—prorrumpió alborozada, al volver su hija—Octavio nos invita a pasar una temporada en su establecimiento. ¿Qué te parece?

Lidia tuvo una fugitiva contracción de las cejas y recuperó su serenidad.

—Muy bien, mamá...

—¡Ah! ¿no sabes lo qué dice? Está casado. ¡Tan joven aún! Somos casi de su familia...

Lidia volvió entonces los ojos a Nébel, y lo miró un momento con dolorosa gravedad.

—¿Hace tiempo?—murmuró.

—Cuatro años—repuso él en voz baja. A pesar de todo, le faltó ánimo para mirarla.

Invierno

No hicieron el viaje juntos, por último escrúpulo de casado en una línea donde era muy conocido; pero al salir de la estación subieron en el brec de la casa. Cuando Nébel quedaba solo en el ingenio, no guardaba a su servicio doméstico más que a una vieja india, pues—a más de su propia frugalidad—su mujer se llevaba consigo toda la servidumbre. De este modo presentó sus acompañantes a la fiel nativa como una tía anciana y su hija, que venían a recobrar la salud perdida.

Nada más creíble, por otro lado, pues la señora decaía vertiginosamente. Había llegado deshecha, el pie incierto y pesadísimo, y en su facies angustiosa la morfina, que había sacrificado cuatro horas seguidas a ruego de Nébel, pedía a gritos una corrida por dentro de aquel cadáver viviente.

Nébel, que cortara sus estudios a la muerte de su padre, sabía lo suficiente para prever una rápida catástrofe; el riñon, íntimamente atacado, tenía a veces paros peligrosos que la morfina no hacía sino precipitar.

Ya en el coche, no pudiendo resistir más, había mirado a Nébel con transida angustia:

—Si me permite, Octavio... ¡no puedo más! Lidia, ponte delante.

La hija, tranquilamente, ocultó un poco a su madre, y Nébel oyó el crugido de la ropa violentamente recogida para pinchar el muslo.

Súbitamente los ojos se encendieron, y una plenitud de vida cubrió como una máscara aquella cara agónica.

—Ahora estoy bien... ¡qué dicha! Me siento bien.

—Debería dejar eso—dijo rudamente Nébel, mirándola de costado.—Al llegar, estará peor.

—¡Oh, no! Antes morir aquí mismo.

Nébel pasó todo el día disgustado, y decidido a vivir cuanto le fuera posible sin ver en Lidia y su madre más que dos pobres enfermas. Pero al caer la tarde, y como las fieras que empiezan a esa hora a afilar las uñas, el celo de varón comenzó a relajarle la cintura en lasos escalofríos.

Comieron temprano, pues la madre, quebrantada, deseaba acostarse de una vez. No hubo tampoco medio de que tomara exclusivamente leche.

—¡Huy! ¡qué repugnancia! No la puedo pasar. ¿Y quiere que sacrifique los últimos años de mi vida, ahora que podría morir contenta?

Lidia no pestañeó. Había hablado con Nébel pocas palabras, y sólo al fin del café la mirada de éste se clavó en la de ella; pero Lidia bajó la suya en seguida.

Cuatro horas después Nébel abría sin ruido la puerta del cuarto de Lidia.

—¡Quién es!—sonó de pronto la voz azorada.

—Soy yo—murmuró Nébel en voz apenas sensible.

Un movimiento de ropas, como el de una persona que se sienta bruscamente en la cama, siguió a sus palabras, y el silencio reinó de nuevo. Pero cuando la mano de Nébel tocó en la oscuridad un brazo tibio, el cuerpo tembló entonces en una honda sacudida.

Luego, inerte al lado de aquella mujer que ya había conocido el amor antes que él llegara, subió de lo más recóndito del alma de Nébel, el santo orgullo de su adolescencia de no haber tocado jamás, de no haber robado ni un beso siquiera, a la criatura que lo miraba con radiante candor. Pensó en las palabras de Dostojewsky, que hasta ese momento no había comprendido: "Nada hay más bello y que fortalezca más en la vida, que un puro recuerdo". Nébel lo había guardado, ese recuerdo sin mancha, pureza inmaculada de sus dieciocho años, y que ahora estaba allí, enfangado hasta el cáliz sobre una cama de sirvienta...

Sintió entonces sobre su cuello dos lágrimas pesadas, silenciosas. Ella a su vez recordaría... Y las lágrimas de Lidia continuaban una tras otra, regando como una tumba el abominable fin de su único sueño de felicidad.

II

Durante diez días la vida prosiguió en común, aunque Nébel estaba casi todo el día afuera. Por tácito acuerdo, Lidia y él se encontraban muy pocas veces solos, y aunque de noche volvían a verse, pasaban aún entonces largo tiempo callados.

Lidia tenía ella misma bastante qué hacer cuidando a su madre, postrada al fin. Como no había posibilidad de reconstruir lo ya podrido, y aún a trueque del peligro inmediato que ocasionara, Nébel pensó en suprimir la morfina. Pero se abstuvo una mañana que entró bruscamente en el comedor, al sorprender a Lidia que se bajaba precipitadamente las faldas. Tenía en la mano la jeringuilla, y fijó en Nébel su mirada espantada.

—¿Hace mucho tiempo que usas eso?—le preguntó él al fin.

—Sí—murmuró Lidia, doblando en una convulsión la aguja.

Nébel la miró aún y se encogió de hombros.

Si embargo, como la madre repetía sus inyecciones con una frecuencia terrible para ahogar los dolores de su riñón que la morfina concluía de matar, Nébel se decidió a intentar la salvación de aquella desgraciada, sustrayéndole la droga.

—¡Octavio! ¡me va a matar!—clamó ella con ronca súplica.—¡Mi hijo Octavio! ¡no podría vivir un día!

—¡Es que no vivirá dos horas si le dejo eso!—cortó Nébel.

—¡No importa, mi Octavio! ¡Dame, dame la morfina!

Nébel dejó que los brazos se tendieran inútilmente a él, y salió con Lidia.

—¿Tú sabes la gravedad del estado de tu madre?

—Sí... Los médicos me habían dicho...

El la miró fijamente.

—Es que está mucho peor de lo que imaginas.

Lidia se puso lívida, y mirando afuera entrecerró los ojos y se mordió los labios en un casi sollozo.

—¿No hay médico aquí?—murmuró.

—Aquí no, ni en diez leguas a la redonda; pero buscaremos.

Esa tarde llegó el correo cuando estaban solos en el comedor, y Nébel abrió una carta.

—¿Noticias?—preguntó Lidia levantando inquieta los ojos a él.

—Sí—repuso Nébel, prosiguiendo la lectura.

—¿Del médico?—volvió Lidia al rato, más ansiosa aún.

—No, de mi mujer—repuso él con la voz dura, sin levantar los ojos.

A las diez de la noche Lidia llegó corriendo a la pieza de Nébel.

—¡Octavio! ¡mamá se muere!...

Corrieron al cuarto de la enferma. Una intensa palidez cadaverizaba ya el rostro. Tenía los labios desmesuradamente hinchados y azules, y por entre ellos se escapaba un remedo de palabra, gutural y a boca llena:

—Pla... pla... pla...

Nébel vió en seguida sobre el velador el frasco de morfina, casi vacío.

—¡Es claro, se muere! ¿Quién le ha dado esto?—preguntó.

—¡No sé, Octavio! Hace un rato sentí ruido... Seguramente lo fué a buscar a tu cuarto cuando no estabas... ¡Mamá, pobre mamá!—cayó sollozando sobre el miserable brazo que pendía hasta el piso.

Nébel la pulsó; el corazón no daba más, y la temperatura caía. Al rato los labios callaron su pla... pla, y en la piel aparecieron grandes manchas violeta.

A la una de la mañana murió. Esa tarde, tras el entierro, Nébel esperó que Lidia concluyera de vestirse, mientras los peones cargaban las valijas en el carruaje.

—Toma esto—le dijo cuando se aproximó a él, tendiéndole un cheque de diez mil pesos.

Lidia se extremeció violentamente, y sus ojos enrojecidos se fijaron de lleno en los de Nébel. Pero éste sostuvo la mirada.

—¡Toma, pues!—repitió sorprendido.

Lidia lo tomó y se bajó a recoger su valijita. Nébel se inclinó sobre ella.

—Perdóname—le dijo.—No me juzgues peor de lo que soy.

En la estación esperaron un rato y sin hablar, junto a la escalerilla del vagón, pues el tren no salía aún. Cuando la campana sonó, Lidia le tendió la mano y se dispuso a subir. Nébel la oprimió, y quedó un largo rato sin soltarla, mirándola. Luego, avanzando, recogió a Lidia de la cintura y la besó hondamente en la boca.

El tren partió. Inmóvil, Nébel siguió con la vista la ventanilla que se perdía.

Pero Lidia no se asomó.

LOS OJOS SOMBRIOS

Después de las primeras semanas de romper con Elena, una noche no pude evitar asistir a un baile. Hallábame hacía largo rato sentado y aburrido en exceso, cuando Julio Zapiola, viéndome allí, vino a saludarme. Es un hombre joven, dotado de rara elegancia y virilidad de carácter. Lo había estimado muchos años atrás, y entonces volvía de Europa, después de larga ausencia.

Así nuestra charla, que en otra ocasión no hubiera pasado de ocho o diez frases, se prolongó esta vez en larga y desahogada sinceridad. Supe que se había casado; su mujer estaba allí mismo esa noche. Por mi parte, lo informé de mi noviazgo con Elena—y su reciente ruptura. Posiblemente me quejé de la amarga situación, pues recuerdo haberle dicho que creía de todo punto imposible cualquier arreglo.

—No crea en esas sacudidas—me dijo Zapiola con aire tranquilo y serio.—Casi nunca se sabe al principio lo que pasará o se hará después. Yo tengo en mi matrimonio una novela infinitamente más complicada que la suya; lo cual no obsta para que yo sea hoy el marido más feliz de la tierra. Oigala, porque a usted podrá serle de gran provecho. Hace cinco años me vi con gran frecuencia con Vezzera, un amigo del colegio a quien había querido mucho antes, y sobre todo él a mí. Cuanto prometía el muchacho se realizó plenamente en el hombre; era como antes inconstante, apasionado, con depresiones y exaltamientos femeniles. Todas sus ansias y suspicacias eran enfermizas, y usted no ignora de qué modo se sufre y se hace sufrir con este modo de ser.

Un día me dijo que estaba enamorado, y que posiblemente se casaría muy pronto. Aunque me habló con loco entusiasmo de la belleza de su novia, esta apreciación suya de la hermosura en cuestión no tenía para mí ningún valor. Vezzera insistió, irritándose con mi orgullo.

—No sé qué tiene que ver el orgullo con esto—le observé.

—¡Si es eso! Yo soy enfermizo, excitable, expuesto a continuos mirajes y debo equivocarme siempre. ¡Tú, no! ¡Lo que dices es la ponderación justa de lo que has visto!

—Te juro...

—¡Bah; déjame en paz!—concluyó cada vez más irritado con mi tranquilidad, que era para él otra manifestación de orgullo.

Cada vez que volví a verlo en los días sucesivos, lo hallé más exaltado con su amor. Estaba más delgado, y sus ojos cargados de ojeras brillaban de fiebre.

—¿Quiere hacer una cosa? Vamos esta noche a su casa. Ya le he hablado de ti. Vas a ver si es o no como te he dicho.

Fuimos. No sé si usted ha sufrido una impresión semejante; pero cuando ella me extendió la mano y nos miramos, sentí que por ese contacto tibio, la espléndida belleza de aquellos ojos sombríos y de aquel cuerpo mudo, se infiltraba en una caliente onda en todo mi ser.

Cuando salimos, Vezzera me dijo:

—¿Y?... ¿es como te he dicho?

—Sí—le respondí.

—¿La gente impresionable puede entonces comunicar una impresión conforme a la realidad?

—Esta vez, sí—no pude menos de reirme.

Vezzera me miró de reojo y se calló por largo rato.

—¡Parece—me dijo de pronto—que no hicieras sino concederme por suma gracia su belleza!

—¿Pero estás loco?—le respondí.

Vezzera se encogió de hombros como si yo hubiera esquivado su respuesta. Siguió sin hablarme, visiblemente disgustado, hasta que al fin volvió otra vez a mí sus ojos de fiebre.

—De veras, de veras me juras que te parece linda?

—¡Pero claro, idiota! Me parece lindísima; ¿quieres más?

Se calmó entonces, y con la reacción inevitable de sus nervios femeninos, pasó conmigo una hora de loco entusiasmo, abrasándose al recuerdo de su novia.

Fuí varias veces más con Vezzera. Una noche, a una nueva invitación, respondí que no me hallaba bien y que lo dejaríamos para otro momento. Diez días más tarde respondí lo mismo, y de igual modo en la siguiente semana. Esta vez Vezzera me miró fijamente a los ojos:

—¿Por qué no quieres ir?

—No es que no quiera ir, sino que me hallo hoy con poco humor para esas cosas.

—¡No es eso! ¡Es que no quieres ir más!

—¿Yo?

—Sí; y te exijo como a un amigo, o como a ti, que me digas justamente esto: ¿Por qué no quieres ir más?

—¡No tengo ganas!... ¿Te gusta?

Vezzera me miró como miran los tuberculosos condenados al reposo, a un hombre fuerte que no se jacta de ello. Y en realidad, creo que ya se precipitaba su tisis.

Se observó en seguida las manos sudorosas, que le temblaban.

—Hace días que las noto más flacas... ¿Sabes por qué no quieres ir más? ¿Quieres que te lo diga?

Tenía las ventanas de la nariz contraídas, y su respiración acelerada le cerraba los labios.

—¡Vamos! No seas... cálmate, que es lo mejor.

—¡Es que te lo voy a decir!

—¿Pero no ves que estás delirando, que estás muerto de fiebre?—le interrumpí. Por dicha, un violento acceso de tos lo detuvo. Lo empujé cariñosamente.

—Acuéstate un momento... estás mal.

Vezzera se recostó en mi cama y cruzó sus dos manos sobre la frente.

Pasó un largo rato en silencio. De pronto me llegó su voz, lenta:

—¿Sabes lo que te iba a decir?... Que no querías que María se enamorara de ti... Por eso no ibas.

—¡Qué estúpido!—me sonreí.

—Sí, estúpido! ¡Todo, todo lo que quieras!

Quedamos mudos otra vez. Al fin me acerqué a él.

—Esta noche vamos—le dije.—¿Quieres?

—Sí, quiero.

Cuatro horas más tarde llegábamos allá. María me saludó como si hubiera dejado de verme el día anterior, sin parecer en lo más mínimo preocupada de mi larga ausencia.

—Pregúntale siquiera—se rió Vezzera con visible afectación—por qué ha pasado tanto tiempo sin venir.

María arrugó imperceptiblemente el ceño, y se volvió a mí con risueña sorpresa:

—¡Pero supongo que no tendría deseo de visitarnos!

Aunque el tono de la exclamción no pedía respuesta, María quedó un instante en suspenso, como si la esperara. Vi que Vezzera me devoraba con los ojos.

—Aunque deba avergonzarme eternamente—repuse—confieso que hay algo de verdad...

—¿No es verdad?—se rió ella.

Pero ya en el movimiento de los pies y en la dilatación de las narices de Vezzera, conocí su tensión de nervios.

—Dile que te diga—se dirigió a María—por qué realmente no quería venir.

Era tan perverso y cobarde el ataque, que lo miré con verdadera rabia. Vezzera afectó no darse cuenta, y sostuvo la tirante expectativa con el convulsivo golpeteo del pie, mientras María tornaba a contraer las cejas.

—¿Hay otra cosa?—se sonrió con esfuerzo.

—Sí, Zapiola te va a decir...

—¡Vezzera!—exclamé.

—... Es decir, no el motivo suyo, sino el que yo le atribuía para no venir más aquí... ¿sabes por qué?

—Porque él cree que usted se va a enamorar de mí—me adelanté, dirigiéndome a María.

Ya antes de decir esto, vi bien claro la ridiculez en que iba a caer; pero tuve que hacerlo. María soltó la risa, notándose así mucho más el cansancio de sus ojos.

—¿Sí? ¿Pensabas eso, Antenor?

—No, supondrás... era una broma—se rió él también.

La madre entró de nuevo en la sala, y la conversación cambió de rumbo.

—Eres un canalla—me apresuré a decirle en los ojos a Vezzera, cuando salimos.

—Sí—me respondió mirándome claramente.—Lo hice a propósito.

—¿Querías ridiculizarme?

—Sí... quería.

—¿Y no te da vergüenza? ¿Pero qué diablos te pasa? ¿Qué tienes contra mí?

No me contestó, encogiéndose de hombros.

—¡Anda al demonio!—murmuré. Pero un momento después, al separarme, sentí su mirada cruel y desconfiada fija en la mía.

—¿Me juras por lo que más quieras, por lo que quieras más, que no sabes lo que pienso?

—No—le respondí secamente.

—¡No mientes, no estás mintiendo?

—No miento.

Y mentía profundamente.

—Bueno, me alegro... Dejemos esto. Hasta mañana. ¿Cuándo quieres que volvamos allá?

—¡Nunca! Se acabó.

Vi que verdadera angustia le dilataba los ojos.

—¿No quieres ir más?—me dijo con voz ronca y extraña.

—No, nunca más.

—Como quieras, mejor... No estás enojado, ¿verdad?

—¡Oh, no seas criatura!—me reí.

Y estaba verdaderamente irritado contra Vezzera, contra mí...

Al día siguiente Vezzera entró al anochecer en mi cuarto. Llovía desde la mañana, con fuerte temporal, y la humedad y el frío me agobiaban. Desde el primer momento noté que Vezzera ardía en fiebre.

—Vengo a pedirte una cosa—comenzó.

—¡Déjate de cosas!—interrumpí.—¿Por qué has salido con esta noche? ¿No ves que estás jugando tu vida con esto?

—La vida no me importa... dentro de unos meses esto se acaba... mejor. Lo que quiero es que vayas otra vez allá.

—¡No! ya te dije.

—¡No, vamos! ¡No quiero que no quieras ir! ¡Me mata esto! ¿Por qué no quieres ir?

—Ya te he dicho: ¡no-qui-e-ro! Ni una palabra más sobre esto, ¿oyes?

La angustia de la noche anterior tornó a desmesurarle los ojos.

—Entonces—articuló con voz profundamente tomada—es lo que pienso, lo que tú sabes que yo pensaba cuando mentiste anoche. De modo... Bueno, dejemos, no es nada. Hasta mañana.

Lo detuve del hombro y se dejó caer en seguida en la silla, con la cabeza sobre sus brazos en la mesa.

—Quédate—le dije.—Vas a dormir aquí conmigo. No estés solo.

Durante un rato nos quedamos en profundo silencio. Al fin articuló sin entonación alguna:

—Es que me dan unas ganas locas de matarme...

—¡Por eso! ¡Quédate aquí!... No estés solo.

Pero no pude contenerlo, y pasé toda la noche inquieto.

Usted sabe qué terrible fuerza de atracción tiene el suicidio, cuando la idea fija se ha enredado en una madeja de nervios enfermos. Habría sido menester que a toda costa Vezzera no estuviera solo en su cuarto. Y aún así, persistía siempre el motivo.

Pasó lo que temía. A las siete de la mañana me trajeron una carta de Vezzera, muerto ya desde cuatro horas atrás. Me decía en ella que era demasiado claro que yo estaba enamorado de su novia, y ella de mí. Que en cuanto a María, tenía la más completa certidumbre y que yo no había hecho sino confirmarle mi amor con mi negativa a ir más allá. Que estuviera yo lejos de creer que se mataba de dolor, absolutamente no. Pero él no era hombre capaz de sacrificar a nadie a su egoísta felicidad, y por eso nos dejaba libre a mí y a ella. Además, sus pulmones no daban más... era cuestión de tiempo. Que hiciera feliz a María, como él hubiera deseado..., etc.

Y dos o tres frases más. Inútil que le cuente en detalle mi turbación de esos días. Pero lo que resaltaba claro para mí en su carta—para mí que lo conocía—era la desesperación de celos que lo llevó al suicidio. Ese era el único motivo; lo demás: sacrificio y conciencia tranquila, no tenía ningún valor.

En medio de todo quedaba vivísima, radiante de brusca felicidad, la imagen de María. Yo sé el esfuerzo que debí hacer, cuando era de Vezzera, para dejar de ir a verla. Y había creído adivinar también que algo semejante pasaba en ella. Y ahora, ¡libres! sí, solos los dos, pero con un cadáver entre nosotros.

Después de quince días fuí a su casa. Hablamos vagamente, evitando la menor alusión. Apenas me respondía; y aunque se esforzaba en ello, no podía sostener mi mirada un solo momento.

—Entonces,—le dije al fin levantándome—creo que lo más discreto es que no vuelva más a verla.

—Creo lo mismo—me respondió.

Pero no me moví.

—¿Nunca más?—añadí.

—No, nunca... como usted quiera—rompió en un sollozo, mientras dos lágrimas vencidas rodaban por sus mejillas.

Al acercarme se llevó las manos a la cara, y apenas sintió mi contacto se estremeció violentamente y rompió en sollozos. Me incliné detrás de ella y le abracé la cabeza.

—Sí, mi alma querida...¿quieres? Podremos ser muy felices. Eso no importa nada...¿quieres?

—¡No, no!—me respondió—no podríamos... no, ¡imposible!

—¡Después, sí, mi amor!... ¿Sí, después?

—¡No, no, no!—redobló aún sus sollozos.

Entonces salí desesperado, y pensando con rabiosa amargura que aquel imbécil, al matarse, nos había muerto también a nosotros dos.

Aquí termina mi novela. Ahora, ¿quiere verla?

—¡María!—se dirigió a una joven que pasaba del brazo.—Es hora ya; son las tres.

—¿Ya? ¿las tres?—se volvió ella.—No hubiera creído. Bueno, vamos. Un momentito.

Zapiola me dijo entonces:

—Ya ve, amigo mío, como se puede ser feliz después de lo que le he contado. Y su caso... Espere un segundo.

Y mientras me presentaba a su mujer:

—Le contaba a X cómo estuvimos nosotros a punto de no ser felices.

La joven sonrió a su marido, y reconocí aquellos ojos sombríos de que él me había hablado, y que como todos los de ese carácter, al reir destellan felicidad.

—Sí,—repuso sencillamente—sufrimos un poco...

—¡Ya ve!—se rió Zapiola despidiéndose.—Yo en lugar suyo volvería al salón.

Me quedé solo. El pensamiento de Elena volvió otra vez; pero en medio de mi disgusto me acordaba a cada instante de la impresión que recibió Zapiola al ver por primera vez los ojos de María.

Y yo no hacía sino recordarlos.

EL SOLITARIO

Kassim era un hombre enfermizo, joyero de profesión, bien que no tuviera tienda establecida. Trabajaba para las grandes casas, siendo su especialidad el montaje de las piedras preciosas. Pocas manos como las suyas para los engarces delicados. Con más arranque y habilidad comercial, hubiera sido rico. Pero a los treinta y cinco años proseguía en su pieza, aderezada en taller bajo la ventana.

Kassim, de cuerpo mezquino, rostro exangüe sombreado por rala barba negra, tenía una mujer hermosa y fuertemente apasionada. La joven, de origen callejero, había aspirado con su hermosura a un más alto enlace. Esperó hasta los veinte años, provocando a los hombres y a sus vecinas con su cuerpo. Temerosa al fin, aceptó nerviosamente a Kassim.

No más sueños de lujo, sin embargo. Su marido, hábil—artista aún,—carecía completamente de carácter para hacer una fortuna. Por lo cual, mientras el joyero trabajaba doblado sobre sus pinzas, ella, de codos, sostenía sobre su marido una lenta y pesada mirada, para arrancarse luego bruscamente y seguir con la vista tras los vidrios al transeunte de posición que podía haber sido su marido.

Cuanto ganaba Kassim, no obstante, era para ella. Los domingos trabajaba también a fin de poderle ofrecer un suplemento. Cuando María deseaba una joya—¡y con cuánta pasión deseaba ella!—trabajaba de noche. Después había tos y puntadas al costado; pero María tenía sus chispas de brillante.

Poco a poco el trato diario con las gemas llegó a hacerle amar las tareas del artífice, y seguía con ardor las íntimas delicadezas del engarce. Pero cuando la joya estaba concluída—debía partir, no era para ella,—caía más hondamente en la decepción de su matrimonio. Se probaba la alhaja, deteniéndose ante el espejo. Al fin la dejaba por ahí, y se iba a su cuarto. Kassim se levantaba al oir sus sollozos, y la hallaba en la cama, sin querer escucharlo.

—Hago, sin embargo, cuanto puedo por ti,—decía él al fin, tristemente.

Los sollozos subían con esto, y el joyero se reinstalaba lentamente en su banco.

Estas cosas se repitieron, tanto que Kassim no se levantaba ya a consolarla. ¡Consolarla! ¿de qué? Lo cual no obstaba para que Kassim prolongara más sus veladas a fin de un mayor suplemento.

Era un hombre indeciso, irresoluto y callado. Las miradas de su mujer se detenían ahora con más pesada fijeza sobre aquella muda tranquilidad.

—¡Y eres un hombre, tú!—murmuraba.

Kassim, sobre sus engarces, no cesaba de mover los dedos.

—No eres feliz conmigo, María—expresaba al rato.

—¡Feliz! ¡Y tienes el valor de decirlo! ¿Quién puede ser feliz contigo? ¡Ni la última de las mujeres!... ¡Pobre diablo!—concluía con risa nerviosa, yéndose.

Kassim trabajaba esa noche hasta las tres de la mañana, y su mujer tenía luego nuevas chispas que ella consideraba un instante con los labios apretados.

—Sí... ¡no es una diadema sorprendente!... ¿cuando la hiciste?

—Desde el martes—mirábala él con descolorida ternura—dormías de noche...

—¡Oh, podías haberte acostado!... ¡Inmensos, los brillantes!

Porque su pasión eran las voluminosas piedras que Kassim montaba. Seguía el trabajo con loca hambre de que concluyera de una vez, y apenas aderezada la alhaja, corría con ella al espejo. Luego, un ataque de sollozos.

—¡Todos, cualquier marido, el último, haría un sacrificio para halagar a su mujer! Y tú... y tú... ni un miserable vestido que ponerme, tengo!

Cuando se franquea cierto límite de respeto al varón, la mujer puede llegar a decir a su marido cosas increíbles.

La mujer de Kassim franqueó ese límite con una pasión igual por lo menos a la que sentía por los brillantes. Una tarde, al guardar sus joyas, Kassim notó la falta de un prendedor—cinco mil pesos en dos solitarios.—Buscó en sus cajones de nuevo.

—¿No has visto el prendedor, María? Lo dejé aquí.

—Sí, lo he visto.

—¿Dónde está?—se volvió extrañado.

—¡Aquí!

Su mujer, los ojos encendidos y la boca burlona, se erguía con el prendedor puesto.

—Te queda muy bien—dijo Kassim al rato.—Guardémoslo.

María se rió.

—Oh, no! es mío.

—Broma?...

—Sí, es broma! ¡es broma, sí! ¡Cómo te duele pensar que podría ser mío... Mañana te lo doy. Hoy voy al teatro con él.

Kassim se demudó.

—Haces mal... podrían verte. Perderían toda confianza en mí.

—¡Oh!—cerró ella con rabioso fastidio, golpeando violentamente la puerta.

Vuelta del teatro, colocó la joya sobre el velador. Kassim se levantó y la guardó en su taller bajo llave. Al volver, su mujer estaba sentada en la cama.

—¡Es decir, que temes que te la robe! ¡Qué soy una ladrona!

—No mires así... Has sido imprudente, nada más.

—¡Ah! ¡Y a ti te lo confían! ¡A ti, a ti! ¡Y cuando tu mujer te pide un poco de halago, y quiere... me llamas ladrona a mí! ¡Infame!

Se durmió al fin. Pero Kassim no durmió.

Entregaron luego a Kassim para montar, un solitario, el brillante más admirable que hubiera pasado por sus manos.

—Mira, María, qué piedra. No he visto otra igual.

Su mujer no dijo nada; pero Kassim la sintió respirar hondamente sobre el solitario.

—Una agua admirable...—prosiguió él—costará nueve o diez mil pesos.

—Un anillo!—murmuró María al fin.

—No, es de hombre... Un alfiler.

A compás del montaje del solitario, Kassim recibió sobre su espalda trabajadora cuanto ardía de rencor y cocotaje frustrado en su mujer. Diez veces por día interrumpía a su marido para ir con el brillante ante el espejo. Después se lo probaba con diferentes vestidos.

—Si quieres hacerlo después...—se atrevió Kassim.—Es un trabajo urgente.

Esperó respuesta en vano; su mujer abría el balcón.

—María, te pueden ver!

—Toma! ¡ahí está tu piedra!

El solitario, violentamente arrancado, rodó por el piso.

Kassim, lívido, lo recogió examinándolo, y alzó luego desde el suelo la mirada a su mujer.

—Y bueno, ¿por qué me miras así? ¿Se hizo algo tu piedra?

—No—repuso Kassim. Y reanudó en seguida su tarea, aunque las manos le temblaban hasta dar lástima.

Pero tuvo que levantarse al fin a ver a su mujer en el dormitorio, en plena crisis de nervios. El pelo se había soltado y los ojos le salían de las órbitas.

—¡Dame el brillante!—clamó.—¡Dámelo! ¡Nos escaparemos! ¡Para mí! ¡Dámelo!

—María...—tartamudeó Kassim, tratando de desasirse.

—¡Ah!—rugió su mujer enloquecida.—¡Tú eres el ladrón, miserable! ¡Me has robado mi vida, ladrón, ladrón! Y creías que no me iba a desquitar... cornudo! ¡Ajá! Mírame... no se te había ocurrido nunca, ¿eh? ¡Ah!—y se llevó las dos manos a la garganta ahogada. Pero cuando Kassim se iba, saltó de la cama y cayó, alcanzando a cogerlo de un botín.

—¡No importa! ¡El brillante, dámelo! ¡No quiero más que eso! ¡Es mío, Kassim miserable!

Kassim la ayudó a levantarse, lívido.

—Estás enferma, María. Después hablaremos... acuéstate.

—¡Mi brillante!

—Bueno, veremos si es posible... acuéstate.

—Dámelo!

La bola montó de nuevo a la garganta.

Kassim volvió a trabajar en su solitario. Como sus manos tenían una seguridad matemática, faltaban pocas horas ya.

María se levantó para comer, y Kassim tuvo la solicitud de siempre con ella. Al final de la cena su mujer lo miró de frente.

—Es mentira, Kassim—le dijo.

—¡Oh!—repuso Kassim sonriendo—no es nada.

—¡Te juro que es mentira!—insistió ella.

Kassim sonrió de nuevo, tocándole con torpe cariño la mano.

—¡Loca! Te digo que no me acuerdo de nada.

Y se levantó a proseguir su tarea. Su mujer, con la cara entre las manos, lo siguió con la vista.

—Y no me dice más que eso...—murmuró. Y con una honda náusea por aquello pegajoso, fofo e inerte que era su marido, se fué a su cuarto.

No durmió bien. Despertó, tarde ya, y vió luz en el taller; su marido continuaba trabajando. Una hora después, éste oyó un alarido.

—¡Dámelo!

—Sí, es para ti; falta poco, María—repuso presuroso, levantándose. Pero su mujer, tras ese grito de pesadilla, dormía de nuevo. A las dos de la mañana Kassim pudo dar por terminada su tarea; el brillante resplandecía, firme y varonil en su engarce. Con paso silencioso fué al dormitorio y encendió la veladora. María dormía de espaldas, en la blancura helada de su camisón y de la sábana.

Fué al taller y volvió de nuevo. Contempló un rato el seno casi descubierto, y con una descolorida sonrisa apartó un poco más el camisón desprendido.

Su mujer no lo sintió.

No había mucha luz. El rostro de Kassim adquirió de pronto una dura inmovilidad, y suspendiendo un instante la joya a flor del seno desnudo, hundió, firme y perpendicular como un clavo, el alfiler entero en el corazón de su mujer.

Hubo una brusca apertura de ojos, seguida de una lenta caída de párpados. Los dedos se arqueron, y nada más.

La joya, sacudida por la convulsión del ganglio herido, tembló un instante desequilibrada. Kassim esperó un momento; y cuando el solitario quedó por fin perfectamente inmóvil, pudo entonces retirarse, cerrando tras de sí la puerta sin hacer ruido.

LA MUERTE DE ISOLDA

Concluía el primer acto de Tristán e Isolda. Cansado de la agitación de ese día, me quedé en mi butaca, muy contento con la falta de vecinos. Volví la cabeza a la sala, y detuve en seguida los ojos en un palco balcón.

Evidentemente, un matrimonio. El, un marido cualquiera, y tal vez por su mercantil vulgaridad y la diferencia de año con su mujer, menos que cualquiera. Ella, joven, pálida, con una de esas profundas bellezas que más que en el rostro, aún bien hermoso, están en la perfecta solidaridad de mirada, boca, cuello, modo de entrecerrar los ojos. Era, sobre todo, una belleza para hombres, sin ser en lo más mínimo provocativa; y esto es precisamente lo que no entenderán nunca las mujeres.

La miré largo rato a ojos descubiertos porque la veía muy bien, y porque cuando el hombre está así en tensión de aspirar fijamente un cuerpo hermoso, no recurre al arbitrio femenino de los anteojos.

Comenzó el segundo acto. Volví aún la cabeza al palco, y nuestras miradas se cruzaron. Yo, que había apreciado ya el encanto de aquella mirada vagando por uno y otro lado de la sala, viví en un segundo, al sentirla directamente apoyada en mí, el más adorable sueño de amor que haya tenido nunca.

Fué aquello muy rápido: los ojos huyeron, pero dos o tres veces, en mi largo minuto de insistencia, tornaron fugazmente a mí.

Fué asimismo, con la súbita dicha de haberme soñado un instante su marido, el más rápido desencanto de un idilio. Sus ojos volvieron otra vez, pero en ese instante sentí que mi vecino de la izquierda miraba hacia allá, y después de un momento de inmovilidad de ambas partes, se saludaron.

Así, pues, yo no tenía el más remoto derecho a considerarme un hombre feliz, y observé a mi compañero. Era un hombre de más de treinta y cinco años, barba rubia y ojos azules de mirada clara y un poco dura, que expresaba inequívoca voluntad.

—Se conocen—me dije—y no poco.

En efecto, después de la mitad del acto mi vecino, que no había vuelto a apartar los ojos de la escena, los fijó en el palco. Ella, la cabeza un poco echada atrás, y en la penumbra, lo miraba también. Me pareció más pálida aún. Se miraron fijamente, insistentemente, aislados del mundo en aquella recta paralela de alma a alma que los mantenía inmóviles.

Durante el tercero, mi vecino no volvió un instante la cabeza. Pero antes de concluir aquél salió por el pasillo opuesto. Miré al palco, y ella también se había retirado.

—Final de idilio—me dije melancólicamente.

El no volvió más y el palco quedó vacío.

—Sí, se repiten—sacudió amargamente la cabeza.—Todas las situaciones dramáticas pueden repetirse, aún las más inverosímiles, y se repiten. Es menester vivir, y usted es muy muchacho... Y las de su Tristán también, lo que no obsta para que haya allí el más sostenido alarido de pasión que haya gritado alma humana... Yo quiero tanto como usted a esa obra, y acaso más... No me refiero, querrá creer, al drama de Tristán, con las treinta y dos situaciones del dogma, fuera de las cuales todas son repeticiones. No; la escena que vuelve como una pesadilla, los personajes que sufren la alucinación de una dicha muerta, es otra cosa... Usted asistió al preludio de una de esas repeticiones... Sí, ya sé que se acuerda... No nos conocíamos con usted entonces... Y precisamente a usted debía de hablarle de esto! Pero juzga mal lo que vió y creyó un acto mío feliz... ¡Feliz!... Oigame. ¡El buque parte dentro de un momento, y esta vez no vuelvo más... Le cuento esto a usted, como si se lo pudiera escribir, por dos razones: Primero, porque usted tiene un parecido pasmoso con lo que era yo entonces—en lo bueno únicamente, por suerte.—Y segundo, porque usted, mi joven amigo, es perfectamente incapaz de pretenderla, después de lo que va a oir. Oigame:

La conocí hace diez años, y durante los seis meses que fuí su novio, hice cuanto me fué posible para que fuera mía. La quería mucho, y ella, inmensamente a mí. Por esto cedió un día, y desde ese instante, privado de tensión, mi amor se enfrió.

Nuestro ambiente social era distinto, y mientras ella se embriagaba con la dicha de mi nombre—se me consideraba buen mozo entonces—yo vivía en una esfera de mundo donde me era inevitable flirtear con muchachas de apellido, fortuna, y a veces muy lindas.

Una de ellas llevó conmigo el flirteo bajo parasoles de garden party a un extremo tal, que me exasperé y la pretendí seriamente. Pero si mi persona era interesante para esos juegos, mi fortuna no alcanzaba a prometerle el tren necesario, y me lo dió a entender claramente.

Tenía razón, perfecta razón. En consecuencia flirteé con una amiga suya, mucho más fea, pero infinitamente menos hábil para estas torturas del tête-a-tête a diez centímetros, cuya gracia exclusiva consiste en enloquecer a su flirt, manteniéndose uno dueño de sí. Y esta vez no fuí yo quien se exasperó.

Seguro, pues, del triunfo, pensé entonces en el modo de romper con Inés. Continuaba viéndola, y aunque no podía ella engañarse sobre el amortiguamiento de mi pasión, su amor era demasiado grande para no iluminarle los ojos de dicha cada vez que me veía entrar.

La madre nos dejaba solos; y aunque hubiera sabido lo que pasaba, habría cerrado los ojos para no perder la más vaga posibilidad de subir con su hija a una esfera mucho más alta.

Una noche fuí allá dispuesto a romper, con visible malhumor, por lo mismo. Inés corrió a abrazarme, pero se detuvo, bruscamente pálida.

—Qué tienes—me dijo.

—Nada—le respondí con sonrisa forzada, acariciándole la frente. Dejó hacer, sin prestar atención a mi mano y mirándome insistemente. Al fin apartó los ojos contraídos y entramos.

La madre vino, pero sintiendo cielo de tormenta, estuvo sólo un momento y desapareció.

Romper, es palabra corta y fácil; pero comenzarlo...

Nos habíamos sentado y no hablábamos. Inés se inclinó, me apartó la mano de la cara y me clavó los ojos, dolorosos de angustioso examen.

—¡Es evidente!...—murmuró.

—Qué—le pregunté fríamente.

La tranquilidad de mi mirada le hizo más daño que mi voz, y su rostro se demudó:

—¡Que ya no me quieres!—articuló en una desesperada y lenta oscilación de cabeza.

—Esta es la quincuagésima vez que dices lo mismo—respondí.

No podía darse respuesta más dura; pero yo tenía ya el comienzo.

Inés me miró un rato casi como a un extraño, y apartando bruscamente mi mano y el cigarro, su voz se rompió:

—¡Esteban!

—Qué—torné a decirle.

Esta vez bastaba. Dejó lentamente mi mano y se reclinó atrás en el sofá, manteniendo fijo en la lámpara su rostro lívido. Pero un momento después su cara caía de costado bajo el brazo crispado al respaldo.

Pasó un rato aún. La injusticia de mi actitud—no veía más que injusticia—acrecentaba el profundo disgusto de mí mismo. Por eso cuando oí, o más bien sentí, que las lágrimas salían al fin, me levanté con un violento chasquido de lengua.

—Yo creía que no íbamos a tener más escenas—le dije paseándome.

No me respondió, y agregué:

—Pero que sea ésta la última.

Sentí que las lágrimas se detenían, y bajo ellas me respondió un momento después:

—Como quieras.

Pero en seguida cayó sollozando sobre el sofá:

—¡Pero qué te hecho! ¡qué te he hecho!

—¡Nada!—le respondí.—Pero yo tampoco te he hecho nada a ti... Creo que estamos en el mismo caso. Estoy harto de estas cosas!

Mi voz era seguramente mucho más dura que mis palabras. Inés se incorporó, y sosteniéndose en el brazo del sofá, repitió, helada:

—Como quieras.

Era una despedida. Yo iba a romper, y se me adelantaban. El amor propio, el vil amor propio tocado a vivo, me hizo responder:

—Perfectamente... Me voy. Que seas más feliz... otra vez.

No comprendió, y me miró con extrañeza. Había cometido la primer infamia; y como en esos casos, sentí el vértigo de enlodarme más aún.

—¡Es claro!—apoyé brutalmente—porque de mí no has tenido queja...¿no?

Es decir: te hice el honor de ser tu amante, y debes estarme agradecida.

Comprendió más mi sonrisa que las palabras, y salí a buscar mi sombrero en el corredor, mientras que con un ¡ah!, su cuerpo y su alma se desplomaban en la sala.

Entonces, en ese instante en que crucé la galería, sentí intensamente cuánto la quería y lo que acababa de hacer. Aspiración de lujo, matrimonio encumbrado, todo me resaltó como una llaga en mi propia alma. Y yo, que me ofrecía en subasta a las mundanas feas con fortuna, que me ponía en venta, acababa de cometer el acto más ultrajante, con la mujer que nos ha querido demasiado... Flaqueza en el Monte de los Olivos, o momento vil en un hombre que no lo es, llevan al mismo fin: ansia de sacrificio, de reconquista más alta del propio valer. Y luego, la inmensa sed de ternura, de borrar beso tras beso las lágrimas de la mujer adorada, cuya primera sonrisa tras la herida que le hemos causado, es la más bella luz que pueda inundar un corazón de hombre.

¡Y concluído! No me era posible ante mí mismo volver a tomar lo que acababa de ultrajar de ese modo: ya no era digno de ella, ni la merecía más. Había enlodado en un segundo el amor más puro que hombre alguno haya sentido sobre sí, y acababa de perder con Inés la irreencontrable felicidad de poseer a quien nos ama entrañablemente.

Desesperado, humillado, crucé por delante de la puerta, y la vi echada en el sofá, sollozando el alma entera sobre sus brazos. ¡Inés! ¡Perdida ya! Sentí más honda mi miseria ante su cuerpo, todo amor, sacudido por los sollozos de su dicha muerta. Sin darme cuenta casi, me detuve.

—¡Inés!—llamé.

Mi voz no era ya la de antes. Y ella debió notarlo bien, porque su alma sintió, en aumento de sollozos, el desesperado llamado que le hacía mi amor, esta vez sí, inmenso amor!

—No, no...—me respondió.—¡Es demasiado tarde!

Padilla se detuvo. Pocas veces he visto amargura más agotada y tranquila que la de sus ojos cuando concluyó. Por mi parte, no podían apartar de los míos aquella adorable belleza del palco, sollozando sobre el sofá...

—Me creerá—reanudó Padilla—si le digo que en mis muchos insomnios de soltero descontento de sí mismo, la tuve así ante mí... Salí de Buenos Aires sin ver casi a nadie, y menos a mi flirt de gran fortuna... Volví a los ocho años, y supe entonces que se había casado, a los seis meses de haberme ido yo. Torné a alejarme, y hace un mes regresé, bien tranquilizado ya, y en paz.

No había vuelto a verla. Era para mí como un primer amor, con todo el encanto dignificante que un idilio virginal tiene para el hombre hecho, que después amó cien veces... Si usted es querido alguna vez como yo lo fuí, y ultraja como yo lo hice, comprenderá toda la pureza viril que hay en mi recuerdo.

Hasta que una noche tropecé con ella. Sí, esa misma noche en el teatro... Comprendí, al ver a su marido de opulenta fortuna, que se había precipitado en el matrimonio, como yo al Ucayali... Pero al verla otra vez, a veinte metros de mí, mirándome, sentí que en mi alma, dormida en paz, surgía sangrando la desolación de haberla perdido, como si no hubiera pasado un solo día de esos diez años. ¡Inés! Su hermosura, su mirada, única entre todas las mujeres, habían sido mías bien mías, porque me habían sido entregadas con adoración—también apreciará usted esto algún día.

Hice lo humanamente posible para olvidar, me rompí las muelas tratando de concentrar todo mi pensamiento en la escena. Pero la prodigiosa partitura de Wagner, ese grito de pasión enfermante, encendió en llama viva lo que quería olvidar. En el segundo o tercer acto no pude más y volví la cabeza. Ella también sufría la sugestión de Wagner, y me miraba. ¡Inés, mi vida! Durante medio minuto su boca, sus manos, estuvieron bajo mi boca, mis ojos, y durante ese tiempo ella concentró en su palidez la sensación de esa dicha muerta hacia diez años. ¡Y Tristán siempre, sus alaridos de pasión sobrehumana, sobre nuestra felicidad yerta!

Salí entonces, atravesé las butacas como un sonámbulo, aproximándome a ella sin verla, sin que me viera, como si durante diez años no hubiera yo sido un miserable...

Y como diez años atrás, sufrí la alucinación de que llevaba mi sombrero en la mano e iba a pasar delante de ella.

Pasé, la puerta del palco estaba abierta, y me detuve enloquecido. Como diez antes sobre el sofá, ella, Inés, tendida en el diván del antepalco, sollozaba la pasión de Wagner y su dicha deshecha.

¡Inés!... Sentí que el destino me colocaba en un momento decisivo. ¡Diez años!... ¿Pero habían pasado? ¡No, no, Inés mía!

Y como entonces, al ver su cuerpo todo amor, sacudido por los sollozos, murmuré:

—¡Inés!

Y como diez años antes, los sollozos redoblaron, y como entonces me respondió bajo sus brazos:

—No, no...¡Es demasiado tarde!...

EL INFIERNO ARTIFICIAL

Las noches en que hay luna, el sepulturero avanza por entre las tumbas con paso singularmente rígido. Va desnudo hasta la cintura y lleva un gran sombrero de paja. Su sonrisa, fija, da la sensación de estar pegada con cola a la cara. Si fuera descalzo, se notaría que camina con los pulgares del pie doblados hacia abajo.

No tiene esto nada de extraño, porque el sepulturero abusa del cloroformo. Incidencias del oficio lo han llevado a probar el anestésico, y cuando el cloroformo muerde en un hombre, difícilmente suelta. Nuestro conocido espera la noche para destapar su frasco, y como su sensatez es grande, escoge el cementerio para inviolable teatro de sus borracheras.

El cloroformo dilata el pecho a la primera inspiración; la segunda, inunda la boca de saliva; las extremidades hormiguean, a la tercera; a la cuarta, los labios, a la par de las ideas, se hinchan, y luego pasan cosas singulares.

Es así como la fantasía de su paso ha llevado al sepulturero hasta una tumba abierta en que esa tarde ha habido remoción de huesos—inconclusa por falta de tiempo. Un ataúd ha quedado abierto tras la verja, y a su lado, sobre la arena, el esqueleto del hombre que estuvo encerrado en él.

... ¿Ha oído algo, en verdad? Nuestro conocido descorre el cerrojo, entra, y luego de girar suspenso alrededor del hombre de hueso, se arrodilla y junta sus ojos a las órbitas de la calavera.

Allí, en el fondo, un poco más arriba de la base del cráneo, sostenido como en un pretil en una rugosidad del occipital, está acurrucado un hombrecillo tiritante, amarillo, el rostro cruzado de arrugas. Tiene la boca amoratada, los ojos profundamente hundidos, y la mirada enloquecida de ansia.

Es todo cuanto queda de un cocainómano.

—¡Cocaína! ¡Por favor, un poco de cocaína!

El sepulturero, sereno, sabe bien que él mismo llegaría a disolver con la saliva el vidrio de su frasco, para alcanzar el cloroformo prohibido. Es, pues, su deber ayudar al hombrecillo tiritante.

Sale y vuelve con la jeringuilla llena, que el botiquín del cementerio le ha proporcionado. ¿Pero cómo, al hombrecillo diminuto?...

—¡Por las fisuras craneanas!... ¡Pronto!

¡Cierto! ¿Cómo no se le había ocurrido a él? Y el sepulturero, de rodillas, inyecta en las fisuras el contenido entero de la jeringuilla, que filtra y desaparece entre las grietas.

Pero seguramente algo ha llegado hasta la fisura a que el hombrecillo se adhiere desesperadamente. Después de ocho años de abstinencia, ¿qué molécula de cocaína no enciende un delirio de fuerza, juventud, belleza?

El sepulturero fijó sus ojos a la órbita de la calavera, y no reconoció al hombrecillo moribundo. En el cutis, firme y terso, no había el menor rastro de arruga. Los labios, rojos y vitales, se entremordían con perezosa voluptuosidad que no tendría explicación viril, si los hipnóticos no fueran casi todos femeninos; y los ojos, sobre todo, antes vidriosos y apagados, brillaban ahora con tal pasión que el sepulturero tuvo un impulso de envidiosa sorpresa.

—Y eso, así... ¿la cocaína?—murmuró.

La voz de adentro sonó con inefable encanto.

—¡Ah! ¡Preciso es saber lo que son ocho años de agonía! ¡Ocho años, desesperado, helado, prendido a la eternidad por la sola esperanza de una gota!... Sí, es por la cocaína... ¿Y usted? Yo conozco ese olor... ¿cloroformo?

—Sí—repuso el sepulturero avergonzado de la mezquindad de su paraíso artificial. Y agregó en voz baja:—El cloroformo también... Me mataría antes que dejarlo.

La voz sonó un poco burlona.

—¡Matarse! Y concluiría seguramente; sería lo que cualquiera de esos vecinos míos... Se pudriría en tres horas, usted y sus deseos.

—Es cierto;—pensó el sepulturero—acabarían conmigo. Pero el otro no se había rendido. Ardía aún después de ocho años aquella pasión que había resistido a la falta misma del vaso de deleite; que ultrapasaba la muerte capital del organismo que la creó, la sostuvo, y no fué capaz de aniquilarla consigo; que sobrevivía monstruosamente de sí misma, transmutando el ansia causal en supremo goce final, manteniéndose ante la eternidad en una rugosidad del viejo cráneo.

La voz cálida y arrastrada de voluptuosidad sonaba aún burlona.

—Usted se mataría... ¡Linda cosa! Yo también me maté... ¡Ah, le interesa! ¿verdad? Pero somos de distinta pasta... Sin embargo, traiga su cloroformo, respire un poco más y óigame. Apreciará entonces lo que va de su droga a la cocaína. Vaya.

El sepulturero volvió, y echándose de pecho en el suelo, apoyado en los codos y el frasco bajo las narices, esperó.

—¡Su cloro! No es mucho, que digamos. Y aún morfina... ¿Usted conoce el amor por los perfumes? ¿No? ¿Y el Jicky de Guerlain? Oiga, entonces. A los treinta años me casé, y tuve tres hijos. Con fortuna, una mujer adorable y tres criaturas sanas, era perfectamente feliz. Sin embargo, nuestra casa era demasiado grande para nosotros. Usted ha visto. Usted no... en fin... ha visto que las salas lujosamente puestas parecen más solitarias e inútiles. Sobre todo solitarias. Todo nuestro palacio vivía así en silencio su estéril y fúnebre lujo.

Un día, en menos de diez y ocho horas, nuestro hijo mayor nos dejó por seguir tras la difteria. A la tarde siguiente el segundo se fué con su hermano, y mi mujer se echó desesperada sobre lo único que nos quedaba: nuestra hija de cuatro meses. ¿Qué nos importaba la difteria, el contagio y todo lo demás? A pesar de la orden del médico, la madre dió de mamar a la criatura, y al rato la pequeña se retorcía convulsa, para morir ocho horas después, envenenada por la leche de la madre.

Sume usted: 18, 24, 9. En 51 horas, poco más de dos días, nuestra casa quedó perfectamente silenciosa, pues no había nada que hacer. Mi mujer estaba en su cuarto, y yo me paseaba al lado. Fuera de eso nada, ni un ruido. Y dos días antes teníamos tres hijos...

Bueno. Mi mujer pasó cuatro días arañando la sábana, con un ataque cerebral, y yo acudí a la morfina.

—Deje eso—me dijo el médico,—no es para usted.

—¿Qué, entonces?—le respondí. Y señalé el fúnebre lujo de mi casa que continuaba encendiendo lentamente catástrofes, como rubíes.

El hombre se compadeció.

—Prueba sulfonal, cualquier cosa... Pero sus nervios no darán.

Sulfonal, brional, estramonio...¡bah! ¡Ah, la cocaína! Cuánto de infinito va de la dicha desparramada en cenizas al pie de cada cama vacía, al radiante rescate de esa misma felicidad quemada, cabe en una sola gota de cocaína! Asombro de haber sufrido un dolor inmenso, momentos antes; súbita y llana confianza en la vida, ahora; instantáneo rebrote de ilusiones que acercan el porvenir a diez centímetros del alma abierta, todo esto se precipita en las venas por entre la aguja de platino. ¡Y su cloroformo!... Mi mujer murió. Durante dos años gasté en cocaína muchísimo más de lo que usted puede imaginarse. ¿Sabe usted algo de tolerancias? Cinco centigramos de morfina acaban fatalmente con un individuo robusto. Quincey llegó a tomar durante quince años dos gramos por día; vale decir, cuarenta veces más que la dosis mortal.

Pero eso se paga. En mí, la verdad de las cosas lúgubres, contenida, emborrachada día tras día, comenzó a vengarse, y ya no tuve más nervios retorcidos que echar por delante a las horribles alucinaciones que me asediaban. Hice entonces esfuerzos inauditos para arrojar fuera el demonio, sin resultado. Por tres veces resistí un mes a la cocaína, un mes entero. Y caía otra vez. Y usted no sabe, pero sabrá un día, qué sufrimiento, qué angustia, qué sudor de agonía se siente cuando se pretende suprimir un solo día la droga!

Al fin, envenenado hasta lo más íntimo de mi ser, preñado de torturas y fantasmas, convertido en un tembloroso despojo humano; sin sangre, sin vida—miseria a que la cocaína prestaba diez veces por día radiante disfraz, para hundirme en seguida en un estupor cada vez más hondo, al fin un resto de dignidad me lanzó a un sanatorio, me entregué atado de pies y manos para la curación.

Allí, bajo el imperio de una voluntad ajena, vigilado constantemente para que no pudiera procurarme el veneno, llegaría forzosamente a descocainizarme.

¿Sabe usted lo que pasó? Que yo, conjuntamente con el heroísmo para entregarme a la tortura, llevaba bien escondido en el bolsillo un frasquito con cocaína... Ahora calcule usted lo que es pasión.

Durante un año entero, después de ese fracaso, proseguí inyectándome. Un largo viaje emprendido dióme no sé qué misteriosas fuerzas de reacción, y me enamoré entonces.

La voz calló. El sepulturero, que escuchaba con la babeante sonrisa fija siempre en su cara, acercó su ojo y creyó notar un velo ligeramente opaco y vidrioso en los de su interlocutor. El cutis, a su vez, se resquebrajaba visiblemente.

—Sí,—prosiguió la voz,—es el principio... Concluiré de una vez. A usted, un colega, le debo toda esta historia.

Los padres hicieron cuanto es posible para resistir: ¡un morfinómano, o cosa así! Para la fatalidad mía, de ella, de todos, había puesto en mi camino a una supernerviosa. ¡Oh, admirablemente bella! No tenía sino diez y ocho años. El lujo era para ella lo que el cristal tallado para una esencia: su envase natural.

La primera vez que, habiéndome yo olvidado de darme una nueva inyección antes de entrar, me vió decaer bruscamente en su presencia, idiotizarme, arrugarme, fijó en mí sus ojos inmensamente grandes, bellos y espantados. ¡Curiosamente espantados! Me vió, pálida y sin moverse, darme la inyección. No cesó un instante en el resto de la noche de mirarme. Y tras aquellos ojos dilatados que me habían visto así, yo veía a mi vez la tara neurótica, al tío internado, y a su hermano menor epiléptico...

Al día siguiente la hallé respirando Jicky, su perfume favorito; había leído en veinticuatro horas cuanto es posible sobre hipnóticos.

Ahora bien: basta que dos personas sorban los deleites de la vida de un modo anormal, para que se comprendan tanto más íntimamente, cuanto más extraña es la obtención del goce. Se unirán en seguida, excluyendo toda otra pasión, para aislarse en la dicha alucinada de un paraíso artificial.

En veinte días, aquel encanto de cuerpo, belleza, juventud y elegancia, quedó suspenso del aliento embriagador de los perfumes. Comenzó a vivir, como yo con la cocaína, en el cielo delirante de su Jicky.

Al fin nos pareció peligroso el mutuo sonambulismo en su casa, por fugaz que fuera, y decidimos crear nuestro paraíso. Ninguno mejor que mi propia casa, de la que nada había tocado, y a la que no había vuelto más. Se llevaron anchos y bajos divanes a la sala; y allí, en el mismo silencio y la misma suntuosidad fúnebre que había incubado la muerte de mis hijos; en la profunda quietud de la sala, con lámpara encendida a la una de la tarde; bajo la atmósfera pesada de perfumes, vivimos horas y horas nuestro fraternal y taciturno idilio, yo tendido inmóvil con los ojos abiertos, pálido como la muerte; ella echada sobre el diván, manteniendo bajo las narices, con su mano helada, el frasco de Jicky.

Porque no había en nosotros el menor rastro de deseo—¡y cuán hermosa estaba con sus profundas ojeras, su peinado descompuesto, y, el ardiente lujo de su falda inmaculada!

Durante tres meses consecutivos raras veces faltó, sin llegar yo jamás a explicarme qué combinaciones de visitas, casamientos y garden party debió hacer para no ser sospechada. En aquellas raras ocasiones llegaba al día siguiente ansiosa, entraba sin mirarme, tiraba su sombrero con un ademán brusco, para tenderse en seguida, la cabeza echada atrás y los ojos entornados, al sonambulismo de su Jicky.

Abrevio: una tarde, y por una de esas reacciones inexplicables con que los organismos envenenados lanzan en explosión sus reservas de defensa—los morfinómanos las conocen bien!—sentí todo el profundo goce que había, no en mi cocaína, sino en aquel cuerpo de diez y ocho años, admirablemente hecho para ser deseado. Esa tarde, como nunca, su belleza surgía pálida y sensual, de la suntuosa quietud de la sala iluminada. Tan brusca fué la sacudida, que me hallé sentado en el diván, mirándola. ¡Diez y ocho años... y con esa hermosura!

Ella me vió llegar sin hacer un movimiento, y al inclinarme me miró con fría extrañeza.

—Sí...—murmuré.

—No, no...—repuso ella con la voz blanca, esquivando la boca en pesados movimiento de su cabellera.

Al fin, al fin echó la cabeza atrás y cedió cerrando los ojos.

¡Ah! ¡Para qué haber resucitado un instante, si mi potencia viril, si mi orgullo de varón no revivía más! ¡Estaba muerto para siempre, ahogado, disuelto en el mar de cocaína! Caí a su lado, sentado en el suelo, y hundí la cabeza entre sus faldas, permaneciendo así una hora entera en hondo silencio, mientras ella, muy pálida, se mantenía también inmóvil, los ojos abiertos fijos en el techo.

Pero ese fustazo de reacción que había encendido un efímero relámpago de ruina sensorial, traía también a flor de conciencia cuanto de honor masculino y vergüenza viril agonizaba en mí. El fracaso de un día en el sanatorio, y el diario ante mi propia dignidad, no eran nada en comparación del de ese momento, ¿comprende usted? ¡Para qué vivir, si el infierno artificial en que me había precipitado y del que no podía salir, era incapaz de absorberme del todo! ¡Y me había soltado un instante, para hundirme en ese final!

Me levanté y fuí adentro, a las piezas bien conocidas, donde aún estaba mi revólver. Cuando volví, ella tenía los párpados cerrados.

—Matémonos—le dije.

Entreabrió los ojos, y durante un minuto no apartó la mirada de mí. Su frente límpida volvió a tener el mismo movimiento de cansado éxtasis:

—Matémonos—murmuró.

Recorrió en seguida con la vista el fúnebre lujo de la sala, en que la lámpara ardía con alta luz, y contrajo ligeramente el ceño.

—Aquí no—agregó.

Salimos juntos, pesados aún de alucinación, y atravesamos la casa resonante, pieza tras pieza. Al fin ella se apoyó contra una puerta y cerró los ojos. Cayó a lo largo de la pared. Volví el arma contra mí mismo, y me maté a mi vez.

Entonces, cuando a la explosión mi mandíbula se descolgó bruscamente, y sentí un inmenso hormigueo en la cabeza; cuando el corazón tuvo dos o tres sobresaltos, y se detuvo paralizado; cuando en mi cerebro y en mis nervios y en mi sangre no hubo la más remota probabilidad de que la vida volviera a ellos, sentí que mi deuda con la cocaína estaba cumplida. ¡Me había matado, pero yo la había muerto a mi vez!

¡Y me equivoqué! Porque un instante después pude ver, entrando vacilantes y de la mano, por la puerta de la sala, a nuestros cuerpos muertos, que volvían obstinados...

La voz se quebró de golpe.

—¡Cocaína, por favor! ¡Un poco de cocaína!

LA GALLINA DEGOLLADA

Todo el día, sentados en el patio en un banco, estaban los cuatro hijos idiotas del matrimonio Mazzini-Ferraz. Tenían la lengua entre los labios, los ojos estúpidos, y volvían la cabeza con la boca abierta.

El patio era de tierra, cerrado al oeste por un cerco de ladrillos. El banco quedaba paralelo a él, a cinco metros, y allí se mantenían inmóviles, fijos los ojos en los ladrillos. Como el sol se ocultaba tras el cerco, al declinar los idiotas tenían fiesta. La luz enceguecedora llamaba su atención al principio, poco a poco sus ojos se animaban, se reían al fin estrepitosamente, congestionados por la misma hilaridad ansiosa, mirando el sol con alegría bestial, como si fuera comida.

Otras veces, alineados en el banco, zumbaban horas enteras, imitando al tranvía eléctrico. Los ruidos fuertes sacudían asimismo su inercia, y corrían entonces, mordiéndose la lengua y mugiendo, alrededor del patio. Pero casi siempre estaban apagados en un sombrío letargo de idiotismo, y pasaban todo el día sentados en su banco, con las piernas colgantes y quietas, empapando de glutinosa saliva el pantalón.

El mayor tenía doce años y el menor, nueve. En todo su aspecto sucio y desvalido se notaba la falta absoluta de un poco de cuidado maternal.

Esos cuatro idiotas, sin embargo, habían sido un día el encanto de sus padres. A los tres meses de casados, Mazzini y Berta orientaron su estrecho amor de marido y mujer y mujer y marido hacia un porvenir mucho más vital: un hijo: ¿Qué mayor dicha para dos enamorados que esa honrada consagración de su cariño, libertado ya del vil egoísmo de un mutuo amor sin fin ninguno y, lo que es peor para el amor mismo, sin esperanzas posibles de renovación?

Así lo sintieron Mazzini y Berta, y cuando el hijo llegó, a los catorce meses de matrimonio, creyeron cumplida su felicidad. La criatura creció, bella y radiante, hasta que tuvo año y medio. Pero en el vigésimo mes sacudiéronlo una noche convulsiones terribles, y a la mañana siguiente no conocía más a sus padres. El médico lo examinó con esa atención profesional que está visiblemente buscando la causa del mal, en las enfermedades de los padres.

Después de algunos días los miembros paralizados recobraron el instinto; pero la inteligencia, el alma, aún el instinto, se habían ido del todo; había quedado profundamente idiota, baboso, colgante, muerto para siempre sobre las rodillas de su madre.

—¡Hijo, mi hijo querido!—sollozaba ésta, sobre aquella espantosa ruina de su primogénito.

El padre, desolado, acompañó al médico afuera.

—A usted se le puede decir; creo que es un caso perdido. Podrá mejorar, educarse en todo lo que permita su idiotismo, pero no más allá.

—¡Sí!... ¡sí!...—asentía Mazzini.—Pero dígame: ¿Usted cree que es herencia, que...?

—En cuanto a la herencia paterna, ya le dije lo que creí cuando vi a su hijo. Respecto a la madre, hay allí un pulmón que no sopla bien. No veo nada más, pero hay un soplo un poco rudo. Hágala examinar bien.

Con el alma destrozada de remordimiento, Mazzini redobló su amor a su hijo, el pequeño idiota que pagaba los excesos del abuelo. Tuvo asimismo que consolar, sostener sin tregua a Berta, herida en lo más profundo por aquel fracaso de su joven maternidad.

Como es natural, el matrimonio puso todo su amor en la esperanza de otro hijo. Nació éste, y su salud y limpidez de risa reencendieron el porvenir extinguido. Pero a los diez y ocho meses las convulsiones del primogénito se repetían, y al día siguiente amanecía idiota.

Esta vez los padres cayeron en honda desesperación. ¡Luego su sangre, su amor estaba maldito! ¡Su amor, sobre todo! Veintiocho años él, veintidós ella, y toda su apasionada ternura no alcanzaba a crear un átomo de vida normal. Ya no pedían más belleza e inteligencia como en el primogénito; pero un hijo, un hijo como todos!

Del nuevo desastre brotaron nuevas llamadaras de dolorido amor, un loco anhelo de redimir de una vez para siempre la santidad de su ternura. Sobrevinieron mellizos, y punto por punto repitióse el proceso de los dos mayores.

Mas, por encima de su inmensa amargura, quedaba a Mazzini y Berta gran compasión por sus cuatro hijos. Hubo que arrancar del limbo de la más honda animalidad, no ya sus almas, sino el instinto mismo abolido. No sabían deglutir, cambiar de sitio, ni aún sentarse. Aprendieron al fin a caminar, pero chocaban contra todo, por no darse cuenta de los obstáculos. Cuando los lavaban mugían hasta inyectarse de sangre el rostro. Animábanse sólo al comer, cuando veían colores brillantes u oían truenos. Se reían entonces, echando afuera lengua y ríos de baba, radiantes de frenesí bestial. Tenían, en cambio, cierta facultad imitativa; pero no se pudo obtener nada más.

Con los mellizos pareció haber concluído la aterradora descendencia. Pero pasados tres años desearon de nuevo ardientemente otro hijo, confiando en que el largo tiempo transcurrido hubiera aplacado a la fatalidad.

No satisfacían sus esperanzas. Y en ese ardiente anhelo que se exasperaba, en razón de su infructuosidad, se agriaron. Hasta ese momento cada cual había tomado sobre sí la parte que le correspondía en la miseria de sus hijos; pero la desesperanza de redención ante las cuatro bestias que habían nacido de ellos, echó afuera esa imperiosa necesidad de culpar a los otros, que es patrimonio específico de los corazones inferiores.

Iniciáronse con el cambio de pronombres: tus hijos. Y como a más del insulto había le insidia, la atmósfera se cargaba.

—Me parece—díjole una noche Mazzini, que acababa de entrar y se lavaba las manos—que podrías tener más limpios a los muchachos.

Berta continuó leyendo, como si no hubiera oído.

—Es la primera vez—repuso al rato—que te veo inquietarte por el estado de tus hijos.

Mazzini volvió un poco la cara a ella con una sonrisa forzada:

—De nuestros hijos, ¿me parece?

—Bueno; de nuestros hijos. ¿Te gusta así?—alzó ella los ojos.

Esta vez Mazzini se expresó claramente:

—¿Creo que no vas a decir que yo tenga la culpa, no?

—¡Ah, no!—se sonrió Berta, muy pálida—¡pero yo tampoco, supongo!... ¡No faltaba más!...—murmuró.

—¿Qué no faltaba más?

—¡Que si alguien tiene la culpa, no soy yo, entiéndelo bien! Eso es lo que te quería decir.

Su marido la miró un momento, con brutal deseo de insultarla.

—¡Dejemos!—articuló, secándose por fin las manos.

—Como quieras; pero si quieres decir...

—¡Berta!

—¡Como quieras!

Este fué el primer choque y le sucedieron otros. Pero en las inevitables reconciliciones, sus almas se unían con doble arrebato y locura por otro hijo.

Nació así una niña. Vivieron dos años con la angustia a flor de alma, esperando siempre otro desastre. Nada acaeció, sin embargo, y los padres pusieron en ella toda su complacencia, que la pequeña llevaba a los más extremos límites del mimo y la mala crianza.

Si aún en los últimos tiempos Berta cuidaba siempre de sus hijos, al nacer Bertita olvidóse casi del todo de los otros. Su solo recuerdo la horrorizaba, como algo atroz que la hubieran obligado a cometer. A Mazzini, bien que en menor grado, pasábale lo mismo.

No por eso la paz había llegado a sus almas. La menor indisposición de su hija echaba ahora afuera, con el terror de perderla, los rencores de su descendencia podrida. Habían acumulado hiel sobrado tiempo para que el vaso no quedara distentido, y al menor contacto el veneno se vertía afuera. Desde el primer disgusto emponzoñado habíanse perdido el respeto; y si hay algo a que el hombre se siente arrastrado con cruel fricción, es, cuando ya se comenzó, a humillar del todo a una persona. Antes se contenían aún por la común falta de éxito; ahora que éste había llegado, cada cual, atribuyéndolo a sí mismo, sentía mayor la infamia de los cuatro engendros que el otro habíale forzado a crear.

Con estos sentimientos, no hubo ya para los cuatro hijos mayores afecto posible. La sirvienta los vestía, les daba de comer, los acostaba, con visible brutalidad. No los lavaban casi nunca. Pasaban casi todo el día sentados frente al cerco, abandonados de toda remota caricia.

De este modo Bertita cumplió cuatro años, y esa noche, resultado de las golosinas que era a los padres absolutamente imposible negarle, la criatura tuvo algún escalofrío y fiebre. Y el temor a verla morir o quedar idiota, tornó a reabrir la eterna llaga.

Hacía tres horas que no hablaban, y el motivo fué, como casi siempre, los fuertes pasos de Mazzini.

—¡Mi Dios! ¿No puedes caminar más despacio? ¿Cuántas veces?...

—Bueno, es que me olvido; ¡se acabó! No lo hago a propósito.

Ella se sonrió, desdeñosa:

—¡No, no te creo tanto!

—Ni yo, jamás, te hubiera creído tanto a ti...¡tisiquilla!

—¡Qué! ¿qué dijiste?...

—¡Nada!

—¡Si, te oí algo! Mira: ¡no sé lo que dijiste; pero te juro que prefiero cualquier cosa a tener un padre como el que has tenido tú!

Mazzini se puso pálido.

—¡Al fin!—murmuró con los dientes apretados.—¡Al fin, víbora, has dicho lo que querías!

—¡Sí, víbora, sí! ¡Pero yo he tenido padres sanos, ¿oyes?, ¡sanos! ¡Mi padre no ha muerto de delirio! ¡Yo hubiera tenido hijos como los de todo el mundo! ¡Esos son hijos tuyos, los cuatro tuyos!

Mazzini explotó a su vez:

—¡Víbora tísica! ¡eso es lo que te dije, lo que te quiero decir! ¡Pregúntale, pregúntale al médico quién tiene la mayor culpa de la meningitis de tus hijos: mi padre o tu pulmón picado, víbora!

Continuaron cada vez con mayor violencia, hasta que un gemido de Bertita selló instantáneamente sus bocas. A la una de la mañana la ligera indigestión había desaparecido, y como pasa fatalmente con todos los matrimonios jóvenes que se han amado intensamente, una vez siquiera, la reconciliación llegó, tanto más efusiva cuanto hiriente fueron los agravios.

Amaneció un espléndido día, y mientras Berta se levantaba, escupió sangre. Las emociones y mala noche pasada tenían, sin duda, su gran culpa. Mazzini la retuvo abrazada largo rato, y ella lloró desesperadamente, pero sin que ninguno se atreviera a decir una palabra.

A las diez decidieron salir, después de almorzar. Como apenas tenían tiempo, ordenaron a la sirvienta que matara una gallina.

El día radiante había arrancado a los idiotas de su banco. De modo que mientras la sirvienta degollaba en la cocina al animal, desangrándola con parsimonia (Berta había aprendido de su madre este buen modo de conservar frescura a la carne), creyó sentir algo como respiración tras ella. Volvióse, y vió a los cuatro idiotas, con los hombros pegados uno a otro, mirando estupefactos la operación. Rojo... rojo...

—¡Señora! Los niños están aquí, en la cocina.

Berta llegó; no quería que jamás pisaran allí. ¡Y ni aún en esas horas de pleno perdón, olvido y felicidad reconquistada, podía evitarse esa horrible visión! Porque, naturalmente, cuanto más intensos eran los raptos de amor a su marido e hija, más irritable era su humor con los monstruos.

—¡Que salgan, María! ¡Echelos! ¡Echelos, le digo!

Las cuatro pobres bestias, sacudidas, brutalmente empujadas, fueron a dar a su banco.

Después de almorzar, salieron todos. La sirvienta fué a Buenos Aires, y el matrimonio a pasear por las quintas. Al bajar el sol volvieron, pero Berta quiso saludar un momento a sus vecinas de enfrente. Su hija escapóse en seguida a casa.

Entretanto los idiotas no se habían movido en todo el día de su banco. El sol había transpuesto ya el cerco, comenzaba a hundirse, y ellos continuaban mirando los ladrillos, más inertes que nunca.

De pronto, algo se interpuso entre su mirada y el cerco. Su hermana, cansada de cinco horas paternales, quería observar por su cuenta. Detenida al pie del cerco, miraba pensativa la cresta. Quería trepar, eso no ofrecía duda. Al fin decidióse por una silla desfondada, pero faltaba aún. Recurrió entonces a un cajón de kerosene, y su instinto topográfico hízole colocar vertical el mueble, con lo cual triunfó.

Los cuatro idiotas, la mirada indiferente, vieron cómo su hermana lograba pacientemente dominar el equilibrio, y cómo en puntas de pie apoyaba la garganta sobre la cresta del cerco, entre sus manos tirantes. Viéronla mirar a todos lados, y buscar apoyo con el pie para alzarse más.

Pero la mirada de los idiotas se había animado; una misma luz insistente estaba fija en sus pupilas. No apartaban los ojos de su hermana, mientras creciente sensación de gula bestial iba cambiando cada línea de sus rostros. Lentamente avanzaron hacia el cerco. La pequeña, que habiendo logrado calzar el pie, iba ya a montar a horcajadas y a caerse del otro lado, seguramente, sintióse cogida de la pierna. Debajo de ella, los ocho ojos clavados en los suyos le dieron miedo.

—¡Soltáme! ¡dejáme!—gritó sacudiendo la pierna. Pero fué atraída.

—¡Mamá! ¡Ay, mamá! ¡Mamá, papá!—lloró imperiosamente. Trató aún de sujetarse del borde, pero sintióse arrancada y cayó.

—Mamá, ¡ay! Ma...—No pudo gritar más. Uno de ellos le apretó el cuello, apartando los bucles como si fueran plumas, y los otros la arrastraron de una sola pierna hasta la cocina, donde esa mañana se había desangrado a la gallina, bien sujeta, arrancándole la vida segundo por segundo.

Mazzini, en la casa de enfrente, creyó oir la voz de su hija.

—Me parece que te llama—le dijo a Berta.

Prestaron oído, inquietos, pero no oyeron más. Con todo, un momento después se despidieron, y mientras Berta iba a dejar su sombrero, Mazzini avanzó en el patio:

—¡Bertita!

Nadie respondió.

—¡Bertita!—alzó más la voz, ya alterada.

Y el silencio fué tan fúnebre para su corazón siempre aterrado, que la espalda se le heló de horrible presentimiento.

—¡Mi hija, mi hija!—corrió ya desesperado hacia el fondo. Pero al pasar frente a la cocina vió en el piso un mar de sangre. Empujó violentamente la puerta entornada, y lanzó un grito de horror.

Berta, que ya se había lanzado corriendo a su vez al oir el angustioso llamado del padre, oyó el grito y respondió con otro. Pero al precipitarse en la cocina, Mazzini, lívido como la muerte, se interpuso, conteniéndola:

—¡No entres! ¡No entres!

Berta alcanzó a ver el piso inundado de sangre. Sólo pudo echar sus brazos sobre la cabeza y hundirse a lo largo de él con un ronco suspiro.

LOS BUQUES SUICIDANTES

Resulta que hay pocas cosas más terribles que encontrar en el mar un buque abandonado. Si de día el peligro es menor, de noche no se ven ni hay advertencia posible: el choque se lleva a uno y otro.

Estos buques abandonados por a o por b, navegan obstinadamente a favor de las corrientes o del viento, si tienen las velas desplegadas. Recorren así los mares, cambiando caprichosamente de rumbo.

No pocos de los vapores que un buen día no llegaron a puerto, han tropezado en su camino con uno de estos buques silenciosos que viajan por su cuenta. Siempre hay probabilidad de hallarlos, a cada minuto. Por ventura las corrientes suelen enredarlos en los mares de sargazo. Los buques se detienen, por fin, aquí o allá, inmóviles para siempre en ese desierto de algas. Así, hasta que poco a poco se van deshaciendo. Pero otros llegan cada día, ocupan su lugar en silencio, de modo que el tranquilo y lúgubre puerto, siempre está frecuentado.

El principal motivo de estos abandonos de buque son sin duda las tempestades y los incendios que dejan a la deriva negros esqueletos errantes. Pero hay otras causas singulares entre las que se puede incluir lo acaecido al María Margarita, que zarpó de Nueva York el 24 de Agosto de 1903, y que el 26 de mañana se puso al habla con una corbeta, sin acusar novedad alguna. Cuatro horas más tarde, un paquete, no teniendo respuesta, desprendió una chalupa que abordó al María Margarita. En el buque no había nadie. Las camisetas de los marineros se secaban a proa. La cocina estaba prendida aún. Una máquina de coser tenía la aguja suspendida sobre la costura, como si hubiera sido dejada un momento antes. No había la menor señal de lucha ni de pánico, todo en perfecto orden; y faltaban todos. ¿Qué pasó?

La noche que aprendí esto estábamos reunidos en el puente. Ibamos a Europa, y el capitán nos contaba su historia marina, perfectamente cierta, por otro lado.

La concurrencia femenina, ganada por la sugestión del campo de batalla presente, oía estremecida. Las chicas nerviosas prestaban sin querer inquieto oído a la voz de los marineros en proa. Una señora recién casada se atrevió:

—¿No serán águilas?...

El capitán se sonrió bondadosamente:

—¿Qué, señora? ¿Aguilas que se lleven a la tripulación?

Todos se rieron y la joven hizo lo mismo, un poco avergonzada.

Felizmente un pasajero sabía algo de eso. Lo miramos curiosamente. Durante el viaje había sido un excelente compañero, admirando por su cuenta y riesgo, y hablando poco.

—¡Ah! ¡si nos contara, señor!—suplicó la joven de las águilas.

—No tengo inconveniente—asintió el discreto individuo.—En dos palabras—y en los mares del norte, como el María Margarita del capitán—encontramos una vez un barco a vela. Nuestro rumbo—viajábamos también a vela—nos llevó casi a su lado. El singular aire de abandono que no engaña en un buque, llamó nuestra atención, y disminuímos la marcha observándolo. Al fin desprendimos una chalupa; abordo no se halló a nadie, y todo estaba también en perfecto orden. Pero la última anotación del diario databa de cuatro días atrás, de modo que no sentimos mayor impresión. Aún nos reímos un poco de las famosas desapariciones súbitas.

Ocho de nuestros hombres quedaron abordo para el gobierno del nuevo buque. Viajaríamos de conserva. Al anochecer nos tomó un poco de camino. Al día siguiente lo alcanzamos, pero no vimos a nadie sobre el puente. Desprendióse de nuevo la chalupa, y los que fueron recorrieron en vano el buque: todos habían desaparecido. Ni un objeto fuera de lugar. El mar estaba absolutamente terso en toda su extensión. En la cocina hervía aún una olla con papas.

Como ustedes comprenderán, el terror supersticioso de nuestra gente llegó a su colmo. A la larga, seis se animaron a llenar el vacío, y yo fuí con ellos. Apenas abordo, mis nuevos compañeros se decidieron a beber para desterrar toda preocupación. Estaban sentados en rueda y a la hora la mayoría cantaba ya.

Llegó mediodía y pasó la siesta. A las cuatro, la brisa cesó y las velas cayeron. Un marinero se acercó a la borda y miró el mar aceitoso. Todos se habían levantado, paseándose, sin ganas ya de hablar. Uno se sentó en un cabo y se sacó la camiseta para remendarla. Cosió un rato en silencio. De pronto se levantó y lanzó un largo silbido. Sus compañeros se volvieron. El los miró vagamente, sorprendido también, y se sentó de nuevo. Un momento después dejó la camiseta en el cabo arrollado, avanzó a la borda y se tiró al agua. Al sentir el ruido, los otros dieron vuelta la cabeza, con el ceño ligeramente fruncido. En seguida se olvidaron, volviendo a la apatía común.

Al rato otro se desperezó, restregóse los ojos caminando, y se tiró al agua. Pasó media hora; el sol iba cayendo. Sentí de pronto que me tocaban en el hombro.

—¿Qué hora es?

—Las cinco—respondí. El viejo marinero me miró desconfiado, con las manos en los bolsillos, recostándose enfrente de mí. Miró largo rato mi pantalón, distraído. Al fin se tiró al agua.

Los tres que quedaban se acercaron rápidamente y observaron el remolino. Se sentaron en la borda, silbando despacio, con la vista perdida a lo lejos. Uno se bajó y se tendió en el puente, cansado. Los otros desaparecieron uno tras otro. A las seis, el último se levantó, se compuso la ropa, apartóse el pelo de la frente, caminó con sueño aún, y se tiró al agua.

Entonces quedé solo, mirando como un idiota el mar desierto. Todos, sin saber lo que hacían, se habían arrojado al mar, envueltos en el sonambulismo moroso que flotaba en el buque. Cuando uno se tiraba al agua, los otros se volvían momentáneamente preocupados, como si recordaran algo, para olvidarse en seguida. Así habían desaparecido todos, y supongo que lo mismo los del día anterior, y los otros y los de los demás buques. Esto es todo.

Nos quedamos mirando al raro hombre con excesiva curiosidad.

—¿Y usted no sintió nada?—le preguntó mi vecino de camarote.

—Sí, un gran desgano y obstinación de las mismas ideas, pero nada más. No sé por qué no sentí nada más. Presumo que el motivo es éste: en vez de agotarme en una defensa angustiosa y a toda costa contra lo que sentía, como deben de haber hecho todos, y aún los marineros sin darse cuenta, acepté sencillamente esa muerte hipnótica, como si estuviese anulado ya. Algo muy semejante ha pasado sin duda a los centinelas de aquella guardia célebre, que noche a noche se ahorcaban.

Como el comentario era bastante complicado, nadie respondió. Se fué al rato. El capitán lo siguió un rato de reojo.

—¡Farsante!—murmuró.

—Al contrario—dijo un pasajero enfermo, que iba a morir a su tierra.—Si fuera farsante no habría dejado de pensar en eso, y se hubiera tirado al agua.

EL ALMOHADON DE PLUMA

Su luna de miel fué un largo escalofrío. Rubia, angelical y tímida, el carácter duro de su marido heló sus soñadas niñerías de novia. Lo quería mucho, sin embargo, a veces con un ligero estremecimiento cuando volviendo de noche juntos por la calle, echaba una furtiva mirada a la alta estatura de Jordán, mudo desde hacía una hora. El, por su parte, la amaba profundamente, sin darlo a conocer.

Durante tres meses—se habían casado en abril—vivieron una dicha especial. Sin duda hubiera ella deseado menos severidad en ese rígido cielo de amor, más expansiva e incauta ternura; pero el impasible semblante de su marido la contenía en seguida.

La casa en que vivían influía no poco en sus estremecimientos. La blancura del patio silencioso—frisos, columnas y estatuas de mármol—producía una otoñal impresión de palacio encantado. Dentro, el brillo glacial del estuco, sin el más leve rasguño en las altas paredes, afirmaba aquella sensación de desapacible frío. Al cruzar de una pieza a otra, los pasos hallaban eco en toda la casa, como si un largo abandono hubiera sensibilizado su resonancia.

En ese extraño nido de amor, Alicia pasó todo el otoño. No obstante, había concluído por echar un velo sobre sus antiguos sueños, y aún vivía dormida en la casa hostil, sin querer pensar en nada hasta que llegaba su marido.

No es raro que adelgazara. Tuvo un ligero ataque de influenza que se arrastró insidiosamente días y días; Alicia no se reponía nunca. Al fin, una tarde pudo salir al jardín apoyada en el brazo de él. Miraba indiferente a uno y otro lado. De pronto Jordán, con honda ternura, le pasó la mano por la cabeza, y Alicia rompió en seguida en sollozos, echándole los brazos al cuello. Lloró largamente todo su espanto callado, redoblando el llanto a la menor tentativa de caricia. Luego los sollozos fueron retardándose, y aún quedó largo rato escondida en su cuello, sin moverse ni decir una palabra.

Fué ese el último día que Alicia estuvo levantada. Al día siguiente amaneció desvanecida. El médico de Jordán la examinó con suma detención, ordenándole calma y descanso absolutos.

—No sé—le dijo a Jordán en la puerta de calle, con la voz todavía baja.—Tiene una gran debilidad que no me explico, y sin vómitos, nada... Si mañana se despierta como hoy, llámeme en seguida.

Al otro día Alicia seguía peor. Hubo consulta. Constatóse una anemia de marcha agudísima, completamente inexplicable. Alicia no tuvo más desmayos, pero se iba visiblemente a la muerte. Todo el día el dormitorio estaba con las luces prendidas y en pleno silencio. Pasábanse horas sin oir el menor ruido. Alicia dormitaba. Jordán vivía casi en la sala, también con toda la luz encendida. Paseábase sin cesar de un extremo a otro, con incansable obstinación. La alfombra ahogaba sus pasos. A ratos entraba en el dormitorio y proseguía su mudo vaivén a lo largo de la cama, mirando a su mujer cada vez que caminaba en su dirección.

Pronto Alicia comenzó a tener alucinaciones, confusas y flotantes al principio, y que descendieron luego a ras del suelo. La joven, con los ojos desmesuradamente abiertos, no hacía sino mirar la alfombra a uno y otro lado del respaldo de la cama. Una noche se quedó de repente mirando fijamente. Al rato abrió la boca para gritar, y sus narices y labios se perlaron de sudor.

—¡Jordán! ¡Jordán!—clamó, rígida de espanto, sin dejar de mirar la alfombra.

Jordán corrió al dormitorio, y al verlo aparecer Alicia dió un alarido de horror.

—¡Soy yo, Alicia, soy yo!

Alicia lo miró con extravío, miró la alfombra, volvió a mirarlo, y después de largo rato de estupefacta confrontación, se serenó. Sonrió y tomó entre las suyas la mano de su marido, acariciándola temblando.

Entre sus alucinaciones más porfiadas, hubo un antropoide, apoyado en la alfombra sobre los dedos, que tenía fijos en ella los ojos.

Los médicos volvieron inútilmente. Había allí delante de ellos una vida que se acababa, desangrándose día a día, hora a hora, sin saber absolutamente cómo. En la última consulta Alicia yacía en estupor mientras ellos la pulsaban, pasándose de uno a otro la muñeca inerte. La observaron largo rato en silencio y pasaron al comedor.

—Pst...—se encogió de hombros desalentado su médico.—Es un caso serio... poco hay que hacer...

—¡Sólo eso me faltaba!—resopló Jordán. Y tamborileó bruscamente sobre la mesa.

Alicia fué extinguiéndose en subdelirio de anemia, agravado de tarde, pero que remitía siempre en las primeras horas. Durante el día no avanzaba su enfermedad, pero cada mañana amanecía lívida, en síncope casi. Parecía que únicamente de noche se le fuera la vida en nuevas olas de sangre. Tenía siempre al despertar la sensación de estar desplomada en la cama con un millón de kilos encima. Desde el tercer día este hundimiento no la abandonó más. Apenas podía mover la cabeza. No quiso que le tocaran la cama, ni aún que le arreglaran el almohadón. Sus terrores crepusculares avanzaron en forma de monstruos que se arrastraban hasta la cama y trepaban dificultosamente por la colcha.

Perdió, luego, el conocimiento. Los dos días finales deliró sin cesar a media voz. Las luces continuaban fúnebremente encendidas en el dormitorio y la sala. En el silencio agónico de la casa, no se oía más que el delirio monótono que salía de la cama, y el rumor ahogado de los eternos pasos de Jordán.

Murió, por fin. La sirvienta, que entró después a deshacer la cama, sola ya, miró un rato extrañada el almohadón.

—Señor—llamó a Jordán en voz baja.—En el almohadón hay manchas que parecen de sangre.

Jordán se acercó rápidamente y se dobló a su vez. Efectivamente, sobre la funda, a ambos lados del hueco que había dejado la cabeza de Alicia, se veían manchas de sangre.

—Parecen picaduras—murmuró la sirvienta después de un rato de inmóvil observación.

—Levántelo a la luz—le dijo Jordán.

La sirvienta lo levantó, pero en seguida lo dejó caer, y se quedó mirando a aquél, lívida y temblando. Sin saber por qué, Jordán sintió que los cabellos se le erizaban.

—¿Qué hay?—murmuró con la voz ronca.

—Pesa mucho—articuló la sirvienta, sin dejar de temblar.

Jordán lo levantó; pesaba extraordinariamente. Salieron con él, y sobre la mesa del comedor Jordán cortó funda y envoltura de un tajo. Las plumas superiores volaron, y la sirvienta dió un grito de horror con toda la boca abierta, llevándose las manos crispadas a los bandós:—sobre el fondo, entre las plumas, moviendo lentamente las patas velludas, había un animal monstruoso, una bola viviente y viscosa. Estaba tan hinchado que apenas se le pronunciaba la boca.

Noche a noche, desde que Alicia había caído en cama, había aplicado sigilosamente su boca—su trompa, mejor dicho—a las sientes de aquella, chupándole la sangre. La picadura era casi imperceptible. La remoción diaria del almohadón había impedido sin duda su desarrollo, pero desde que la joven no pudo moverse, la succión fué vertiginosa. En cinco días, en cinco noches, había vaciado a Alicia.

Estos parásitos de las aves, diminutos en el medio habitual, llegan a adquirir en ciertas condiciones proporciones enormes. La sangre humana parece serles particularmente favorable, y no es raro hallarlos en los almohadones de pluma.

EL PERRO RABIOSO

El 20 de marzo de este año, los vecinos de un pueblo del Chaco santafecino persiguieron a un hombre rabioso que en pos de descargar su escopeta contra su mujer, mató de un tiro a un peón que cruzaba delante de él. Los vecinos, armados, lo rastrearon en el monte como a una fiera, hallándolo por fin trepado en un árbol, con su escopeta aún, y aullando de un modo horrible. Viéronse en la necesidad de matarlo de un tiro.

Marzo 9—

Hoy hace treinta y nueve días, hora por hora, que el perro rabioso entró de noche en nuestro cuarto. Si un recuerdo ha de perdurar en mi memoria, es el de las dos horas que siguieron a aquel momento.

La casa no tenía puertas sino en la pieza que habitaba mamá, pues como había dado desde el principio en tener miedo, no hice otra cosa, en los primeros días de urgente instalación, que aserrar tablas para las puertas y ventanas de su cuarto. En el nuestro, y a la espera de mayor desahogo de trabajo, mi mujer se había contentado—verdad que bajo un poco de presión por mi parte—con magníficas puertas de arpillera. Como estábamos en verano, este detalle de riguroso ornamento no dañaba nuestra salud ni nuestro miedo. Por una de estas arpilleras, la que da al corredor central, fué por donde entró y me mordió el perro rabioso.

Yo no sé si el alarido de un epiléptico da a los demás la sensación de clamor bestial y fuera de toda humanidad que me produce a mí. Pero estoy seguro de que el aullido de un perro rabioso, que se obstina de noche alrededor de nuestra casa, provocará en todos la misma fúnebre angustia. Es un grito corto, metálico, de agonía, como si el animal boqueara ya, y todo él empapado en cuanto de lúgubre sugiere un animal rabioso.

Era un perro negro, grande, con las orejas cortadas. Y para mayor contrariedad, desde que llegáramos no había hecho más que llover. El monte cerrado por el agua, las tardes rápidas y tristísimas; apenas salíamos de casa, mientras la desolación del campo, en un temporal sin tregua, había ensombrecido al exceso el espíritu de mamá.

Con esto, los perros rabiosos. Una mañana el peón nos dijo que por su casa había andado uno la noche anterior, y que había mordido al suyo. Dos noches antes, un perro barcino había aullado feo en el monte. Había muchos, según él. Mi mujer y yo no dimos mayor importancia al asunto, pero no así mamá, que comenzó a hallar terriblemente desamparada nuestra casa a medio hacer. A cada momento salía al corredor para mirar el camino.

Sin embargo, cuando nuestro chico volvió esa mañana del pueblo, confirmó aquello. Había explotado una fulminante epidemia de rabia. Una hora antes acababan de perseguir a un perro en el pueblo. Un peón había tenido tiempo de asestarle un machetazo en la oreja, y el animal, babeando, el hocico en tierra y el rabo entre las patas delanteras, había cruzado por nuestro camino, mordiendo a un potrillo y un chancho que halló en el trayecto.

Más noticias aún. En la chacra vecina a la nuestra, y esa misma madrugada, otro perro había tratado inútilmente de saltar el corral de las vacas. Un inmenso perro flaco había corrido a un muchacho a caballo, por la picada del puerto viejo. Todavía de tarde se sentía dentro del monte el aullido agónico del perro. Como dato final, a las nueve llegaron al galope dos agentes a darnos la filiación de los perros rabiosos vistos, y a recomendarnos sumo cuidado.

Había de sobra para que mamá perdiera el resto de animación que le quedaba. Aunque de una serenidad a toda prueba, tiene terror a los perros rabiosos, a causa de cierta cosa horrible que presenció en su niñez. Sus nervios, ya enfermos por el cielo constantemente encapotado y lluvioso, provocáronle verdaderas alucinaciones de perros que entraban al trote por la portera.

Había un motivo real para este temor. Aquí, como en todas partes donde la gente pobre tiene muchos más perros de los que puede mantener, las casas son todas las noches merodeadas por perros hambrientos, a que los peligros del oficio—un tiro o una mala pedrada—han dado verdadero proceder de fieras. Avanzan al paso, agachados, los músculos flojos. No se siente jamás su marcha. Roban—si la palabra tiene sentido aquí—cuánto les exige su atroz hambre. Al menor rumor—no huyen porque esto haría ruido, sino se alejan al paso, doblando las patas. Al llegar al pasto se agazapan, y esperan así, tranquilamente, media o una hora, para avanzar de nuevo.

De aquí la ansiedad de mamá, pues siendo nuestra casa una de las tantas merodeadas, estábamos desde luego amenazados por la visita de los perros rabiosos, que recordarían el camino nocturno.

En efecto, esa misma tarde, mientras mamá, un poco olvidada, iba caminando despacio hacia la portera, oí su grito:

—Federico! ¡Un perro rabioso!

Un perro barcino, con el lomo arqueado, avanzaba al trote en ciega línea recta. Al verme llegar se detuvo, erizando el lomo. Retrocedí, sin volver el cuerpo, para descolgar la escopeta, pero el animal se fué. Recorrí inútilmente el camino, sin volverlo a hallar.

Pasaron dos días. El campo continuaba desolado de lluvia y tristeza, mientras el número de perros rabiosos aumentaba. Como no se podía exponer a los chicos a un terrible tropiezo en los caminos infestados, la escuela se cerró, y la carretera, ya sin tráfico, privada de este modo de la bulla escolar que animaba su desamparo, a las siete y a las doce, adquirió lúgubre silencio.

Mamá no se atrevía a dar un paso fuera del patio. Al menor ladrido miraba sobresaltada hacia la portera, y apenas anochecía, veía avanzar por entre el pasto ojos fosforescentes. Concluída la cena se encerraba en su cuarto, el oído atento al más hipotético aullido.

Hasta que la tercera noche me desperté, muy tarde ya: tenía la impresión de haber oído un grito, pero no podía precisar la sensación. Esperé un rato. Y de pronto un aullido corto, metálico, de atroz sufrimiento, tembló bajo el corredor.

—¡Federico!—oí la voz traspasada de emoción de mamá—¿sentiste?

—Sí—respondí, deslizándome de la cama. Pero ella oyó el ruido.

—¡Por Dios, es un perro rabioso! ¡Federico, no salgas, por Dios! ¡Juana! ¡Dile a tu marido que no salga!—clamó desesperada, dirigiéndose a mi mujer.

Otro aullido explotó, esta vez en el corredor central, delante de la puerta. Una finísima lluvia de escalofríos me bañó la médula hasta la cintura. No creo que haya nada más profundamente lúgubre que un aullido de perro rabioso a esa hora. Subía tras él la voz desesperada de mamá.

—¡Federico! ¡Va a entrar en tu cuarto! ¡No salgas, mi Dios, no salgas! ¡Juana! ¡Dile a tu marido!...

—¡Federico!—se cogió mi mujer a mi brazo.

Pero la situación podía tornarse muy crítica si esperaba a que el animal entrara, y encendiendo la lámpara descolgué la escopeta. Levanté de lado la arpillera de la puerta, y no vi más que el negro triángulo de la profunda tiniebla de afuera. Tuve apenas tiempo de asomar el cuerpo, cuando sentí que algo firme y tibio me rozaba el muslo; el perro rabioso se entraba en nuestro cuarto. Le eché violentamente atrás la cabeza con un golpe de rodilla, y súbitamente me lanzó un mordisco, que falló en un claro golpe de dientes. Pero un instante después sentí un dolor agudo.

Ni mi mujer ni mi madre se dieron cuenta de que me había mordido.

—¡Federico! ¿Qué fué eso?—gritó mamá que había oído mi detención y la dentellada al aire.

—Nada: quería entrar.

—¡Oh!...

De nuevo, y esta vez detrás del cuarto de mamá, el fatídico aullido explotó.

—¡Federico! ¡Está rabioso! ¡Está rabioso! ¡No salgas!—clamó enloquecida, sintiendo el animal a un metro de ella.

Hay cosas absurdas que tienen toda la apariencia de un legítimo razonamiento: Salí afuera con la lámpara en una mano y la escopeta en la otra, exactamente como para buscar a una rata aterrorizada, que me daría perfecta holgura para colocar la luz en el suelo y matarla en el extremo de un horcón.

Recorrí los corredores. No se oía un rumor, pero de dentro de las piezas me seguía la tremenda angustia de mamá y mi mujer que esperaban el estampido.

El perro se había ido.

—¡Federico!—exclamó mamá al sentirme volver por fin.—¿Se fué el perro?

—Creo que sí; no lo veo. Me parece haber oído un trote cuando salí.

—Sí, yo también sentí... Federico: ¿no estará en tu cuarto?... ¡No tiene puerta, mi Dios! ¡Quédate adentro! ¡Puede volver!

En efecto, podía volver. Eran las dos y veinte de la mañana. Y juro que fueron fuertes las dos horas que pasamos mi mujer y yo, con la luz prendida hasta que amaneció, ella acostada, yo sentado en la cama, vigilando sin cesar la arpillera flotante.

Antes me había curado. La mordedura era nítida, dos agujeros violeta, que oprimí con todas mis fuerzas, y lavé con permanganato.

Yo creía muy restrictivamente en la rabia del animal. Desde el día anterior se había empezado a envenenar perros, y algo en la actitud abrumada del nuestro me prevenía en pro de la estricnina. Quedaban el fúnebre aullido y el mordisco; pero de todos modos me inclinaba a lo primero. De aquí, seguramente, mi relativo descuido con la herida.

Llegó por fin el día. A las ocho, y a cuatro cuadras de casa, un transeunte mató de un tiro de revólver al perro negro que trotaba en inequívoco estado de rabia. En seguida lo supimos, teniendo de mi parte que librar una verdadera batalla contra mamá y mi mujer para no bajar a Buenos Aires a darme inyecciones. La herida, franca, había sido bien oprimida, y lavada con mordiente lujo de permanganato. Todo esto, a los cinco minutos de la mordedura. ¿Qué demonios podía temer tras esa correción higiénica? En casa concluyeron por tranquilizarse, y como la epidemia—provocada seguramente por una crisis de llover sin tregua como jamás se viera aquí—había cesado casi de golpe, la vida recobró su línea habitual.

Pero no por ello mamá y mi mujer dejaron ni dejan de llevar cuenta exacta del tiempo. Los clásicos cuarenta días pesan fuertemente, sobre todo en mamá, y aún hoy, con treinta y nueve transcurridos sin el más leve trastorno, ella espera el día de mañana para echar de su espíritu, en un inmenso suspiro, el terror siempre vivo que guarda de aquella noche.

El único fastidio, acaso, que para mí ha tenido esto, es recordar punto por punto lo que ha pasado. Confío en que mañana de noche concluya, con la cuarentena, esta historia, que mantiene fijos en mí los ojos de mi mujer y de mi madre, como si buscaran en mi expresión el primer indicio de enfermedad.

Marzo 10—

¡Por fin! Espero que de aquí en adelante podré vivir como un hombre cualquiera, que no tiene suspendidas sobre su cabeza coronas de muerte. Ya han pasado los famosos cuarenta días, y la ansiedad, la manía de persecuciones y los horribles gritos que esperaban de mí, pasaron también para siempre.

Mi mujer y mi madre han festejado el fausto acontecimiento de un modo particular: contándome, punto por punto, todos los terrores que han sufrido sin hacérmelo ver. El más insignificante desgano mío las sumía en mortal angustia: ¡Es la rabia que comienza!—gemían. Si alguna mañana me levanté tarde, durante horas no vivieron, esperando otro síntoma. La fastidiosa infección en un dedo que me tuvo tres días febril e impaciente, fué para ellas una absoluta prueba de la rabia que comenzaba, de donde su consternación, más angustiosa por furtiva.

Y así el menor cambio de humor, el más leve abatimiento, provocáronles, durante cuarenta días, otras tantas horas de inquietud.

No obstante esas confesiones retrospectivas, desagradables siempre para el que ha vivido engañado, aún con la más arcangélica buena voluntad, con todo me he reído buenamente.—¡Ah, mi hijo! ¡No puedes figurarte lo horrible que es para una madre el pensamiento de que su hijo pueda estar rabioso! Cualquier otra cosa...¡pero rabioso, rabioso!...

Mi mujer, aunque más sensata, ha divagado también bastante más de lo que confiesa. ¡Pero ya se acabó, por suerte! Esta situación de mártir, de bebé vigilado segundo a segundo contra tal disparatada amenaza de muerte, no es seductora, a pesar de todo. ¡Por fin, de nuevo! Viviremos en paz, y ojalá que mañana o pasado no amanezca con dolor de cabeza, para resurrección de las locuras.

Marzo 15—

Hubiera querido estar absolutamente tranquilo, pero es imposible. No hay ya más, creo, posibilidad de que esto concluya. Miradas de soslayo todo el día, cuchicheos incesantes, que cesan de golpe en cuanto oyen mis pasos, un crispante espionaje de mi expresión cuando estamos en la mesa, todo esto se va haciendo intolerable.—¡Pero qué tienen, por favor!—acabo de decirles.—¿Me hallan algo anormal, no estoy exactamente como siempre? ¡Ya es un poco cansadora esta historia del perro rabioso!—¡Pero Federico!—me han respondido, mirándome con sorpresa.—¡Si no te decimos nada, ni nos hemos acordado de eso!

¡Y no hacen, sin embargo, otra cosa, otra que espiarme noche y día, día y noche, a ver si la estúpida rabia de su perro se ha infiltrado en mí!

Marzo 18—

Hace tres días que vivo como debería y desearía hacerlo toda la vida. ¡Me han dejado en paz, por fin, por fin, por fin!

Marzo 19—

¡Otra vez! ¡Otra vez han comenzado! Ya no me quitan los ojos de encima, como si sucediera lo que parecen desear: que esté rabioso. ¡Cómo es posible tanta estupidez en dos personas sensatas! Ahora no disimulan más, y hablan precipitadamente en voz alta de mí; pero, no sé por qué, no puedo entender una palabra. En cuanto llego cesan de golpe, y apenas me alejo un paso recomienza el vertiginoso parloteo. No he podido contenerme y me he vuelto con rabia:—¡Pero hablen, hablen delante, que es menos cobarde!

No he querido oir lo que han dicho y me he ido. ¡Ya no es vida la que llevo!

8 p.m.

¡Quieren irse! ¡Quieren que nos vayamos! ¡Ah, yo sé por qué quieren dejarme!...

Marzo 20—(6 a.m.)

¡Aullidos, aullidos! ¡Toda la noche no he oído más que aullidos! ¡He pasado toda la noche despertándome a cada momento! ¡Perros, nada más que perros ha habido anoche alrededor de casa! ¡Y mi mujer y mi madre han fingido el más perfecto sueño, para que yo solo absorbiera por los ojos los aullidos de todos los perros que me miraban!...

7 a.m.

¡No hay más que víboras! ¡Mi casa está llena de víboras! ¡Al lavarme había tres enroscadas en la palangana! ¡En el forro del saco había muchas! ¡Y hay más! ¡Hay otras cosas! ¡Mi mujer me ha llenado la casa de víboras! ¡Ha traído enormes arañas peludas que me persiguen! ¡Ahora comprendo por qué me espiaba día y noche! ¡Ahora comprendo todo! ¡Quería irse por eso!

7.15 a.m.

¡El patio está lleno de víboras! ¡No puedo dar un paso! ¡No, no!... ¡Socorro!...

¡Mi mujer se va corriendo! ¡Mi madre se va! ¡Me han asesinado!... ¡Ah, la escopeta!... ¡Maldición! ¡Está cargada con munición! Pero no importa...

¡Qué grito ha dado! Le erré... ¡Otra vez las víboras! ¡Allí, allí hay una enorme!... ¡Ay! ¡Socorro, socorro!!

¡Todos me quieren matar! ¡Las han mandado contra mí, todas! ¡El monte está lleno de arañas! ¡Me han seguido desde casa!...

Ahí viene otro asesino... ¡Las trae en la mano! ¡Viene echando víboras en el suelo! ¡Viene sacando víboras de la boca y las echa en el suelo contra mí! ¡Ah! pero ese no vivirá mucho... ¡Le pegué! ¡Murió con todas las víboras!... ¡Las arañas! ¡Ay! ¡Socorro!!

¡Ahí vienen, vienen todos!... ¡Me buscan, me buscan!... ¡Han lanzado contra mí un millón de víboras! ¡Todos las ponen en el suelo! ¡Y yo no tengo más cartuchos!... ¡Me han visto!... Uno me apunta...

A LA DERIVA

El hombre pisó algo blanduzco, y en seguida sintió la mordedura en el pie. Saltó adelante, y al volverse con un juramento, vió una yararacusú que arrollada sobre sí misma esperaba otro ataque.

El hombre echó una veloz ojeada a su pie, donde dos gotitas de sangre engrosaban dificultosamente, y sacó el machete de la cintura. La víbora vió la amenaza, y hundió más la cabeza en el centro mismo de su espiral; pero el machete cayó de plano, dislocándole las vértebras.

El hombre se bajó hasta la mordedura, quitó las gotitas de sangre, y durante un instante contempló. Un dolor agudo nacía de los dos puntitos violeta, y comenzaba a invadir todo el pie. Apresuradamente se ligó el tobillo con su pañuelo y siguió por la picada hacia su rancho.

El dolor en el pie aumentaba, con sensación de tirante abultamiento, y de pronto el hombre sintió dos o tres fulgurantes puntadas que como relámpagos habían irradiado desde la herida hasta la mitad de la pantorrilla. Movía la pierna con dificultad; una metálica sequedad de garganta, seguida de sed quemante, le arrancó un nuevo juramento.

Llegó por fin al rancho, y se echó de brazos sobre la rueda de un trapiche. Los dos puntitos violeta desaparecían ahora en la monstruosa hinchazón del pie entero. La piel parecía adelgazada y a punto de ceder, de tensa. Quiso llamar a su mujer, y la voz se quebró en un ronco arrastre de garganta reseca. La sed lo devoraba.

—¡Dorotea!—alcanzó a lanzar en un estertor.—¡Dame caña!

Su mujer corrió con un vaso lleno, que el hombre sorbió en tres tragos. Pero no había sentido gusto alguno.

—¡Te pedí caña, no agua!—rugió de nuevo.—¡Dame caña!

—¡Pero es caña, Paulino!—protestó la mujer espantada.

—¡No, me diste agua! ¡Quiero caña, te digo!

La mujer corrió otra vez, volviendo con la damajuana. El hombre tragó uno tras otro dos vasos, pero no sintió nada en la garganta.

—Bueno; esto se pone feo—murmuró entonces, mirando su pie lívido y ya con lustre gangrenoso. Sobre la honda ligadura del pañuelo, la carne desbordaba como una monstruosa morcilla.

Los dolores fulgurantes se sucedían en continuos relampagueos, y llegaban ahora a la ingle. La atroz sequedad de garganta que el aliento parecía caldear más, aumentaba a la par. Cuando pretendió incorporarse, un fulminante vómito lo mantuvo medio minuto con la frente apoyada en la rueda de palo.

Pero el hombre no quería morir, y descendiendo hasta la costa subió a su canoa. Sentóse en la popa y comenzó a palear hasta el centro del Paraná. Allí la corriente del río, que en las inmediaciones del Iguazú corre seis millas, lo llevaría antes de cinco horas a Tacurú-Pucú.

El hombre, con sombría energía, pudo efectivamente llegar hasta el medio del río; pero allí sus manos dormidas dejaron caer la pala en la canoa, y tras un nuevo vómito—de sangre esta vez—dirigió una mirada al sol que ya trasponía el monte.

La pierna entera, hasta medio muslo, era ya un bloque deforme y durísimo que reventaba la ropa. El hombre cortó la ligadura y abrió el pantalón con su cuchillo: el bajo vientre desbordó hinchado, con grandes manchas lívidas y terriblemente dolorido. El hombre pensó que no podría jamás llegar él solo a Tacurú-Pucú, y se decidió a pedir ayuda a su compadre Alves, aunque hacía mucho tiempo que estaban disgustados.

La corriente del río se precipitaba ahora hacia la costa brasileña, y el hombre pudo fácilmente atracar. Se arrastró por la picada en cuesta arriba, pero a los veinte metros, exhausto, quedó tendido de pecho.

—¡Alves!—gritó con cuanta fuerza pudo; y prestó oído en vano.

—¡Compadre Alves! ¡No me niegue este favor!—clamó de nuevo, alzando la cabeza del suelo.—En el silencio de la selva no se oyó un sólo rumor. El hombre tuvo aún valor para llegar hasta su canoa, y la corriente, cogiéndola de nuevo, la llevó velozmente a la deriva.

El Paraná corre allí en el fondo de una inmensa hoya, cuyas paredes, altas de cien metros, encajonan fúnebremente el río. Desde las orillas bordeadas de negros bloques de basalto, asciende el bosque, negro también. Adelante, a los costados, detrás, la eterna muralla lúgubre, en cuyo fondo el río arremolinado se precipita en incesantes borbollones de agua fangosa. El paisaje es agresivo, y reina en él un silencio de muerte. Al atardecer, sin embargo, su belleza sombría y calma cobra una majestad única.

El sol había caído ya cuando el hombre, semi-tendido en el fondo de la canoa, tuvo un violento escalofrío. Y de pronto, con asombro, enderezó pesadamente la cabeza: se sentía mejor. La pierna le dolía apenas, la sed disminuía, y su pecho, libre ya, se abría en lenta inspiración.

El veneno comenzaba a irse, no había duda. Se hallaba casi bien, y aunque no tenía fuerzas para mover la mano, contaba con la caída del rocio para reponerse del todo. Calculó que antes de tres horas estaría en Tacurú-Pucú.

El bienestar avanzaba, y con él una somnolencia llena de recuerdos. No sentía ya nada ni en la pierna ni en el vientre. ¿Viviría aún su compadre Gaona en Tacurú-Pucú? Acaso viera también a su ex-patrón míster Dougald, y al recibidor del obraje.

¿Llegaría pronto? El cielo, al poniente, se abría ahora en pantalla de oro, y el río se había coloreado también. Desde la costa paraguaya, ya entenebrecida, el monte dejaba caer sobre el río su frescura crepuscular, en penetrantes efluvios de azahar y miel silvestre. Una pareja de guacamayos cruzó muy alto y en silencio hacia el Paraguay.

Allá abajo, sobre el río de oro, la canoa derivaba velozmente, girando a ratos sobre sí misma ante el borbollón de un remolino. El hombre que iba en ella se sentía cada vez mejor, y pensaba entretanto en el tiempo justo que había pasado sin ver a su ex-patrón Dougald. ¿Tres años? Tal vez no, no tanto. ¿Dos años y nueve meses? Acaso. ¿Ocho meses y medio? Eso sí, seguramente.

De pronto sintió que estaba helado hasta el pecho. ¿Qué sería? Y la respiración también...

Al recibidor de maderas de míster Dougald, Lorenzo Cubilla, lo había conocido en Puerto Deseado, un viernes santo... ¿Viernes? Sí, o jueves...

El hombre estiró lentamente los dedos de la mano.

—Un jueves...

Y cesó de respirar.

LA INSOLACION

El cachorro Old salió por la puerta y atravesó el patio con paso recto y perezoso. Se detuvo en la linde del pasto, estiró al monte, entrecerrando los ojos, la nariz vibrátil y, se sentó tranquilo. Veía la monótona llanura del Chaco, con sus alternativas de campo y monte, monte y campo, sin más color que el crema del pasto y el negro del monte. Este cerraba el horizonte, a doscientros metros, por tres lados de la chacra. Hacia el oeste, el campo se ensanchaba y extendía en abra, pero que la ineludible línea sombría enmarcaba a lo lejos.

A esa hora temprana, el confín, ofuscante de luz a mediodía, adquiría reposada nitidez. No había una nube ni un soplo de viento. Bajo la calma del cielo plateado, el campo emanaba tónica frescura que traía al alma pensativa, ante la certeza de otro día de seca, melancolías de mejor compensado trabajo.

Milk, el padre del cachorro, cruzó a su vez el patio y se sentó al lado de aquél, con perezoso quejido de bienestar. Permanecían inmóviles, pues aún no había moscas.

Old, que miraba hacía rato la vera del monte, observó:

—La mañana es fresca.

Milk siguió la mirada del cachorro y quedó con la vista fija, parpadeando distraído. Después de un momento, dijo:

—En aquel árbol hay dos halcones.

Volvieron la vista indiferente a un buey que pasaba, y continuaron mirando por costumbre las cosas.

Entretanto, el oriente comenzaba a empurpurarse en abanico, y el horizonte había perdido ya su matinal precisión. Milk cruzó las patas delanteras y sintió leve dolor. Miró sus dedos sin moverse, decidiéndose por fin a olfatearlos. El día anterior se había sacado un pique, y en recuerdo de lo que había sufrido lamió extensamente el dedo enfermo.

—No podía caminar—exclamó, en conclusión.

Old no entendió a qué se refería. Milk agregó:

—Hay muchos piques.

Esta vez el cachorro comprendió. Y repuso por su cuenta, después de largo rato:

—Hay muchos piques.

Callaron de nuevo, convencidos.

El sol salió, y en el primer baño de luz, las pavas del monte lanzaron al aire puro el tumultuoso trompeteo de su charanga. Los perros, dorados al sol oblicuo, entornaron los ojos, dulcificando su molicie en beato pestañeo. Poco a poco, la pareja aumentó con la llegada de los otros compañeros: Dick, el taciturno preferido; Prince, cuyo labio superior, partido por un coatí, dejaba ver dos dientes, e Isondú, de nombre indígena. Los cinco fox-terriers, tendidos y muertos de bienestar, durmieron.

Al cabo de una hora irguieron la cabeza; por el lado opuesto del bizarro rancho de dos pisos—el inferior de barro y el alto de madera, con corredores y baranda de chalet—habían sentido los pasos de su dueño que bajaba la escalera. Míster Jones, la toalla al hombro, se detuvo un momento en la esquina del rancho y miró el sol, alto ya. Tenía aún la mirada muerta y el labio pendiente, tras su solitaria velada de whisky, más prolongada que las habituales.

Mientras se lavaba, los perros se acercaron y le olfatearon las botas, meneando con pereza el rabo. Como las fieras amaestradas, los perros conocen el menor indicio de borrachera en su amo. Se alejaron con lentitud a echarse de nuevo al sol. Pero el calor creciente les hizo presto abandonar aquél por la sombra de los corredores.

El día avanzaba igual a los precedentes de todo ese mes; seco, límpido, con catorce horas de sol calcinante que parecía mantener en fusión el cielo, y que en un instante resquebrajaba la tierra mojada en costras blanquecinas. Míster Jones fué a la chacra, miró el trabajo del día anterior y retornó al rancho. En toda esa mañana no hizo nada. Almorzó y subió a dormir la siesta.

Los peones volvieron a las dos a la carpición, no obstante la hora de fuego, pues los yuyos no dejaban el algodonal. Tras ellos fueron los perros, muy amigos del cultivo, desde que el invierno pasado habían aprendido a disputar a los halcones los gusanos blancos que levantaba el arado. Cada uno se echó bajo un algodonero, acompañando con su jadeo los golpes sordos de la azada.

Entretanto el calor crecía. En el paisaje silencioso y encegueciente de sol, el aire vibraba a todos lados, dañando la vista. La tierra removida exhalaba vaho de horno, que los peones soportaban sobre la cabeza, rodeada hasta los hombros por el flotante pañuelo, con el mutismo de sus trabajos de chacra. Los perros cambiaban de planta, en procura de más fresca sombra. Tendíanse a lo largo, pero la fatiga los obligaba a sentarse sobre las patas traseras para respirar mejor.

Reverberaba ahora delante de ellos un pequeño páramo de greda que ni siquiera se había intentado arar. Allí, el cachorro vió de pronto a míster Jones que lo miraba fijamente, sentado sobre un tronco. Old se puso en pie, meneando el rabo. Los otros levantáronse también, pero erizados.

—Es el patrón,—exclamó el cachorro, sorprendido.

—No, no es él,—replicó Dick.

Los cuatro perros estaban juntos gruñendo sordamente, sin apartar los ojos de míster Jones, que continuaba inmóvil, mirándolos. El cachorro, incrédulo, fué a avanzar, pero Prince le mostró los dientes:

—No es él, es la Muerte.

El cachorro se erizó de miedo y retrocedió al grupo.

—¿Es el patrón muerto?—preguntó ansiosamente. Los otros, sin responderle, rompieron a ladrar con furia, siempre en actitud de miedoso ataque. Sin moverse, míster Jones se desvaneció en el aire ondulante.

Al oir los ladridos, los peones habían levantado la vista, sin distinguir nada. Giraron la cabeza para ver si había entrado algún caballo en la chacra, y se doblaron de nuevo.

Los fox-terriers volvieron al paso al rancho. El cachorro, erizado aún, se adelantaba y retrocedía con cortos trotes nerviosos, y supo de la experiencia de sus compañeros, que cuando una cosa va a morir, aparece antes.

—¿Y cómo saben que ese que vimos no era el patrón?—preguntó.

—Porque no era él,—le respondieron displicentes.

Luego la Muerte, y con ella el cambio de dueño, las miserias, las patadas, estaba sobre ellos. Pasaron el resto de la tarde al lado de su patrón, sombríos y alerta. Al menor ruido gruñían, sin saber adonde. Míster Jones sentíase satisfecho de su guardiana inquietud.

Por fin el sol se hundió tras el negro palmar del arroyo, y en la calma de la noche plateada, los perros se estacionaron alrededor del rancho, en cuyo piso alto míster Jones recomenzaba su velada de whisky. A media noche oyeron sus pasos, luego la doble caída de las botas en el piso de tablas, y la luz se apagó. Los perros, entonces, sintieron más el próximo cambio de dueño, y solos, al pie de la casa dormida, comenzaron a llorar. Lloraban en coro, volcando sus sollozos convulsivos y secos, como masticados, en un aullido de desolación, que la voz cazadora de Prince sostenía, mientras los otros tomaban el sollozo de nuevo. El cachorro ladraba. Había pasado media hora, y los cuatro perros de edad, agrupados a la luz de la luna, el hocico extendido e hinchado de lamentos—bien alimentados y acariciados por el dueño que iban a perder—continuaban llorando su doméstica miseria.

A la mañana siguiente míster Jones fué él mismo a buscar las mulas y las unció a la carpidora, trabajando hasta las nueve. No estaba satisfecho, sin embargo. Fuera de que la tierra no había sido nunca bien rastreada, las cuchillas no tenían filo, y con el paso rápido de las mulas, la carpidora saltaba. Volvió con ésta y afiló sus rejas; pero un tornillo en que ya al comprar la máquina había notado una falla, se rompió al armarla. Mandó un peón al obraje próximo, recomendándole el caballo, un buen animal, pero asoleado. Alzó la cabeza al sol fundente de mediodía e insistió en que no galopara un momento. Almorzó en seguida y subió. Los perros, que en la mañana no habían dejado un momento a su patrón, se quedaron en los corredores.

La siesta pesaba, agobiaba de luz y silencio. Todo el contorno estaba brumoso por las quemazones. Alrededor del rancho, la tierra blanquizca del patio, deslumbraba por el sol a plomo, parecía deformarse en trémulo hervor, que adormecía los ojos parpadeantes de los fox-terriers.

—No ha aparecido más—dijo Milk.

Old, al oir aparecido, levantó las orejas sobre los ojos.

Esta vez el cachorro, incitado por la evocación, se puso en pie y ladró, buscando a qué. Al rato el grupo calló, entregado de nuevo a su defensiva cacería de moscas.

—No vino más—dijo Isondú.

—Había una lagartija bajo el raigón,—recordó por primera vez Prince.

Una gallina, el pico abierto y las alas caídas y apartadas del cuerpo, cruzó el patio incandescente con su pesado trote de calor. Prince la siguió perezosamente con la vista, y saltó de golpe:

—¡Viene otra vez!—gritó.

Por el norte del patio avanzaba solo el caballo en que había ido el peón. Los perros se arquearon sobre las patas, ladrando con prudente furia a la Muerte que se acercaba. El animal caminaba con la cabeza baja, aparentemente indeciso sobre el rumbo que iba a seguir. Al pasar frente al rancho dió unos cuantos pasos en dirección al pozo, y se degradó progresivamente en la cruda luz.

Míster Jones bajó; no tenía sueño. Disponíase a proseguir el montaje de la carpidora, cuando vió llegar inesperadamente al peón a caballo. A pesar de su orden, tenía que haber galopado para volver a esa hora. Culpólo, con toda su lógica nacional, a lo que el otro respondía con evasivas razones. Apenas libre y concluída su misión, el pobre caballo, en cuyos ijares era imposible contar el latido, tembló agachando la cabeza, y cayó de costado. Míster Jones mandó al peón a la chacra, aún rebenque en mano, para no echarlo si continuaba oyendo sus jesuíticas disculpas.

Pero los perros estaban contentos. La Muerte, que buscaba a su patrón, se había conformado con el caballo. Sentíanse alegres, libres de preocupación, y en consecuencia disponíanse a ir a la chacra tras el peón, cuando oyeron a míster Jones que gritaba a éste, lejos ya, pidiéndole el tornillo. No había tornillo: el almacén estaba cerrado, el encargado dormía, etc. Míster Jones, sin replicar, descolgó su casco y salió él mismo en busca del utensilio. Resistía el sol como un peón, y el paseo era maravilloso contra su mal humor.

Los perros le acompañaron, pero se detuvieron a la sombra del primer algarrobo; hacía demasiado calor. Desde allí, firmes en las patas, el ceño contraído y atento, lo veían alejarse. Al fin el temor a la soledad pudo más, y con agobiado trote siguieron tras él.

Míster Jones obtuvo su tornillo y volvió. Para acortar distancia, desde luego, evitando la polvorienta curva del camino, marchó en línea recta a su chacra. Llegó al riacho y se internó en el pajonal, el diluviano pajonal del Saladito, que ha crecido, secado, retoñado desde que hay paja en el mundo, sin conocer fuego. Las matas, arqueadas en bóveda a la altura del pecho, se entrelazan en bloques macizos. La tarea, seria ya con día fresco, era muy dura a esa hora. Míster Jones lo atravesó, sin embargo, braceando entre la paja restallante y polvorienta por el barro que dejaban las crecientes, ahogado de fatiga y acres vahos de nitratos.

Salió por fin y se detuvo en la linde; pero era imposible permanecer quieto bajo ese sol y ese cansancio; marchó de nuevo. Al calor quemante que crecía sin cesar desde tres días atrás, agregábase ahora el sofocamiento del tiempo descompuesto. El cielo estaba blanco y no se sentía un soplo de viento. El aire faltaba, con angustia cardíaca que no permitía concluir la respiración.

Míster Jones se convenció de que había traspasado su límite de resistencia. Desde hacía rato le golpeaba en los oídos el latido de las carótidas. Sentíase en el aire, como si de dentro de la cabeza le empujaran violentamente el cráneo hacia arriba. Se mareaba mirando el pasto. Apresuró la marcha para acabar con eso de una vez... y de pronto volvió en sí y se halló en distinto paraje: había caminado media cuadra, sin darse cuenta de nada. Miró atrás y la cabeza se le fué en un nuevo vértigo.

Entretanto, los perros seguían tras él, trotando con toda la lengua de fuera. A veces, agotados, deteníanse en la sombra de un espartillo; se sentaban precipitando su jadeo, pero volvían al tormento del sol. Al fin, como la casa estaba ya próxima, apuraron el trote.

Fué en ese momento cuando Old, que iba adelante, vió tras el alambrado de la chacra a míster Jones, vestido de blanco, que caminaba hacia ellos. El cachorro, con súbito recuerdo, volvió la cabeza y confrontó.

—¡La Muerte, la Muerte!—aulló.

Los otros la habían visto también, y ladraban erizados. Vieron que atravesaba el alambrado, y un instante creyeron que se iba a equivocar; pero al llegar a cien metros se detuvo, miró el grupo con sus ojos celestes, y marchó adelante.

—¡Que no camine ligero el patrón!—exclamó Prince.

—¡Va a tropezar con él!—aullaron todos.

En efecto, el otro, tras breve hesitación, había avanzado, pero no directamente sobre ellos como antes, sino en línea oblicua y en apariencia errónea, pero que debía llevarlo justo al encuentro de míster Jones. Los perros comprendieron que esta vez todo concluía, porque su patrón continuaba caminando a igual paso como un autómata, sin darse cuenta de nada. El otro llegaba ya. Hundieron el rabo y corrieron de costado, aullando. Pasó un segundo, y el encuentro se produjo. Míster Jones se detuvo, giró sobre sí mismo y se desplomó.

Los peones, que lo vieron caer, lo llevaron a prisa al rancho, pero fué inútil toda el agua; murió sin volver en sí. Míster Moore, su hermano materno, fué de Buenos Aires, estuvo una hora en la chacra y en cuatro días liquidó todo, volviéndose en seguida. Los indios se repartieron los perros que vivieron en adelante flacos y sarnosos, e iban todas las tardes con hambriento sigilo a comer espigas de maíz en las chacras ajenas.

EL ALAMBRE DE PUA

Durante quince días el alazán había buscado en vano la senda por donde su compañero se escapaba del potrero. El formidable cerco, de capuera—desmonte que ha rebrotado inextricable—no permitía paso ni aún a la cabeza del caballo. Evidentemente, no era por allí por donde el malacara pasaba.

Ahora recorría de nuevo la chacra, trotando inquieto con la cabeza alerta. De la profundidad del monte, el malacara respondía a los relinchos vibrantes de su compañero, con los suyos cortos y rápidos, en que había sin duda una fraternal promesa de abundante comida. Lo más irritante para el alazán era que el malacara reaparecía dos o tres veces en el día para beber. Prometíase aquél entonces no abandonar un instante a su compañero, y durante algunas horas, en efecto, la pareja pastaba en admirable conserva. Pero de pronto el malacara, con su soga a rastra, se internaba en el chircal, y cuando el alazán, al darse cuenta de su soledad, se lanzaba en su persecución, hallaba el monte inextricable. Esto sí, de adentro, muy cerca aún, el maligno malacara respondía a sus desesperados relinchos, con un relinchillo a boca llena.

Hasta que esa mañana el viejo alazán halló la brecha muy sencillamente: Cruzando por frente al chircal que desde el monte avanzaba cincuenta metros en el campo, vió un vago sendero que lo condujo en perfecta línea oblicua al monte. Allí estaba el malacara, deshojando árboles.

La cosa era muy simple: el malacara, cruzando un día el chircal, había hallado la brecha abierta en el monte por un incienso desarraigado. Repitió su avance a través del chircal, hasta llegar a conocer perfectamente la entrada del túnel. Entonces usó del viejo camino que con el alazán habían formado a lo largo de la línea del monte. Y aquí estaba la causa del trastorno del alazán: la entrada de la senda formaba una línea sumamente oblicua con el camino de los caballos, de modo que el alazán, acostumbrado a recorrer ésta de sur a norte y jamás de norte a sur, no hubiera hallado jamás la brecha.

En un instante estuvo unido a su compañero, y juntos entonces, sin más preocupación que la de despuntar torpemente las palmeras jóvenes, los dos caballos decidieron alejarse del malhadado potrero que sabían ya de memoria.

El monte, sumamente raleado, permitía un fácil avance, aún a caballos. Del bosque no quedaba en verdad sino una franja de doscientos metros de ancho. Tras él, una capuera de dos años se empenachaba de tabaco salvaje. El viejo alazán, que en su juventud había correteado capueras hasta vivir perdido seis meses en ellas, dirigió la marcha, y en media hora los tabacos inmediatos quedaron desnudos de hojas hasta donde alcanza un pescuezo de caballo.

Caminando, comiendo, curioseando, el alazán y el malacara cruzaron la capuera hasta que un alambrado los detuvo.

—Un alambrado,—dijo el alazán.

—Sí, alambrado,—asintió el malacara. Y ambos, pesando la cabeza sobre el hilo superior, contemplaron atentamente. Desde allí se veía un alto pastizal de viejo rozado, blanco por la helada; un bananal y una plantación nueva. Todo ello poco tentador, sin duda; pero los caballos entendían ver eso, y uno tras otro siguieron el alambrado a la derecha.

Dos minutos después pasaban: un árbol, seco en pie por el fuego, había caído sobre los hilos. Atravesaron la blancura del pasto helado en que sus pasos no sonaban, y bordeando el rojizo bananal, quemado por la escarcha, vieron entonces de cerca qué eran aquellas plantas nuevas.

—Es yerba,—constató el malacara, haciendo temblar los labios a medio centímetro de las hojas coriáceas. La decepción pudo haber sido grande; mas los caballos, si bien golosos, aspiraban sobre todo a pasear. De modo que cortando oblicuamente el yerbal, prosiguieron su camino, hasta que un nuevo alambrado contuvo a la pareja. Costeáronlo con tranquilidad grave y paciente, llegando así a una tranquera, abierta para su dicha, y los paseantes se vieron de repente en pleno camino real.

Ahora bien, para los caballos, aquello que acababan de hacer tenía todo el aspecto de una proeza. Del potrero aburridor a la libertad presente, había infinita distancia. Más por infinita que fuera, los caballos pretendían prolongarla aún, y así, después de observar con perezosa atención los alrededores, quitáronse mutuamente la caspa del pescuezo, y en mansa felicidad prosiguieron su aventura.

El día, en verdad, favorecía tal estado de alma. La bruma matinal de Misiones acababa de disiparse del todo, y bajo el cielo súbitamente puro, el paisaje brillaba de esplendorosa claridad. Desde la loma, cuya cumbre ocupaban en ese momento los dos caballos, el camino de tierra colorada cortaba el pasto delante de ellos con precisión admirable, descendía al valle blanco de espartillo helado, para tornar a subir hasta el monte lejano. El viento, muy frío, cristalizaba aún más la claridad de la mañana de oro, y los caballos, que sentían de frente el sol, casi horizontal todavía, entrecerraban los ojos al dichoso deslumbramiento.

Seguían así, solos y gloriosos de libertad en el camino encendido de luz, hasta que al doblar una punta de monte, vieron a orillas del camino cierta extensión de un verde inusitado. ¿Pasto? Sin duda. Mas en pleno invierno...

Y con las narices dilatadas de gula, los caballos se acercaron al alambrado. ¡Sí, pasto fino, pasto admirable! ¡Y entrarían, ellos, los caballos libres!

Hay que advertir que el alazán y el malacara poseían desde esa madrugada, alta idea de sí mismos. Ni tranquera, ni alambrado, ni monte, ni desmonte, nada era para ellos obstáculo. Habían visto cosas extraordinarias, salvando dificultades no creíbles, y se sentían gordos, orgullosos y facultados para tomar la decisión más estrafalaria que ocurrírseles pudiera.

En este estado de énfasis, vieron a cien metros de ellos varias vacas detenidas a orillas del camino, y encaminándose allá llegaron a la tranquera, cerrada con cinco robustos palos. Las vacas estaban inmóviles, mirando fijamente el verde paraíso inalcanzable.

—¿Por qué no entran?—preguntó el alazán a las vacas.

—Porque no se puede—le respondieron.

—Nosotros pasamos por todas partes,—afirmó el alazán, altivo.—Desde hace un mes pasamos por todas partes.

Con el fulgor de su aventura, los caballos habían perdido sinceramente el sentido del tiempo. Las vacas no se dignaron siquiera mirar a los intrusos.

—Los caballos no pueden,—dijo una vaquillona movediza.—Dicen eso y no pasan por ninguna parte. Nosotras sí pasamos por todas partes.

—Tienen soga—añadió una vieja madre sin volver la cabeza.

—¡Yo no, yo no tengo soga!—respondió vivamente el alazán.—Yo vivía en las capueras y pasaba.

—¡Sí, detrás de nosotras! Nosotras pasamos y ustedes no pueden.

La vaquillona movediza intervino de nuevo:

—El patrón dijo el otro día: a los caballos con un solo hilo se los contiene. ¿Y entonces?... ¿Ustedes no pasan?

—No, no pasamos,—repuso sencillamente el malacara, convencido por la evidencia.

—¡Nosotras sí!

Al honrado malacara, sin embargo, se le ocurrió de pronto que las vacas, atrevidas y astutas, impenitentes invasoras de chacras y del Código Rural, tampoco pasaban la tranquera.

—Esta tranquera es mala,—objetó la vieja madre.—¡El sí! Corre los palos con los cuernos.

—¿Quién?—preguntó el alazán.

Todas las vacas volvieron a él la cabeza con sorpresa.

—¡El toro, Barigüí! El puede más que los alambrados malos.

—¿Alambrados?... ¿Pasa?

—¡Todo! Alambre de púa también. Nosotras pasamos después.

Los dos caballos, vueltos ya a su pacífica condición de animales a que un solo hilo contiene, se sintieron ingenuamente deslumbrados por aquel héroe capaz de afrontar el alambre de púa, la cosa más terrible que puede hallar el deseo de pasar adelante.

De pronto las vacas se removieron mansamente: a lento paso llegaba el toro. Y ante aquella chata y obstinada frente dirigida en tranquila recta a la tranquera, los caballos comprendieron humildemente su inferioridad.

Las vacas se apartaron, y Barigüí, pasando el testuz bajo una tranca, intentó hacerla correr a un lado.

Los caballos levantaron las orejas, admirados, pero la tranca no corrió. Una tras otra, el toro probó sin resultado su esfuerzo inteligente: el chacarero, dueño feliz de la plantación de avena, había asegurado la tarde anterior los palos con cuñas.

El toro no intentó más. Volviéndose con pereza, olfateó a lo lejos entrecerrando los ojos, y costeó luego el alambrado, con ahogados mugidos sibilantes.

Desde la tranquera, los caballos y las vacas miraban. En determinado lugar el toro pasó los cuernos bajo el alambre de púa, tendiéndolo violentamente hacia arriba con el testuz, y la enorme bestia pasó arqueando el lomo. En cuatro pasos más estuvo entre la avena, y las vacas se encaminaron entonces allá, intentando a su vez pasar. Pero a las vacas falta evidentemente la decisión masculina de permitir en la piel sangrientos rasguños, y apenas introducían el cuello, lo retiraban presto con mareante cabeceo.

Los caballos miraban siempre.

—No pasan,—observó el malacara.

—El toro pasó,—repuso el alazán.—Come mucho.

Y la pareja se dirigía a su vez a costear el alambrado por la fuerza de la costumbre, cuando un mugido, claro y berreante ahora, llegó hasta ellos: dentro del avenal, el toro, con cabriolas de falso ataque, bramaba ante el chacarero, que con un palo trataba de alcanzarlo.

—¡Añá!... Te voy a dar saltitos...—gritaba el hombre. Barigüí, siempre danzando y berreando ante el hombre, esquivaba los golpes. Maniobraron así cincuenta metros, hasta que el chacarero pudo forzar a la bestia contra el alambrado. Pero ésta, con la decisión pesada y bruta de su fuerza, hundió la cabeza entre los hilos y pasó, bajo un agudo violineo de alambres y de grampas lanzadas a veinte metros.

Los caballos vieron cómo el hombre volvía precipitadamente a su rancho, y tornaba a salir con el rostro pálido. Vieron también que saltaba el alambrado y se encaminaba en dirección de ellos, por lo cual los compañeros, ante aquel paso que avanzaba decidido, retrocedieron por el camino en dirección a su chacra.

Como los caballos marchaban dócilmente a pocos pasos delante del hombre, pudieron llegar juntos a la chacra del dueño del toro, siéndoles dado oir la conversación.

Es evidente, por lo que de ello se desprende, que el hombre había sufrido lo indecible con el toro del polaco. Plantaciones, por inaccesibles que hubieran sido dentro del monte; alambrados, por grande que fuera su tensión e infinito el número de hilos, todo lo arrolló el toro con sus hábitos de pillaje. Se deduce también que los vecinos estaban hartos de la bestia y de su dueño, por los incesantes destrozos de aquella. Pero como los pobladores de la región difícilmente denuncian al Juzgado de Paz perjuicios de animales, por duros que les sean, el toro proseguía comiendo en todas partes menos en la chacra de su dueño, el cual, por otro lado, parecía divertirse mucho con esto.

De este modo, los caballos vieron y oyeron al irritado chacarero y al polaco cazurro.

—¡Es la última vez, don Zaninski, que vengo a verlo por su toro! Acaba de pisotearme toda la avena. ¡Ya no se puede más!

El polaco, alto y de ojillos azules, hablaba con extraordinario y meloso falsete.

—¡Ah, toro, malo! ¡Mí no puede! ¡Mí ata, escapa! ¡Vaca tiene culpa! ¡Toro sigue vaca!

—¡Yo no tengo vacas, usted bien sabe!

—¡No, no! ¡Vaca Ramírez! ¡Mí queda loco, toro!

—Y lo peor es que afloja todos los hilos, usted lo sabe también!

—¡Sí, sí, alambre! ¡Ah, mí no sabe!...

—¡Bueno!, vea don Zaninski: yo no quiero cuestiones con vecinos, pero tenga por última vez cuidado con su toro para que no entre por el alambrado del fondo; en el camino voy a poner alambre nuevo.

—¡Toro pasa por camino! ¡No fondo!

—Es que ahora no va a pasar por el camino.

—¡Pasa, toro! ¡No púa, no nada! ¡Pasa todo!

—No va a pasar.

—¿Qué pone?

—Alambre de púa... pero no va a pasar.

—¡No hace nada púa!

—Bueno; haga lo posible porque no entre, porque si pasa se va a lastimar.

El chacarero se fué. Es como lo anterior, evidente, que el maligno polaco, riéndose una vez más de las gracias del animal, compadeció, si cabe en lo posible, a su vecino que iba a construir un alambrado infranqueable por su toro. Seguramente se frotó las manos:

—¡Mí no podrán decir nada esta vez si toro come toda avena!

Los caballos reemprendieron de nuevo el camino que los alejaba de su chacra, y un rato después llegaban al lugar en que Barigüí había cumplido su hazaña. La bestia estaba allí siempre, inmóvil en medio del camino, mirando con solemne vaciedad de idea desde hacía un cuarto de hora, un punto fijo de la distancia. Detrás de él, las vacas dormitaban al sol ya caliente, rumiando.

Pero cuando los pobres caballos pasaron por el camino, ellas abrieron los ojos despreciativas:

—Son los caballos. Querían pasar el alambrado. Y tienen soga.

—¡Barigüí sí pasó!

—A los caballos un solo hilo los contiene.

—Son flacos.

Esto pareció herir en lo vivo al alazán, que volvió la cabeza:

—Nosotros no estamos flacos. Ustedes, sí están. No va a pasar más aquí,—añadió señalando los alambres caídos, obra de Barigüí.

—Barigüí pasa siempre! Después pasamos nosotras. Ustedes no pasan.

—No va a pasar más. Lo dijo el hombre.

—El comió la avena del hombre. Nosotras pasamos después.

El caballo, por mayor intimidad de trato, es sensiblemente más afecto al hombre que la vaca. De aquí que el malacara y el alazán tuvieran fe en el alambrado que iba a construir el hombre.

La pareja prosiguió su camino, y momentos después, ante el campo libre que se abría ante ellos, los dos caballos bajaron la cabeza a comer, olvidándose de las vacas.

Tarde ya, cuando el sol acababa de entrarse, los dos caballos se acordaron del maíz y emprendieron el regreso. Vieron en el camino al chacarero que cambiaba todos los postes de su alambrado, y a un hombre rubio, que detenido a su lado a caballo, lo miraba trabajar.

—Le digo que va a pasar,—decía el pasajero.

—No pasará dos veces,—replicaba el chacarero.

—¡Usted verá! ¡Esto es un juego para el maldito toro del polaco! ¡Va a pasar!

—No pasará dos veces,—repetía obstinadamente el otro.

Los caballos siguieron, oyendo aún palabras cortadas:

—... reir!

—... veremos.

Dos minutos más tarde el hombre rubio pasaba a su lado a trote inglés. El malacara y el alazán, algo sorprendidos de aquel paso que no conocían, miraron perderse en el valle al hombre presuroso.

—¡Curioso!—observó el malacara después de largo rato.—El caballo va al trote y el hombre al galope.

Prosiguieron. Ocupaban en ese momento la cima de la loma, como esa mañana. Sobre el cielo pálido y frío, sus siluetas se destacaban en negro, en mansa y cabizbaja pareja, el malacara delante, el alazán detrás. La atmósfera, ofuscada durante el día por la excesiva luz del sol, adquiría a esa hora crepuscular una transparencia casi fúnebre. El viento había cesado por completo, y con la calma del atardecer, en que el termómetro comenzaba a caer velozmente, el valle helado expandía su penetrante humedad, que se condensaba en rastreante neblina en el fondo sombrío de las vertientes. Revivía, en la tierra ya enfriada, el invernal olor de pasto quemado; y cuando el camino costeaba el monte, el ambiente, que se sentía de golpe más frío y húmedo, se tornaba excesivamente pesado de perfume de azahar.

Los caballos entraron por el portón de su chacra, pues el muchacho, que hacía sonar el cajoncito de maíz, oyó su ansioso trémulo. El viejo alazán obtuvo el honor de que se le atribuyera la iniciativa de la aventura, viéndose gratificado con una soga, a efectos de lo que pudiera pasar.

Pero a la mañana siguiente, bastante tarde ya a causa de la densa neblina, los caballos repitieron su escapatoria, atravesando otra vez el tabacal salvaje, hollando con mudos pasos el pastizal helado, salvando la tranquera abierta aún.

La mañana encendida de sol, muy alto ya, reverberaba de luz, y el calor excesivo prometia para muy pronto cambio de tiempo. Después de trasponer la loma, los caballos vieron de pronto a las vacas detenidas en el camino, y el recuerdo de la tarde anterior excitó sus orejas y su paso: querían ver cómo era el nuevo alambrado.

Pero su decepción, al llegar, fué grande. En los postes nuevos,—obscuros y torcidos,—había dos simples alambres de púa, gruesos, tal vez, pero únicamente dos.

No obstante su mezquina audacia, la vida constante en chacras había dado a los caballos cierta experiencia en cercados. Observaron atentamente aquello, especialmente los postes.

—Son de madera de ley—observó el malacara.

—Sí, cernes quemados.

Y tras otra larga mirada de examen, constató:

—El hilo pasa por el medio, no hay grampas.

—Están muy cerca uno de otro.

Cerca, los postes, sí, indudablemente: tres metros. Pero en cambio, aquellos dos modestos alambres en reemplazo de los cinco hilos del cercado anterior, desilusionaron a los caballos. ¿Cómo era posible que el hombre creyera que aquel alambrado para terneros iba a contener al terrible toro?

—El hombre dijo que no iba a pasar—se atrevió, sin embargo, el malacara, que en razón de ser el favorito de su amo, comía más maíz, por lo cual sentíase más creyente.

Pero las vacas lo habían oído.

—Son los caballos. Los dos tienen soga. Ellos no pasan. Barigüí pasó ya.

—¿Pasó? ¿Por aquí?—preguntó descorazonado el malacara.

—Por el fondo. Por aquí pasa también. Comió la avena.

Entretanto, la vaquilla locuaz había pretendido pasar los cuernos entre los hilos; y una vibración aguda, seguida de un seco golpe en los cuernos dejó en suspenso a los caballos.

—Los alambres están muy estirados—dijo después de largo examen el alazán.

—Sí. Más estirados no se puede...

Y ambos, sin apartar los ojos de los hilos, pensaban confusamente en cómo se podría pasar entre los dos hilos.

Las vacas, mientras tanto, se animaban unas a otras.

—El pasó ayer. Pasa el alambre de púa. Nosotras después.

—Ayer no pasaron. Las vacas dicen sí, y no pasan,—oyeron al alazán.

—¡Aquí hay púa, y Barigüí pasa! ¡Allí viene!

Costeando por adentro el monte del fondo, a doscientos metros aún, el toro avanzaba hacia el avenal. Las vacas se colocaron todas de frente al cercado, siguiendo atentas con los ojos a la bestia invasora. Los caballos, inmóviles, alzaron las orejas.

—¡Come toda avena! ¡Después pasa!

—Los hilos están muy estirados...—observó aún el malacara, tratando siempre de precisar lo que sucedería si...

—¡Comió la avena! ¡El hombre viene! ¡Viene el hombre!—lanzó la vaquilla locuaz.

En efecto, el hombre acababa de salir del rancho y avanzaba hacia el toro. Traía el palo en la mano, pero no parecía iracundo; estaba sí muy serio y con el ceño contraído.

El animal esperó a que el hombre llegara frente a él, y entonces dió principio a los mugidos con bravatas de cornadas. El hombre avanzó más, y el toro comenzó a retroceder, berreando siempre y arrasando la avena con sus bestiales cabriolas. Hasta que, a diez metros ya del camino, volvió grupas con un postrer mugido de desafío burlón, y se lanzó sobre el alambrado.

—¡Viene Barigüí! ¡El pasa todo! ¡Pasa alambre de púa!—alcanzaron a clamar las vacas.

Con el impulso de su pesado trote, el enorme toro bajó la cabeza y hundió los cuernos entre los dos hilos. Se oyó un agudo gemido de alambre, un estridente chirrido que se propagó de poste a poste hasta el fondo, y el toro pasó.

Pero de su lomo y de su vientre, profundamente abiertos, canalizados desde el pecho a la grupa, llovían ríos de sangre. La bestia, presa de estupor, quedó un instante atónita y temblando. Se alejó luego al paso, inundando el pasto de sangre, hasta que a los veinte metros se echó, con un ronco suspiro.

A mediodía el polaco fué a buscar a su toro, y lloró en falsete ante el chacarero impasible. El animal se había levantado, y podía caminar. Pero su dueño, comprendiendo que le costaría mucho trabajo curarlo—si esto aún era posible—lo carneó esa tarde, y al día siguiente al malacara le tocó en suerte llevar a su casa, en la maleta, dos kilos de carne del toro muerto.

LOS MENSÚ

Cayetano Maidana y Esteban Podeley, peones de obraje, volvían a Posadas en el Silex, con quince compañeros. Podeley, labrador de madera, tornaba a los nueve meses, la contrata concluída, y con pasaje gratis, por lo tanto. Cayé—mensualero—llegaba en iguales condiciones, mas al año y medio, tiempo necesario para chancelar su cuenta.

Flacos, despeinados, en calzoncillos, la camisa abierta en largos tajos, descalzos como la mayoría, sucios como todos ellos, los dos mensú devoraban con los ojos la capital del bosque, Jerusalem y Gólgota de sus vidas. ¡Nueve meses allá arriba! ¡Año y medio! Pero volvían por fin, y el hachazo aún doliente de la vida del obraje, era apenas un roce de astilla ante el rotundo goce que olfateaban allí.

De cien peones, sólo dos llegan a Posadas con haber. Para esa gloria de una semana a que los arrastra el río aguas abajo, cuentan con el anticipo de una nueva contrata. Como intermediario y coadyuvante, espera en la playa un grupo de muchachas alegres de carácter y de profesión, ante las cuales los mensú sedientos lanzan su ¡ahijú! de urgente locura.

Cayé y Podeley bajaron tambaleantes de orgía pregustada, y rodeados de tres o cuatro amigas, se hallaron en un momento ante la cantidad suficiente de caña para colmar el hambre de eso de un mensú.

Un instante después estaban borrachos, y con nueva contrata sellada. ¿En qué trabajo? ¿En dónde? Lo ignoraban, ni les importaba tampoco. Sabían, sí, que tenían cuarenta pesos en el bolsillo, y facultad para llegar a mucho más en gastos. Babeantes de descanso y dicha alcohólica, dóciles y torpes, siguieron ambos a las muchachas a vestirse. Las avisadas doncellas condujéronlos a una tienda con la que tenían relaciones especiales de un tanto por ciento, o tal vez al almacén de la casa contratista. Pero en una u otro las muchachas renovaron el lujo detonante de sus trapos, anidáronse la cabeza de peinetones, ahorcáronse de cintas—robado todo con perfecta sangre fría al hidalgo alcohol de su compañero, pues lo único que el mensú realmente posee, es un desprendimiento brutal de su dinero.

Por su parte Cayé adquirió muchos más extractos y lociones y aceites de los necesarios para sahumar hasta la náusea su ropa nueva, mientras Podeley, más juicioso, insistía en un traje de paño. Posiblemente pagaron muy cara una cuenta entreoída y abonada con un montón de papeles tirados al mostrador. Pero de todos modos una hora después lanzaban a un coche descubierto sus flamantes personas, calzados de botas, poncho al hombro—y revólver 44 en el cinto, desde luego—repleta la ropa de cigarrillos que deshacían torpemente entre los dientes, dejando caer de cada bolsillo la punta de un pañuelo. Acompañábanlos dos muchachas, orgullosas de esa opulencia, cuya magnitud se acusaba en la expresión un tanto hastiada de los mensú, arrastrando consigo mañana y tarde por las calles caldeadas, una infección de tabaco negro y extracto de obraje.

La noche llegaba por fin, y con ella la bailanta, donde las mismas damiselas avisadas inducían a beber a los mensú, cuya realeza en dinero de anticipo les hacía lanzar 10 pesos por una botella de cerveza, para recibir en cambio 1.40, que guardaban sin ojear siquiera.

Así en constantes derroches de nuevos adelantos—necesidad irresistible de compensar con siete días de gran señor las miserias del obraje—el Silex volvió a remontar el río. Cayé llevó compañera, y ambos, borrachos como los demás peones, se instalaron en el puente, donde ya diez mulas se hacinaban en íntimo contacto con baúles, atados, perros, mujeres y hombres.

Al día siguiente, ya despejada las cabezas, Podeley y Cayé examinaron sus libretas: era la primera vez que lo hacían desde la contrata. Cayé había recibido 120 en efectivo, y 35 en gasto, y Podeley 130 y 75, respectivamente.

Ambos se miraron con expresión que pudiera haber sido de espanto, si un mensú no estuviera perfectamente curado de ese malestar. No recordaban haber gastado ni la quinta parte.

—¡Añá...!—murmuró Cayé—No voy a cumplir nunca...

Y desde ese momento tuvo sencillamente—como justo castigo de su despilfarro—la idea de escaparse de allá.

La legitimidad de su vida en Posadas era, sin embargo, tan evidente para él, que sintió celos del mayor adelanto acordado a Podeley.

—Vos tenés suerte... dijo.—Grande, tu anticipo...

—Vos traés compañera—objetó Podeley—eso te cuesta para tu bolsillo...

Cayé miró a su mujer, y aunque la belleza y otras cualidades de orden más moral pesan muy poco en la elección de un mensú, quedó satisfecho. La muchacha deslumbraba, efectivamente, con su traje de raso, falda verde y blusa amarilla; luciendo en el cuello sucio un triple collar de perlas; zapatos Luis XV, las mejillas brutalmente pintadas, y un desdeñoso cigarro de hoja bajo los párpados entornados.

Cayé consideró a la muchacha y su revólver 44: era realmente lo único que valía de cuanto llevaba con él. Y aún lo último corría el riesgo de naufragar tras el anticipo, por minúscula que fuera su tentación de tallar.

A dos metros de él, sobre un baúl de punta, los mensú jugaban concienzudamente al monte cuanto tenían. Cayé observó un rato riéndose, como se ríen siempre los peones cuando están juntos, sea cual fuere el motivo, y se aproximó al baúl, colocando a una carta, y sobre ella, cinco cigarros.

Modesto principio, que podía llegar a proporcionarle el dinero suficiente para pagar el adelanto en el obraje, y volverse en el mismo vapor a Posadas a derrochar un nuevo anticipo.

Perdió; perdió los demás cigarros, perdió cinco pesos, el poncho, el collar de su mujer, sus propias botas, y su 44. Al día siguiente recuperó las botas, pero nada más, mientras la muchacha compensaba la desnudez de su pescuezo con incesantes cigarros despreciativos.

Podeley ganó, tras infinito cambio de dueño, el collar en cuestión, y una caja de jabones de olor que halló modo de jugar contra un machete y media docena de medias, quedando así satisfecho.

Habían llegado, por fin. Los peones treparon la interminable cinta roja que escalaba la barranca, desde cuya cima el "Silex" aparecía mezquino y hundido en el lúgubre río. Y con ahijús y terribles invectivas en guaraní, bien que alegres todos, despidieron al vapor, que debía ahogar, en una baldeada de tres horas, la nauseabunda atmósfera de desaseo, patchulí y mulas enfermas, que durante cuatro días remontó con él.

Para Podeley, labrador de madera, cuyo diario podía subir a siete pesos, la vida de obraje no era dura. Hecho a ella, domada su aspiración de estricta justicia en el cubicaje de la madera, compensando las rapiñas rutinarias con ciertos privilegios de buen peón, su nueva etapa comenzó al día siguiente, una vez demarcada su zona de bosque. Construyó con hojas de palmera su cobertizo—techo y pared sur—dió nombre de cama a ocho varas horizontales, nada más; y de un horcón colgó la provista semanal. Recomenzó, automáticamente, sus días de obraje: silenciosos mates al levantarse, de noche aún, que se sucedían sin desprender la mano de la pava; la exploración en descubierta de madera; el desayuno a las ocho, harina, charque y grasa; el hacha luego, a busto descubierto, cuyo sudor arrastraba tábanos, barigüís y mosquitos; después el almuerzo, esta vez porotos y maíz flotando en la inevitable grasa, para concluir de noche, tras nueva lucha con las piezas de 8 por 30, con el yopará del mediodía.

Fuera de algún incidente con sus colegas labradores, que invadían su jurisdicción; del hastío de los días de lluvia que lo relegaban en cuclillas frente a la pava, la tarea proseguía hasta el sábado de tarde. Lavaba entonces su ropa, y el domingo iba al almacén a proveerse.

Era éste el real momento de solaz de los mensú, olvidándolo todo entre los anatemas de la lengua natal, sobrellevando con fatalismo indígena la suba siempre creciente de la provista, que alcanzaba entonces a cinco pesos por machete, y ochenta centavos por kilo de galleta. El mismo fatalismo que aceptaba esto con un ¡añá! y una riente mirada a los demás compañeros, le dictaba, en elemental desagravio, el deber de huir del obraje en cuanto pudiera. Y si esta ambición no estaba en todos los pechos, todos los peones comprendían esa mordedura de contra-justicia, que iba, en caso de llegar, a clavar los dientes en la entraña misma del patrón. Este, por su parte, llevaba la lucha a su extremo final, vigilando día y noche a su gente, y en especial a los mensualeros.

Ocupábanse entonces los mensú en la planchada, tumbando piezas entre inacabable gritería, que subía de punto cuando las mulas, impotentes para contener la alzaprima, que bajaba a todo escape, rodaban unas sobre otras dando tumbos, vigas, animales, carretas, todo bien mezclado. Raramente se lastimaban las mulas; pero la algazara era la misma.

Cayé, entre risa y risa, meditaba siempre su fuga. Harto ya de revirados y yoparás, que el pregusto de la huída tornaba más indigestos, deteníase aún por falta de revólver, y ciertamente, ante el winchester del capataz. ¡Pero si tuviera un 44!...

La fortuna llególe esta vez en forma bastante desviada.

La compañera de Cayé, que desprovista ya de su lujoso atavío lavaba la ropa a los peones, cambió un día de domicilio. Cayé esperó dos noches, y a la tercera fué a casa de su reemplazante, donde propinó una soberbia paliza a la muchacha. Los dos mensú quedaron solos charlando, resultas de lo cual convinieron en vivir juntos, a cuyo efecto el seductor se instaló con la pareja. Esto era económico y bastante juicioso. Pero como el mensú parecía gustar realmente de la dama—cosa rara en el gremio—Cayé ofreciósela en venta por un revólver con balas, que él mismo sacaría del almacén. No obstante esta sencillez, el trato estuvo a punto de romperse, porque a última hora Cayé pidió se agregara un metro de tabaco en cuerda, lo que pareció excesivo al mensú. Concluyóse por fin el mercado, y mientras el fresco matrimonio se instalaba en su rancho, Cayé cargaba concienzudamente su 44, para dirigirse a concluir la tarde lluviosa tomando mate con aquellos.

El otoño finalizaba, y el cielo, fijo en sequía con chubascos de cinco minutos, se descomponía por fin en mal tiempo constante, cuya humedad hinchaba el hombro de los mensú. Podeley, libre hasta entonces, sintióse un día con tal desgano al llegar a su viga, que se detuvo, mirando a todas partes qué podía hacer. No tenía ánimo para nada. Volvió a su cobertizo, y en el camino sintió un ligero cosquilleo en la espalda.

Sabía muy bien qué eran aquel desgano y aquel hormigueo a flor de estremecimiento. Sentóse filosóficamente a tomar mate, y media hora después un hondo y largo escalofrío recorrióle la espalda bajo la camisa.

No había nada que hacer. Se echó en la cama, tiritando de frío, doblado en gatillo bajo el poncho, mientras los dientes, incontenibles, castañeaban a más no poder.

Al día siguiente el acceso, no esperado hasta el crepúsculo, tornó a mediodía, y Podeley fué a la comisaría a pedir quinina. Tan claramente se denunciaba el chucho en el aspecto del mensú, que el dependiente bajó los paquetes sin mirar casi al enfermo, quien volcó tranquilamente sobre su lengua la terrible amargura aquella. Al volver al monte, halló al mayordomo.

—Vos también—le dijo éste, mirándolo—y van cuatro. Los otros no importa... poca cosa. Vos sos cumplidor... ¿Cómo está tu cuenta?

—Falta poco... pero no voy a poder trabajar...

—¡Bah! Curate bien y no es nada... Hasta mañana.

—Hasta mañana—se alejó Podeley apresurando el paso, porque en los talones acababa de sentir un leve cosquilleo.

El tercer ataque comenzó una hora después, quedando Podeley aplomado en una profunda falta de fuerzas, y la mirada fija y opaca, como si no pudiera ir más allá de uno o dos metros.

El descanso absoluto a que se entregó por tres días—bálsamo específico para el mensú, por lo inesperado—no hizo sino convertirle en un bulto castañeteante y arrebujado sobre un raigón. Podeley, cuya fiebre anterior había tenido honrado y periódico ritmo, no presagió nada bueno para él de esa galopada de accesos casi sin intermitencia. Hay fiebre y fiebre. Si la quinina no había cortado a ras el segundo ataque, era inútil que se quedara allá arriba, a morir hecho un ovillo en cualquier vuelta de picada. Y bajó de nuevo al almacén.

—¡Otra vez vos!—lo recibió el mayordomo.—Eso no anda bien... ¿No tomaste quinina?

—Tomé... No me hallo con esta fiebre... No puedo trabajar. Si querés darme para mi pasaje, te voy a cumplir en cuanto me sane...

El mayordomo contempló aquella ruina, y no estimó en gran cosa la vida que quedaba allí.

—¿Cómo está tu cuenta?—preguntó otra vez.

—Debo veinte pesos todavía... El sábado entregué... Me hallo muy enfermo...

—Sabés bien que mientras tu cuenta no esté pagada, debés quedar. Abajo... podés morirte. Curate aquí, y arreglás tu cuenta en seguida.

¿Curarse de una fiebre perniciosa, allí donde se la adquirió? No, por cierto; pero el mensú que se va puede no volver, y el mayordomo prefería hombre muerto a deudor lejano.

Podeley jamás había dejado de cumplir nada, única altanería que se permite ante su patrón un mensú de talla.

—¡No me importa que hayas dejado o no de cumplir!—replicó el mayordomo.—¡Pagá tu cuenta primero, y después veremos!

Esta injusticia para con él creó lógica y velozmente el deseo de desquite. Fué a instalarse con Cayé, cuyo espíritu conocía bien, y ambos decidieron escaparse el próximo domingo.

Pero al día siguiente, viernes, hubo en el obraje inusitado movimiento.

—¡Ahí tenés!—gritó el mayordomo, tropezando con Podeley.—Anoche se han escapado tres... ¿Eso es lo que te gusta, no? ¡Esos también eran cumplidores! ¡Como vos! Pero antes vas a reventar aquí, que salir de la planchada! ¡Y mucho cuidado, vos y todos los que están oyendo! ¡Ya saben!

La decisión de huir, y sus peligros, para los que el mensú necesita todas sus fuerzas, es capaz de contener algo más que una fiebre perniciosa. El domingo, por lo demás, había ya llegado; y con falsas maniobras de lavaje de ropa, simulados guitarreos en el rancho de tal o cual, la vigilancia pudo ser burlada, y Podeley y Cayé se encontraron de pronto a mil metros de la comisaría.

Mientras no se sintieran perseguidos, no abandonarían la picada; Podeley caminaba mal. Y aún así...

La resonancia peculiar del bosque trájoles, lejana, una voz ronca:

—¡A la cabeza! ¡A los dos!

Y un momento después surgían de un recodo de la picada, el capataz y tres peones corriendo. La cacería comenzaba.

Cayé amartilló su revólver sin dejar de avanzar.

—¡Entregáte, añá!—gritóles el capataz.

—Entremos en el monte—dijo Podeley.—Yo no tengo fuerza para mi machete.

—¡Volvé o te tiro!—llegó otra voz.

—Cuando estén más cerca...—comenzó Cayé.—Una bala de winchester pasó silbando por la picada.

—¡Entrá!—gritó Cayé a su compañero.—Y parapetándose tras un árbol, descargó hacia allá los cinco tiros de su revólver.

Una gritería aguda respondióles, mientras otra bala de winchester hacía saltar la corteza del árbol.

—¡Entregáte o te voy a dejar la cabeza...!

—¡Andá no más!—instó Cayé a Podeley.—Yo voy a...

Y tras nueva descarga, entró en el monte.

Los perseguidores, detenidos un momento por las explosiones, lanzáronse rabiosos adelante, fusilando, golpe tras golpe de winchester, el derrotero probable de los fugitivos.

A 100 metros de la picada, y paralelos a ella, Cayé y Podeley se alejaban, doblados hasta el suelo para evitar las lianas. Los perseguidores lo presumían; pero como dentro del monte, el que ataca tiene cien probabilidades contra una de ser detenido por una bala en mitad de la frente, el capataz se contentaba con salvas de winchester y aullidos desafiantes. Por lo demás, los tiros errados hoy habían hecho lindo blanco la noche del jueves...

El peligro había pasado. Los fugitivos se sentaron, rendidos. Podeley se envolvió en el poncho, y recostado en la espalda de su compañero, sufrió con dos terribles horas de chucho, el contragolpe de aquel esfuerzo.

Prosiguieron la fuga, siempre a la vista de la picada, y cuando la noche llegó, por fin, acamparon. Cayé había llevado chipas, y Podeley encendió fuego, no obstante los mil inconvenientes en un país donde, fuera de los pavones, hay otros seres que tienen debilidad por la luz, sin contar los hombres.

El sol estaba muy alto ya, cuando a la mañana siguiente encontraron al riacho, primera y última esperanza de los escapados. Cayé cortó doce tacuaras sin más prolija elección, y Podeley, cuyas últimas fuerzas fueron dedicadas a cortar los isipós, tuvo apenas tiempo de hacerlo antes de enroscarse a tiritar.

Cayé, pues, construyó solo la jangada—diez tacuaras atadas longitudinalmente con lianas, llevando en cada extremo una atravesada.

A los diez segundos de concluída se embarcaron. Y la hangadilla, arrastrada a la deriva, entró en el Paraná.

Las noches son esa época excesivamente frescas, y los dos mensú, con los pies en el agua, pasaron la noche helados, uno junto al otro. La corriente del Paraná que llegaba cargado de inmensas lluvias, retorcía la jangada en el borbollón de sus remolinos, y aflojaba lentamente los nudos de isipó.

En todo el día siguiente comieron dos chipas, último resto de provisión, que Podeley probó apenas. Las tacuaras taladradas por los tambús se hundían, y al caer la tarde, la jangada había descendido a una cuarta del nivel del agua.

Sobre el río salvaje, encajonado en los lúgubres murallones de bosque, desierto del más remoto ¡ay!, los dos hombres, sumergidos hasta la rodilla, derivaban girando sobre sí mismos, detenidos un momento inmóviles ante un remolino, siguiendo de nuevo, sosteniéndose apenas sobre las tacuaras casi sueltas que se escapaban de sus pies, en una noche de tinta que no alcanzaban a romper sus ojos desesperados.

El agua llegábales ya al pecho cuando tocaron tierra. ¿Dónde? No sabían... un pajonal. Pero en la misma orilla quedaron inmóviles, tendidos de espaldas.

Ya deslumbraba el sol cuando despertaron. El pajonal se extendía veinte metros tierra adentro, sirviendo de litoral a río y bosque. A media cuadra al sur, el riacho Paranaí, que decidieron vadear cuando hubieran recuperado las fuerzas. Pero éstas no volvían tan rápidamente como era de desear, dado que los cogollos y gusanos de tacuara son tardos fortificantes. Y durante veinte horas la lluvia transformó al Paraná en aceite blanco, y al Paranaí en furiosa avenida. Todo imposible. Podeley se incorporó de pronto chorreando agua, apoyándose en el revólver para levantarse, y apuntó. Volaba de fiebre.

—¡Pasá, añá!...

Cayé vió que poco podía esperar de aquel delirio, y se inclinó disimuladamente para alcanzar a su compañero de un palo. Pero el otro insistió:

—¡Andá al agua! ¡Vos me trajiste! ¡Bandeá el río!

Los dedos lívidos temblaban sobre el gatillo.

Cayé obedeció; dejóse llevar por la corriente, y desapareció tras el pajonal, al que pudo abordar con terrible esfuerzo.

Desde allí, y de atrás, acechó a su compañero, recogiendo el revólver caído; pero Podeley yacía de nuevo de costado, con las rodillas recogidas hasta el pecho, bajo la lluvia incesante. Al aproximarse Cayé alzó la cabeza, y sin abrir casi los ojos, cegados por el agua, murmuró:

—Cayé... caray... Frío muy grande...

Llovió aún toda la noche sobre el moribundo, la lluvia blanca y sorda de los diluvios otoñales, hasta que a la madrugada Podeley quedó inmóvil para siempre en su tumba de agua.

Y en el mismo pajonal, sitiado siete días por el bosque, el río y la lluvia, el mensú agotó las raíces y gusanos posible; perdió poco a poco sus fuerzas, hasta quedar sentado, muriéndose de frío y hambre, con los ojos fijos en el Paraná.

El Silex, que pasó por allí al atardecer, recogió al mensú ya casi moribundo. Su felicidad transformóse en terror, al darse cuenta al día siguiente de que el vapor remontaba el río.

—¡Por favor te pido!—lloriqueó ante el capitán—¡No me bajen en Puerto X! ¡Me van a matar!... ¡Te lo pido de veras!...

El Silex volvió a Posadas, llevando con él al mensú empapado aún en pesadillas nocturnas.

Pero a los diez minutos de bajar a tierra, estaba ya borracho, con nueva contrata, y se encaminaba tambaleando a comprar extractos.

YAGUAÍ

Ahora bien, no podía ser sino allí. Yaguaí olfateó la piedra—un sólido bloque de mineral de hierro—y dió una cautelosa vuelta en torno. Bajo el sol a mediodía de Misiones, el aire vibraba sobre el negro peñasco, fenómeno éste que no seducía al fox-terrier. Allí abajo, sin embargo, estaba la lagartija. Giró nuevamente alrededor, resopló en un intersticio, y, para honor de la raza, rascó un instante el bloque ardiente. Hecho lo cual regresó con paso perezoso, que no impedía un sistemático olfateo a ambos lados.

Entró en el comedor, echándose entre el aparador y la pared, fresco refugio que él consideraba como suyo, a pesar de tener en su contra la opinión de toda la casa. Pero el sombrío rincón, admirable cuando a la depresión de la atmósfera acompaña la falta de aire, tornábase imposible en un día de viento norte. Era éste un flamante conocimiento del fox-terrier, en quien luchaba aún la herencia del país templado—Buenos Aires, patria de sus abuelos y suya—donde sucede precisamente lo contrario. Salió, por lo tanto, afuera, y se sentó bajo un naranjo, en pleno viento de fuego, pero que facilitaba inmensamente la respiración. Y como los perros transpiran muy poco, Yaguaí apreciaba cuanto es debido el viento evaporizador sobre la lengua danzante puesta a su paso.

El termómetro alcanzaba en ese momento a 40°. Pero los fox-terriers de buena cuna son singularmente falaces en cuanto a promesas de quietud se refiera. Bajo aquel mediodía de fuego, sobre la meseta volcánica que la roja arena tornaba aún más calcinante, había lagartijas.

Con la boca ahora cerrada, Yaguaí transpuso el tejido de alambre y se halló en pleno campo de caza. Desde septiembre no había logrado otra ocupación a las siestas bravas. Esta vez rastreó cuatro de las pocas que quedaban ya, cazó tres, perdió una, y se fué entonces a bañar.

A cien metros de la casa, en la base de la meseta y a orillas del bananal, existía un pozo en piedra viva de factura y forma originales, pues siendo comenzado a dinamita por un profesional, habíalo concluído un aficionado con pala de punta. Verdad es que no medía sino dos metros de hondura, tendiéndose en larga escarpa por un lado, a modo de tajamar. Su fuente, bien que superficial, resistía a secas de dos meses, lo que es bien meritorio en Misiones.

Allí se bañaba el fox-terrier, primero la lengua, después el vientre sentado en el agua, para concluir con una travesía a nado. Volvía luego a la casa, siempre que algún rastro no se atravesara en su camino. Al caer el sol, tornaba al pozo; de aquí que Yaguaí sufriera vagamente de pulgas, y con bastante facilidad el calor tropical para el que su raza no había sido creada.

El instinto combativo del fox-terrier se manifestó normalmente contra las hojas secas; subió luego a las mariposas y su sombra, y se fijó por fin en las lagartijas. Aún en noviembre, cuando tenía ya en jaque a todas las ratas de la casa, su gran encanto eran los saurios. Los peones que por a o b llegaban a la siesta, admiraron siempre la obstinación del perro, resoplando en cuevitas bajo un sol de fuego, si bien la admiración de aquellos no pasaba del cuadro de caza.

—Eso—dijo uno un día, señalando al perro con una vuelta de cabeza,—no sirve más que para bichitos...

El dueño de Yaguaí lo oyó:

—Tal vez—repuso,—pero ninguno de los famosos perros de ustedes sería capaz de hacer lo que hace ese.

Los hombres se sonrieron sin contestar.

Cooper, sin embargo, conocía bien a los perros de monte, y su maravillosa aptitud para la caza a la carera, que su fox-terrier ignoraba. ¿Enseñarle? Acaso; pero él no tenía cómo hacerlo.

Precisamente esa misma tarde un peón se quejó a Cooper de los venados que estaban concluyendo con los porotos. Pedía escopeta, porque aunque él tenía un perro, no podía sino a veces alcanzarlos de un palo...

Cooper prestó la escopeta, y aún propuso ir esa noche al rozado.

—No hay luna—objetó el peón.

—No importa. Suelte el perro y veremos si el mío lo sigue.

Esa noche fueron al plantío. El peón soltó a su perro, y el animal se lanzó en seguida en las tinieblas del monte, en busca de un rastro.

Al ver partir a su compañero, Yaguaí intentó en vano forzar la barrera de caraguatá. Logrólo al fin, y siguió la pista del otro. Pero a los dos minutos regresaba, muy contento de aquella escapatoria nocturna. Eso sí, no quedó agujerito sin olfatear en diez metros a la redonda.

Pero cazar tras el rastro, en el monte, a un galope que puede durar muy bien desde la madrugada hasta las tres de la tarde, eso no. El perro del peón halló una pista, muy lejos, que perdió en seguida. Una hora después volvía a su amo, y todos juntos regresaron a la casa.

La prueba, si no concluyente, desanimó a Cooper. Se olvidó luego de ello, mientras el fox-terrier continuaba cazando ratas, algún lagarto o zorro en su cueva, y lagartijas.

Entretanto, los días se sucedían unos a otros, enceguecientes, pesados, en una obstinación de viento norte que doblaba las verduras en lacios colgajos, bajo el blanco cielo de los mediodías tórridos. El termómetro se mantenía a 38-40, sin la más remota esperanza de lluvia. Durante cuatro días el tiempo se cargó; con asfixiante calma y aumento de calor. Y cuando se perdió al fin la esperanza de que el sur devolviera en torrentes de agua todo el viento de fuego recibido un mes entero del norte, la gente se resignó a una desastrosa sequía.

El fox-terrier vivió desde entonces sentado bajo su naranjo, porque cuando el calor traspasa cierto límite razonable, los perros no respiran bien, echados. Con la lengua de fuera y los ojos entornados, asistió a la muerte progresiva de cuanto era brotación primaveral. La huerta se perdió rápidamente. El maizal pasó del verde claro a una blancura amarillenta, y a fines de Noviembre sólo quedaban de él columnitas truncas sobre la negrura desolada del rozado. La mandioca, heroica entre todas, resistía bien.

El pozo del fox-terrier—agotada su fuente—perdió día a día su agua verdosa, y tan caliente que Yaguaí no iba a él sino de mañana, si bien ahora hallaba rastros de apereás, agutíes y hurones, que la sequía del monte forzaba hasta aquél.

En vuelta de su baño, el perro se sentaba de nuevo, viendo aumentar poco a poco el viento, mientras el termómetro, refrescado a 15 al amanecer, llegaba a 41 a las dos de la tarde. La sequedad del aire llevaba a beber al fox-terrier cada media hora, debiendo entonces luchar con las avispas y abejas que invadían los baldes, muertas de sed. Las gallinas, con las alas en tierra, jadeaban tendidas a la triple sombra de los bananos, la glorieta y la enredadera de flor roja, sin atreverse a dar un paso sobre la arena abrasada, y bajo un sol que mataba instantáneamente a las hormigas rubias.

Alrededor, cuanto abarcaba los ojos del fox-terrier, los bloques de hierro, el pedregullo volcánico, el monte mismo, danzaba, mareado de calor. Al oeste, en el fondo del valle boscoso, hundido en la depresión de la doble sierra, el Paraná yacía, muerto a esa hora en su agua de cinc, esperando la caída de la tarde para revivir. La atmósfera, entonces, ligeramente ahumada hasta esa hora, se velaba al horizonte en denso vapor, tras el cual el sol, cayendo sobre el río, sosteníase asfixiado en perfecto círculo de sangre. Y mientras el viento cesaba por completo y en el aire aún abrasado Yaguaí arrastraba por la meseta su diminuta mancha blanca, las palmeras, recortándose inmóviles sobre el río cuajado en rubí, infundían en el paisaje una sensación de lujoso y sombrío oasis.

Los días se sucedían iguales. El pozo del fox-terrier se secó, y las asperezas de la vida, que hasta entonces evitaran a Yaguaí, comenzaron para él esa misma tarde.

Desde tiempo atrás, el perrito blanco había sido muy solicitado por un amigo de Cooper, hombre de selva cuyos muchos ratos perdidos se pasaban en el monte tras los tatetos. Tenía tres perros magníficos para esta caza, aunque muy inclinados a rastrear coatíes, lo que envolviendo una pérdida de tiempo para el cazador, constituye también la posibilidad de un desastre, pues la dentellada de un coatí degüella sistemáticamente al perro que no supo cogerlo.

Fragoso, habiendo visto un día trabajar al fox-terrier en un asunto de irara, que Yaguaí forzó a estarse definitivamente quieta, dedujo que un perrito que tenía ese talento especial para morder justamente entre cruz y pescuezo, no era un perro cualquiera, por más corta que tuviera la cola. Por lo que instó repetidas veces a Cooper a que le prestara a Yaguaí.

—Yo te lo voy a enseñar bien a usted, patrón—le decía.

—Tiene tiempo—respondía Cooper.

Pero en esos días abrumadores—la visita de Fragoso avivando el recuerdo de aquello—Cooper le entregó su perro a fin de que le enseñara a correr.

Corrió, sin duda, mucho más de lo que hubiera deseado el mismo Cooper.

Fragoso vivía en la margen izquierda del Yabebirí, y había plantado en octubre un mandiocal que no producía aún, y media hectárea de maíz y porotos, totalmente perdida. Esto último, específico para el cazador, tenía para Yaguaí muy poca importancia, trastornándole en cambio la nueva alimentación. El, que en casa de Cooper coleaba ante la mandioca simplemente cocida, para no ofender a su amo, y olfateaba por tres o cuatro lados el locro, para no quebrar del todo con la cocinera, conoció la angustia de los ojos brillantes y fijos en el amo que come, para concluir lamiendo el plato que sus tres compañeros habían pulido ya, esperando ansiosamente el puñado de maíz sancochado que les daban cada día.

Los tres perros salían de noche a cazar por su cuenta—maniobra ésta que entraba en el sistema educacional del cazador;—pero el hambre, que llevaba a aquellos naturalmente al monte a rastrear para comer, inmovilizaba al fox-terrier en el rancho, único lugar del mundo donde podía hallar comida. Los perros que no devoran la caza, serán siempre malos cazadores; y justamente la raza a que pertenecía Yaguaí, caza desde su creación por simple sport.

Fragoso intentó algún aprendizaje con el fox-terrier. Pero siendo Yaguaí mucho más perjudicial que útil al trabajo desenvuelto de sus tres perros, lo relegó desde entonces en el rancho a espera de mejores tiempos para esa enseñanza.

Entretanto, la mandioca del año anterior comenzaba a concluirse, las últimas espigas de maíz rodaron por el suelo, blancas y sin un grano, y el hambre, ya dura para los tres perros nacidos con ella, royó las entrañas de Yaguaí. En aquella nueva vida había adquirido con pasmosa rapidez el aspecto humillado, servil y traicionero de los perros del país. Aprendió entonces a merodear de noche en los ranchos vecinos, avanzando con cautela, las piernas dobladas y elásticas, hundiéndose lentamente al pie de una mata de espartillo, al menor rumor hostil. Aprendió a no ladrar por más furor o miedo que tuviera, y a gruñir de un modo particularmente sordo, cuando el cuzco de un rancho defendía a éste del pillaje. Aprendió a visitar los gallineros, a separar dos platos encimados con el hocico, y a llevarse en la boca una lata con grasa, a fin de vaciarla en la impunidad del pajonal. Conoció el gusto de las guascas ensebadas, de los zapatones untados de grasa, del hollín pegoteado de una olla, y—alguna vez—de la miel recogida y guardada en un trozo de tacuara. Adquirió la prudencia necesaria para apartarse del camino cuando un pasajero avanzaba, siguiéndolo con los ojos, aguachado entre el pasto. Y a fines de enero, de la mirada encendida, las orejas firmes sobre los ojos, y el rabo alto y provocador del fox-terrier, no quedaba sino un esqueletillo sarnoso, de orejas echadas atrás y rabo hundido y traicionero, que trotaba furtivamente por los caminos.

La sequía continuaba; el monte quedó poco a poco desierto, pues los animales se concentraban en los hilos de agua que habían sido grandes arroyos. Los tres perros forzaban la distancia que los separaba del abrevadero de las bestias, con éxito mediano, pues siendo éste muy frecuentado a su vez por los yaguareteí, la caza menor tornábase desconfiada. Fragoso, preocupado con la ruina del rozado y disgustos con el propietario de su tierra, no tenía humor para cazar, ni aún por hambre. Y la situación amenazaba así tornarse muy crítica, cuando una circunstancia fortuita trajo un poco de aliento a la lamentable jauría.

Fragoso debió ir a San Ignacio, y los cuatro perros, que fueron con él, sintieron en sus narices dilatadas una impresión de frescura vegetal—vaguísima, si se quiere,—pero que acusaba un poco de vida en aquel infierno de calor y seca. En efecto, la región había sido menos azotada, resultas de lo cual algunos maizales, aunque miserables, se sostenían en pie.

No comieron ese día; pero al regresar jadeando detrás del caballo, los perros no olvidaron aquella sensación de frescura, y a la noche siguiente salían juntos en mudo trote hacia San Ignacio. En la orilla del Yabebirí se detuvieron oliendo el agua y levantando el hocico trémulo a la otra costa. La luna salía entonces, con su amarillenta luz de menguante. Los perros avanzaron cautelosamente sobre el río a flor de piedra, saltando aquí, nadando allá, en un paso que en agua normal no da fondo a tres metros.

Sin sacudirse casi, reanudaron el trote silencioso y tenaz hacia el maizal más cercano. Allí el fox-terrier vió cómo sus compañeros quebraban los tallos con los dientes, devorando en secos mordiscos que entraban hasta el marlo, las espigas en choclo. Hizo lo mismo; y durante una hora, en el rozado negro de árboles quemados, que la fúnebre luz del menguante volvía más espectral, los perros se movieron de aquí para allá entre las cañas, gruñéndose mutuamente.

Volvieron tres veces más, hasta que la última noche un estampido demasiado cercano los puso en guardia. Mas coincidiendo esta aventura con la mudanza de Fragoso a San Ignacio, los perros no sintieron mucho.

Fragoso había logrado por fin trasladarse allá, en el fondo de la colonia. El monte, entretejido de tacuapí, denunciaba tierra excelente; y aquellas inmensas madejas de bambú, tendidas en el suelo con el machete, debían de preparar magníficos rozados.

Cuando Fragoso se instaló, el tacuapí comenzaba a secarse. Rozó y quemó rápidamente un cuarto de hectárea, confiando en algún milagro de lluvia. El tiempo se descompuso, en efecto; el cielo blanco se tornó plomo, y en las horas más calientes se transparentaban en el horizonte lívidas orlas de cúmulos. El termómetro a 39 y el viento norte soplando con furia, trajeron al fin doce milímetros de agua, que Fragoso aprovechó para su maíz, muy contento. Lo vió nacer, lo vió crecer magníficamente hasta cinco centímetros, pero nada más.

En el tacuapí, bajo él y alimentándose acaso de sus brotos, viven infinidad de roedores. Cuando aquél se seca, sus huéspedes se desbandan, el hambre los lleva forzosamente a las plantaciones; y de este modo los tres perros de Fragoso, que salían una noche, volvieron en seguida restregándose el hocico mordido. Fragoso mató esa misma noche cuatro ratas que asaltaban su lata de grasa.

Yaguaí no estaba allí. Pero a la noche siguiente, él y sus compañeros se internaban en el monte (aunque el fox-terrier no corría tras el rastro, sabía perfectamente desenfundar tatús y hallar nidos de urúes), cuando el primero se sorprendió del rodeo que efectuaban sus compañeros para no cruzar el rozado. Yaguaí avanzó por éste, no obstante; y un momento después lo mordian en una pata, mientras rápidas sombras corrían a todos lados.

Yaguaí vió lo que era; e instantáneamente, en plena barbarie de bosque tropical y miseria, surgieron los ojos brillantes, el rabo alto y duro, y la actitud batalladora del admirable perro inglés. Hambre, humillación, vicios adquiridos, todo se borró en un segundo ante las ratas que salían de todas partes. Y cuando volvió por fin a echarse, ensangrentado, muerto de fatiga, tuvo que saltar tras las ratas hambrientas que invadían literalmente el rancho.

Fragoso quedó encantado de aquella brusca energía de nervios y músculos que no recordaba más, y subió a su memoria el recuerdo del viejo combate con la irara; era la misma mordida sobre la cruz: un golpe seco de mandíbula, y a otra rata.

Comprendió también de dónde provenía aquella nefasta invasión, y con larga serie de juramentos en voz alta, dió su maizal por perdido. ¿Qué podía hacer Yaguaí solo? Fué al rozado, acariciando al fox-terrier, y silbó a sus perros; pero apenas los rastreadores de tigres sentían los dientes de las ratas en el hocico, chillaban, restregándolo a dos patas. Fragoso y Yaguaí hicieron solos el gasto de la jornada, y si el primero sacó de ella la muñeca dolorida, el segundo echaba al respirar burbujas sanguinolentas por la nariz.

En doce días, a pesar de cuanto hicieron Fragoso y el fox-terrier para salvarlo, el rozado estaba perdido. Las ratas, al igual de las martinetas, saben muy bien desenterrar el grano adherido aún a la plantita. El tiempo, otra vez de fuego, no permitía ni la sombra de nueva plantación, y Fragoso se vió forzado a ir a San Ignacio en busca de trabajo, llevando al mismo tiempo su perro a Cooper, que él no podía ya entretener poco ni mucho. Lo hacía con verdadera pena, pues las últimas aventuras, colocando al fox-terrier en su verdadero teatro de caza, habían levantado muy alta la estima del cazador por el perrito blanco.

En el camino, el fox-terrier oyó, lejano, el ruido de carretería de los pajonales del Yabebirí ardiendo con la sequía; vió a la vera del bosque a las vacas que soportando la nube de tábanos, doblaban los catiguás con el pecho, avanzando montadas sobre el tronco arqueado hasta alcanzar las hojas. Vió al mismo monte subtropical secándose en los pedregales, y sobre el brumoso horizonte de las tardes de 38-40, volvió a ver el sol cayendo asfixiado en un círculo rojo y mate.

Media hora después llegaban a San Ignacio, y siendo ya tarde para llegar hasta lo de Cooper, Fragoso aplazó para la mañana siguiente su visita. Los tres perros, aunque muertos de hambre, no se aventuraron mucho a merodear en país desconocido, con excepción de Yaguaí, al que el recuerdo bruscamente despierto de las viejas carreras delante del caballo de Cooper, llevaba en línea recta a casa de su amo.

Las circunstancias anormales porque pasaba el país con la sequía de cuatro meses—y es preciso saber lo que esto supone en Misiones—hacía que los perros de los peones, ya famélicos en tiempo de abundancia, llevaran sus pillajes nocturnos a un grado intolerable. En pleno día, Cooper había tenido ocasión de perder tres gallinas, arrebatadas por los perros hacia el monte. Y si se recuerda que el ingenio de un poblador haragán llega a enseñar a sus cachorros esta maniobra para aprovecharse ambos de la presa, se comprenderá que Cooper perdiera la paciencia, descargando irremisiblemente su escopeta sobre todo ladrón nocturno. Aunque no usaba sino perdigones, la lección era asimismo dura.

Así una noche, en el momento que se iba a acostar, percibió su oído alerta el ruido de las uñas enemigas, tratando de forzar el tejido de alambre. Con un gesto de fastidio descolgó la escopeta, y saliendo afuera vió una mancha blanca que avanzaba dentro del patio. Rápidamente hizo fuego, y a los aullidos transpasantes del animal arrastrándose sobre las patas traseras, tuvo un fugitivo sobresalto, que no pudo explicar y se desvaneció en seguida. Llegó hasta el lugar, pero el perro había desaparecido ya, y entró de nuevo.

—¿Qué fué, papá?—le preguntó desde la cama su hija.—¿Un perro?

—Sí—repuso Cooper colgando la escopeta.—Le tiré un poco de cerca...

—¿Grande el perro, papá?

—No, chico.

Pasó un momento.

—¡Pobre Yaguaí!—prosiguió Julia.—¡Cómo estará!

Súbitamente Cooper recordó la impresión sufrida al oir aullar al perro: algo de su Yaguaí había allí... Pero pensando también en cuán remota era esa probabilidad, se durmió.

Fué a la mañana siguiente, muy temprano, cuando Cooper, siguiendo el rastro de sangre, halló a Yaguaí muerto al borde del pozo del bananal.

De pésimo humor volvió a casa, y la primer pregunta de Julia fué por el perro chico.

—¿Murió, papá?

—Sí, allá en el pozo... es Yaguaí.

Cogió la pala, y seguido de sus dos hijos consternados, fué al pozo. Julia, después de mirar un momento inmóvil, se acercó despacio a sollozar junto al pantalón de Cooper.

—¡Qué hiciste, papá!

—No sabía, chiquita... Apártate un momento.

En el bananal enterró a su perro, apisonó la tierra encima, y regresó profundamente disgustado, llevando de la mano a sus dos chicos, que lloraban despacio para que su padre no los sintiera.

LOS PESCADORES DE VIGAS

El motivo fué cierto juego de comedor que míster Hall no tenía aún, y su fonógrafo fué quien le sirvió de anzuelo.

Candiyú lo vió en la oficina provisoria de la Yerba Company, donde míster Hall maniobraba su fonógrafo a puerta abierta.

Candiyú, como buen indígena, no manifestó sorpresa alguna, contentándose con detener su caballo un poco al través delante del chorro de luz, y mirar a otra parte. Pero como un inglés, a la caída de la noche, en mangas de camisa por el calor, y con una botella de whisky al lado, es cien veces más circunspecto que cualquier mestizo, míster Hall no levantó la vista del disco. Con lo que vencido y conquistado, Candiyú concluyó por arrimar su caballo a la puerta, en cuyo umbral apoyó el codo.

—Buenas noches, patrón ¡Linda música!

—Sí, linda—repuso míster Hall.

—¡Linda!—repitió el otro.—¡Cuánto ruido!

—Sí, mucho ruido—asintió míster Hall, que hallaba no desprovistas de profundidad las observaciones de su visitante.

Candiyú admiraba los nuevos discos:

—¿Te costó mucho a usted, patrón?

—Costó... qué?

—Ese hablero... los mozos que cantan.

La mirada turbia, inexpresiva e insistente de míster Hall, se aclaró. El contador comercial surgía.

—¡Oh, cuesta mucho!... ¿Usted quiere comprar?

—Si usted querés venderme...—contestó llanamente Candiyú, convencido de la imposibilidad de tal compra. Pero míster Hall proseguía mirándolo con pesada fijeza, mientras la membrana saltaba del disco a fuerza de marchas metálicas.

—Vendo barato a usted... ¡cincuenta pesos!

Candiyú sacudió la cabeza, sonriendo al aparato y a su maquinista, alternativamente:

—¡Mucha plata! No tengo.

—¿Usted qué tiene, entonces?

El hombre se sonrió de nuevo, sin responder.

—¿Dónde usted vive?—prosiguió míster Hall, evidentemente decidido a desprenderse de su gramófono.

—En el puerto.

—¡Ah! yo conozco usted... ¿Usted llama Candiyú?

—Así es.

—¿Y usted pesca vigas?

—A veces, alguna viguita sin dueño...

—¡Vendo por vigas!... Tres vigas aserradas. Yo mando carreta. ¿Conviene?

Candiyú se reía.

—No tengo ahora. Y esa... maquinaria, tiene mucha delicadeza?

—No; botón acá, y botón acá... yo enseño. ¿Cuándo tiene madera?

—Alguna creciente... Ahora debe venir una. ¿Y qué palo querés usted?

—Palo rosa. ¿Conviene?

—¡Hum!... No baja ese palo casi nunca... Mediante una creciente grande, solamente. ¡Lindo palo! Te gusta palo bueno, a usted.

—Y usted lleva buen gramófono. ¿Conviene?

El mercado prosiguió a son de cantos británicos, el indígena esquivando la vía recta, y el contador acorralándolo en el pequeño círculo de la precisión. En el fondo, y descontados el calor y el whisky, el ciudadano inglés no hacía un mal negocio, cambiando un perro gramófono por varias docenas de bellas tablas, mientras el pescador de vigas, a su vez, entregaba algunos días de habitual trabajo a cuenta de una maquinita prodigiosamente ruidera.

Por lo cual el mercado se realizó, a tanto tiempo de plazo.

Candiyú vive en la costa del Paraná, desde hace treinta años; y si su hígado es aún capaz de combinar cualquier cosa después del último ataque de fiebre, en diciembre pasado, debe vivir todavía unos meses más. Pasa ahora los días sentado en su catre de varas, con el sombrero puesto. Sólo sus manos, lívidas zarpas veteadas de verde que penden inmensas de las muñecas, como proyectadas en primer término en una fotografía, se mueven monótonamente sin cesar, con temblor de loro implume.

Pero en aquel tiempo Candiyú era otra cosa. Tenía entonces por oficio honorable el cuidado de un bananal ajeno, y—poco menos lícito—el de pescar vigas. Normalmente, y sobre todo en época de creciente, derivan vigas escapadas de los obrajes, bien que se desprendan de una jangada en formación, bien que un peón bromista corte de un machetazo la soga que las retiene. Candiyú era poseedor de un anteojo telescopado, y pasaba las mañanas apuntando al agua, hasta que la línea blanquecina de una viga, destacándose en el horizonte montuoso, lo lanzaba en su chalana al encuentro de la presa. Vista la viga a tiempo, la empresa no es extraordinaria, porque la pala de un hombre de coraje, recostado o halando de un pieza de 10 x 40, vale cualquier remolcador.

Allá en el obraje de Castelhum, más arriba de Puerto Felicidad, las lluvias habían comenzado después de setenta y cinco días de seca absoluta que no dejó llanta en las alzaprimas. El haber realizable del obraje consistía en ese momento en siete mil vigas—bastante más que una fortuna. Pero como las dos toneladas de una viga, mientras no están en el puerto, no pesan dos escrúpulos en caja, Castelhum y Cía. distaban muchísimas leguas de estar contentos.

De Buenos Aires llegaron órdenes de movilización inmediata; el encargado del obraje pidió mulas y alzaprimas; le respondieron que con el dinero de la primera jangada a recibir le remitirían las mulas, y el gerente contestó que con esa mulas anticipadas, les mandaría la primer jangada.

No había modo de entenderse. Castelhum subió hasta el obraje y vió el stock de madera en el campamento, sobre la barranca del Ñacanguazú al norte.

—¿Cuánto?—preguntó Castelhum a su encargado.

—Treinticinco mil pesos—repuso éste.

Era lo necesario para trasladar las vigas al Paraná. Y sin contar la estación impropia.

Bajo la lluvia que unía en un solo hilo de agua su capa de goma y su caballo, Castelhum consideró largo rato el arroyo arremolinado. Señalando luego el torrente con un movimiento del capuchón:

—¿Las aguas llegarán a cubrir el salto?—preguntó a su compañero.

—Si llueve mucho, sí.

—¿Tiene todos los hombres en el obraje?

—Hasta este momento; esperaba órdenes suyas.

—Bien—dijo Castelhum.—Creo que vamos a salir bien. Míster Fernández: Esta misma tarde refuerce la maroma en la barra, y comience a arrimar todas las vigas aquí a la barranca. El arroyo está limpio, según me dijo. Mañana de mañana bajo a Posadas, y desde entonces, con el primer temporal que venga, eche los palos al arroyo. ¿Entiende? Una buena lluvia.

El encargado lo miró abriendo cuanto pudo los ojos.

—La maroma va a ceder antes que lleguen cien vigas.

—Ya sé, no importa. Y nos costará muchísimos miles. Volvamos y hablaremos más largo.

Fernández se encogió de hombros y silbó a los capataces.

En el resto del día, sin lluvia pero empapado en calma de agua, los peones tendieron de una orilla a otra en la barra del arroyo, la cadena de vigas, y el tumbaje de palos comenzó en el campamento. Castelhum bajó a Posadas sobre una agua de inundación que iba corriendo nueve millas, y que al salir del Guayra se había alzado siete metros la noche anterior.

Tras gran sequía, grandes lluvias. A mediodía comenzó el diluvio, y durante cincuenta y dos horas consecutivas el monte tronó de agua. El arroyo, venido a torrente, pasó a rugiente avalancha de agua ladrillo. Los peones, calados hasta los huesos, con su flacura en relieve por la ropa pegada al cuerpo, despeñaban las vigas por la barranca. Cada esfuerzo arrancaba un unísono grito de ánimo, y cuando la monstruosa viga rodaba dando tumbos y se hundía con un cañonazo en el agua, todos los peones lanzaban su ¡a...ijú! de triunfo. Y luego, los esfuerzos malgastados en el barro líquido, la zafadura de las palancas, las costaladas bajo la lluvia torrencial. Y la fiebre.

Bruscamente, por fin, el diluvio cesó. En el súbito silencio circunstante, se oyó el tronar de la lluvia todavía sobre el bosque inmediato. Más sordo y más hondo, el retumbo del Ñacanguazú. Algunas gotas, distanciadas y livianas, caían aún del cielo exhausto. Pero el tiempo proseguía cargado, sin el más ligero soplo. Se respiraba agua, y apenas los peones hubieron descansado un par de horas, la lluvia recomenzó—la lluvia a plomo, maciza y blanca de las crecidas. El trabajo urgía—los sueldos habían subido valientemente—y mientras el temporal siguió, los peones continuaron gritando, cayéndose y tumbando bajo el agua fría.

En la barra del Ñacanguazú, la barrera flotante contuvo a los primeros palos que llegaron, y resistió arqueada y gimiendo a muchas más; hasta que al empuje incontrastable de las vigas que llegaban como catapultas contra la maroma, el cable cedió.

Candiyú observaba el río con su anteojo, considerando que la creciente actual, que allí en San Ignacio había subido dos metros más el día anterior—llevándose por lo demás su chalana—sería más allá de Posadas, formidable inundación. Las maderas habían comenzado a descender, pero todas ellas, a juzgar por su alta flotación, eran cedros o poco menos, y el pescador reservaba prudentemente sus fuerzas.

Esa noche el agua subió un metro aún, y a la tarde siguiente Candiyú tuvo la sorpresa de ver en el extremo de su anteojo una barra, una verdadera jangada de vigas sueltas que doblaban la punta de Itacurubí. Madera de lomo blanquecino, y perfectamente seca.

Allí estaba su lugar. Saltó en su guabiroba, y paleó al encuentro de la caza.

Ahora bien, en una creciente del Alto Paraná se encuentran muchas cosas antes de llegar a la viga elegida. Arboles enteros, desde luego, arrancados de cuajo y con las raíces negras al aire, como pulpos. Vacas y mulas muertas, en compañía de buen lote de animales salvajes ahogados, fusilados o con una flecha plantada aún en el vientre. Altos conos de hormigas amontonadas sobre un raigón. Algún tigre, tal vez; camalotes y espuma a discreción,—sin contar, claro está, las víboras.

Candiyú esquivó, derivó, tropezó y volcó muchas veces más de las necesarias para llegar a la presa. Al fin la tuvo; un machetazo puso al vivo la veta sanguínea del palo rosa, y recostándose a la viga pudo derivar con ella oblicuamente algún trecho. Pero las ramas, los árboles, pasaban sin cesar arrastrándolo. Cambió de táctica; enlazó su presa, y comenzó entonces la lucha muda y sin tregua, echando silenciosamente el alma a cada palada.

Una viga, derivando con una gran creciente, lleva un impulso suficientemente grande para que tres hombres titubeen antes de atreverse con ella. Pero Candiyú unía a su gran aliento, treinta años de piraterías en río bajo o alto, deseando—además—ser dueño de un gramófono.

La noche, negra, le deparó incidentes a su plena satisfacción. El río, a flor de ojo casi, corría velozmente con untuosidad de aceite. A ambos lados pasaban y pasaban sin cesar sombras densas. Un hombre ahogado tropezó con la guabiroba; Candiyú se inclinó y vió que tenía la garganta abierta. Luego visitantes incómodos, víboras al asalto, las mismas que en las crecidas trepan por las ruedas de los vapores hasta los camarotes.

El hercúleo trabajo proseguía, la pala temblaba bajo el agua, pero era arrastrado a pesar de todo. Al fin se rindió; cerró más el ángulo de abordaje, y sumó sus últimas fuerzas para alcanzar el borde de la canal, que rasaba los peñascos del Teyucuaré. Durante diez minutos el pescador de vigas, los tendones del cuello duros y los pectorales como piedra, hizo lo que jamás volverá a hacer nadie para salir de la canal en una creciente, con una viga a remolque. La guabiroba se estrelló por fin contra las piedras, se tumbó, justamente cuando a Candiyú quedaba la fuerza suficiente—y nada más,—para sujetar la soga y desplomarse de boca.

Solamente un mes más tarde tuvo míster Hall sus tres docenas de tablas, y veinte segundos después,—ni más ni menos—entregó a Candiyú el gramófono, incluso veinte discos.

La firma Castelhum y Cía., no obstante la flotilla de lanchas a vapor que lanzó contra las vigas—y esto por bastante más de treinta días—perdió muchas. Y si alguna vez Castelhum llega a San Ignacio y visita a míster Hall, admirará sinceramente los muebles del citado contador, hechos de palo rosa.

LA MIEL SILVESTRE

Tengo en el Salto Oriental dos primos, hoy hombres ya, que a sus doce años, y en consecuencia de profundas lecturas de Julio Verne, dieron en la rica empresa de abandonar su casa para ir a vivir al monte. Este queda a dos leguas de la ciudad. Allí vivirían primitivamente de la caza y la pesca. Cierto es que los dos muchachos no se habían acordado particularmente de llevar escopetas ni anzuelos; pero de todos modos el bosque estaba allí, con su libertad como fuente de dicha, y sus peligros como encanto.

Desgraciadamente, al segundo día fueron hallados por quienes les buscaban. Estaban bastante atónitos todavía, no poco débiles, y con gran asombro de sus hermanos menores—iniciados también en Julio Verne—sabían aún andar en dos pies y recordaban el habla.

Acaso, sin embargo, la aventura de los dos robinsones fuera más formal, a haber tenido como teatro otro bosque menos dominguero. Las escapatorias llevan aquí en Misiones a límites imprevistos, y a tal extremo arrastró a Gabriel Benincasa el orgullo de sus strom-boot.

Benincasa, habiendo concluído sus estudios de contaduría pública, sintió fulminante deseo de conocer la vida de la selva. No que su temperamento fuera ese, pues antes bien era un muchacho pacífico, gordinflón y de cara uniformemente rosada, en razón de gran bienestar. En consecuencia, lo suficientemente cuerdo para preferir un té con leche y pastelitos a quién sabe qué fortuita e infernal comida del bosque. Pero así como el soltero que fué siempre juicioso, cree de su deber, la víspera de sus bodas, despedirse de la vida libre con una noche de orgía en compañía de sus amigos, de igual modo Benincasa quiso honrar su vida aceitada con dos o tres choques de vida intensa. Y por este motivo remontaba el Paraná hasta un obraje, con sus famosos strom-boot.

Apenas salido de Corrientes, había calzado sus botas fuertes, pues los yacarés de la orilla calentaban ya el paisaje. Mas a pesar de ello el contador público cuidaba mucho de su calzado, evitándole arañazos y sucios contactos.

De este modo llegó al obraje de su padrino, y a la hora tuvo éste que contener el desenfado de su ahijado.

—¿A dónde vas ahora?—le había preguntado sorprendido.

—Al monte; quiero recorrerlo un poco—repuso Benincasa, que acababa de colgarse el winchester al hombro.

—¡Pero infeliz! no vas a poder dar un paso. Sigue la picada, si quieres... O mejor, deja esa arma y mañana te haré acompañar por un peón.

Benincasa renunció. No obstante, fué hasta la vera del bosque y se detuvo. Intentó vagamente un paso adentro, y quedó quieto. Metióse las manos en los bolsillos, y miró detenidamente aquella inextricable maraña, silbando débilmente aires truncos. Después de observar de nuevo el bosque a uno y otro lado, retornó bastante desilusionado.

Al día siguiente, sin embargo, recorrió la picada central por espacio de una legua, y aunque su fusil volvió profundamente dormido, Benincasa no deploró el paseo. Las fieras llegarían poco a poco.

Llegaron éstas a la segunda noche—aunque de un carácter singular.

Dormía profundamente, cuando fué despertado por su padrino.

—¡Eh, dormilón! levántate que te van a comer vivo.

Benincasa se sentó bruscamente en la cama, alucinado por la luz de los tres faroles de viento que se movían de un lado a otro en la pieza. Su padrino y dos peones regaban el piso.

—¿Qué hay, qué hay?—preguntó, echándose al suelo.

—Nada... cuidado con los pies; la corrección.

Benincasa había sido ya enterado de las curiosas hormigas a que llamamos corrección. Son pequeñas, negras, brillantes, y marchan velozmente en ríos más o menos anchos. Son esencialmente carnívoras. Avanzan devorando todo lo que encuentran a su paso: arañas, grillos, alacranes, sapos, víboras, y a cuanto ser no puede resistirles. No hay animal, por grande y fuerte que sea, que no huya de ellas. Su entrada en una casa supone la exterminación absoluta de todo ser viviente, pues no hay rincón ni agujero profundo donde no se precipite el río devorador. Los perros aullan, los bueyes mugen, y es forzoso abandonarles la casa, a trueque de ser roído en diez horas hasta el esqueleto. Permanecen en el lugar uno, dos, hasta cinco días, según su riqueza en insectos, carne o grasa. Una vez devorado todo, se van.

No resisten sin embargo a la creolina o droga similar, y como en el obraje abundaba aquella, antes de una hora quedó libre de la corrección.

Benincasa se observaba muy de cerca en los pies la placa lívida de la mordedura.

—Pican muy fuerte, realmente—dijo sorprendido, levantando la cabeza a su padrino.

Este, para quien la observación no tenía ya ningún valor, no respondió, felicitándose en cambio de haber contenido a tiempo la invasión. Benincasa reanudó el sueño, aunque sobresaltado toda la noche por pesadillas tropicales.

Al día siguiente se fué al monte, esta vez con un machete, pues había concluído por comprender que tal expediente le sería en el monte mucho más útil que el fusil. Cierto es que su pulso no era maravilloso y su acierto, mucho menos. Pero de todos modos lograba trozar las ramas, azotarse la cara y cortarse las botas, todo en uno.

El monte crepuscular y silencioso lo cansó pronto. Dábale la impresión—exacta por lo demás—de un escenario visto de día. De la bullente vida tropical, no hay más que el teatro helado; ni un animal, ni un pájaro, ni un ruido casi. Benincasa volvía, cuando un sordo zumbido le llamó la atención. A diez metros de él, en un tronco hueco, diminutas abejas aureolaban la entrada del agujero. Se acercó con cautela, y vió en el fondo de la abertura diez o doce bolas oscuras, del tamaño de un huevo.

—Esto es miel—se dijo el contador público con íntima gula.—Deben de ser bolitas de cera, llenas de miel...

Pero entre él, Benincasa, y las bolsitas, estaban las abejas. Después de un momento de desencanto, pensó en el fuego: levantaría una buena humareda. La suerte quiso que mientras el ladrón acercaba cautelosamente la hojarasca húmeda, cuatro o cinco abejas se posaran en su mano, sin picarlo. Benincasa cogió una en seguida, y oprimiéndole el abdomen constató que no tenía aguijón. Su saliva, ya liviana, se clarificó en milífica abundancia. ¡Maravillosos y buenos animalitos!

En un instante el contador desprendió las bolsitas de cera, y alejándose un buen trecho para escapar al pegajoso contacto de las abejas, se sentó en un raigón. De las doce bolas, siete contenían polen. Pero las restantes estaban llenas de miel, una miel oscura, de sombría transparencia, que Benincasa paladeó golosamente. Sabía distintamente a algo. ¿A qué? El contador no pudo precisarlo. Acaso a resina de frutales o de eucalipto. Y por igual motivo, tenía la densa miel un vago dejo áspero. ¡Mas qué perfume, en cambio!

Benincasa, una vez bien seguro de que sólo cinco bolsitas le serían útiles, comenzó. Su idea era sencilla: tener suspendido el panal goteante sobre su boca. Pero como la miel era espesa, tuvo que agrandar el agujero, después de haber permanecido medio minuto con la boca inútilmente abierta. Entonces la miel asomó, adelgazándose en pesado hilo hasta la lengua del contador.

Uno tras otro, los cinco panales se vaciaron así dentro de la boca de Benincasa. Fué inútil que prolongara la suspensión y mucho más que repasara los globos exhaustos; tuvo que resignarse.

Entretanto, la sostenida posición de la cabeza en alto lo había mareado un poco. Pesado de miel, quieto y los ojos bien abiertos, Benincasa consideró de nuevo el monte crepuscular. Los árboles y el suelo tomaban posturas por demás oblicuas, y su cabeza acompañaba el vaivén del paisaje.

—Qué curioso mareo...—pensó el contador—y lo peor es...

Al levantarse e intentar dar un paso, se había visto obligado a caer de nuevo sobre el tronco. ¡Sentía su cuerpo de plomo, sobre todo las piernas, como si estuvieran inmensamente hinchadas. Y los pies y las manos le hormigueaban.

—¡Es muy raro, muy raro, muy raro!—se repitió estúpidamente Benincasa, sin escrudiñar sin embargo el motivo de esa rareza.—Como si tuviera hormigas... la corrección—concluyó.

Y de pronto la respiración se le cortó en seco, de espanto.

—¡Debe de ser la miel!... ¡Es venenosa!... ¡Estoy envenenado!

Y a un segundo esfuerzo para incorporarse, se le erizó el cabello de terror; no había podido ni aún moverse. Ahora la sensación de plomo y el hormigueo subían hasta la cintura. Durante un rato el horror de morir allí, miserablemente solo, lejos de su madre y sus amigos, le cohibió todo medio de defensa.

—¡Voy a morir ahora!... ¡De aquí a un rato voy a morir!... ¡Ya no puedo mover la mano!...

En su pánico constató sin embargo que no tenía fiebre ni ardor de garganta, y el corazón y pulmones conservaban su ritmo normal. Su angustia cambió de forma.

—¡Estoy paralítico, es la parálisis! ¡Y no me van a encontrar!...

Pero una invencible somnolencia comenzaba a apoderarse de él, dejándole íntegras sus facultades, a la par que el mareo se aceleraba. Creyó así notar que el suelo oscilante se volvía negro y se agitaba vertiginosamente. Otra vez subió a su memoria el recuerdo de la corrección, y en su pensamiento se fijó como una suprema angustia, la posibilidad de que eso negro que invadía el suelo...

Tuvo aún fuerzas para arrancarse a ese último espanto, y de pronto lanzó un grito, un verdadero alarido en que la voz del hombre recobra la tonalidad del niño aterrado: por sus piernas trepaba un precipitado río de hormigas negras. Alrededor de él la corrección devoradora oscurecía el suelo, y el contador sintió por bajo el calzoncillo, el río de hormigas carnívoras que subían.

Su padrino halló por fin dos días después, sin la menor partícula de carne, el esqueleto cubierto de ropa de Benincasa. La corrección que merodeaba aún por allí, y las bolsitas de cera, lo iluminaron suficientemente.

No es común que la miel silvestre tenga esas propiedades narcóticas o paralizantes, pero se la halla. Las flores con igual carácter abundan en el trópico, y ya el sabor de la miel denuncia en la mayoría de los casos su condición—tal el dejo a resina de eucalipto que creyó sentir Benincasa.

NUESTRO PRIMER CIGARRO

Ninguna época de mayor alegría que la que nos proporcionó a María y a mí, nuestra tía con su muerte.

Inés volvía de Buenos Aires, donde había pasado tres meses. Esa noche, cuando nos acostábamos, oímos que Inés decía a mamá:

—¡Qué extraño!... Tengo las cejas hinchadas.

Mamá examinó seguramente las cejas de tía, pues después de un rato contestó:

—Es cierto... ¿No sientes nada?

—No... sueño.

Al día siguiente, hacia las dos de la tarde, notamos de pronto fuerte agitación en casa, puertas que se abrían y no se cerraban, diálogos cortados de exclamaciones, y semblantes asustados. Inés tenía viruela, y de cierta especie hemorrágica que vivía en Buenos Aires.

Desde luego, a mi hermana y a mí nos entusiasmó el drama. Las criaturas tienen casi siempre la desgracia de que las grandes cosas no pasen en su casa. Esta vez nuestra tía—¡casualmente nuestra tía!—¡enferma de viruela! Yo, chico feliz, contaba ya en mi orgullo la amistad de un agente de policía, y el contacto con un payaso que saltando las gradas había tomado asiento a mi lado. Pero ahora el gran acontecimiento pasaba en nuestra propia casa; y al comunicarlo al primer chico que se detuvo en la puerta de calle a mirar, había ya en mis ojos la vanidad con que una criatura de riguroso luto pasa por primera vez ante sus vecinillos atónitos y envidiosos.

Esa misma tarde salimos de casa, instalándonos en la única que pudimos hallar con tanta premura, una vieja quinta de los alrededores. Una hermana de mamá, que había tenido viruela en su niñez, quedó al lado de Inés.

Seguramente en los primeros días mamá pasó crueles angustias por sus hijos que habían besado a la virolenta. Pero en cambio nosotros, convertidos en furiosos Robinsones, no teníamos tiempo para acordarnos de nuestra tía. Hacía mucho tiempo que la quinta dormía en su sombrío y húmedo sosiego. Naranjos blanquecinos de diaspis; duraznos rajados en la horqueta; membrillos con aspecto de mimbres; higueras rastreantes a fuerza de abandono, aquello daba, en su tupida hojarasca que ahogaba los pasos, fuerte sensación de paraíso.

Nosotros no éramos precisamente Adán y Eva; pero sí heroicos Robinsones, arrastrados a nuestro destino por una gran desgracia de familia: la muerte de nuestra tía, acaecida cuatro días después de comenzar nuestra exploración.

Pasábamos el día entero huroneando por la quinta bien que las higueras, demasiado tupidas al pie, nos inquietaran un poco. El pozo también suscitaba nuestras preocupaciones geográficas. Era éste un viejo pozo inconcluso, cuyos trabajos se habían detenido a los catorce metros sobre el fondo de piedra, y que desaparecía ahora entre los culantrillos y doradillas de sus paredes. Era, sin embargo, menester explorarlo, y por vía de avanzada logramos con infinitos esfuerzos llevar hasta su borde una gran piedra. Como el pozo quedaba oculto tras un macizo de cañas, nos fué permitida esta maniobra sin que mamá se enterase. No obstante, María, cuya inspiración poética primó siempre en nuestras empresas, obtuvo que aplazáramos el fenómeno hasta que una gran lluvia, llenando el pozo, nos proporcionara satisfacción artística, a la par que científica.

Pero lo que sobre todo atrajo nuestros asaltos diarios fué el cañaveral. Tardamos dos semanas enteras en explorar como era debido aquel diluviano enredo de varas verdes, varas secas, varas verticales, varas dobladas, atravesadas, rotas hacia tierra. Las hojas secas, detenidas en su caída, entretejían el macizo, que llenaba el aire de polvo y briznas al menor contacto.

Aclaramos el secreto, sin embargo; y sentados con mi hermana en la sombría guarida de algún rincón, bien juntos y mudos en la semioscuridad, gozamos horas enteras el orgullo de no sentir miedo.

Fué allí donde una tarde, avengonzados de nuestra poca iniciativa, inventamos fumar. Mamá era viuda; con nosotros vivían habitualmente dos hermanas suyas, y en aquellos momentos un hermano, precisamente el que había venido con Inés de Buenos Aires.

Este nuestro tío de veinte años, muy elegante y presumido, habíase atribuído sobre nosotros dos cierta potestad que mamá, con el disgusto actual y su falta de carácter, fomentaba.

María y yo, por de pronto, profesábamos cordialísima antipatía al padrastrillo.

—Te aseguro—decía él a mamá, señalándonos con el mentón—que desearía vivir siempre contigo para vigilar a tus hijos. Te van a dar mucho trabajo.

—¡Déjalos!—respondía mamá cansada.

Nosotros no decíamos nada; pero nos mirábamos por encima del plato de sopa.

A este severo personaje, pues, habíamos robado un paquete de cigarrillos; y aunque nos tentaba iniciarnos súbitamente en la viril virtud, esperamos el artefacto. Este consistía en una pipa que yo había fabricado con un trozo de caña, por depósito; una varilla de cortina, por boquilla; y por cemento, masilla de un vidrio recién colocado. La pipa era perfecta: grande, liviana y de varios colores.

En nuestra madriguera del cañaveral cargámosla María y yo con religiosa y firme unción. Cinco cigarrillos dejaron su tabaco adentro; y sentándonos entonces con las rodillas altas, encendí la pipa y aspiré. María, que devoraba mi acto con los ojos, notó que los míos se cubrían de lágrimas: jamás se ha visto ni verá cosa, más abominable. Deglutí, sin embargo, valerosamente la nauseosa saliva.

—¿Rico?—me preguntó María ansiosa, tendiendo la mano.

—Rico—le contesté pasándole la horrible máquina.

María chupó, y con más fuerza aún. Yo, que la observaba atentamente, noté a mi vez sus lágrimas y el movimiento simultáneo de labios, lengua y garganta, rechazando aquello. Su valor fué mayor que el mío.

—Es rico—dijo con los ojos llorosos y haciendo casi un puchero. Y se llevó heroicamente otra vez a la boca la varilla de bronce.

Era inminente salvarla. El orgullo, sólo él, la precipitaba de nuevo a aquel infernal humo con gusto a sal de Chantaud, el mismo orgullo que me había hecho alabarle la nausebunda fogata.

—¡Psht!—dije bruscamente, prestando oído;—me parece el gargantilla del otro día... debe de tener nido aquí...

María se incorporó, dejando la pipa de lado; y con el oído atento y los ojos escrudiñantes, nos alejamos de allí, ansiosos aparentemente de ver al animalito, pero en verdad asidos como moribundos a aquel honorable pretexto de mi invención, para retirarnos prudentemente del tabaco, sin que nuestro orgullo sufriera.

Un mes más tarde volví a la pipa de caña, pero entonces con muy distinto resultado.

Por alguna que otra travesura nuestra, el padrastrillo habíanos ya levantado la voz mucho más duramente de lo que podíamos permitirle mi hermana y yo. Nos quejamos a mamá.

—¡Bah!, no hagan caso—nos respondió, sin oirnos casi;—él es así.

—¡Es que nos va a pegar un día!—gimoteó María.

—Si ustedes no le dan motivos, no. ¿Qué le han hecho?—añadió dirigiéndose a mí.

—Nada, mamá... Pero yo no quiero que me toque!—objeté a mi vez.

En este momento entró nuestro tío.

—¡Ah! aquí está el buena pieza de tu Eduardo... ¡Te va a sacar canas este hijo, ya verás!

—Se quejan de que quieres pegarles.

—¿Yo?—exclamó el padrastrillo midiéndome.—No lo he pensado aún. Pero en cuanto me faltes al respeto...

—Y harás bien—asintió mamá.

—¡Yo no quiero que me toque!—repetí enfurruñado y rojo.—¡El no es papá!

—Pero a falta de tu pobre padre, es tu tío. ¡En fin, déjenme tranquila!—concluyó apartándonos.

Solos en el patio, María y yo nos miramos con altivo fuego en los ojos.

—¡Nadie me va a pegar a mí!—asenté.

—¡No... ni a mí tampoco!—apoyó ella, por la cuenta que le iba.

—¡Es un zonzo!

Y la inspiración vino bruscamente, y como siempre, a mi hermana, con furibunda risa y marcha triunfal:

—¡Tío Alfonso... es un zonzo! ¡Tío Alfonso... es un zonzo!

Cuando un rato después tropecé con el padrastrillo, me pareció, por su mirada, que nos había oído. Pero ya habíamos planteado la historia del Cigarro Pateador, epíteto éste a la mayor gloria de la mula Maud.

El cigarro pateador consistió, en sus líneas elementales, en un cohete que rodeado de papel de fumar, fué colocado en el atado de cigarrillos que tío Alfonso tenía siempre en su velador, usando de ellos a la siesta.

Un extremo había sido cortado a fin de que el cigarro no afectara excesivamente al fumador. Con el violento chorro de chispas había bastante, y en su total, todo el éxito estribaba en que nuestro tío, adormilado, no se diera cuenta de la singular rigidez de su cigarrillo.

Las cosas se precipitan a veces de tal modo, que no hay tiempo ni aliento para contarlas. Sólo sé que una siesta el padrastrillo salió como una bomba de su cuarto, encontrando a mamá en el comedor.

—¡Ah, estás acá! ¿Sabes lo que han hecho? ¡Te juro que esta vez se van a acordar de mí!

—¡Alfonso!

—¿Qué? ¡No faltaba más que tú también!... ¡Si no sabes educar a tus hijos, yo lo voy a hacer!

Al oir la voz furiosa del tío, yo, que me ocupaba inocentemente con mi hermana en hacer rayitas en el brocal del aljibe, evolucioné hasta entrar por la segunda puerta en el comedor, y colocarme detrás de mamá. El padrastrillo me vió entonces y se lanzó sobre mí.

—¡Yo no hice nada!—grité.

—¡Espérate!—rugió mi tío, corriendo tras de mí alrededor de la mesa.

—¡Alfonso, déjalo!

—¡Después te lo dejaré!

—¡Yo no quiero que me toque!

—¡Vamos, Alfonso! ¡Pareces una criatura!

Esto era lo último que se podía decir al padrastrillo. Lanzó un juramento y sus piernas en mi persecución con tal velocidad, que estuvo a punto de alcanzarme. Pero en ese instante salía yo como de una honda por la puerta abierta, y disparaba hacia la quinta, con mi tío detrás.

En cinco segundos pasamos como una exhalación por los durazneros, los naranjos y los perales, y fué en este momento cuando la idea del pozo, y su piedra, surgió terriblemente nítida.

—¡No quiero que me toque!—grité aún.

—¡Espérate!

En ese instante llegamos al cañaveral.

—¡Me voy a tirar al pozo!—aullé para que mamá me oyera.

—¡Yo soy el que te voy a tirar!

Bruscamente desaparecí a sus ojos tras las cañas; corriendo siempre, di un empujón a la piedra exploradora que esperaba una lluvia, y salté de costado, hundiéndome bajo la hojarasca.

Tío desembocó en seguida, a tiempo que dejando de verme, sentía allá en el fondo del pozo el abominable zumbido de un cuerpo que se aplastaba.

El padrastrillo se detuvo, totalmente lívido; volvió a todas partes sus ojos dilatados, y se aproximó al pozo. Trató de mirar adentro, pero los culantrillos se lo impidieron. Entonces pareció reflexionar, y después de una atenta mirada al pozo y sus alrededores, comenzó a buscarme.

Como desgraciadamente para el caso, hacía poco tiempo que el tío Alfonso cesara a su vez de esconderse para evitar los cuerpo a cuerpo con sus padres, conservaba aún muy frescas las estrategias subsecuentes, e hizo por mi persona cuanto era posible hacer para hallarme.

Descubrió en seguida mi cubil, volviendo pertinazmente a él con admirable olfato; pero fuera de que la hojarasca diluviana me ocultaba del todo, el ruido de mi cuerpo estrellándose obsediaba a mi tío, que no buscaba bien, en consecuencia.

Fué pues resuelto que yo yacía aplastado en el fondo del pozo, dando entonces principio a lo que llamaríamos mi venganza póstuma. El caso era bien claro: ¿con qué cara mi tío contaría a mamá que yo me había suicidado para evitar que él me pegara?

Pasaron diez minutos.

—¡Alfonso!—sonó de pronto la voz de mamá en el patio.

—¿Mercedes?—respondió aquél tras una brusca sacudida.

Seguramente mamá presintió algo, porque su voz sonó de nuevo, alterada.

—¿Y Eduardo? ¿Dónde está?—agregó avanzando.

—¡Aquí, conmigo!—contestó riendo.—Ya hemos hecho las paces.

Como de lejos mamá no podía ver su palidez ni la ridícula mueca que él pretendía ser beatífica sonrisa, todo fué bien.

—¿No le pegaste, no?—insistió aún mamá.

—No. ¡Si fué una broma!

Mamá entró de nuevo. ¡Broma! Broma comenzaba a ser la mía para el padrastrillo.

Celia, mi tía mayor, que había concluído de dormir la siesta, cruzó el patio y Alfonso la llamó en silencio con la mano. Momentos después Celia lanzaba un ¡oh! ahogado, llevándose las manos a la cabeza.

—¡Pero, cómo! ¡Qué horror! ¡Pobre, pobre Mercedes! ¡Qué golpe!

Era menester resolver algo antes que Mercedes se enterara. ¿Sacarme, con vida aún?... El pozo tenía catorce metros sobre piedra viva. Tal vez, quién sabe... Pero para ello sería preciso traer sogas, hombres; y Mercedes...

—¡Pobre, pobre madre!—repetía mi tía.

Justo es decir que para mí, el pequeño héroe, mártir de su dignidad corporal, no hubo una sola lágrima. Mamá acaparaba todos los entusiasmos de aquel dolor, sacrificándole ellos la remota probabilidad de vida que yo pudiera aún conservar allá abajo. Lo cual, hiriendo mi doble vanidad de muerto y de vivo, avivó mi sed de venganza.

Media hora después mamá volvió a preguntar por mí, respondiéndole Celia con tan pobre diplomacia, que mamá tuvo en seguida la seguridad de una catástrofe.

—¡Eduardo, mi hijo!—clamó arrancándose de las manos de su hermana que pretendía sujetarla, y precipitándose a la quinta.

—¡Mercedes! ¡Te juro que no! ¡Ha salido!

—¡Mi hijo! ¡mi hijo! ¡Alfonso!

Alfonso corrió a su encuentro, deteniéndola al ver que se dirigía al pozo. Mamá no pensaba en nada concreto; pero al ver el gesto horrorizado de su hermano, recordó entonces mi exclamación de una hora antes, y lanzó un espantoso alarido.

—¡Ay! ¡Mi hijo! ¡Se ha matado! ¡Déjame, déjenme! ¡Mi hijo, Alfonso! ¡Me lo has muerto!

Se llevaron a mamá sin sentido. No me había conmovido en lo más mínimo la desesperación de mamá, puesto que yo—motivo de aquella—estaba en verdad vivo y bien vivo, jugando simplemente en mis ocho años con la emoción, a manera de los grandes que usan de las sorpresas semi-trágicas: ¡el gusto que va a tener cuando me vea!

Entretanto, gozaba yo íntimo deleite con el fracaso del padrastrillo.

—¡Hum!... ¡Pegarme!—rezongaba yo, aún bajo la hojarasca. Levantándome entonces con cautela, sentéme en cuclillas en mi cubil y recogí la famosa pipa bien guardada entre el follaje. Aquel era el momento de dedicar toda mi seriedad a agotar la pipa.

El humo de aquel tabaco humedecido, seco, vuelto a humedecer y resecar infinitas veces, tenía en aquel momento un gusto a cumbarí, solución Coirre y sulfato de soda, mucho más ventajoso que la primera vez. Emprendí, sin embargo, la tarea que sabía dura, con el ceño contraído y los dientes crispados sobre la boquilla.

Fumé, quiero creer que cuarta pipa. Sólo recuerdo que al final el cañaveral se puso completamente azul y comenzó a danzar a dos dedos de mis ojos. Dos o tres martillos de cada lado de la cabeza comenzaron a destrozarme las sienes, mientras el estómago, instalado en plena boca, aspiraba él mismo directamente las últimas bocanadas de humo.

Volví en mí cuando me llevaban en brazos a casa. A pesar de lo horriblemente enfermo que me encontraba, tuve el tacto de continuar dormido, por lo que pudiera pasar. Sentí los brazos delirantes de mamá sacudiéndome.

—¡Mi hijo querido! ¡Eduardo, mi hijo! ¡Ah, Alfonso, nunca te perdonaré el dolor que me has causado!

—¡Pero, vamos!—decíale mi tía mayor—¡no seas loca, Mercedes! ¡Ya ves que no tiene nada!

—¡Ah!—repuso mamá llevándose las manos al corazón en un inmenso suspiro.—¡Sí, ya pasó!... Pero dime, Alfonso, ¿cómo pudo no haberse hecho nada? ¡Ese pozo, Dios mío!...

El padrastrillo, quebrantado a su vez, habló vagamente de desmoronamiento, tierra blanda, prefiriendo para un momento de mayor calma la solución verdadera, mientras la pobre mamá no se percataba de la horrible infección de tabaco que exhalaba su suicida.

Abrí al fin los ojos, me sonreí y volví a dormirme, esta vez honrada y profundamente.

Tarde ya, el tío Alfonso me despertó.

—¿Qué merecerías que te hiciera?—me dijo con sibilante rencor.—¡Lo que es mañana, le cuento todo a tu madre, y ya verás lo que son gracias!

Yo veía aún bastante mal, las cosas bailaban un poco, y el estómago continuaba todavía adherido a la garganta. Sin embargo, le respondí:

—¡Si le cuentas algo a mamá, lo que es esta vez te juro que me tiro!

¿Los ojos de un joven suicida que fumó heroicamente su pipa, expresan acaso desesperado valor?

Es posible. De todos modos, el padrastrillo, después de mirarme fijamente, se encogió de hombros, levantando hasta mi cuello la sábana un poco caída.

—Me parece que mejor haría en ser amigo de este microbio—murmuró.

—Creo lo mismo—le respondí.

Y me dormí.

LA MENINGITIS Y SU SOMBRA

No vuelvo de mi sorpresa. ¿Qué diablos quieren decir la carta de Funes, y luego la charla del médico? Confieso no entender una palabra de todo esto.

He aquí las cosas. Hace cuatro horas, a las 7 de la mañana, recibo una tarjeta de Funes, que dice así:

Estimado amigo:

Si no tiene inconveniente, le ruego que pase esta noche por casa. Si tengo tiempo iré a verlo antes. Muy suyo

Luis María Funes.

Aquí ha comenzado mi sorpresa. No se invita a nadie, que yo sepa, a las siete de la mañana para una presunta conversación en la noche, sin un motivo serio. ¿Qué me puede querer Funes? Mi amistad con él es bastante vaga, y en cuanto a su casa, he estado allí una sola vez. Por cierto que tiene dos hermanas bastante monas.

Así, pues, he quedado intrigado. Esto en cuanto a Funes. Y he aquí que una hora después, en el momento en que salía de casa, llega el doctor Ayestarain, otro sujeto de quien he sido condiscípulo en el colegio nacional, y con quien tengo en suma la misma relación a lo lejos que con Funes.

Y el hombre me habla de a, b y c, para concluir:

—Veamos, Durán: Vd. comprende de sobra que no he venido a verlo a esta hora para hablarle de pavadas; ¿no es cierto?

—Me parece que sí—no pude menos que responderle.

—Es claro. Así, pues, me va a permitir una pregunta, una sola. Todo lo que tenga de indiscreta, se lo explicaré en seguida. ¿Me permite?

—Todo lo que quiera—le respondí francamente, aunque poniéndome al mismo tiempo en guardia.

Ayestarain me miró entonces sonriendo, como se sonríen los hombres entre ellos, y me hizo esta pregunta disparatada:

—¿Qué clase de inclinación siente Vd. hacia María Elvira Funes?

¡Ah, ah! ¡Por aquí andaba la cosa, entonces! ¡María Elvira Funes, hermana de Luis María Funes, todos en María! ¡Pero si apenas conocía a esa persona! Nada extraño, pues, que mirara al médico como quien mira a un loco.

—¿María Elvira Funes?—repetí.—Ningún grado ni ninguna inclinación. La conozco apenas. Y ahora...

—No, permítame—me interrumpió.—Le aseguro que es una cosa bastante seria... ¿Me podría dar palabra de compañero de que no hay nada entre Vds. dos?

—¡Pero está loco!—le dije al fin.—¡Nada, absolutamente nada! Apenas la conozco, vuelvo a repetirle, y no creo que ella se acuerde de haberme visto jamás. He hablado un minuto con ella, ponga dos, tres, en su propia casa, y nada más. No tengo, por lo tanto, le repito por décima vez, inclinación particular hacia ella.

—Es raro, profundamente raro...—murmuró el hombre, mirándome fijamente.

Comenzaba ya a serme pesado el galeno, por eminente que fuese—y lo era,—pisando un terreno con el que nada tenían que ver sus aspirinas.

—Creo que tengo ahora el derecho...

Pero me interrumpió de nuevo:

—Sí, tiene derecho de sobra... ¿Quiere esperar hasta esta noche? Con dos palabras podrá comprender que el asunto es de todo, menos de broma... La persona de quien hablamos está gravemente enferma, casi a la muerte... ¿Entiende algo?—concluyó mirándome bien a los ojos.

Yo hice lo mismo con él durante un rato.

—Ni una palabra—le contesté.

—Ni yo tampoco—apoyó encogiéndose de hombros.—Por eso le he dicho que el asunto es bien serio... Por fin esta noche sabremos algo. ¿Irá allá? Es indispensable.

—Iré—le dije, encogiéndome a mi vez de hombros.

Y he aquí por qué he pasado todo el día preguntándome como un idiota qué relación puede existir entre la enfermedad gravísima de una hermana de Funes, que apenas me conoce, y yo, que la conozco apenas.

Vengo de lo de Funes. Es la cosa más extraordinaria que haya visto en mi vida. Metempsícosis, espiritismos, telepatías y demás absurdos del mundo interior, no son nada en comparación de este mi propio absurdo en que me veo envuelto. Es un pequeño asunto para volverse loco. Véase:

Fuí a lo de Funes. Luis María me llevó al escritorio. Hablamos un rato, esforzándonos como dos zonzos, puesto que comprendiéndolo así evitábamos mirarnos, en charlar de bueyes perdidos. Por fin entró Ayestarain, y Luis María salió, dejándome sobre la mesa el paquete de cigarrillos, pues se me habían concluído. Mi ex condiscípulo me contó entonces lo que en resumen es esto:

Cuatro o cinco noches antes, al concluir un recibo en su propia casa, María Elvira se había sentido mal—cuestión de un baño demasiado frío esa tarde, según opinión de la madre. Lo cierto es que había pasado la noche fatigada, y con buen dolor de cabeza. A la mañana siguiente, mayor quebranto, fiebre; y a la noche, una meningitis, con todo su cortejo. El delirio, sobre todo, franco y prolongado a más no pedir. Concomitantemente, una ansiedad angustiosa, imposible de calmar. Las proyecciones sicológicas del delirio, por decirlo así, se erigieron y giraron desde la primera noche alrededor de un solo asunto, uno solo, pero que absorbe su vida entera. Es una obsesión—prosiguió Ayestarain,—una sencilla obsesión a 42°. Tiene constantemente fijos los ojos en la puerta, pero no llama a nadie. Su estado nervioso se resiente de esa muda ansiedad que la está matando, y desde ayer hemos pensado con mis colegas en calmar eso... No puede seguir así. ¿Y sabe Vd.—concluyó—a quién nombra cuando el sopor la aplasta?

—No sé...—le respondí, sintiendo que mi corazón cambiaba bruscamente de ritmo.

—A Vd.—me dijo, pidiéndome fuego.

Quedamos, bien se comprende, un rato mudos.

—¿No entiende todavía?—dijo al fin.

—Ni una palabra...—murmuré aturdido, tan aturdido, como puede estarlo un adolescente que a la salida del teatro ve a la primera gran actriz que desde la penumbra del coche mantiene abierta hacia él la portezuela... Pero yo tenía ya casi treinta años, y pregunté al médico qué explicación razonable se podía dar de eso.

—¿Explicación? Ninguna. Ni la más mínima. ¿Qué quiere Vd. que se sepa de eso? Ah, bueno... Si quiere una a toda costa, supóngase que en una tierra hay un millón, dos millones de semillas distintas, como en cualquier parte. Viene un terremoto, remueve como un demonio eso, tritura el resto, y brota una semilla, una cualquiera, de arriba o del fondo, lo mismo da. Una planta magnífica... ¿Le basta eso? No podría decirle una palabra más. ¿Por qué Vd., precisamente, que apenas la conoce, y a quien la enferma no conoce tampoco más, ha sido en su cerebro delirante la semilla privilegiada? ¿Qué quiere que se sepa de esto?

—Sin duda...—repuso a su mirada siempre interrogante, sintiéndome al mismo tiempo bastante enfriado al verme convertido en sujeto gratuito de divagación cerebral, primero, y en agente terapéutico, después.

En ese momento entró Luis María.

—Mamá lo llama—dijo al médico. Y volviéndose a mí, con una sonrisa forzada:

—¿Lo enteró Ayestarain de lo que pasa?... Sería cosa de volverse loco con otra persona...

Esto de otra persona merece una explicación. Los Funes, y en particular la familia de que comenzaba a formar tan ridícula parte, tienen un fuerte orgullo; por motivos de abolengo, supongo, y por su fortuna, que me parece lo más cierto. Siendo así, se daban por pasablemente satisfechos con que las fantasías amorosas del hermoso retoño se hubieran detenido en mí, Carlos Durán, ingeniero, en vez de mariposear sobre un sujeto cualquiera de insuficiente posición social. Así, pues, agradecí en mi fuero interno el distingo de que me hacía honor el joven patricio.

—Es extraordinario...—recomenzó Luis María, haciendo correr con disgusto los fósforos sobre la mesa. Y un momento después, con una nueva sonrisa forzada:

—¿No tendría inconveniente en acompañarnos un rato? ¿Ya sabe, no? Creo que vuelve Ayestarain.

En efecto, éste entraba.

—Empieza otra vez...—sacudió la cabeza, mirando únicamente a Luis María. Luis María se dirigió entonces a mí con la tercera sonrisa forzada de esa noche:

—¿Quiere que vayamos?

—Con mucho gusto—le dije. Y fuimos.

Entró el médico sin hacer ruido, entró Luis María, y por fin entré yo, todos con cierto intervalo. Lo que primero me chocó, aunque debía haberlo esperado, fué la penumbra del dormitorio. La madre y la hermana, de pie, me miraron fijamente, respondiendo con una corta inclinación de cabeza a la mía, pues creí no deber pasar de allí. Ambas me parecieron mucho más altas. Miré la cama, y vi, bajo la bolsa de hielo, dos ojos abiertos vueltos a mí. Miré al médico, titubeando, pero éste me hizo una imperceptible seña con los ojos, y me acerqué a la cama.

Yo tengo alguna idea, como todo hombre, de lo que son dos ojos que nos aman, cuando uno se va acercando mucho a ellos. Pero la luz de aquellos ojos, la felicidad en que se iban anegando mientras me acercaba, el mareado relampagueo de dicha, hasta el estrabismo, cuando me incliné sobre ellos, jamás en un amor normal a 37° los volveré a hallar.

Balbuceó algunas palabras, pero con tanta dificultad de sus labios resecos, que nada oí. Creo que me sonreí como un estúpido (¡qué iba a hacer, quiero que me digan!), y ella tendió entonces su brazo hacia mí. Su intención era tan inequívoca que le tomé la mano,

—Siéntese ahí—murmuró.

Luis María corrió el sillón hacia la cama y me senté.

Véase ahora si ha sido dado a persona alguna una situación más extraña y disparatada:

Yo, en primer término, puesto que era el héroe, teniendo en la mía una mano ardida en fiebre y en un amor totalmente equivocado. En el lado opuesto, de pie, el médico. A los pies de la cama, sentado, Luis María. Apoyadas en el respaldo, en el fondo, la madre y la hermana. Y todos sin hablar, mirándonos con el ceño fruncido.

¿Qué iba a hacer? ¿Qué iba a decir? Preciso es que piensen un momento en esto. La enferma, por su parte, arrancaba a veces sus ojos de los míos, y recorría con dura inquietud los rostros presentes uno tras otro, sin reconocerlos, para dejar caer otra vez su mirada sobre mí, confiada en profunda felicidad.

¿Qué tiempo estuvimos así? No sé; acaso media hora, acaso mucho más. Un momento intenté retirar la mano, pero la enferma la oprimió más entre la suya.

—Todavía no...—murmuró, tratando de hallar más cómoda postura a su cabeza. Todos acudieron, se estiraron las sábanas, se renovó el hielo, y otra vez los ojos se fijaron en inmóvil dicha. Pero de vez en cuando tornaban a apartarse inquietos y recorrían las caras desconocidas. Dos o tres veces miré exclusivamente al médico; pero éste bajó las pestañas, indicándome que esperara. Y tuvo razón, al fin, porque de pronto, bruscamente, como un derrumbe de sueño, la enferma cerró los ojos y se durmió.

Salimos todos, menos la hermana, que ocupó mi lugar en el sillón. No era fácil decir algo—yo al menos. La madre por fin se dirigió a mí con una triste y seca sonrisa:

—Qué cosa más horrible, ¿no? ¡Da pena!

¡Horrible, horrible! No era la enfermedad, sino la situación lo que les parecía horrible. Estaba visto que todas las galanterías iban a ser para mí en aquella casa. Primero el hermanito, luego la madre. Ayestarain, que nos había dejado un instante, salió muy satisfecho del estado de la enferma; descansaba con una placidez desconocida aún. La madre miró a otro lado, y yo miré al médico: podía irme, claro que sí, y me despedí.

He dormido mal, lleno de sueños que nada tienen que ver con mi habitual vida. Y la culpa de ello está en la familia Funes, con Luis María, madre, hermanas, médicos y parientes colaterales. Porque si se concreta bien la situación, ella da lo siguiente:

Hay una joven de diez y nueve años, muy bella sin duda alguna, que apenas me conoce y a quien le soy profunda y totalmente indiferente. Esto en cuanto a María Elvira. Hay, por otro lado, un sujeto joven también—ingeniero, si se quiere—que no recuerda haber pensado dos veces seguidas en la joven en cuestión. Todo esto es razonable, inteligible y normal.

Pero he aquí que la joven hermosa se enferma, de meningitis o cosa por el estilo, y en el delirio de la fiebre, única y exclusivamente en el delirio, se siente abrasada de amor. ¿Por un primo, un hermano de sus amigos, un joven mundano que ella conoce bien? No señor; por mí.

¿Es esto bastante idiota? Tomo, pues, una determinación, que haré conocer al primero de esa bendita casa que llegue a mi puerta.

Sí, es claro. Como lo esperaba, Ayestarain estuvo este mediodía a verme. No pude menos que preguntarle por la enferma, y su meningitis.

—¿Meningitis?—me dijo—¡Sabe Dios lo que es! Al principio parecía, y anoche también... Hoy ya no tenemos idea de lo que será.

—Pero, en fin—objeté,—siempre una enfermedad cerebral...

—Y medular, claro está... Con unas lesioncillas quién sabe dónde... ¿Vd. entiende algo de medicina?

—Muy vagamente...

—Bueno; hay una fiebre remitente, que no sabemos de dónde sale... Era un caso para marchar a todo escape a la muerte... Ahora hay remisiones—tac—tac—tac, justas como un reloj...

—Pero el delirio—insistí—¿existe siempre?

—¡Ya lo creo! Hay de todo allí... Y a propósito, esta noche lo esperamos.

Ahora me había llegado el turno de hacer medicina a mi modo. Le dije que mi propia sustancia había cumplido ya su papel curativo la noche anterior, y que no pensaba ir más.

Ayestarain me miró fijamente:

—¿Por qué? ¿Qué le pasa?

—Nada, sino que no creo sinceramente ser necesario allá... Dígame: ¿Vd. tiene idea de lo que es estar en una posición humillantemente ridícula; si o no?

—No se trata de eso...

—Sí, se trata de eso, de desempeñar un papel estúpido... ¡Curioso que no comprenda!

—Comprendo de sobra... Pero me parece algo así como...—no se ofenda—cuestión de amor propio.

—Muy lindo!—salté—¡Amor propio! ¡Y no se les ocurre otra cosa! ¡Les parece cuestión de amor propio ir a sentarse como un idiota para que me tomen la mano la noche entera ante toda la parentela con el ceño fruncido! Si a Vds. les parece una simple cuestión de amor propio, arréglense entre Vds. Yo tengo otras cosas que hacer.

Ayestarain comprendió al parecer la parte de verdad que había en lo anterior, porque no insistió, y hasta que se fué no volvimos a hablar de aquello.

Todo esto está bien. Lo que no lo está tanto es que hace diez minutos acabo de recibir una esquela del médico, así concebida:

Amigo Durán:

Con todo su bagaje de rencores, nos es indispensable esta noche. Supóngase una vez más que Vd. hace de cloral, brional, el hipnótico que menos le irrite los nervios, y véngase.

Dije un momento antes que lo malo era la precedente carta. Y tengo razón, porque desde esta mañana no espero sino esa carta...

Durante siete noches consecutivas—de once a una de la mañana, momento en que remitía la fiebre, y con ella el delirio—he permanecido al lado de María Elvira Funes, tan cerca como pueden estarlo dos amantes. Me ha tendido a veces su mano como la primera noche, y otras se ha preocupado de deletrear mi nombre, mirándome. Sé a ciencia cierta, pues, que me ama profundamente en ese estado, no ignorando tampoco que en sus momentos de lucidez no tiene la menor preocupación por mi existencia, presente o futura. Esto crea así un caso de sicología singular de que un novelista podría sacar algún partido. Por lo que a mí se refiere, sé decir que esta doble vida sentimental me ha tocado fuertemente el corazón. El caso es éste: María Elvira, si es que acaso no lo he dicho, tiene los ojos más admirables del mundo. Está bien que la primera noche yo no viera en su mirada sino el reflejo de mi propia ridiculez de remedio innocuo. La segunda noche sentí menos mi insuficiencia real. La tercera vez no me costó esfuerzo alguno sentirme el ente dichoso que simulaba ser, y desde entonces vivo y sueño ese amor con que la fiebre enlaza su cabeza a la mía.

¿Qué hacer? Bien sé que todo esto es transitorio, que de día ella no sabe quien soy, y que yo mismo acaso no la ame cuando la vea de pie. Pero los sueños de amor, aunque sean de dos horas y a 40°, se pagan en el día, y mucho me temo que si hay una persona en el mundo a la cual esté expuesto a amar a plena luz, ella no sea mi vano amor nocturno... Amo, pues, una sombra, y pienso con angustia en el día en que Ayestarain considere a su enferma fuera de peligro, y no precise más de mí.

Crueldad ésta que apreciarán en toda su cálida simpatía, los hombres que están enamorados—de una sombra o no.

Ayestarain acaba de salir. Me ha dicho que la enferma sigue mejor, y que mucho se equivoca, o me veré uno de estos días libre de la presencia de María Elvira.

—Sí, compañero—me dice. Libre de veladas ridículas, de amores cerebrales, y ceños fruncidos... ¿Se acuerda?

Mi cara no debe expresar suprema alegría, porque el taimado galeno se echa a reir y agrega:

—Le vamos a dar en cambio una compensación... Los Funes han vivido estos quince días con la cabeza en el aire, y no extrañe, pues, si han olvidado muchas cosas, sobre todo en lo que a Vd. se refiere... Por lo pronto, hoy cenamos allá. Sin su bienaventurada persona—dicho sea de paso—y el amor de marras, no sé en qué hubiera acabado aquello... ¿Qué dice Vd.?

—Digo—le he respondido—que casi estoy tentado de declinar el honor que me hacen los Funes, admitiéndome a su mesa...

Ayestarain se echó a reir.

—¡No embrome!... Le repito que no sabían dónde tenían la cabeza...

—Pero para opio, y morfina, y calmante de mademoiselle, sí, eh? Para eso no se olvidaban de mí!

Mi hombre se puso serio y me miró detenidamente.

—¿Sabe lo que pienso, compañero?

—Diga.

—Que usted es el individuo más feliz de la tierra.

—¿Yo, feliz?...

—O más suertudo. ¿Entiende ahora?

Y quedó mirándome. ¡Hum!—me dije a mí mismo:

O yo soy un idiota, que es lo más posible, o este galeno merece que lo abrace hasta romperle el termómetro dentro del bolsillo. El maligno tipo sabe más de lo que parece, y acaso, acaso... Pero vuelvo a lo de idiota, que es lo más seguro.

—¿Feliz?...—insistí sin embargo—¿Por el amor estrafalario que Vd. ha inventado con su meningitis?

Ayestarain tornó a mirarme fijamente, pero esta vez creí notar un vago, vaguísimo dejo de amargura.

—Y aunque no fuera más que eso, grandísimo zonzo...—ha murmurado, cogiéndome del brazo para salir.

En el camino—hemos ido al Águila, a tomar el vermut—me ha explicado bien claro tres cosas.

1°: que mi presencia, al lado de la enferma, era absolutamente necesaria, dado el estado de profunda excitación—depresión—todo en uno—de su delirio.—2°: que los Funes lo habían comprendido así, ni más ni menos, a despecho de lo raro, subrepticio e inconveniente que pudiera parecer la aventura, constándoles, está claro, lo artificial de todo aquel amor.—3°: que los Funes han confiado sencillamente en mi educación, para que me dé cuenta—sumamente clara—del sentido terapéutico que ha tenido mi presencia ante la enferma, y la de la enferma ante mí.

—Sobre todo lo último, ¿eh?—he agregado a guisa de comentario.—El objeto de toda esta charla es éste: que no vaya yo jamás a creer que María Elvira siente la menor inclinación real hacia mí. ¿Es eso?

—¡Claro!—se ha encogido de hombros el médico.—Póngase Vd. en su lugar...

Y tiene razón el bendito hombre. Porque a la sola probabilidad de que ella...

Anoche cené en lo de Funes. No era precisamente una comida alegre, si bien Luis María, por lo menos, estuvo muy cordial conmigo. Querría decir lo mismo de la madre, pero por más esfuerzos que hacía para hacerme grata la mesa, evidentemente no ve en mí sino a un intruso a quien en ciertas horas su hija prefiere un millón de veces. Está celosa, y no debemos condenarla. Por lo demás, se alternaban con su hija para ir a ver a la enferma. Esta había tenido un buen día, tan bueno que por primera vez después de quince días no hubo esa noche subida seria de fiebre, y aunque me quedé hasta la una por pedido de Ayestarain, tuve que volverme a casa sin haberla visto un instante. ¿Se comprende esto? ¡No verla en todo el día! ¡Ah! Si por bendición de Dios, la fiebre, fiebre de 40, 80, 120°, cualquier fiebre, cayera esta noche sobre su cabeza...

Y aquí está: esta sola línea del bendito Ayestarain:

Delirio de nuevo. Venga en seguida.

Todo lo antedicho es suficiente para enloquecer bien que mal a un hombre discreto. Véase esto ahora:

Cuando entré anoche, María Elvira me tendió su brazo como la primera vez. Acostó su cara sobre la mejilla izquierda, y cómoda así, fijó los ojos en mí. No sé qué me decían sus ojos; posiblemente me daban toda su vida y toda su alma en una entrega infinitamente dichosa. Sus labios me dijeron algo, y tuve que inclinarme para oir:

—Soy feliz—se sonrió.

Pasado un momento sus ojos me llamaron de nuevo, y me incliné otra vez.

—Y después...—murmuró apenas, cerrando los ojos con lentitud. Creo que tuvo una súbita fuga de ideas. Pero la luz, la insensata luz que extravía la mirada en los relámpagos de felicidad, inundó de nuevo sus ojos. Y esta vez oí bien claro, sentí claramente sobre mi rostro esta pregunta:

—Y cuando sane y no tenga más delirio...¿me querrás todavía?

¡Locura que se ha sentado a horcajadas sobre mi corazón! ¡Después! ¡Cuando no tenga más delirio! ¿Pero estábamos todos locos en la casa, o había allí, proyectado fuera de mí mismo, un eco a mi incesante angustia del después? ¿Cómo es posible que ella dijera eso? ¿Había meningitis o no? ¿Había delirio o no? Luego mi María Elvira...

No sé qué contesté; presumo que cualquier cosa a escandalizar a la parentela completa si me hubieran oído. Pero apenas había murmurado yo; apenas había murmurado ella con una sonrisa... y se durmió.

De vuelta a casa, mi cabeza era un vértigo vivo, con locos impulsos de saltar al aire y lanzar alaridos de felicidad. ¿Quién, de entre nosotros, puede jurar que no hubiera sentido lo mismo? Porque las cosas, para ser claras, deben ser planteadas así: La enferma con delirio, que por una aberración sicológica cualquiera, ama, únicamente en su delirio, a X. Esto por un lado. Por el otro, el mismo X, que desgraciadamente para él, no se siente con fuerzas para concretarse exclusivamente a su papel medicamentoso. Y he aquí que la enferma, con su meningitis y su inconsciencia—su incontestable inconsciencia—murmura a nuestro amigo:

Y cuando no tenga más delirio... me querrás todavía?

Esto es lo que yo llamo un pequeño caso de locura, claro y rotundo. Anoche, cuando llegaba a casa, creí un momento haber hallado la solución, que sería ésta: María Elvira, en su fiebre, soñaba que estaba despierta. ¿A quién no ha sido dado soñar que está soñando? Ninguna explicación más sencilla, claro está.

Pero cuando por pantalla de ese amor mentido hay dos ojos inmensos, que empapándonos de dicha se anegan ellos mismos en un amor que no se puede mentir: cuando se ha visto a esos ojos recorrer con dura extrañeza los rostros familiares, para caer en extática felicidad ante uno mismo, pese al delirio y cien mil delirios como ese, uno tiene el derecho de soñar toda la noche con aquel amor—o seamos más explícitos: con María Elvira Funes.

¡Sueño, sueño y sueño! Han pasado dos meses, y creo a veces soñar aún. ¿Fuí yo o no, por Dios bendito, aquél a quien se le tendió la mano, y el brazo desnudo hasta el codo, cuando la fiebre tornaba hostiles aún los rostros bien amados de la casa? ¿Fuí yo o no el que apaciguó en sus ojos, durante minutos inmensos de eternidad, la mirada mareada de amor de mi María Elvira?

Si, fuí yo. Pero eso está acabado, concluído, finalizado, muerto, inmaterial, como si nunca hubiera sido. Y sin embargo...

Volví a verla a los veinte días después. Ya estaba sana, y cené con ellos. Hubo al principio una evidente alusión a los desvaríos sentimentales de la enferma, todo con gran tacto de la casa, en lo que cooperé cuanto me fué posible, pues en esos veinte días transcurridos no había sido mi preocupación menor, pensar en la discreción de que debía yo hacer gala en esa primera entrevista.

Todo fué a pedir de boca, no obstante.

—Y Vd.—me dijo la madre sonriendo—¿ha descansado del todo de las fatigas que le hemos dado?

—Oh, era muy poca cosa!... Y aún—concluí riendo también—estaría dispuesto a soportarlas de nuevo...

María Elvira se sonrió a su vez.

—Vd. sí; pero yo, no, le aseguro!

La madre la miró con tristeza:

—¡Pobre, mi hija! Cuando pienso en los disparates que se te han ocurrido... En fin—se volvió a mí con agrado.—Vd. es ahora—podríamos decir—de la casa, y le aseguro que Luis María lo estima muchísimo.

El aludido me puso la mano en el hombro y me ofreció cigarrillos.

—Fume, fume, y no haga caso.

—¡Pero Luis María!—le reprochó la madre, semi-seria—cualquiera creería al oirte que le estamos diciendo mentiras a Durán!

—No, mamá; lo que dices está perfectamente bien dicho; pero Durán me entiende.

Lo que yo entendía era que Luis María quería cortar con amabilidades más o menos sosas; pero no se lo agradecí en lo más mínimo.

Entretanto, cuantas veces podía, sin llamar la atención, fijaba los ojos en María Elvira. ¡Al fin! Ya la tenía ante mí, sana, bien sana. Había esperado y temido con ansia ese instante. Había amado una sombra, o más bien dicho, dos ojos y treinta centímetros de brazo, pues el resto era una larga mancha blanca. Y de aquella penumbra, como de un capullo taciturno, se había levantado aquella espléndida figura fresca, indiferente y alegre, que no me conocía. Me miraba como se mira a un amigo de la casa, en el que es preciso detener un segundo los ojos, cuando se cuenta algo o se comenta una frase risueña. Pero nada más. Ni el más leve rastro de lo pasado, ni siquiera afectación de no mirarme, con lo que había yo contado como último triunfo de mi juego. Era un sujeto—no digamos sujeto, sino ser—absolutamente desconocido para ella. Y piénsese ahora en la gracia que me haría recordar, mientras la miraba, que una noche, esos mismos ojos ahora frívolos me habían dicho, a ocho dedos de los míos:

—¿Y cuando esté sana... me querrás todavía?

¡A qué buscar luces, fuegos fatuos de una felicidad muerta, sellada a fuego en el cofrecillo hormigueante de una fiebre cerebral! Olvidarla... Siendo lo que hubiera deseado, era precisamente lo que no podía hacer.

Más tarde, en el hall, hallé modo de aislarme con Luis María, mas colocando a éste entre su hermana y yo; podía así mirarla impunemente, so pretexto de que mi vista iba naturalmente más allá de mi interlocutor. Y es extraordinario cómo su cuerpo, desde el más invisible cabello de su cabeza al tacón de sus zapatos, era un vivo deseo, y cómo al cruzar el hall para ir adentro, cada golpe de su falda contra el charol iba arrastrando mi alma como un papel.

Volvió, se rió, cruzó rozando a mi lado, sonriéndome forzosamente, pues estaba a su paso, mientras yo, como un idiota, continuaba soñando con una súbita detención a mi lado, y no una, sino dos manos, puestas sobre mis sienes:

—Y bien: ahora que me has visto de pie: ¿me quieres todavía?

¡Bah! Muerto, bien muerto, me despedí, y oprimí un instante aquella mano fría, amable y rápida.

Hay, sin embargo, una cosa absolutamente cierta, y es ésta: María Elvira puede no recordar lo que sintió en sus días de fiebre, admito esto. Pero está perfectamente enterada de lo que pasó, por los cuentos posteriores. Luego, es imposible que yo esté para ella desprovisto del menor interés. De encantos—¡Dios me perdone!—todo lo que ella quiera. Pero de interés, el hombre con quien se ha soñado veinte noches seguidas, eso no. Por lo tanto, su perfecta indiferencia a mi respecto, no es racional. ¿Qué ventajas, qué remota probabilidad de dicha puede reportarme constatar esto? Ninguna, que yo vea. María Elvira se precave así contra mis posibles pretensiones por aquello; he aquí todo.

En lo que no tiene razón. Que me guste desesperadamente, muy bien. Pero que vaya yo a exigir el pago de un pagaré de amor firmado sobre una carpeta de meningitis, ¡diablo! eso no.

Nueve de la mañana.—No es hora sobremanera decente de acostarse, pero así es. Del baile de lo de Rodríguez Peña, a Palermo. Luego al bar. Todo perfectamente solo. Y ahora a la cama.

Pero no sin disponerme a concluir el paquete de cigarrillos, antes de que el sueño venga. Y aquí está la causa: bailé anoche con María Elvira. Y después de bailar, hablamos así:

—Estos puntitos de la pupila—me dijo, frente uno de otro en la mesita,—no se me han ido aún. No sé qué será... Antes de mi enfermedad no los tenía.

Precisamente nuestra vecina de mesa acababa de hacerle notar ese detalle. Con lo que sus ojos no quedaban sino más luminosos.

Apenas comencé a responderle, me di cuenta de la caída; pero ya era tarde.

—Sí,—le dije, observando sus ojos;—me acuerdo de que antes no los tenía...

Y miré a otro lado. Pero María Elvira se echó a reir:

—Es cierto; Vd. debe saberlo más que nadie.

¡Ah! ¡qué sensación de inmensa losa derrumbada por fin de sobre mi pecho! Era posible hablar de eso, por fin!

—Eso creo—repuse.—Más que nadie, no sé... Pero si; en el momento a que se refiere, más que nadie, con seguridad.

Me detuve de nuevo; mi voz comenzaba a bajar demasiado de tono.

¡Ah, sí!—se sonrió María Elvira. Apartó los ojos, seria ya, alzándolos a las parejas que pasaban a nuestro lado.

Corrió un momento, para ella de perfecto olvido de lo que hablábamos, supongo, y de sombría angustia para mí. Pero sin bajar los ojos, como si le interesaran siempre los rostros que cruzaban en sucesión de film, agregó de costado:

—Cuando era mi amor, al parecer.

—Perfectamente bien dicho—le dije—su amor al parecer.

Ella me miró entonces, devolviéndome la sonrisa.

—No...

Y se calló.

—¿No... qué? Concluya.

—¿Para qué? Es una zoncera.

—No importa; concluya.

Ella se echó a reir:

—¿Para qué? En fin...¿no supondrá que no era al parecer?

—Es un insulto gratuito—le respondí.—Yo fuí el primero en constatar la exactitud de la cosa, cuando yo era su amor... al parecer.

—¡Y dale!...—murmuró.—Pero a mi vez el demonio de la locura me arrastró tras aquel ¡y dale! burlón, a una pregunta que nunca debiera haber hecho.

—Oigame, María Elvira—me incliné:—¿Vd. no recuerda nada, no es cierto, nada de aquella ridícula historia?

Me miró muy seria, con altivez, si se quiere, pero al mismo tiempo con atención, como cuando nos disponemos a oir cosas que a pesar de todo no nos disgustan.

—¿Qué historia?—dijo.

—La otra, cuando yo vivía a su lado...—le hice notar con suficiente claridad.

—Nada... absolutamente nada.

—Veamos; míreme un instante...

—No, ni aunque lo mire...—me lanzó en una carcajada.

—No, no es eso... Usted me ha mirado demasiado antes para que yo no sepa... Quería decirle esto: ¿No se acuerda Vd. de haberme dicho algo... dos o tres palabras nada más... la última noche que tuvo fiebre?

María Elvira contrajo las cejas un largo instante, y las levantó luego, más altas que lo natural. Me miró atentamente, sacudiendo la cabeza:

—No, no recuerdo...

—¡Ah!—me callé.

Pasó un rato. Vi de reojo que me miraba aún.

—¿Qué—murmuró.

—¿Qué... qué?—repetí.

—¿Qué le dije?

—Tampoco me acuerdo ya...

—Sí, se acuerda... ¿Qué le dije?

—No sé, le aseguro...

—Sí, sabe... ¿Qué le dije?

—¡Veamos!—me eché de nuevo sobre la mesa.—Si Vd. no recuerda absolutamente nada, puesto que todo era una alucinación de fiebre, ¿qué puede importarle lo que me haya o no dicho en su delirio?

El golpe era serio. Pero María Elvira no pensó en contestarlo, contentándose con mirarme un instante más y apartar la vista con una corta sacudida de hombros.

—Vamos—me dijo bruscamente.—Quiero bailar este vals.

—Es justo—me levanté.—El sueño de vals que bailábamos no tiene nada de divertido.

No me respondió. Mientras avanzábamos al salón, parecía buscar con los ojos a alguno de sus habituales compañeros de vals.

—¿Qué sueño de vals desagradable para Vd.?—me dijo de pronto, sin dejar de recorrer el salón con la vista.

—Un vals de delirio... no tiene nada que ver con esto—me encogí a mi vez de hombros.

Creí que no hablaríamos más esa noche. Pero aunque María Elvira no dijo una palabra, tampoco pareció hallar al compañero ideal que buscaba. De modo que deteniéndose, me dijo con una sonrisa forzada—la ineludible forzada sonrisa que campeó sobre toda aquella historia:

—Si quiere, entonces, baile este vals con su amor...

—... al parecer. No agrego una palabra más—repuse, pasando la mano por su cintura.

Un mes más transcurrido. ¡Pensar que la madre, Angélica y Luis María están para mí ahora llenos de poético misterio! La madre es, desde luego, la persona a quien María Elvira tutea y besa más íntimamente. Su hermana la ha visto desvestirse. Luis María, por su parte, se permite pasarle la mano por la barbilla cuando entra y ella está sentada de espaldas. Tres personas bien felices, como se ve, e incapaces de apreciar la dicha en que se ven envueltos.

En cuanto a mí, me paso la vida llevando cigarros a la boca como quien quema margaritas: ¿me quiere? ¿no me quiere?

Después del baile en lo de Peña, he estado con ella muchas veces—en su casa, desde luego, todos los miércoles.

Conserva su mismo círculo de amigos, sostiene a todos con su risa, y flirtea admirablemente cuantas veces se lo proponen. Pero siempre halla modo de no perderme de vista. Esto cuando está con los otros. Pero cuando está conmigo, entonces no aparta los ojos de ellos.

¿Es esto razonable? No, no lo es. Y por eso tengo desde hace un mes una buena laringitis, a fuerza de ahumarme la garganta.

Anoche, sin embargo, he tenido un momento de tregua. Era miércoles. Ayestarain conversaba conmigo, y una breve mirada de María Elvira, lanzada hacia nosotros por sobre los hombros del cuádruple flirt que la rodeaba, puso su espléndida figura en nuestra conversación. Hablamos de ella, y fugazmente, de la vieja historia. Un rato después se detenía ante nosotros.

—¿De qué hablan?

—De muchas cosas; de Vd. en primer término—respondió el médico.

—Ah, ya me parecía...—Y recogiendo hacia ella un silloncito romano, se sentó cruzada de piernas, el busto tendido adelante, con la cara sostenida en la mano.

—Sigan; ya escucho.

—Contaba a Durán—dijo Ayestarain,—que casos como el que le ha pasado a Vd. en su enfermedad, son raros, pero hay algunos. Un autor inglés, no recuerdo cual, cita uno. Solamente que es más feliz que el suyo.

—¿Más feliz? ¿Y por qué?

—Porque en aquél no hay fiebre, y ambos se aman en sueños. En cambio, en este caso, Vd. era únicamente quien amaba...

¿Dije ya que la actitud de Ayestarain me había parecido siempre un tanto tortuosa respecto a mí? Si no lo dije, tuve en aquel momento un fulminante deseo de hacérselo sentir, no solamente con la mirada. Algo, no obstante, de ese anhelo debió percibir en mis ojos, porque se levantó riendo:

—Los dejo para que hagan las paces.

—¡Maldito bicho!—murmuré, ya tranquilo cuando se alejó.

—¿Por qué? ¿Qué le ha hecho?

—Dígame, María Elvira—exclamé—¿le ha hecho el amor a Vd. alguna vez?

—¿Quién, Ayestarain?

—Sí, él.

Me miró titubeando al principio. Luego, plenamente en los ojos, seria:

—Sí—me contestó.

—¡Ah, ya me lo esperaba!... Por lo menos ese tiene suerte...—murmuré, ya amargado del todo.

—¿Por qué?—me preguntó.

Sin responderle, me encogí violentamente de hombros y miré a otro lado. Ella siguió mi vista. Pasó un momento.

—¿Por qué?—insistió, con esa obstinación pesada y distraída de las mujeres, cuando comienzan a hallarse perfectamente a gusto con un hombre. Estaba ahora, y estuvo durante los breves momentos que siguieron, de pie, con la rodilla sobre el silloncito. Mordía un papel—jamás supe de dónde pudo salir—y me miraba, subiendo y bajando imperceptiblemente las cejas.

—¿Por qué?—repuse al fin.—Porque él ha tenido por lo menos la suerte de no servir de muñeco ridículo al lado de una cama, y puede hablar seriamente, sin ver subir y bajar las cejas como si no se entendiera lo que digo...¿comprende ahora?

María Elvira me miró unos instantes pensativa, y luego movió negativamente la cabeza, con su papel en los labios.

—¿Es cierto o no?—insistí, pero ya con el corazón a loco escape.

Ella tornó a sacudir la cabeza:

—No, no es cierto...

—¡María Elvira!—llamó Angélica de lejos.

Todos saben que la voz de los hermanos suele ser de lo más inoportuna. Pero jamás una voz fraternal ha caído en un diluvio de hielo y pez fría tan fuera de propósito como aquella vez.

María Elvira tiró el papel y bajó la rodilla.

—Me voy—me dijo riendo, con la risa que ya le conocía cuando afrontaba un flirt.

—¡Un solo momento!—le dije.

—¡Ni uno más!—me respondió alejándose ya y negando con la mano.

¿Qué me quedaba por hacer? Nada, a no ser tragar el papelito húmedo, hundir la boca en el hueco que había dejado su rodilla, y estrellar el sillón contra la pared. Y estrellarme en seguida yo mismo contra un espejo, por imbécil. La inmensa rabia de mí mismo me hacía sufrir, sobre todo. ¡Intuiciones viriles! ¡Sicologías de hombre corrido! Y la primer coqueta cuya rodilla está marcada allí, se burla de todo eso con una frescura sin par!

No puedo más. La quiero como un loco, y no sé, lo que es más amargo aún, si ella me quiere realmente o no. Además, sueño, sueño demasiado, y cosas por el estilo: Ibamos del brazo por un salón, ella toda de blanco, y yo como un bulto negro a su lado. No había más que personas de edad en el salón, y todas sentadas, mirándonos pasar. Era, sin embargo, un salón de baile. Y decían de nosotros: La meningitis y Su Sombra. Me desperté, y volví a soñar: el tal salón de baile estaba frecuentado por los muertos diarios de una epidemia. El traje blanco de María Elvira era un sudario, y yo era la misma sombra de antes, pero tenía ahora por cabeza un termómetro. Eramos siempre La meningitis y Su Sombra.

¿Qué puedo hacer con sueños de esta naturaleza? No puedo más. Me voy a Europa, a Norte América, a cualquier parte, donde pueda olvidarla.

¿A qué quedarme? ¿A recomenzar la historia de siempre, quemándome solo, como un payaso, o a desencontrarnos cada vez que nos sentimos juntos? ¡Ah, no! Concluyamos con esto. No sé el bien que le podrá hacer a mis planos esta ausencia sentimental (¡y sí, sentimental!, aunque no quiera); pero quedarme sería ridículo, y estúpido, y no hay para qué divertir más a las María Elvira.

Podría escribir aquí cosas pasablemente distintas de las que acabo de anotar, pero prefiero contar simplemente lo que pasó el último día que vi a María Elvira.

Por bravata, o desafío a mí mismo, o quién sabe por qué mortuoria esperanza de suicida, fuí la tarde anterior de mi salida a despedirme de los Funes. Ya hacía diez días que tenía mis pasajes en el bolsillo, por donde se verá cuánto desconfiaba de mí mismo.

María Elvira estaba indispuesta—asunto de garganta o jaqueca—pero visible. Pasé un momento a la antesala a saludarla. La hallé hojeando músicas, desganada. Al verme se sorprendió un poco, aunque tuvo tiempo de echar una rápida ojeada al espejo. Tenía el rostro abatido, los labios pálidos, y los ojos oscuros de ojeras. Pero era ella siempre, más hermosa aún para mí, porque la perdía.

Le dije sencillamente que me iba, y que le deseaba mucha felicidad.

Al principio no me comprendió.

—¿Se va? ¿Y adónde?

—A Norte América... Acabo de decírselo.

—¡Ah!—murmuró, marcando bien claramente la contracción de los labios. Pero en seguida me miró, inquieta.

—¿Está enfermo?

—¡Pst!... no precisamente... No estoy bien.

—¡Ah!—murmuró de nuevo. Y miró hacia afuera a través de los vidrios, abriendo bien los ojos, como cuando uno pierde el pensamiento.

Por lo demás, llovía en la calle, y la antesala no estaba clara.

Se volvió a mí.

—¿Por qué se va?—me preguntó.

—¡Hum!—me sonreí—Sería muy largo, infinitamente largo de contar... En fin, me voy.

María Elvira fijó aún los ojos en mí, y su expresión, preocupada y atenta, se tornó sombría.

Concluyamos, me dije. Y adelánteme:

—Bueno, María Elvira...

Me tendió lentamente la mano, una mano fría y húmeda, de jaqueca.

—Antes de irse—me dijo—¿no me quiere decir por qué se va?

Su voz había bajado un tono. El corazón me latió locamente, pero como en un relámpago, la vi ante mí, como aquella noche, alejándose riendo y negando con la mano: "no, ya estoy satisfecha"... ¡Ah, no, yo también! ¡Con aquello tenía bastante!

—Me voy—le dije bien claro—porque estoy hasta aquí, de dolor, ridiculez y vergüenza de mí mismo! ¿Está contenta ahora?

Tenía aún la mano en la mía. La retiró, se volvió lentamente, quitó la música del atril para colocarla sobre el piano, todo con pausa y mesura, y me miró de nuevo con esforzada y dolorosa sonrisa:

—¿Y si yo... le pidiera que no se fuera?...

—¡Pero por Dios bendito!—exclamé—¡No se da cuenta de que me está matando con estas cosas! ¡Estoy harto de sufrir y echarme en cara mi infelicidad! ¿Qué ganamos, qué gana Vd. con estas cosas? ¡No, basta ya! ¿Sabe Vd.—agregué adelantándome—lo que Vd. me dijo aquella última noche de su enfermedad? ¿Quiere que se lo diga? ¿Quiere?

Quedó inmóvil, toda ojos.

—Si, dígame...

—¡Bueno! Vd. me dijo, y maldita sea la noche en que lo oí, Vd. me dijo bien claro esto: y—cuan—do—no tenga—más—de—li—rio, me que—rrás toda—ví—a? Vd. tenía delirio aún, ya lo sé... ¿Pero qué quiere que haga yo ahora? ¿Quedarme aquí, a su lado, desangrándome vivo con su modo de ser, porque la quiero como un idiota!... Esto es bien claro también, eh? ¡Ah! le aseguro que no es vida la que llevo! ¡No, no es vida!

Había apoyado la frente en los vidrios, deshecho, sintiendo que después de lo que había dicho, mi amor, mi alma, mi vida, se derrumbaban para siempre jamás.

Pero era menester concluir y me volví: ella estaba a mi lado, y en sus ojos—como en un relámpago, de felicidad esta vez—vi en sus ojos resplandecer, marearse, sollozar, la luz de húmeda dicha que creía muerta ya.

—¡María Elvira!—exclamé, grité, creo.—¡Mi amor querido! ¡Mi alma adorada!

Y ella, en silenciosas lágrimas de tormento concluído, vencida, entregada, dichosa, había hallado por fin sobre mi pecho, postura cómoda a su cabeza.

Y nada más. ¿Habrá cosa más sencilla que todo esto? Yo he sufrido, es bien posible, llorado, aullado de dolor, y debo creerlo porque así lo he escrito. ¡Pero qué endiabladamente lejos está todo eso! Y tanto más lejos porque—y aquí está lo más gracioso de esta nuestra historia—ella está aquí, a mi lado, leyendo con la cabeza sobre la lapicera, lo que escribo. Ha protestado, bien se ve, ante no pocas observaciones mías; pero en honor del arte literario en que nos hemos engolfado con tanta frescura, se resigna como buena esposa. Por lo demás, ella cree conmigo que la impresión general de la narración, reconstruída por etapas, es un reflejo bastante acertado de lo que pasó, sentimos y sufrimos. Lo cual, para obra de un ingeniero, no está del todo mal.

En este momento María Elvira me interrumpe para decirme que la última línea escrita no es verdad: Mi narración no sólo no está del todo mal, sino que está bien, muy bien. Y como argumento irrefutable, me echa los brazos al cuello y me mira, no sé si a mucho más de cinco centímetros.

—¿Es verdad?—murmura—o arrulla, mejor dicho.

—¿Se puede poner arrulla?—le pregunto.

—¡Sí, y esto, y esto! Y me da un beso.

¿Qué más puedo añadir?

FIN$body4$,
  false
)
on conflict (id) do nothing;
