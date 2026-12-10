---
name: identidad-peter-video
description: >
  Arma el video final de 1 minuto y medio de "Los pequeños mundos de Peter
  Rabbit": el recorrido de Peter por las nueve escenas de la historia, en
  una versión despojada y de bajo estímulo — planos cercanos, pocos
  personajes, ritmo lento — que mantiene la identidad gráfica del libro
  (tinta y acuarela, paleta desaturada), partiendo de recortes de las
  ilustraciones del libro. Usar cuando haga falta el prompt de imagen
  clave, el prompt de movimiento o la narración de un plano del video de
  Peter, o para planificar el video completo.
---

# Peter Rabbit — video final (versión despojada)

Es la skill `identidad-peter` (el libro) adaptada al video. La identidad
gráfica es la misma; cambia cuánto hay en el cuadro y cómo se mira. Cada
imagen clave parte de un recorte de una ilustración del libro, que se
redibuja más despojada y después se anima.

## Qué se mantiene y qué cambia

| | Libro (`identidad-peter`) | Video (esta skill) |
| --- | --- | --- |
| Densidad | decenas de personajes, micro-escenas por todos lados | Peter + 2 personajes como máximo; el mundo se sugiere con un elemento y manchas suaves |
| Aire en el cuadro | casi nada vacío | al menos un tercio del cuadro en calma (papel marfil, aguadas, suelo simple) |
| Cámara | panorámica elevada, lejos | plano medio-cercano, a la altura de los animales, 16:9 |
| Peter | escondido, hay que buscarlo | protagonista de la historia; aparece cuando el plano lo pide, no hace falta que esté en todos, y nunca se esconde |
| Ritmo | página fija para explorar | un solo movimiento de cámara, muy lento, por plano |
| Punto de partida | texto a imagen, de cero | un recorte de la ilustración del libro, redibujado más despojado |
| Entre escenas | páginas separadas | todo continuo: sin fundidos, un clip entra en el siguiente |
| **Se mantiene** | el universo, el estilo de ilustración, la paleta, el diseño de Peter, las nueve escenas en su orden y la historia | |

## Estructura: 10 clips × 9 s = 1:30

Las nueve escenas son diez clips: la escena 9 (el gran picnic) se parte en
dos (9a llegada, 9b cierre) porque concentra el final de la historia.

- Cada clip dura **9 s** y la suma da exactamente 90 s.
- Un clip = una imagen clave + un movimiento. Sin cortes adentro.
- **Todo continuo:** no hay fundidos ni transiciones entre clips. Un clip
  entra en el siguiente por corte directo, resuelto por continuidad (ver
  "Continuidad entre clips").

## Paleta (valores de referencia)

Los nombres de pigmento son los del libro; los hex son aproximados, para
registrar los valores concretos. En el prompt se usan los nombres, que son
los que el modelo entiende mejor.

| Nombre | Hex aprox. | Nombre | Hex aprox. |
| --- | --- | --- | --- |
| sage green | `#9DAF8A` | raw sienna | `#B5834A` |
| moss green | `#8A9A5B` | earthy beige | `#CDBB9A` |
| olive | `#7C7F45` | dusty rose | `#CFA2A0` |
| dusty blue | `#8EA4B8` | restrained brick red | `#A4513F` |
| faded turquoise | `#7FAFA8` | warm cream | `#F1E6CC` |
| ochre | `#C49A45` | **papel marfil (fondo)** | `#F4ECD8` |

**Peter**, medido de la imagen de referencia: campera azul grisácea
`#8D989F`, pañuelo rojo terracota `#A96850`, pelaje tostado `#B5926F`,
panza crema `#E9DBC6`.

## Bloques fijos del prompt de imagen clave (van siempre)

```
REFERENCE IMAGE — SIMPLIFY, DO NOT COPY THE DENSITY
The first attached image is a cropped detail of an existing illustration
from the same series. Use it as the visual source for this place: keep its
architecture, plants, objects, colors, ink linework and watercolor
technique faithfully. Redraw that part as a calmer, simplified frame: keep
only the main environmental element and the few characters named below,
remove the crowds and the small scattered details, and let everything else
dissolve into soft pale washes with generous open space. Do not reproduce
the density of the reference. Return a single new image, horizontal 16:9.

FIXED COMPOSITION — SPARSE, LOW-STIMULUS (KEEP IDENTICAL THROUGHOUT THE SERIES)
Compose a calm, uncluttered storybook illustration frame, horizontal 16:9.
Medium-close shot at the eye level of the small animals, close enough that
the main subject fills roughly one third of the frame height. One clear
environmental element that belongs to the world of this scene sits in the
mid-ground; everything else is only softly suggested: background shapes
dissolve into loose, pale watercolor washes with very little detail. Very
few characters: at most three in total. Generous negative
space: at least one third of the frame is quiet and open — untouched ivory
paper, soft washes or simple ground — so the eye can rest. A single gentle
focal point; no visual noise, no scattered tiny details, no crowds, no busy
micro-scenes. Simple, readable silhouettes and a stable, balanced
composition. The world is shown through its architecture, plants and light,
not through its population.

FIXED STORYBOOK WORLD — KEEP IDENTICAL THROUGHOUT THE SERIES
The entire series belongs to the same miniature pastoral English animal
world, populated by naturalistic anthropomorphic rabbits, mice, ducks,
hedgehogs, squirrels, birds and other small countryside animals.
Anthropomorphism comes primarily through posture, clothing, gestures and
everyday activities rather than cartoon facial expressions. Handcrafted,
rural, intimate, slightly old-fashioned. Clothing: tiny cotton jackets,
dresses, aprons, bonnets, waistcoats, scarves. Environments are described
through a few carefully observed botanical details and handcrafted
objects, not through abundance: wildflowers, vegetables, hedges, trees,
wooden furniture, baskets, tools, fences, stone walls, cottage
architecture. No modern objects, contemporary clothing, technology or
anachronistic visual elements.

FIXED ILLUSTRATION STYLE — KEEP IDENTICAL THROUGHOUT THE SERIES
Traditional late-19th-century / early-20th-century English children's
storybook illustration aesthetic. Delicate hand-drawn pen-and-ink
linework combined with transparent watercolor washes on warm ivory paper.
Fine, slightly irregular outlines, broken contours, tiny observational
strokes, visible handmade imperfections. Keep the underlying ink drawing
clearly visible beneath the watercolor. Sparse, translucent watercolor,
uneven pigment density, subtle blooms, delicate granulation, occasional
imperfect edges, small areas of untouched paper visible. Soft muted
natural palette: sage green, moss green, olive, dusty blue, faded
turquoise, warm cream, ochre, raw sienna, earthy beige, dusty rose,
restrained brick red. Minimal shadows, subtle modeling — forms described
through ink marks and transparent watercolor layers, not digital
gradients. No digital painting, no vector art, no 3D rendering, no
photorealism, no anime, no thick outlines, no cel shading, no glossy
surfaces, no smooth digital gradients, no hyper-saturated colors, no
dramatic cinematic lighting, no contemporary children's-animation
aesthetic.

PETER — INCLUDE ONLY WHEN THE SHOT CALLS FOR HIM
Peter is the rabbit from the attached character reference image (the
full-body standing rabbit, not the cropped illustration), reproduced exactly:
naturalistic rabbit with warm tan fur and a cream chest, slightly more
humanized in posture and bearing than the animals around him, standing and
moving upright. He wears a light dusty-blue jacket with small buttons and a
terracotta-red neckerchief, and no other outfit. His size is constant:
about one third of the frame height. His feelings show through posture and
ears, never through cartoon facial expressions. He appears exactly once per
frame.
```

Cambios respecto del libro, para que quede registrado: (1) el bloque de
composición es nuevo (antes era denso y panorámico); (2) en el bloque de
mundo, "abundant botanical detail" pasó a "a few carefully observed
botanical details"; (3) el bloque de Peter reemplaza al del elemento
oculto y solo va en los planos donde Peter aparece; (4) el bloque de
referencia es nuevo: le dice a ChatGPT qué hacer con el recorte. El bloque
de estilo es idéntico palabra por palabra.

## Bloque fijo del prompt de movimiento (va siempre)

```
FIXED MOTION — GENTLE AND CALM
A single, very slow camera movement (never two at once), no cuts, no camera
shake, no fast zooms. Subject motion is small and naturalistic: slow steps,
a breath, an ear twitch, a head turn. No more than two things move at once
besides the camera; the background stays almost still apart from one soft
ambient motion. The image keeps the look of a hand-painted watercolor page
coming gently to life: paper texture, ink lines and washes stay stable.
No morphing, no flicker, no sudden lighting changes, no rendered-3D
parallax. No text, subtitles or logos.
```

**Negative prompt** (si el modelo de video lo admite): fast motion, camera
shake, whip pan, morphing, flicker, strobing, extra characters, crowd, text,
subtitles, logos, 3D render, CGI, glossy, photorealistic, anime, cel shading,
saturated colors, dramatic lighting, lens flare.

## Modelo y parámetros

- **Imagen clave:** ChatGPT (gpt-image), el mismo que el libro, con dos
  imágenes adjuntas, en este orden: (1) el recorte de la ilustración del
  libro que se va a animar y (2) la referencia de Peter
  (`parcial/identidad-peter/imagenes/referencia_peter.png`), solo si Peter
  aparece en el plano. Formato horizontal 16:9; si la herramienta solo da 3:2, componer dejando aire
  arriba y abajo y recortar a 16:9 al editar.
- **Video:** modelo de imagen a video, usando la imagen clave como primer
  cuadro. **Modelo: ______ (completar con el que use el grupo).** Se elige
  imagen a video y no texto a video porque es lo que mantiene a Peter y el
  estilo iguales entre los diez clips.
- **Parámetros del clip:** 16:9, 1080p, 24 fps, generar 10 s y recortar a
  9 s, movimiento de cámara bajo, sin audio del modelo (el sonido se suma
  aparte). Seed: anotarla por clip si el modelo la ofrece.

## De dónde sale cada imagen clave

Antes de generar cada imagen (y después su clip), se le da a ChatGPT un
recorte de la ilustración del libro que corresponde. Es un screenshot de la
parte que se quiere animar, hecho a partir de las imágenes de
`parcial/identidad-peter/imagenes/`. ChatGPT devuelve esa parte redibujada
más despojada, en formato imagen, y esa imagen es la que pasa al modelo de
video.

| Clip | Ilustración del libro | Qué tiene que mostrar el recorte |
| --- | --- | --- |
| 1 | `01_jardin_secreto.jpg` | la puertita entre las raíces del roble |
| 2 | `02_aldea_subterranea.jpg` | una sola galería: el estante con frascos y el farol |
| 3 | `03_mercado_de_flores.jpg` | el puesto de miel con las flores grandes |
| 4 | `04_ciudad_del_arbol.jpg` | una escalera de cuerda y el puente sobre el tronco |
| 5 | `05_pueblo_flotante.jpg` | un bote de hoja entre nenúfares |
| 6 | `06_villa_de_hongos.jpg` | un hongo grande con la ventana encendida |
| 7 | `07_bosque_nocturno.jpg` | el sendero con el farol y el búho |
| 8 | `08_aldea_nevada.jpg` | una casita nevada con el muñeco de nieve |
| 9a y 9b | `09_gran_picnic.webp` | la manta de picnic con las canastas y la torta |

Cómo elegir el recorte: que contenga ese elemento protagonista con aire
alrededor, en horizontal (cerca de 16:9) y, si se puede, a la mayor
resolución disponible. No hace falta que traiga a los personajes: los que
entran en el plano son los que nombra `SCENE`; cualquier otro del recorte
se elimina.

## Los diez planos

Cada plano indica la escena en inglés para el prompt de imagen clave
(`SCENE`), el movimiento en inglés (`MOTION`) y la narración en castellano.
La narración es una versión condensada de `textos_libro.md`: máximo 20
palabras por clip, para que entre en 9 s hablando con calma.

**1 · El jardín secreto** — mañana, sol bajo y dorado.
- Elemento del mundo: raíces del viejo árbol con una puertita de madera
  diminuta, entreabierta; verduras gigantes del otro lado.
- Personajes: Peter y la eriza jardinera. Cámara: empuje lento (push-in).
- SCENE: Peter, just through a tiny wooden door half-hidden between the roots of an old tree, stands in a garden where the cabbages and carrots are enormous. A gentle hedgehog gardener in a green apron, holding a small watering can, looks up at him. A small golden butterfly hovers near the door. Soft early-morning golden light.
- MOTION: Slow push-in. Peter takes one slow step forward and looks up at the giant vegetables; the hedgehog lifts a paw to greet him; the golden butterfly drifts slowly to the right.
- Narración: "Peter creía conocer su jardín. Pero una mariposa dorada lo llevó hasta una puertita escondida entre las raíces."

**2 · La aldea subterránea** — luz cálida de farol, ocre y siena.
- Elemento: galería subterránea en corte, techo de raíces, un estante con frascos y un farol colgado.
- Personajes: Peter y Pip. Cámara: desplazamiento lateral lento hacia la derecha.
- SCENE: A cosy underground tunnel shown as a cutaway, with a ceiling of tangled roots, a small pantry shelf of jars and a hanging lantern. Peter stands beside Pip, a brown field mouse in an ochre waistcoat who points toward a narrow secret passage. Warm lantern light, earthy ochre and raw sienna tones.
- MOTION: Slow lateral drift to the right. Pip walks toward the passage and Peter follows with a small nod; the lantern flame flickers softly.
- Narración: "Bajo tierra, Peter encontró un pueblo entero. Allí conoció a Pip, un ratoncito que conocía los túneles mejor que nadie."

**3 · El mercado de las flores** — media mañana clara y suave.
- Elemento: un puesto de miel bajo un pétalo gigante que hace de toldo, con frascos; flores enormes alrededor.
- Personajes: Peter y Miel. Cámara: push-in lento. Opcional: la mariposa dorada, lejos y difusa.
- SCENE: A honey stall under an enormous pink petal that serves as an awning, among giant flowers. Peter receives a single golden drop of honey from Miel, a small honeybee in a tiny cream apron hovering beside the jars. Bright soft late-morning light.
- MOTION: Slow push-in. Miel offers the honey drop, Peter takes it with both paws, then lifts his ears and looks to the right; a petal sways gently.
- Narración: "Miel, una abejita, le regaló una gotita de miel y le contó que la mariposa fue hacia el roble."

**4 · La ciudad del árbol** — tarde dorada filtrada entre hojas.
- Elemento: una escalera de cuerda y un puente colgante entre ramas gruesas de un roble, con una casita redonda en el tronco.
- Personajes: Peter y Nuez. Cámara: inclinación hacia arriba lenta (tilt-up).
- SCENE: A rope ladder and a hanging bridge among the thick branches of an enormous oak, with a small round house carved into the trunk. Nuez, an adventurous red squirrel in a brick-red waistcoat, climbs toward a high branch and Peter follows; far away a pond glints. Dappled golden afternoon light through the leaves.
- MOTION: Slow tilt-up. Nuez climbs the rope ladder and Peter follows carefully; leaves sway; at the top Peter pauses and looks toward a faraway glint of water.
- Narración: "En la ciudad del árbol, Nuez, una ardilla aventurera, lo llevó arriba, y a lo lejos brilló un estanque."

**5 · El pueblo flotante** — tarde clara que empieza a nublarse.
- Elemento: una hoja de nenúfar enrollada hecha bote, entre nenúfares con flores rosadas.
- Personajes: Peter, Lila y un pato lejano. Cámara: desplazamiento lateral lento a nivel del agua.
- SCENE: A small boat made from a curled leaf floats among giant water lilies with pale pink blossoms. Lila, a little green frog in a faded-turquoise shawl holding a tiny oar, paddles while Peter sits in the bow. A single duck swims far in the background. Bright overcast afternoon light, the sky just starting to turn grey.
- MOTION: Slow lateral drift to the right at water level. The boat glides gently; the first few raindrops fall and make small soft ripples.
- Narración: "Lila, una ranita, le prestó un bote. Navegaron entre patos y flores, hasta que cayeron las primeras gotas."

**6 · La villa de los hongos** — lluvia suave, cielo gris perlado, ventanas cálidas.
- Elemento: un hongo grande con puerta redonda y ventana encendida; el sombrero es techo y paraguas.
- Personajes: Peter y Tilo. Cámara: push-in lento.
- SCENE: A large mushroom house with a round door and a glowing window, its cap acting as a roof and umbrella. Under the cap Peter holds a steaming cup offered by Tilo, a small grey mouse in a moss-green scarf. Soft rain, pearl-grey sky, warm light from the window.
- MOTION: Slow push-in. Light rain falls; Peter holds the steaming cup in both paws; near the end the rain thins and Tilo points to the right.
- Narración: "¡Plip, plip! Peter se refugió en la villa de los hongos, donde Tilo, un ratón, le ofreció una taza calentita."

**7 · El bosque nocturno** — noche, luna azul polvorienta con puntos cálidos.
- Elemento: un sendero de musgo entre troncos grandes, un farol colgado y un búho quieto en una rama.
- Personajes: Peter, Luz y el búho de fondo. Cámara: desplazamiento lateral lento hacia la derecha.
- SCENE: A moss path between large tree trunks at night under a pale moon, with one hanging lantern and a still owl on a branch. Peter stands hesitantly, ears slightly back, as Luz, a tiny glowing firefly, hovers beside him. Dusty blue moonlight with a few warm ochre points of light.
- MOTION: Slow lateral drift to the right. Peter takes a cautious step, then relaxes as the firefly glows brighter and floats ahead; a few other fireflies (no more than six) drift slowly.
- Narración: "Anocheció y Peter tuvo un poquito de miedo. Pero Luz, una luciérnaga diminuta, decidió acompañarlo entre búhos y polillas."

**8 · La aldea nevada** — luz pálida y fría, ventanas cálidas.
- Elemento: una casita de montaña con techo nevado y humo de chimenea, y un muñeco de nieve chico.
- Personajes: Peter y Copo. Cámara: retroceso lento (pull-back) que revela la aldea sin llenarla.
- SCENE: A small mountain cottage with a snow-covered roof and a thin curl of chimney smoke, a little snowman beside it. Copo, a young spotted fawn, wraps a cream woollen scarf around Peter's shoulders, over his red neckerchief. Pale cool light, warm glowing windows, snow-dusted mountains only softly suggested far behind.
- MOTION: Slow pull-back. Copo adjusts the scarf, then both walk slowly to the right toward a downhill path; light snow falls.
- Narración: "Peter salió del bosque y todo era blanco. Copo, un ciervito, le prestó una bufanda y juntos siguieron la música."

**9a · El gran picnic, llegada** — tarde dorada y cálida, crema y ocre.
- Elemento: una manta de picnic grande con canastas, una torta y flores, bajo el roble.
- Personajes: los ocho amigos y Peter, agrupados sin amontonarse (máximo 9 figuras; es la única excepción al tope de personajes). Cámara: push-in lento, plano algo más abierto (Peter mide un quinto del alto del cuadro).
- SCENE: A wide clearing under an old oak with a large picnic blanket, wicker baskets, a small cake and wildflowers. Eight friends — the hedgehog gardener, Pip the field mouse, Miel the bee, Nuez the squirrel, Lila the frog, Tilo the grey mouse, Luz the firefly and Copo the fawn — sit loosely around the blanket, turning to greet Peter, who arrives from the left edge. Warm golden late-afternoon light, generous open space around the group.
- MOTION: Slow push-in. Peter runs in from the left edge and slows to a stop; the friends look up and wave; the flowers sway gently.
- Narración: "Al bajar la montaña, Peter llegó a un enorme claro, y allí estaban todos los amigos que había conocido."

**9b · El gran picnic, cierre** — la misma luz, más baja y cálida.
- Elemento: la manta con canastas; el roble, apenas sugerido al fondo.
- Personajes: Peter sentado entre Pip y Copo; los demás solo como formas suaves al fondo. Cámara: retroceso lento hasta un plano general sereno del claro. Es el cierre del video: termina en el plano general del claro, con la mariposa alejándose ("colorín colorado").
- SCENE: Peter sits on the picnic blanket between Pip and Copo, relaxed, ears soft. The other friends are only softly suggested behind. A small golden butterfly flutters in front of him. Warm low golden light.
- MOTION: Slow pull-back to a calm wide view of the clearing. Peter looks around contentedly and follows the golden butterfly with his eyes as it drifts away.
- Narración: "Todos esos mundos eran un mismo lugar. Y aunque se había perdido, Peter ya tenía amigos para volver a casa."

## Fichas de los compañeros (para que no cambien entre clips)

Propuestas de diseño, porque en el libro solo se los nombra.

| Personaje | Diseño |
| --- | --- |
| Eriza jardinera | erizo con delantal verde y una regadera chica |
| Pip | ratón de campo marrón con chaleco ocre |
| Miel | abejita con delantal crema |
| Nuez | ardilla colorada con chaleco rojo ladrillo |
| Lila | ranita verde con un chal turquesa desaturado |
| Tilo | ratón gris con bufanda verde musgo |
| Luz | luciérnaga diminuta con brillo dorado pálido, sin ropa |
| Copo | ciervito con manchas blancas; presta una bufanda de lana crema |

## Regla de variación

Cambian de un clip al otro: el lugar y su elemento protagonista, la luz y el
clima, el compañero, la acción de Peter, el tipo de movimiento de cámara
(push-in, desplazamiento lateral, tilt-up, pull-back; nunca el mismo dos
veces seguidas) y el movimiento ambiental.

No cambian nunca: los bloques de estilo y mundo, la paleta, el diseño y el
tamaño de Peter, el plano medio-cercano, los topes de densidad, la duración
de 9 s y el sentido del viaje: **todo avanza de izquierda a derecha** (Peter
cuando aparece, y también los compañeros que lo guían).

**Para un plano que no está en la lista:** un solo elemento protagonista del
mundo, como máximo Peter y un compañero (o solo el compañero y el mundo), una luz propia, un movimiento de
cámara distinto del plano anterior y un único movimiento ambiental.

## Continuidad entre clips

No hay fundidos: el video corre seguido y un clip entra en el siguiente por
corte directo. Para que el corte no se note:

- **Dirección:** cada clip termina con el movimiento yendo hacia la derecha
  (mirar, caminar, señalar el camino) y el siguiente empieza con la
  entrada desde la izquierda.
- **Movimiento en curso:** el clip termina sin frenar y el siguiente
  arranca ya en movimiento, a la misma velocidad.
- **Luz y clima por pasos:** la mañana dorada del 1 pasa al ocre del 2, a
  la mañana clara del 3, a la tarde dorada del 4, al cielo que se nubla del
  5, a la lluvia del 6 (las primeras gotas del final del 5 siguen en el 6),
  a la noche del 7, al blanco frío del 8 y a la tarde dorada del 9.
- **Sonido seguido:** la narración no se corta entre clips y la música lejana
  del final del 7 crece en el 8 y llega completa al 9.

## Cómo se arma cada plano

Para cada plano, en este orden:

0. **Recorte:** un screenshot de la ilustración del libro que corresponde
   (ver "De dónde sale cada imagen clave").
1. **Imagen clave, en ChatGPT.** Se adjunta el recorte (primero) y, si Peter
   aparece, la referencia de Peter (segundo), y se pega el **prompt de imagen
   clave** = bloque de referencia + `SCENE` del plano + composición + mundo +
   estilo y, si Peter aparece, el bloque de Peter. Todo completo y en ese
   orden. ChatGPT devuelve la imagen más despojada.
2. **Clip, en el modelo de video.** La imagen clave es el primer cuadro y se
   pega el **prompt de movimiento** = `MOTION` del plano + el bloque fijo de
   movimiento + el negative prompt.
3. **Parámetros:** 16:9, 9 s, 24 fps, sin audio del modelo.
4. **Narración** del plano.

Al pedir un plano, la skill devuelve todo eso junto: qué recorte usar, el
prompt de imagen clave, el de movimiento, los parámetros y la narración.

Antes de pasar al video, revisar la imagen clave: si salió poblada (más de
tres personajes, fondo cargado), copió la densidad del recorte o Peter
cambió de ropa, se regenera. Después del video, revisar que el estilo de
acuarela siga estable y que nada se deforme. Después se repite con el
siguiente plano: nuevo recorte, nueva imagen, nuevo clip.

El montaje final: 10 clips de 9 s en corte directo, sin fundidos.

## Peter en el video (reemplaza al elemento oculto)

En el libro Peter se esconde; acá no. Sigue siendo el protagonista de la
historia, pero no tiene que estar en todos los planos: aparece cuando el
plano lo pide, y puede haber planos del mundo o del compañero sin él.

Cuando aparece, siempre con el mismo traje (campera azul y pañuelo rojo).
Única excepción: la bufanda crema de Copo, que aparece solo en el clip 8;
en el 9a vuelve a su atuendo base.

Si un plano va sin Peter: se saca del `SCENE` y del `MOTION`, se omite el
bloque de Peter y no se adjunta su referencia. El plano se compone alrededor
del compañero o del elemento del mundo, con los mismos topes de densidad.

La mariposa dorada es el hilo de la historia: obligatoria en el clip 1 (lo
guía hacia la puertita) y en el 9b (vuelve al final); opcional, lejana y
difusa, en el 3 y el 4. No aparece en los clips 5 a 8.

Las emociones de Peter, en postura y orejas: curiosidad (cabeza ladeada,
orejas arriba), un poco de miedo en el bosque nocturno (orejas hacia atrás,
cerca de Luz) y alegría en el picnic (orejas sueltas, paso liviano).

## Sonido (si se suma)

Música suave y acústica (guitarra, piano o flauta), sin golpes ni
sobresaltos, y narración calma. La música lejana que se oye al final del
clip 7 crece en el 8 y llega completa al picnic: es la que "lleva" a Peter
hasta ahí en la historia.

## Restricciones

- Máximo 3 personajes por plano, contando a Peter si aparece. Las mariposas y
  luciérnagas ambientales no cuentan. Excepción: 9a, hasta 9 figuras.
- Siempre un solo elemento protagonista del mundo y al menos un tercio del
  cuadro en calma.
- Ningún movimiento rápido, ningún parpadeo ni destello, ningún cambio brusco
  de luz.
- Sin cortes adentro de un clip, sin cámara en mano y sin fundidos ni
  transiciones entre clips.
- La imagen clave no copia la densidad del recorte: se redibuja despojada.
- Sin texto, subtítulos ni logos generados por el modelo.
- Sin personajes fuera del elenco de arriba.
- Nada de objetos modernos, tecnología ni ropa contemporánea.
- El estilo de tinta y acuarela no se reemplaza nunca por un look digital,
  3D, anime o fotorrealista.
- Cuando Peter aparece: una sola vez, sin esconderse y con su traje de
  siempre (campera azul y pañuelo rojo).
