# Transiciones entre escenas (Vizcom)

Descubrimiento del grupo: en Vizcom se pueden **conectar dos imágenes** (imagen de
inicio e imagen final), y entre las dos pasa algo por delante de la cámara que la
tapa y cambia la escena. Es el tipo de corte que se ve en un tráiler de moda como
*El diablo viste a la moda*: algo cruza el cuadro, tapa todo y aparece la escena
siguiente.

No se usa en todos los planos, porque quedaría raro: solo en los **cambios de
escena** y en un cambio dentro del carnaval. Los demás cortes son cortes comunes.

## Cómo se usa

1. En el bloque *Animate* de Vizcom, cargá la **imagen de inicio** (la última de
   la escena que termina) y la **imagen final** (la primera de la que sigue).
2. Pegá el prompt de la transición.
3. Generá, bajá el clip (5 segundos) y guardalo con el nombre de la tabla.
4. En la edición, el clip de la transición **reemplaza** los dos planos: se
   corta justo cuando lo que pasa tapa todo el cuadro.

Cada transición usa algo que **pertenece a la fiesta a la que vamos**, así el
objeto que tapa ya anuncia la escena siguiente.

| # | De → a | Qué tapa la cámara | Archivo |
|---|---|---|---|
| T1 | 9 → 10 (garden → carnaval) | Una bailarina con un tocado enorme de plumas | `trans_9_10_garden_carnaval.mp4` |
| T2 | 17 → 18 (carnaval baile → salida) | El abanico de plumas de una bailarina | `trans_17_18_carnaval_salida.mp4` |
| T3 | 18 → 19 (carnaval → barco) | Un músico con traje de lino blanco | `trans_18_19_carnaval_barco.mp4` |
| T4 | 27 → 28 (barco → rooftop) | Una hoja grande de planta | `trans_27_28_barco_rooftop.mp4` |
| T5 | 36 → 37 (rooftop → playa) | Una tela naranja que vuela, como el pareo | `trans_36_37_rooftop_playa.mp4` |

## Lo que tienen que cumplir los planos conectados

- **Los planos de caminata (9, 10, 18, 19, 27, 28, 36 y 37)** tienen que estar
  hechos con la plantilla de caminata actual: Lourdes de perfil, de izquierda a
  derecha, **exactamente en el centro del cuadro**, midiendo el 40% del alto y
  con los pies al 75% del alto. Así, cuando la transición termina, ella queda en
  el mismo lugar.
- El **plano 17** es el último de la escena del carnaval: Lourdes bailando, sin
  un zapato y rodeada de gente.

## Prompts

Todos terminan con la misma regla de estilo. Copiá el bloque completo.

### T1 — 9 → 10 (garden → carnaval)

Imagen de inicio: `plano_09_caminata_garden_salida.png` · Imagen final: `plano_10_caminata_carnaval_entrada.png`

```
A smooth transition from the first image to the last image, with a locked camera. In the first scene, Lourdes walks from left to right in strict side profile through the garden. Then a carnival dancer with a huge orange and red feathered headdress steps in very close to the camera and her feathers completely fill the whole frame for a moment, hiding everything. When the feathers move away, the scene has changed: it is the carnival street of the last image, and Lourdes walks from left to right in strict side profile, in the same position at the center of the frame. Keep the flat hand-drawn illustration style, outlines, flat matte colors, outfits and faces exactly as in the images: tiny black dot eyes, no eyelashes, no blush, not anime. NO 3D, NO shading, NO camera shake, no music or voices, no text.
```

### T2 — 17 → 18 (carnaval: del baile a la salida)

Imagen de inicio: `plano_17_closeup_ropa_carnaval.png` · Imagen final: `plano_18_caminata_carnaval_salida.png`

```
A smooth transition from the first image to the last image, with a locked camera. In the first scene, Lourdes dances in the crowd of a carnival street. Then a dancer's giant feather fan sweeps across the frame, very close to the camera, and completely covers Lourdes and the whole frame for a moment. When the fan moves away, the scene has changed: it is the wider carnival street of the last image, and Lourdes walks from left to right in strict side profile, in the exact center of the frame. Keep the flat hand-drawn illustration style, outlines, flat matte colors, outfits and faces exactly as in the images: tiny black dot eyes, no eyelashes, no blush, not anime. NO 3D, NO shading, NO camera shake, no music or voices, no text.
```

### T3 — 18 → 19 (carnaval → barco)

Imagen de inicio: `plano_18_caminata_carnaval_salida.png` · Imagen final: `plano_19_caminata_mar_entrada.png`

```
A smooth transition from the first image to the last image, with a locked camera. In the first scene, Lourdes walks from left to right in strict side profile along a carnival street. Then a street musician in a white linen suit walks in front of the camera, very close, and the white fabric of his suit completely fills the whole frame for a moment, hiding everything. When he moves away, the scene has changed: it is the sunny dock next to the white boat of the last image, and Lourdes walks from left to right in strict side profile, in the same position at the center of the frame. Keep the flat hand-drawn illustration style, outlines, flat matte colors, outfits and faces exactly as in the images: tiny black dot eyes, no eyelashes, no blush, not anime. NO 3D, NO shading, NO camera shake, no music or voices, no text.
```

### T4 — 27 → 28 (barco → rooftop)

Imagen de inicio: `plano_27_caminata_mar_salida.png` · Imagen final: `plano_28_caminata_rooftop_entrada.png`

```
A smooth transition from the first image to the last image, with a locked camera. In the first scene, Lourdes walks from left to right in strict side profile along the deck of a boat in daylight. Then a big green plant leaf swings in front of the camera, very close, and completely fills the whole frame with green for a moment, hiding everything. When the leaf moves away, the scene has changed: it is the rooftop terrace before dawn of the last image, and Lourdes walks from left to right in strict side profile, in the same position at the center of the frame. Keep the flat hand-drawn illustration style, outlines, flat matte colors, outfits and faces exactly as in the images: tiny black dot eyes, no eyelashes, no blush, not anime. NO 3D, NO shading, NO camera shake, no music or voices, no text.
```

### T5 — 36 → 37 (rooftop → playa)

Imagen de inicio: `plano_36_caminata_rooftop_salida.png` · Imagen final: `plano_37_caminata_playa_entrada.png`

```
A smooth transition from the first image to the last image, with a locked camera. In the first scene, Lourdes walks from left to right in strict side profile across a rooftop terrace before dawn. Then a long piece of orange fabric, like a sarong, blows in front of the camera, very close, and completely fills the whole frame with orange for a moment, hiding everything. When the fabric flies away, the scene has changed: it is the beach at sunrise of the last image, and Lourdes walks from left to right in strict side profile, in the same position at the center of the frame. Keep the flat hand-drawn illustration style, outlines, flat matte colors, outfits and faces exactly as in the images: tiny black dot eyes, no eyelashes, no blush, not anime. NO 3D, NO shading, NO camera shake, no music or voices, no text.
```

## Si Vizcom no resuelve bien la transición

Probá con dos clips en vez de uno: el primero (la escena que termina) pidiéndole
que **al final algo tape todo el cuadro**, y el segundo (la escena que empieza)
pidiéndole que **al principio lo que tapaba se aleje**. En la edición los pegás
justo en el momento en que el cuadro está tapado. No sé qué tan bien lo resuelve
Vizcom, así que conviene probar primero con la T1.
