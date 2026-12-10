-- =============================================================================
-- Migration: 0040_discover_original_ventanilla_3
-- Description: Adds "Ventanilla 3", a new LexaLens Original short story in
--   Spanish (intermediate): Gil, a tax-office clerk, narrates his day and finds
--   a tax return with his own name, dated next year, in his own handwriting.
--
-- Why: written for LexaLens, so it's free to show anyone, and it gives
-- intermediate readers an Original with idioms for the app to explain.
-- Cover is a flat SVG in public/covers/ like the other Originals. Fixed id +
-- "on conflict do nothing" make re-running this a no-op.
-- =============================================================================

insert into public.discover_items (
  id, title, author, type, difficulty, word_count, language, cover_image, tags, preview, estimated_time, body_text, is_private
) values
(
  'b0000001-0000-4000-8000-000000000010',
  'Ventanilla 3',
  'LexaLens Originals',
  'book',
  'intermediate',
  775,
  'Spanish',
  '/covers/ventanilla-3.svg',
  array['Short Story', 'Work', 'Mystery']::text[],
  $prev$$Me llamo Gil y trabajo en Hacienda. Ya lo sé. Nadie quiere ser amigo de alguien que trabaja en Hacienda. En las fiestas, cuando alguien me pregunta a qué me dedico, digo que soy "consultor", y la gente asiente como si eso significara algo. No significa nada. Por eso funciona.

Mi ventanilla es la número 3. No es la mejor ni la peor. La mejor es la 1, porque está al lado de la ventana y por la tarde le da el sol. La peor es la 5, porque está al lado del baño, y la puerta del baño hace un ruido de pato triste cada vez que alguien la abre. La 3 está en el medio. Yo siempre estoy en el medio. Es mi especialidad.

Llego a las ocho y cuarto. Siempre a las ocho y cuarto, aunque el metro llegue antes. Si llego pronto, me quedo en el andén leyendo hasta que es la hora exacta. No sé por qué lo hago.$prev$$,
  '5 min',
  $body$$Me llamo Gil y trabajo en Hacienda. Ya lo sé. Nadie quiere ser amigo de alguien que trabaja en Hacienda. En las fiestas, cuando alguien me pregunta a qué me dedico, digo que soy "consultor", y la gente asiente como si eso significara algo. No significa nada. Por eso funciona.

Mi ventanilla es la número 3. No es la mejor ni la peor. La mejor es la 1, porque está al lado de la ventana y por la tarde le da el sol. La peor es la 5, porque está al lado del baño, y la puerta del baño hace un ruido de pato triste cada vez que alguien la abre. La 3 está en el medio. Yo siempre estoy en el medio. Es mi especialidad.

Llego a las ocho y cuarto. Siempre a las ocho y cuarto, aunque el metro llegue antes. Si llego pronto, me quedo en el andén leyendo hasta que es la hora exacta. No sé por qué lo hago. Supongo que me gusta que algo en mi vida salga como yo quiero, aunque sea algo tan tonto como un número en un reloj.

Mi jefa se llama Encarna. Encarna dice "a ver" antes de cada frase. "A ver, Gil, los formularios." "A ver, Gil, el café." Una vez dijo "a ver" y luego no dijo nada más; se quedó mirando la impresora. Yo creo que "a ver" es como un motor viejo que necesita calentarse. Le tengo cariño, a Encarna. Pero no se lo digo, porque entonces diría "a ver, Gil" y me daría más trabajo.

Por la mañana viene la gente de siempre. Hay un señor que viene todos los martes con una carpeta azul y nunca la abre. Solo quiere saber si "todo está en orden". Yo le digo que sí. No tengo ni idea, pero le digo que sí, y él se va tan contento. Creo que es el mejor servicio que doy en toda la semana.

Lo que la gente no entiende de Hacienda es que nadie viene aquí contento. Todos traen la cara de alguien que va al dentista. Y yo lo entiendo, de verdad. Pero a veces me dan ganas de decirles: "Oiga, yo tampoco quiero estar aquí. Estamos en el mismo barco. Solo que yo tengo una silla que gira."

A las once y media me tomo el café. El café de la máquina sabe a cartón mojado, pero me lo tomo igual, porque es lo único del día que puedo elegir: con azúcar o sin azúcar. Hoy, sin azúcar. Me sentía valiente.

Y luego pasó lo del papel.

Bueno, no era nada especial. Era una declaración de la renta, como las otras mil que veo cada semana. Estaba en la pila de "revisar", entre la de una peluquería y la de un señor que había declarado un caballo como gasto de oficina. (No me lo invento. Además, le dimos la razón. Era un caballo muy trabajador.)

La abrí sin pensar. Nombre: Gil. Apellidos: los míos. Dirección: la mía. Hasta el piso, el cuarto B, que tiene una B de metal que se cae cada vez que cierras la puerta.

Al principio pensé que era una broma de Encarna. Pero Encarna no hace bromas. Encarna hace "a ver".

Luego pensé que era un error del sistema. Eso pasa. El sistema es como un abuelo: a veces confunde a los nietos.

Pero había dos cosas raras. La primera, la fecha. La declaración era del año que viene. La segunda era más pequeña, y por eso me molestó más. Abajo, en la casilla de "observaciones", donde nadie escribe nunca nada, alguien había escrito: "Todo está en orden."

Era mi letra. No una letra parecida a la mía. Mi letra. Con la "d" que parece una "a" con prisa, que es como escribo yo desde los nueve años.

Me quedé mirando el papel un buen rato. La puerta del baño hizo su ruido de pato triste.

Lo normal habría sido llevárselo a Encarna. Lo normal habría sido reírme. En cambio, lo doblé en cuatro y me lo guardé en el bolsillo de la chaqueta, al lado del billete de metro.

No sé por qué lo hice. Yo nunca hago cosas así. Yo soy el de la ventanilla 3. El del medio.

En el metro de vuelta lo saqué otra vez. "Seguro que mucha gente tiene mi letra", pensé. Es una letra muy normal. Una letra del medio.

Esa noche, al cerrar la puerta de casa, la B del cuarto B se cayó otra vez. La recogí, la puse en su sitio y me fui a dormir.

Pero puse la alarma diez minutos antes. Por si acaso.$body$$,
  false
)
on conflict (id) do nothing;
