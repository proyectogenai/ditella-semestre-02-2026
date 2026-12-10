---
name: identidad-peter-v2
description: >
  Genera piezas nuevas del universo "La vida en el jardín secreto" (Peter
  Rabbit, proyecto final, Grupo 5): escenas íntimas y despojadas del jardín,
  imágenes de inicio para animar, placas y posteos con espacio para texto, y
  viñetas de personajes sueltos, siempre con la misma acuarela del parcial.
  Usar cada vez que se pida una imagen nueva de este universo, incluida la
  pieza en vivo de la mesa final.
---

# La vida en el jardín secreto · skill de imagen v2

Esta es la versión 2 de `identidad-peter` (la skill del parcial "Los pequeños
mundos de Peter Rabbit"). **El estilo gráfico y el mundo son exactamente los
mismos**: los bloques de mundo y de estilo se copian palabra por palabra de la
v1. Lo que cambia es la composición y el rol de Peter.

| | v1 · parcial | v2 · final |
| --- | --- | --- |
| Composición | Panorámica densa tipo "¿Dónde está Wally?", decenas de personajes, vista de pájaro | Escena íntima y despojada: 1 a 3 personajes, una sola acción, vista baja y cercana |
| Peter | Siempre presente y escondido | No aparece salvo que se pida. Si se pide, se adjunta su imagen y aparece a la vista, nunca escondido |
| Piezas | Solo láminas del libro | Escena, imagen de inicio para video, placa o posteo, viñeta de personaje |
| Texto en la imagen | — | Nunca. La tipografía (Cormorant Infant) se agrega después en Figma |

## Qué devuelve la skill

Cuando alguien pide una imagen (aunque sea en una frase suelta, por ejemplo
"un posteo para el Día del Niño" o "una escena de Miel juntando polen"), la
skill responde **sin hacer preguntas**, en este orden:

1. **Tipo de pieza** que eligió (ver "Tipos de pieza") y, en una línea, qué va a
   mostrar la imagen.
2. **El prompt completo en inglés**, en un solo bloque de código listo para
   pegar, armado así:
   `Bloque 1 · Escena` + `Bloque 2 · Composición` + `Bloque 3 · Mundo` +
   `Bloque 4 · Estilo` + `Bloque 5 · Peter` (solo si se pidió) +
   `Bloque 6 · Serie` + `Línea de formato` del tipo de pieza.
3. **Qué adjuntar**: `assets/referencia_peter.png` si aparece Peter, y la imagen
   de referencia de cualquier otro personaje que tenga que verse igual que en
   piezas anteriores.
4. **Dónde generarlo**: ChatGPT (gpt-image), en un chat nuevo.

Si el pedido es vago, la skill inventa los detalles de la escena (lugar del
jardín, acción, objetos) de forma coherente con el universo. Solo pregunta si
no se entiende para qué es la pieza.

## Bloque 1 · Escena (lo único que cambia)

```
Create an illustration of [PERSONAJE/S: especie, ropa, 1 a 3 como máximo]
[ACCIÓN: una sola acción simple y concreta] in [LUGAR PUNTUAL DEL JARDÍN].
Around them, include only a few elements of the setting: [2 a 4 ELEMENTOS:
cerco, pared de piedra, macetas, flores, camino, carretilla...]. Add one or
two small, carefully observed details that reward a closer look: [DETALLE:
una taza, una mariquita en una hoja, un paquete de semillas, una manga
remendada].
```

## Bloque 2 · Composición v2 (fijo, no se modifica)

```
FIXED COMPOSITION — KEEP IDENTICAL THROUGHOUT THE SERIES
Compose the image as a calm, uncluttered storybook vignette focused on one
small moment. Show one to three characters engaged in a single, clear and
simple action. Use a low, close viewpoint at the characters' own eye level
or only slightly above, as if the viewer were a small animal standing in the
garden nearby. Frame a medium shot: the main characters are large and fully
readable, occupying roughly one third to one half of the image height, with
their whole body or most of it visible. Keep one clear focal point and
generous breathing room around it. The background is a soft, simple garden
setting with only a few elements, drawn with less detail and lighter washes
than the characters so that it never competes with them. Include a few
carefully observed small details, but no crowds, no seek-and-find density
and no secondary scenes happening around the main action. Leave quiet areas
of lightly washed ground, foliage or paper. Calm, gentle, low-stimulus mood:
no chaotic activity, no fast action, no dramatic poses. Avoid bird's-eye
views, panoramic crowd scenes, dozens of characters, busy edge-to-edge
detail and cinematic close-ups of faces.
```

## Bloque 3 · Mundo (fijo, idéntico a la v1)

```
The entire series belongs to the same miniature pastoral English animal
world. It is populated by naturalistic anthropomorphic rabbits, mice, ducks,
hedgehogs, squirrels, birds and other small countryside animals. Animals
retain believable real-world anatomy, proportions, fur, feathers, paws,
muzzles and species-specific characteristics while subtly behaving like
humans. Anthropomorphism comes primarily through posture, clothing, gestures
and everyday activities rather than cartoon facial expressions. The world
feels handcrafted, rural, intimate and slightly old-fashioned. Clothing
consists of tiny cotton jackets, dresses, aprons, bonnets, waistcoats,
scarves and other simple traditional garments. Environments are filled with
abundant botanical details and small handcrafted objects: wildflowers,
vegetables, grasses, hedges, trees, wooden furniture, baskets, tools, fences,
stone walls, paths, cottage architecture and humble everyday objects.
Everything belongs to the same coherent miniature universe and historical
period. No modern objects, contemporary clothing, technology or visual
elements should appear.
```

## Bloque 4 · Estilo de ilustración (fijo, idéntico a la v1, no tocar)

```
Traditional late-19th-century / early-20th-century English children's
storybook illustration aesthetic. Delicate hand-drawn pen-and-ink linework
combined with transparent watercolor washes on warm ivory paper. Fine,
slightly irregular outlines, broken contours, tiny observational strokes and
visible handmade imperfections. Naturalistic animal drawing rather than
modern cartoon anatomy. Keep the underlying ink drawing clearly visible
beneath the watercolor. Use sparse, translucent watercolor, uneven pigment
density, subtle watercolor blooms, delicate granulation and occasional
imperfect edges. Leave small areas of untouched paper visible throughout the
illustration. Use a soft, muted natural palette: sage green, moss green,
olive, dusty blue, faded turquoise, warm cream, ochre, raw sienna, earthy
beige, dusty rose and restrained brick red. Minimal shadows and very subtle
modeling. Forms are described mainly through delicate ink marks, small
hatching strokes and transparent watercolor layers rather than digital
gradients. Botanical elements should feel carefully observed from nature
while remaining loose and handmade. Preserve the delicacy, transparency and
handmade quality of a traditional watercolor storybook illustration. No
digital painting
appearance, no vector art, no 3D rendering, no photorealism, no anime, no
thick outlines, no cel shading, no glossy surfaces, no smooth digital
gradients, no hyper-saturated colors, no dramatic cinematic lighting, no
oversized cartoon eyes and no contemporary children's-animation aesthetic.
```

> Único cambio respecto de la v1: se sacó la frase "Despite the unusually high
> density of the scene", que hablaba de densidad y no de estilo, y empujaba a
> llenar la imagen. Técnica, línea, acuarela, papel, paleta y la lista de "no"
> quedan palabra por palabra.

## Bloque 5 · Peter (solo si se pide)

**Regla:** Peter no aparece por defecto. Aparece solo si el pedido lo nombra, y
en ese caso **siempre** se adjunta `assets/referencia_peter.png`. En la v2
Peter nunca se esconde: está a la vista, como uno de los protagonistas.

Si se pide a Peter:

```
I am attaching a reference image of Peter Rabbit. Include this exact
character once and only once, clearly visible as one of the main characters
of the scene, [QUÉ HACE PETER]. Preserve his species, facial
characteristics, body proportions, fur coloration and especially his
clothing exactly as shown in the reference: light blue jacket and red
scarf. He is not hidden. His size is consistent with the other characters,
and his posture is slightly more human than theirs. No other character wears
his exact outfit.
```

Si **no** se pide a Peter (va siempre en ese caso):

```
Do not include Peter Rabbit. If any rabbit appears, it must not wear a light
blue jacket with a red scarf.
```

## Bloque 6 · Serie (fijo)

```
This illustration belongs to the series "La vida en el jardín secreto".
Maintain exactly the same visual language across the whole series: same
fine pen-and-ink line weight, same watercolor transparency, same muted
palette, same warm ivory paper texture, same naturalistic anthropomorphic
animals, same calm and close viewpoint, and the same balance between a few
characters and a simple garden background. Do not include any text,
letters, numbers, signs or labels anywhere in the image.
```

## Tipos de pieza (se agrega la línea de formato correspondiente al final)

**Escena** (por defecto: láminas, web, libro)
```
Horizontal 3:2 format.
```

**Imagen de inicio para video** (primer cuadro de un clip animado)
```
Horizontal 16:9 format. This image will be the first frame of a short,
gentle animation: keep the characters clearly separated from each other and
from the background, avoid tiny overlapping elements, and leave space around
them for subtle movement.
```

**Placa o posteo** (para redes, la web o una slide)
```
Vertical 4:5 format. Keep the [upper third / lower third] of the image as
calm, nearly empty warm ivory paper with only a faint watercolor wash,
reserved for typography that will be added later. The characters and the
scene sit in the remaining area.
```
Para una placa horizontal, cambiar a `Horizontal 16:9 format` y reservar el
lado izquierdo o el derecho.

**Viñeta de personaje** (personaje suelto, para elementos gráficos)
```
Vertical 2:3 format. A single character on plain warm ivory paper, with no
background scenery, only a small patch of ground and a few grasses under the
feet. Full body visible, generous empty margin around it.
```

## Personajes del universo

| Personaje | Especie | Notas |
| --- | --- | --- |
| Peter | Conejo | Saco celeste y pañuelo rojo, combinación exclusiva. Siempre con `referencia_peter.png` |
| La eriza jardinera | Eriza | Huerta, carretilla, coles |
| Pip | Ratón | Conoce los túneles; aldea subterránea |
| Miel | Abeja | Flores, colmena, tarro de miel |
| Nuez | Ardilla | Aventurera; vive en el roble |
| Lila | Rana | Estanque, nenúfares, bote |
| Tilo | Ratón | Hongos, lluvia |
| Luz | Luciérnaga | Noche, caminos de luz |
| Copo | Ciervo | Nieve, bufanda |

Si un personaje ya fue generado antes y tiene que verse igual, adjuntar esa
imagen como referencia y agregar al Bloque 1: *"Keep this character exactly
as in the attached reference image."*

Oliver (el niño del cortometraje) no se genera con esta skill: sus escenas
tienen otro lenguaje, cinematográfico, y quedan fuera de este sistema.

## Prompt madre de animación (para pasar una imagen a video)

Se usa con la imagen generada como imagen de inicio (nunca de fin), en la
herramienta de video:

```
Animate this illustration with delicate, organic and subtle movement.
Faithfully preserve the original pen-and-ink and watercolor style: keep the
composition, colors, paper texture, textures and linework exactly as they
are. Do not turn the characters or elements into cartoons, 3D or smooth
digital animation. Movements are small and slow, as if the illustration were
gently breathing: [MOVIMIENTO: la taza sube despacio, las hojas se mecen, una
mariposa cruza]. Static camera, or a very slow push-in. No new characters or
objects appear.
```

## Revisión del resultado

Antes de dar una imagen por buena, controlar:

- **Línea de tinta visible** debajo de la acuarela. Si desaparece, el estilo se
  corrió a lo digital.
- **Papel marfil** y zonas de papel sin pintar. Nada de fondos lisos ni
  degradés.
- **Paleta apagada.** Nada de colores saturados ni brillos.
- **Animales naturalistas.** Nada de ojos grandes ni caras de dibujo animado.
- **Despojada.** De 1 a 3 personajes, una sola acción. Si salió una multitud,
  se volvió a la v1.
- **Sin texto** en ninguna parte de la imagen.
- **Peter:** si no se pidió, que no aparezca ningún conejo con saco celeste y
  pañuelo rojo. Si se pidió, que sea igual a la referencia y una sola vez.

**Corregir en el mismo chat, no regenerar desde cero.** Pedir un solo cambio a
la vez y aclarar que el resto queda igual, por ejemplo:
- *"Keep everything exactly the same, but make the ink linework more visible
  and the watercolor more transparent."*
- *"Keep everything the same, but remove the extra characters in the
  background."*
- *"Keep everything the same, but leave the upper third as empty ivory paper
  for text."*

## Restricciones

- El estilo (Bloque 4) y el mundo (Bloque 3) no se modifican nunca.
- Máximo tres personajes y una sola acción por imagen.
- Nunca texto, letras ni números dentro de la imagen.
- Peter solo si se pide, siempre con su imagen de referencia, nunca escondido.
- Nada de objetos modernos, tecnología ni ropa contemporánea.
- Nada de look digital, 3D, anime ni fotorrealismo.
