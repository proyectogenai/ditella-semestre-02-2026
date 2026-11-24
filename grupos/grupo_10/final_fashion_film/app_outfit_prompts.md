# App "Armá el outfit de Lourdes" — prompts de las prendas

Prototipo en Figma: https://www.figma.com/design/gVUmhVmixRV4y72sKwfoFQ

La app es una extensión del fashion film: Lourdes aparece con ropa básica y se le cambian el top, la parte de abajo, los zapatos, la cartera y un objeto con las flechitas. Al final se muestra su look armado, sobre la fiesta elegida.

## Cómo funciona (para que las imágenes encajen)

- **La imagen base** de Lourdes es vertical 1024 × 1536 px (2:3), parada de frente. Cada prenda se genera **sola, de frente y centrada**, como una foto de producto.
- **La página acomoda cada prenda sobre el cuerpo y le saca el fondo blanco**, así que no hace falta que la prenda salga alineada ni transparente.
- Fondo **blanco liso** (o transparente), sin sombras. No hace falta sacarlo.
- **Una sola imagen adjunta por prompt:** la base (`app_web/img/lourdes_base.png`), solo como referencia de estilo.
- Empezá por **la base** y **una o dos prendas** para probar que encajen antes de hacer las 34.

## Nombres de archivo

Guardalas en la carpeta `app_web/img/` con estos nombres: `lourdes_base.png`, `top_1_garden.png`, `bottom_4_rooftop.png`, `shoes_2_carnaval.png`, `bag_5_playa.png`, `obj_3_llaves.png`, etc. El número es el orden en que aparecen con las flechitas.

## Paso 1 — Lourdes en ropa básica

Adjuntá una imagen de Lourdes de frente (por ejemplo `lourdes_base.png` del parcial) y pegá:

**Archivo:** `app_web/img/lourdes_base.png`

```
01 — PURPOSE
Redraw the character in the attached image for a dress-up game screen. She is Lourdes. She must appear as the same character, standing in a neutral pose and wearing very simple basic clothes, so that other garments can be placed over her as separate layers.

02 — WHAT STAYS THE SAME (never change these)
Her short brown bob haircut. A black bandana with small white polka dots worn on her head like a headscarf: a triangular folded cloth covering the top of her head, tied in a small knot at the back of her head with two short pointed tails hanging. It is NOT a headband, NOT a bow on top of her head, and NOT worn around her neck. Her face, her body proportions and her drawing style.

03 — WHAT CHANGES
OUTFIT: a plain white strapless bandeau top (it covers only the chest, with no straps) and plain white shorts. Barefoot. No bag, no jewelry and nothing in her hands.
POSE: standing, seen exactly from the front, arms relaxed straight down at her sides with open hands, feet slightly apart, looking at the viewer with a small smile.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly. A slim, slightly angular figure with natural anatomy and a simple caricatured face: tiny dot eyes, expressive eyebrows, a small angular nose and a simple line for the mouth.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon. The bandeau top and the shorts are plain white.

06 — COMPOSITION
Full body, centered, filling about 90% of the height of a tall frame, with a small margin above the head and below the feet. Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look. NO bag. NO cup.
```

## Paso 2 — Las prendas

Un chat nuevo por prenda, con `app_web/img/lourdes_base.png` adjunta. Las cinco primeras de cada categoría son los looks del film (garden, carnaval, mar, rooftop y playa); las otras son extras con los colores de la paleta.

### Tops (remeras y corpiños)

**1. garden** — archivo: `app_web/img/top_1_garden.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a sleeveless fitted top with thin straps and a square neckline, in warm cream with a small green flower print. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**2. carnaval** — archivo: `app_web/img/top_2_carnaval.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a cropped blouse with long puffed sleeves and a small tie at the neckline, in a busy floral print of orange, violet and mustard flowers. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**3. mar** — archivo: `app_web/img/top_3_mar.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a cropped sleeveless top with blue and white stripes, tied in a knot at the front. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**4. rooftop** — archivo: `app_web/img/top_4_rooftop.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a simple black cropped tank top with thin straps. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**5. playa** — archivo: `app_web/img/top_5_playa.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a cream crochet triangle bikini top with thin ties. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**6. mostaza** — archivo: `app_web/img/top_6_mostaza.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a short-sleeved mustard yellow button-up shirt with thin warm cream piping, worn untucked. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**7. oliva** — archivo: `app_web/img/top_7_oliva.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a fitted olive green ribbed tank top. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**8. ladrillo** — archivo: `app_web/img/top_8_ladrillo.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: an off-the-shoulder brick red top with a small ruffle. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

### Parte de abajo (polleras y pantalones)

**1. garden** — archivo: `app_web/img/bottom_1_garden.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a long flowing A-line skirt in warm cream with a small green flower print, reaching the ankles. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**2. carnaval** — archivo: `app_web/img/bottom_2_carnaval.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: high-waisted wide-leg trousers in a busy floral print of orange, violet and mustard flowers. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**3. mar** — archivo: `app_web/img/bottom_3_mar.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: high-waisted wide-leg trousers in plain warm white. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**4. rooftop** — archivo: `app_web/img/bottom_4_rooftop.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a long dark red skirt with a high side slit, reaching the ankles. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**5. playa** — archivo: `app_web/img/bottom_5_playa.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a long orange floral wrap sarong skirt tied at the hip, with a high side slit. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**6. naranja** — archivo: `app_web/img/bottom_6_naranja.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pleated burnt orange midi skirt reaching mid-calf. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**7. oliva** — archivo: `app_web/img/bottom_7_oliva.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: high-waisted wide-leg olive green trousers. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**8. azul** — archivo: `app_web/img/bottom_8_azul.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: high-waisted straight dusty blue-grey jeans. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. 

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

### Zapatos

**1. garden** — archivo: `app_web/img/shoes_1_garden.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of brown leather flat sandals with thin straps. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw both shoes side by side, seen from the front, with a small gap between them.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**2. carnaval** — archivo: `app_web/img/shoes_2_carnaval.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of golden high-heeled shoes. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw both shoes side by side, seen from the front, with a small gap between them.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**3. mar** — archivo: `app_web/img/shoes_3_mar.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of flat black leather sandals. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw both shoes side by side, seen from the front, with a small gap between them.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**4. rooftop** — archivo: `app_web/img/shoes_4_rooftop.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of black flat sandals with an ankle strap. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw both shoes side by side, seen from the front, with a small gap between them.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**5. playa** — archivo: `app_web/img/shoes_5_playa.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of brown lace-up gladiator sandals tied up the ankles. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw both shoes side by side, seen from the front, with a small gap between them.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**6. ladrillo** — archivo: `app_web/img/shoes_6_ladrillo.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of brick red Mary Jane ballet flats. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw both shoes side by side, seen from the front, with a small gap between them.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**7. crema** — archivo: `app_web/img/shoes_7_crema.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of warm cream canvas sneakers. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw both shoes side by side, seen from the front, with a small gap between them.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**8. marron** — archivo: `app_web/img/shoes_8_marron.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of brown leather ankle boots with a low heel. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw both shoes side by side, seen from the front, with a small gap between them.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

### Carteras

**1. garden** — archivo: `app_web/img/bag_1_garden.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a small brown leather shoulder bag with a flap, a gold clasp and a thin strap. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Show the whole bag with its strap as a loop above it.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**2. carnaval** — archivo: `app_web/img/bag_2_carnaval.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a round woven straw bag with a short strap. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Show the whole bag with its strap as a loop above it.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**3. mar** — archivo: `app_web/img/bag_3_mar.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a navy blue canvas shoulder bag with a long strap. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Show the whole bag with its strap as a loop above it.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**4. rooftop** — archivo: `app_web/img/bag_4_rooftop.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a small black shoulder bag with a thin chain strap. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Show the whole bag with its strap as a loop above it.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**5. playa** — archivo: `app_web/img/bag_5_playa.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a large woven straw tote bag with two long handles. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Show the whole bag with its two handles as a loop above it.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

### Objetos de las fiestas (los que se le pierden en el film)

**1. sombrilla** — archivo: `app_web/img/obj_1_sombrilla.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a closed white lace parasol with a wooden handle. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw only the object, no hand.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**2. sombrero** — archivo: `app_web/img/obj_2_sombrero.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a wide-brimmed straw hat with a dark band, held by its brim. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw only the object, no hand.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**3. llaves** — archivo: `app_web/img/obj_3_llaves.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a small bunch of keys with a red pompom keychain. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw only the object, no hand.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**4. antiparras** — archivo: `app_web/img/obj_4_antiparras.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a pair of swimming goggles with blue lenses, held by the strap. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw only the object, no hand.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

**5. zapato** — archivo: `app_web/img/obj_5_zapato.png`

```
01 — PURPOSE
A single clothing item for a dress-up game, drawn alone as a flat illustration, like a product picture. The attached image shows the character Lourdes only as a STYLE reference: copy its line and color style, but do NOT draw any person.

02 — THE ITEM
Draw ONLY this item: a golden high-heeled shoe, held by the heel. Show the whole item, seen from the front, centered and not cropped, with some empty margin around it. Draw only the object, no hand.

03 — WHAT MUST NOT APPEAR
NO person, NO face, NO head, NO hair, NO skin, NO arms, NO legs, NO hands, NO mannequin and NO other clothing. Only the item itself.

04 — STYLE
Flat European editorial illustration in the look of "The Parisianer" (Éditions de la Martinière): thin, dark, slightly irregular hand-inked pen outline (natural hand wobble, NOT perfectly smooth, NOT thick, NOT glossy) and solid flat matte color fills applied as clean shapes inside the lines. NO shading gradients, NO cel-shading highlights, NO gloss, NO painterly texture, NO paper grain, NO cast shadow, NO anime look. Match the drawing style, line and colors of the attached image exactly.

05 — PALETTE
Use flat matte colors from this palette plus the dark ink line: mustard yellow, brick red, olive/forest green, burnt orange, dusty blue-grey, warm cream, plus the black of the head scarf and the brown of the hair. The garment may also use the colors and the print described for it. NO neon.

06 — COMPOSITION
Portrait format 1024x1536px (2:3). Transparent background if possible, otherwise a perfectly plain pure white background. No ground, no floor, no shadow.

07 — EXCLUSIONS
NO text. NO logos. NO watermark. NO photorealism. NO 3D rendering look.
```

## Después de generarlas

Guardalas en `app_web/img/` con el nombre exacto de cada prompt. La página las detecta sola: si una imagen no está, muestra una prenda de color de prueba.
