# Teaser "Mi pobre monstruito" - contexto para escribir prompts

Grupo 09 (IA Generativa y Diseno, UTDT). Unico archivo que necesita el chat.
Las fuentes completas viven en la carpeta `final-ia-generativa` y en OneDrive
`super grupo/genIA/monstrix-video/`; aca esta solo lo que hace falta para
escribir prompts.

## El proyecto

- Consigna: video en formato TEASER, 1:30, 16:9.
- Historia "Antes de despertar": parodia evidente de la parte de Home Alone
  en que la familia se va y deja al chico solo. Muchos guinos, no una copia.
- Universo: La Familia Monstrix. NODI y su familia, monstruos de felpa en un
  mundo invernal.
- Desde el 20/11 se trabaja en escenas de 8 s, cada una con primer frame y
  ultimo frame (detalle en un Google Doc del grupo: si hace falta, se pega).

## Herramientas

| Paso | Herramienta | Regla |
| --- | --- | --- |
| Frames | ChatGPT | El ultimo frame siempre como edicion del primero, en el mismo chat. Si el chat se perdio: chat nuevo, subir primero el frame y despues las referencias |
| Video | Google Flow, Frames to Video, 8 s, 16:9 | Primer y ultimo frame. Cada prompt de video arranca con FRAMES y DURATION. Siempre Flow para que no cambie el look |
| Video (alternativa) | Vizcom, Animate > Key Frames | Se describe solo el movimiento: la escena ya la dan los frames |
| Musica | Suno | |
| Voces | ElevenLabs | Solo voz propia o con consentimiento |

## Como pedir

De a un prompt por vez, en ingles, listo para pegar. Pedidos cortos:
`escena X, primer frame` / `escena X, ultimo frame` / `escena X, video` /
`salio asi la escena X: [imagen] - aprobado`. Respuestas en castellano,
cortas, sin emojis. No inventar escenas: si falta un dato, preguntar.

## Reglas de las tomas

1. Maximo dos personajes en movimiento por toma (el video los mezcla).
2. Papa y el hermano (los dos azules) nunca juntos en plano medio; si estan
   en el mismo cuadro, lejos y con el bloque DO NOT CONFUSE.
3. Al hermano siempre se le ve la corbata roja; a NODI, la bufanda como
   bufanda (no como cuello de pulover).
4. Nada dorado, nada naranja, nada de bordes duros en el escenario.
5. Nadie habla ni mueve los labios: voces y gritos van en el montaje.
6. Nadie mira a camara, salvo excepciones aprobadas (el grito "NODIII!" con
   las manos en los cachetes; la familia enojada de la toma 00c).
7. Los gestos salen de la ficha de cada personaje; un gesto fuera de ficha se
   anota como excepcion de esa toma.
8. La casa es un edificio cerrado, con techo; nieve solo afuera.

## Imagenes madre aprobadas (se adjuntan como referencia de estilo)

- `toma_18_frame_v2.png`: la sala (referencia de estilo general).
- `toma_01_frame_v1.png`: la casa por fuera al atardecer, ventanas apagadas.
  La ventana redonda de arriba a la derecha es la de NODI.
- Madres pedidas: 07 cuarto de mama y papa (de noche; despertador en la mesa
  de luz bajo la ventana), 28 cuarto de NODI, 21 pasillo de arriba mirando a
  la puerta de NODI al fondo.
- Referencias de personajes: `assets/personajes/[nombre].jpg`.

## Estructura de un prompt de frame (ChatGPT)

Orden de bloques: apertura > STYLE FROM SHOT > STYLE > CLEAN 3D > PLACE >
FAMILY TRAITS > un parrafo por personaje (con su adjunto) > DO NOT CONFUSE
(si estan los dos azules) > FORM LOCK > FRAMING > NEGATIVE.
Para un ultimo frame: "Edit the first attached image... Keep the same style
as before. Change only this: ..." y despues los bloques que cambien.

### Bloques fijos (copiar tal cual)

```text
A still frame from a 3D animated short film, the first frame of a shot. [una linea de que se ve]

STYLE FROM SHOT: the attached image is an earlier shot of this same film. Match its look exactly: the same 3D render, the same plush fur texture, the same colors and the same quality of light. Do not copy its place, its framing or its composition: this is a different shot.

STYLE: 3D style, smooth softened shapes, barely pointy, not realistic, furry. PALETTE: ice blue (#91d3eb), snow white and blue as the base, with the characters' colors spread across the landscape (violet, lilac, pink, deep sky blues); red appears on many elements at once, never as a single standout accent. REFERENCES: Pixar style, round kawaii cartoon characters, cozy winter world, 3D animated film still. QUALITY: high quality, smooth clean textures, professional animation lighting, no text, no logos.

CLEAN 3D ANIMATION RENDER, Pixar-movie still; NOT a painting, not painterly. Clean 3D animated film render, professional soft winter lighting, smooth clean textures, plush fuzzy materials, no text, no logos.

FAMILY TRAITS: the members of this furry family share the same face: two round white eyes with black pupils, side by side and the same size, plus one smaller round white eye with a black pupil centered just above them, clearly separate from the other two; a round black nose; cat ears. Their fur covers their whole body, smooth and continuous. When they have fangs, the fangs hang only below the mouth line.

FORM LOCK: each of these figures keeps exactly the shape, proportions and features shown in its reference image and described here: same head-to-body ratio, same body type, same eyes, ears, nose, mouth and accessories. The ice-blue one keeps exactly the proportions of his reference: a big round head almost as wide as his body, a chubby rounded body, short stubby arms and short legs, all in one smooth soft shape. Only the pose and the viewing angle may change. Every figure stands on its own, next to the others but not merged with them; every body stays whole, round and undistorted.

FRAMING: a [wide / medium-wide] shot at the eye level of the small monsters, 16:9 wide format. The figure is fully inside the frame with some space around him, never cut at the edges, seen from head to feet. Everything in sharp focus, no blur, no bokeh. The pose is calm and readable, ready to start moving.
```

### Lugar base (la casa)

Casa redonda y blanda, tapizada en felpa celeste hielo y blanco nieve, techo
grueso de nieve, puerta roja redonda con corona roja de felpa, ventanas
redondas, buzon rojo de felpa. Adentro: mesa de comedor muy redonda con banco
largo acolchado, mantel rojo de felpa, platos lila y celeste, arana grande de
felpa lila con luces ambar (nunca dorada). Luz: ambar de la arana mezclada con
lila del atardecer.

### Personajes (parrafo por personaje)

Encabezado: `The [n] attached image shows the design of this figure; redraw it exactly as in its reference — ` + descripcion + `Pose: ...`

- NODI (12): A 12-year-old furry monster. Fur: ice blue #91d3eb covering his whole body. Face: a big head; two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; no eyebrows; a round black nose; cat ears. Mouth: a smile with two small fangs hanging only below the mouth line; no light spots or marks above the mouth. Body: chubby, no neck. Outfit: a red scarf wrapped around his shoulders and red fluffy earmuffs.
- Papa (50): A 50-year-old furry monster. Fur: blue #74A8BC covering his whole body. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; cat ears; a round black nose; a thick grayish-blue mustache; a serious face. Mouth: serious and straight, with two fangs hanging only below the lower line, no fangs on top. Body: a big round belly, no neck. Outfit: a red neckerchief tied at the neck, violet work overalls with a front pocket, and dark boots.
- Mama (48): A 48-year-old furry monster. Fur: violet #b39ad1 covering her whole body. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; cat ears; a round black nose; full rounded cheeks. Mouth: a closed smile, no visible teeth, no fangs. Body: elongated, with short legs. Outfit: a red handbag hanging from her arm by its strap.
- Abuelo (72): A 72-year-old furry monster. Fur: lavender blue #8a90c8 on his head, ears and body, with fluffy white fur on his muzzle, chin and chest like a big soft beard. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; upright cat ears (not drooping); a round black nose; bushy white eyebrows. Mouth: a slight, subtle smile with a fang hanging only below the mouth line. Body: chubby, with short legs. Outfit: a cream cable-knit cardigan with wooden buttons, navy blue trousers, red mittens, red boots, and a light wooden walking cane.
- Hermana (6): A 6-year-old furry monster. Fur: lilac #b0bcf5 covering her whole body. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; cat ears; a round black nose; dimples. Mouth: always smiling, with a single fang showing, hanging only below the lower line. Body: chubby, with short legs. Outfit: a red tutu.
- Hermano (19): A 19-year-old furry monster. Fur: deep sky blue #5eafd5 covering his whole body. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them, all three half-closed; cat ears; a round black nose; thin eyebrows; a thoughtful expression. Mouth: a slight, subtle closed smile with no fangs showing (his two fangs show only when he laughs out loud with his mouth open). Body: medium build, two arms and two legs. Outfit: a red tie.

DO NOT CONFUSE (si estan papa y hermano):

```text
DO NOT CONFUSE THE TWO BLUE FIGURES: the big-bellied one and the student are two different characters, far apart in the picture, and each keeps only its own features. The big-bellied one has a thick mustache, a big round belly, a red neckerchief, violet overalls and dark boots, and no tie. The student has no mustache, no belly, no neckerchief and no overalls: he has a medium build, half-closed eyes, thin eyebrows, a slight closed smile and a red tie.
```

### NEGATIVE base (se le suman al final los del caso)

```text
NEGATIVE: no photorealism, no live action, no realistic house, no realistic furniture, no realistic human proportions, no readable writing, no readable text, no letters, no numbers, no printed text, no logos, no hard materials, no hard edges, no sharp corners, no glass, no metal, no stone, no realistic wood, no realistic icicles, no shiny gold objects in the scenery, no fire, no flames, no embers, no catastrophic destruction, no flying, no levitation, no airborne objects, no sharp debris, no giant or oversized figures, no glow or halo around any figure, no spotlight, no aerial view, no top-down view, no isometric view, no blur, no bokeh, no repeated identical prop, no wall of figures, no rows of figures, no identical monsters, no extra arms, no extra legs, no extra limbs, no distorted bodies, no changed proportions, no mixed features between characters, no dots, no spikes, no pointy bumps, no studs, no quills, no bristles on the fur, no cropped set pieces, no figures looking at the camera, no uniform fill of identical objects, no orange objects, no brown wood, no beige burlap, no green vegetables, no motion blur, no speech bubbles, no subtitles, no characters talking, no open mouth unless the gesture asks for it, no main character duplicated, no second copy of any figure, no extra eyes, no missing third eye on the family members
```

Agregados frecuentes: interiores `no roofless building, no missing ceiling, no cutaway, no dollhouse section, no snow inside except a small drift at the doors`; si estan los dos azules `no mustache on the student, no tie on the big-bellied one`.

## Estructura de un prompt de video (Flow)

```text
FRAMES: first frame [archivo], last frame [archivo]. DURATION: 8 s.
[Que pasa, en orden, en 2 o 3 frases.] AMBIENT: [nieve, luz, felpa]. CAMERA: [un solo movimiento, lento y suave]. MOTION: smooth, gentle animation, like a shot from a 3D animated film, soft and slightly bouncy, never fast or jerky. Each character keeps exactly the same design in every frame: the same face, the same fur color, the same proportions, the same accessories; for the furry family, the same two round white eyes with black pupils plus the smaller third eye centered above them, the same cat ears and the same round black nose, all the time. Only the pose and the head turn change. The fur moves softly. The scenery stays exactly as in the first frame: nothing new appears, nothing changes shape or color. The mouth stays as it is, the character does not talk. No dialogue, no speech, no talking, no singing; only soft ambient sound. Avoid: morphing, face changing, changing fur color, extra eyes, missing third eye, merged eyes, extra limbs, missing limbs, distorted body, stretched body, melting, warping, flickering, jitter, shaky camera, fast motion, sudden cuts, new characters appearing, duplicated character, talking, lip sync, text, letters, subtitles, logos, watermark, realistic style, live action, photorealism, dark lighting, blur.
```

Leccion aprendida (escena casa): si un personaje tiene que estar en
movimiento desde el principio, decirlo explicito ("already walking... never
stops") y sumar `no pause before walking, no frozen character`.

## Guinos de Home Alone (para elegir)

Despertador que no sono (tapado por la nieve) - "nos quedamos dormidos" -
corrida por la casa con valijas - conteo de cabezas que cuenta un muneco de
nieve como si fuera NODI - el grito "NODIII!" en el camino, manos en los
cachetes - NODI se despierta y llama "mama...?" - NODI salta en la cama
redonda de mama y papa - placa de titulo estilo afiche navideno de los 90,
"Proximamente".
