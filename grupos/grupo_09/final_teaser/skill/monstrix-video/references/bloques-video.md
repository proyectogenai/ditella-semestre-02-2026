# Bloques y recetas del video

Se copian TAL CUAL en los prompts. Lo que va entre `<...>` se completa con lo
de la toma. Los bloques de identidad y estilo (STYLE BLOCK, RENDER ANCHOR,
FAMILY TRAITS, FORM LOCK, DO NOT CONFUSE, NEGATIVE de frame) NO están acá:
están en `identidad.md` (sección 5) y se copian de ahí.

---

## A. RECETA DEL FRAME INICIAL (ChatGPT, imagen)

**Mismo chat o chat nuevo**:
- **Mismo lugar y mismo encuadre** que una toma aprobada (la casa de día
  sobre la de la tarde, la sala desordenada sobre la ordenada, el cuarto de
  NODI de noche y de día): mismo chat, como edición de esa imagen, con un
  prompt corto que dice solo qué cambia y "keep everything else exactly the
  same".
- **Otro lugar u otro plano**: chat nuevo. Si se hace como edición, ChatGPT
  se queda con el encuadre y el lugar de la imagen anterior. Para mantener
  el look, se adjunta al final la última toma aprobada como referencia de
  estilo, con el bloque STYLE FROM SHOT (abajo).

Se adjuntan, en este orden, la referencia de cada personaje que entra en
cuadro (de `assets/` de esta skill) y, la última, la toma aprobada
de referencia de estilo. Formato: el de la historia (16:9 o 9:16).

### STYLE FROM SHOT
Va justo antes del STYLE BLOCK cuando se adjunta una toma aprobada.
```
STYLE FROM SHOT: the <Nº> attached image is an earlier shot of this same film. Match its look exactly: the same 3D render, the same plush fur texture, the same colors and the same quality of light. Do not copy its place, its framing or its composition: this is a different shot.
```
Si la toma nueva pasa en el MISMO lugar que la de referencia pero con otro
plano (la cocina de la sala, más cerca), la última frase se cambia por:
`It is the same place seen in a different, closer shot: keep its furniture, its colors and its light, but not its framing or its composition.`

Orden de secciones:
1. Apertura: `A still frame from a 3D animated short film, the first frame of a shot. <Plano> of <qué se ve, en una frase>.`
2. STYLE BLOCK + RENDER ANCHOR (de `identidad.md`, tal cual).
3. `PLACE:` el lugar (de `identidad.md`, sección 6) en dos o tres frases:
   dónde estamos, qué pieza grande se ve detrás, la luz. Tranquilo: `a calm
   corner of the <place>, with only a few soft plush objects and a few small
   background monsters far behind, so the characters read clearly.` Si es
   interior: `the <place> is a closed building with a complete roof and
   ceiling; snow only outside, seen through the windows.`
4. FAMILY TRAITS (si hay algún Monstrix).
5. Una viñeta por personaje: `The <Nº> attached image shows the design of
   this figure; redraw it exactly as in its reference — <ficha EN completa
   de identidad.md, tal cual>. <Pose: un gesto de la ficha o una postura
   quieta>, <dónde está en el cuadro: left third / right third / center>,
   <hacia dónde mira>.`
6. DO NOT CONFUSE que corresponda (de `identidad.md`).
7. FORM LOCK (de `identidad.md`).
8. `FRAMING:` el bloque FRAMING de abajo, con el plano de la toma.
9. NEGATIVE de frame (abajo).

### FRAMING
```
FRAMING: <a wide shot / a medium shot / a medium-full shot / a close-up> at the eye level of the small monsters, <16:9 wide / 9:16 vertical> format. The characters are fully inside the frame with some space around them, never cut at the edges<, seen from head to feet / for a close-up: framed from the chest up>. Everything in sharp focus, no blur, no bokeh. The pose is calm and readable, ready to start moving.
```

### NEGATIVE de frame
Está completo, listo para copiar, en `identidad.md` (sección 5), con su
agregado de interiores y cuándo se saca cada frase.

---

## B. RECETA DEL PROMPT DE VIDEO

### B1. Image-to-video (con frame inicial; lo normal)
Se adjunta el frame inicial aprobado. Si el generador acepta además
referencias de personaje, se suman las de los personajes en cuadro.
Orden:
1. `<La figura en pocas palabras, por cómo se ve>` + la ACCIÓN, en una o dos
   frases, con principio y fin dentro de los 5 segundos: `the small ice-blue
   furry monster with the red scarf slowly turns his head toward the giant
   egg, then claps his hands twice, happy.`
2. AMBIENTE: una frase con lo que se mueve alrededor, suave: `snow falls
   slowly outside the windows, a lantern sways gently.`
3. CÁMARA: un movimiento de CAMERA MOVES.
4. MOTION LOCK (abajo, tal cual; con el agregado de la amiga si está).
5. VIDEO NEGATIVE: en el campo negativo del generador si lo tiene; si no,
   al final como frase `Avoid: ...` (ver `generadores.md`).

Nunca se describe el lugar ni la ficha completa: ya están en la imagen.

### B2. Text-to-video (sin frame inicial)
Solo para tomas sin personajes con nombre, o con referencias de personaje
adjuntas si el generador las acepta. Orden:
1. `A shot from a 3D animated short film in a cozy winter world.` + qué se
   ve, en dos frases.
2. STYLE BLOCK (tal cual) — sin el RENDER ANCHOR, que en video sobra.
3. Si hay personajes: su ficha EN completa, tal cual, y la frase `the
   attached image shows its design`.
4. ACCIÓN, AMBIENTE y CÁMARA como en B1.
5. MOTION LOCK y VIDEO NEGATIVE.

---

## MOTION LOCK
```
MOTION: smooth, gentle animation, like a shot from a 3D animated film, soft and slightly bouncy, never fast or jerky. Each character keeps exactly the same design in every frame: the same face, the same fur color, the same proportions, the same accessories; for the furry family, the same two round white eyes with black pupils plus the smaller third eye centered above them, the same cat ears and the same round black nose, all the time. Only the pose and the head turn change. The fur moves softly. The scenery stays exactly as in the first frame: nothing new appears, nothing changes shape or color. The mouth stays as it is, the character does not talk.
```
Si está la mejor amiga, se agrega: `The pink figure keeps only two eyes, her heart-shaped nose and her tiny ears on top of her head in every frame.`

## MOTION LOCK DE CAOS
Reemplaza al MOTION LOCK en las tomas de caos o apuro (SKILL.md, regla 4).
```
MOTION: lively, fast-paced cartoon animation, like a hurried slapstick moment in a 3D animated family film: the characters move quickly and bouncily, in a rush, with soft plush squash and stretch only in the fur and clothes, never in the body shape. Each character keeps exactly the same design in every frame: the same face, the same fur color, the same proportions, the same accessories; for the furry family, the same two round white eyes with black pupils plus the smaller third eye centered above them, the same cat ears and the same round black nose, all the time. Objects move only when a character touches them; anything that falls stays on the floor and remains visible until the end of the shot; nothing disappears, nothing new appears, nothing moves by itself. The mouth stays as it is, the character does not talk.
```
En las tomas de caos, el AMBIENTE del prompt de video no pide objetos
moviéndose solos: solo lo que los personajes tocan. Del VIDEO NEGATIVE se
saca `fast motion` y se suma `slow motion, objects moving by themselves,
objects disappearing, objects multiplying`.

## CAMERA MOVES (uno por toma)
| En el storyboard | En el prompt |
|---|---|
| Fija | `CAMERA: static camera, locked off.` |
| Acercamiento lento | `CAMERA: slow, smooth push-in toward <la figura>.` |
| Alejamiento lento | `CAMERA: slow, smooth pull-back revealing <qué se descubre>.` |
| Paneo | `CAMERA: slow pan from left to right, following <la figura>.` |
| Travelling lateral | `CAMERA: slow sideways tracking shot beside <la figura> as it walks.` |
| Subida | `CAMERA: slow upward tilt from <abajo> to <arriba>.` |
| Órbita corta | `CAMERA: slow quarter orbit around <la figura>, keeping it centered.` |

Prohibido: cámara en mano, temblor, zoom rápido, giros, drone que vuela,
cortes dentro de la toma.

## VIDEO NEGATIVE
```
morphing, face changing, changing fur color, extra eyes, missing third eye, merged eyes, extra limbs, missing limbs, distorted body, stretched body, melting, warping, flickering, jitter, shaky camera, fast motion, sudden cuts, new characters appearing, duplicated character, talking, lip sync, text, letters, subtitles, logos, watermark, realistic style, live action, photorealism, dark lighting, blur
```
Cuando el generador no tiene campo negativo, va al final así:
`Avoid: <el VIDEO NEGATIVE de arriba, tal cual>.`

## VOZ EN OFF Y SONIDO (montaje)
- Voz en off en castellano, cálida, frases de menos de 12 palabras, una por
  toma como máximo. Se dice qué siente o piensa el personaje, no lo que se
  ve.
- Sonidos de felpa: pasos blandos, risas, campanitas, viento suave.
- Música: cajita de música, celesta, piano suave. Gratis: la biblioteca de
  CapCut o la de YouTube Audio Library.
