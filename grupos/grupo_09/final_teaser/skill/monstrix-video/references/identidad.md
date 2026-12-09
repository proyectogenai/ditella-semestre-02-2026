# Identidad visual de La Familia Monstrix (para video)

Copia propia de la skill de video, tomada de `familia-monstrix` el 12/11/2026.
Tiene solo lo que hace que NODI y su familia se vean como son y que el mundo
se vea como es. NO tiene nada del juego de buscar (dificultad, multitudes,
parecidos, trampas, nidos, imanes, escondites, personajes chiquitos): en
video los personajes son protagonistas y la camara se acerca.

Desde ahora esta es la fuente para la skill de video. Si cambia una ficha
aca, no hace falta tocar `familia-monstrix` (y al reves).

Imagenes de referencia (se adjuntan en cada frame inicial donde entra el
personaje): `assets/nodi_v2.jpeg` y `assets/personajes/` (mama, papa,
hermana, hermano, abuelo, mejor_amiga).

---

## 1. Reglas de identidad
- **Gen comun (familia Monstrix)**: tres ojos (dos redondos blancos con
  pupila negra + un tercero mas chico, centrado y un poco mas alto), nariz
  negra redonda, orejas de gato y pelo que cubre todo el cuerpo. Lo tienen los
  seis Monstrix; la mejor amiga no (dos ojos, nariz de corazon, orejas
  chiquitas redondas arriba de la cabeza).
- **Colmillos (herencia paterna)**: abuelo 2, papa 2, NODI 2, hermana 1,
  hermano mayor 2 (solo visibles cuando se rie a carcajadas); mama ninguno.
  Cuelgan SOLO debajo de la linea de la boca, sin manchas claras encima.
- **Color y accesorio**: cada uno tiene su color de pelo (el hex de la ficha,
  que no se cambia) y un accesorio rojo propio. El rojo es el color de la
  familia.
- Lo no definido en una ficha es igual que en NODI.
- Ojos siempre redondos con pupila negra, nunca completamente negros ni de
  otro color.
- Nunca cambiar edad, color ni rasgos entre tomas; nunca inventar familiares;
  nunca mezclar rasgos de dos personajes.
- Gestos: los de la ficha. Un gesto fuera de ficha solo si el guion de la
  historia lo pide como excepcion, y solo en esa toma.
- En los prompts nunca va el nombre de un personaje: se copia su descripcion.

## 2. Forma fija: nunca deformar a un personaje
Cada personaje mantiene SIEMPRE su forma, sus proporciones y los rasgos de su
ficha: misma relacion cabeza-cuerpo, mismo tipo de cuerpo, mismos ojos,
orejas, nariz, boca y accesorio. Lo unico que cambia es la pose, el angulo y
la perspectiva. En video vale para cada cuadro: se mueve, pero no cambia de
forma.
- Un personaje puede ir tapado (una manta, un objeto delante) si la toma lo
  pide; lo que nunca cambia es su forma: el cuerpo no se adapta a nada.
  (La regla de no tapar era del libro de buscar, no del video. 13/11/2026.)
- Vocabulario permitido para ubicar: *sitting, standing, resting, leaning
  against, next to, among, between, lying*.
- Vocabulario PROHIBIDO en toda frase sobre un personaje (fichas, prompts y
  negatives), y mejor evitarlo en todo el prompt: *squeezed, squished,
  smushed, pressed, pushed into, crushed, crammed, stuffed, wedged,
  sandwiched, shoved, buried, half-buried, sunk, sinking, tucked into,
  folded, curled into, blend into, blending in, melting into, merged with,
  chibi, stylized proportions, exaggerated proportions*. En castellano
  tampoco: nada de "hundido", "encajado", "aplastado", "enterrado",
  "apretado". Para manos sobre la cara: *hands on his cheeks, holding his
  cheeks*, nunca *pressed*.
- Los negatives de deformacion nombran el resultado, no la accion: "no
  distorted bodies, no changed proportions", nunca "no squeezed figures".

## 3. Universo visual
- Mundo invernal de fantasia para monstruos peludos: todo regordete y
  redondeado, sin bordes duros ni puntas, nunca terrorifico.
- **Textura**: piso, faroles, arboles, techos, muebles, objetos y ropa
  cubiertos de felpa suave con fibra visible. Nunca fieltro plano.
- **Paleta cerrada**: celeste hielo #91d3eb, blanco nieve, azul, celestes
  profundos, violeta, lila, rosa y el rojo familiar. Nunca marron, tierra,
  beige, gris, oliva, naranja ni verde.
- **Objetos que de por si salen de la paleta** (naranjas, zapallos,
  zanahorias, verduras verdes, pan dorado, madera, cajones, arpillera): no se
  piden, o se piden con un color de la paleta escrito ("lilac pumpkins",
  "plush violet crates").
- **Nada dorado brillante en el escenario** (ni aranas de luces doradas, ni
  marcos, ni adornos). La luz si puede ser calida (ambar). El unico dorado
  permitido es el collar de la mejor amiga.
- La paleta rige para el escenario. Lo que llevan los personajes segun su
  ficha va tal cual (el saco crema y el baston de madera del abuelo, las
  botas oscuras de papa).
- El rojo aparece en muchos elementos a la vez, nunca como unico acento.
- **Pelaje liso**: de ningun pelaje sobresalen puntos, picos, puas, bolitas,
  motas, botones ni brillos.
- **Lexico**: si una palabra saca algo fuera de estilo, se cambia ("felt" ->
  "fluffy plush fur"; "tower" -> "soft rounded tower").
- **Interiores con techo**: la casa y todo edificio se ven desde ADENTRO,
  con techo completo; nunca como corte de casa de munecas. Nieve solo
  afuera, vista por las ventanas.
- **Luz**: dia invernal blanco y suave + centros calidos ambar (faroles,
  ventanas, lamparas). Nunca fuego.
- **Nada en el aire** salvo la nieve que cae afuera. Un salto de alegria
  sale del piso (o del colchon) y vuelve.
- **Sin texto** en ningun cuadro: titulos y placas van en el montaje.

## 4. Fichas

### NODI (protagonista) · `assets/nodi_v2.jpeg`
- 12 anos · hijo del medio · pelo celeste hielo #91d3eb
- Cabeza grande; tres ojos; sin cejas; nariz negra redonda; orejas de gato
- Sonrisa con dos colmillos que cuelgan SOLO debajo de la linea de la boca
- Regordete, sin cuello · bufanda roja en los hombros + orejeras rojas peludas
- Gestos: feliz aplaude / muy contento salta / nervioso agarra su bufanda /
  no sabe que hacer se toca las orejeras / triste se cubre la cara
```
A 12-year-old furry monster. Fur: ice blue #91d3eb covering his whole body. Face: a big head; two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; no eyebrows; a round black nose; cat ears. Mouth: a smile with two small fangs hanging only below the mouth line; no light spots or marks above the mouth. Body: chubby, no neck. Outfit: a red scarf wrapped around his shoulders and red fluffy earmuffs.
```

### Mama · `assets/personajes/mama.jpg`
- 48 anos · pelo violeta #b39ad1 · cachetes marcados
- Boca sonriente cerrada, sin dientes, sin colmillos
- Cuerpo alargado, patas cortas · cartera roja colgada del brazo (nunca suelta)
- Gestos: enojada aprieta los punos y los dientes / feliz abre la boca y los ojos
```
A 48-year-old furry monster. Fur: violet #b39ad1 covering her whole body. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; cat ears; a round black nose; full rounded cheeks. Mouth: a closed smile, no visible teeth, no fangs. Body: elongated, with short legs. Outfit: a red handbag hanging from her arm by its strap.
```

### Papa · `assets/personajes/papa.jpg`
- 50 anos · pelo azul #74A8BC · bigote gris azulado tupido · cara seria
- Boca seria y recta, dos colmillos solo abajo
- Panzon, sin cuello · panuelo rojo al cuello + overol violeta + botas oscuras
- Gestos: pensativo juega con su bigote / cansado se lleva las manos a la cabeza
```
A 50-year-old furry monster. Fur: blue #74A8BC covering his whole body. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; cat ears; a round black nose; a thick grayish-blue mustache; a serious face. Mouth: serious and straight, with two fangs hanging only below the lower line, no fangs on top. Body: a big round belly, no neck. Outfit: a red neckerchief tied at the neck, violet work overalls with a front pocket, and dark boots.
```

### Hermana menor · `assets/personajes/hermana.jpg`
- 6 anos · pelo lila #b0bcf5 · hoyuelos
- Siempre sonrie; UN solo colmillo, abajo
- Gordita, patas cortas · tutu rojo
- Gestos: alegria baila / triste llora
```
A 6-year-old furry monster. Fur: lilac #b0bcf5 covering her whole body. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; cat ears; a round black nose; dimples. Mouth: always smiling, with a single fang showing, hanging only below the lower line. Body: chubby, with short legs. Outfit: a red tutu.
```

### Hermano mayor · `assets/personajes/hermano.jpg`
- 19 anos · pelo celeste profundo #5eafd5 · ojos entrecerrados · cejas finas
- Sonrisa leve sin colmillos (solo se ven cuando se rie a carcajadas)
- Complexion media · corbata roja (siempre visible: es lo que lo separa de papa)
- Gestos: estresado llora / contento se rie a carcajadas
```
A 19-year-old furry monster. Fur: deep sky blue #5eafd5 covering his whole body. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them, all three half-closed; cat ears; a round black nose; thin eyebrows; a thoughtful expression. Mouth: a slight, subtle closed smile with no fangs showing (his two fangs show only when he laughs out loud with his mouth open). Body: medium build, two arms and two legs. Outfit: a red tie.
```

### Abuelo · `assets/personajes/abuelo.jpg`
- 72 anos · pelo azul lavanda #8a90c8 + blanco esponjoso en hocico, menton y
  pecho como barba · orejas de gato erguidas · cejas blancas tupidas
- Sonrisa leve, un colmillo visible abajo
- Regordete · saco tejido crema con botones de madera, pantalon azul marino,
  mitones rojos, botas rojas y baston de madera clara
- Gestos: pensativo se agarra la cabeza / enojado levanta los brazos y el baston
```
A 72-year-old furry monster. Fur: lavender blue #8a90c8 on his head, ears and body, with fluffy white fur on his muzzle, chin and chest like a big soft beard. Face: two round white eyes with black pupils plus a smaller third eye centered between and slightly above them; upright cat ears (not drooping); a round black nose; bushy white eyebrows. Mouth: a slight, subtle smile with a fang hanging only below the mouth line. Body: chubby, with short legs. Outfit: a cream cable-knit cardigan with wooden buttons, navy blue trousers, red mittens, red boots, and a light wooden walking cane.
```

### Mejor amiga · `assets/personajes/mejor_amiga.jpg`
- 11 anos · NO es Monstrix · pelo rosa #e08dca
- SOLO dos ojos de caricatura, sin tercer ojo; nariz de corazon; orejas
  chiquitas redondeadas arriba de la cabeza
- Sonrisa ancha sin colmillos ni dientes · gordita, sin cuello
- Collar dorado delicado con un dije rojo chiquito
- Gestos: feliz da saltitos / triste hace un pucherito
```
An 11-year-old furry monster, not part of the three-eyed family. Fur: pink #e08dca covering her whole body. Face: only two round white cartoon eyes with black pupils (no third eye, not human eyes); a heart-shaped nose; tiny rounded ears on top of her head (not on the sides). Mouth: a wide smile, no fangs, no teeth. Body: chubby, no neck. Accessory: a delicate gold necklace, a thin chain with a tiny red pendant.
```

### Gestos en ingles
| Personaje | Gestos |
|---|---|
| NODI | happy: clapping · very happy: jumping · nervous: holding his scarf · unsure: touching his earmuffs · sad: covering his face |
| Mama | angry: clenched fists and clenched teeth · happy: mouth and eyes wide open |
| Papa | thoughtful: playing with his mustache · tired: hands on his head |
| Hermana | joyful: dancing · sad: crying |
| Hermano | stressed: crying · happy: laughing out loud, mouth open, fangs showing |
| Abuelo | thoughtful: holding his head · angry: raising his arms and his cane |
| Mejor amiga | happy: little hops · sad: a small pout |

---

## 5. Bloques canonicos (se copian TAL CUAL)

### STYLE BLOCK
```
STYLE: 3D style, smooth softened shapes, barely pointy, not realistic, furry. PALETTE: ice blue (#91d3eb), snow white and blue as the base, with the characters' colors spread across the landscape (violet, lilac, pink, deep sky blues); red appears on many elements at once, never as a single standout accent. REFERENCES: Pixar style, round kawaii cartoon characters, cozy winter world, 3D animated film still. QUALITY: high quality, smooth clean textures, professional animation lighting, no text, no logos.
```

### RENDER ANCHOR
Inmediatamente despues del STYLE BLOCK. En una edicion dentro del mismo chat,
los dos se reemplazan por `Keep the same style as before.`
```
CLEAN 3D ANIMATION RENDER, Pixar-movie still; NOT a painting, not painterly. Clean 3D animated film render, professional soft winter lighting, smooth clean textures, plush fuzzy materials, no text, no logos.
```

### FAMILY TRAITS
Una vez por prompt, antes de las fichas, si aparece algun Monstrix.
```
FAMILY TRAITS: the members of this furry family share the same face: two round white eyes with black pupils, side by side and the same size, plus one smaller round white eye with a black pupil centered just above them, clearly separate from the other two; a round black nose; cat ears. Their fur covers their whole body, smooth and continuous. When they have fangs, the fangs hang only below the mouth line.
```

### FORM LOCK
Todo prompt con un personaje.
```
FORM LOCK: each of these figures keeps exactly the shape, proportions and features shown in its reference image and described here: same head-to-body ratio, same body type, same eyes, ears, nose, mouth and accessories. The ice-blue one keeps exactly the proportions of his reference: a big round head almost as wide as his body, a chubby rounded body, short stubby arms and short legs, all in one smooth soft shape. Only the pose and the viewing angle may change. Every figure stands on its own, next to the others but not merged with them; every body stays whole, round and undistorted.
```

### DO NOT CONFUSE · los dos azules
Siempre que papa y el hermano entran en el mismo cuadro (solo en planos
generales, lejos uno del otro).
```
DO NOT CONFUSE THE TWO BLUE FIGURES: the big-bellied one (from the <Nº> image) and the student (from the <Nº> image) are two different characters, far apart in the picture, and each keeps only its own features. The big-bellied one has a thick mustache, a big round belly, a red neckerchief, violet overalls and dark boots, and no tie. The student has no mustache, no belly, no neckerchief and no overalls: he has a medium build, half-closed eyes, thin eyebrows, a slight closed smile and a red tie.
```
y en el NEGATIVE: `no mustache on the student, no tie on the big-bellied figure, no overalls on the student`

### DO NOT CONFUSE · la mejor amiga
Siempre que esta ella.
```
DO NOT CONFUSE THE PINK FIGURE: the pink figure (from the <Nº> image) is copied from her own reference. She has a heart-shaped nose, never a round nose; tiny rounded ears on the very top of her head, never ears on the sides; and a thin delicate gold chain with one tiny red pendant, never a necklace of beads. She keeps her own face from her reference: only two round white cartoon eyes with black pupils, no third eye, and a wide smile with no teeth.
```
y en el NEGATIVE: `no third eye on the pink figure, no cat ears on the pink figure, no fangs on the pink figure, no round nose on the pink figure`

### NEGATIVE de frame
`<lugar>` = house / village / shop... Cuando entra el abuelo, se saca
`no brown wood`. Si el guion habilita mirar a camara en una toma, se saca
`no figures looking at the camera` solo en esa toma.
```
NEGATIVE: no photorealism, no live action, no realistic <lugar>, no realistic furniture, no realistic human proportions, no readable writing, no readable text, no letters, no numbers, no printed text, no logos, no hard materials, no hard edges, no sharp corners, no glass, no metal, no stone, no realistic wood, no realistic icicles, no shiny gold objects in the scenery, no fire, no flames, no embers, no catastrophic destruction, no flying, no levitation, no airborne objects, no sharp debris, no giant or oversized figures, no glow or halo around any figure, no spotlight, no aerial view, no top-down view, no isometric view, no blur, no bokeh, no repeated identical prop, no wall of figures, no rows of figures, no identical monsters, no extra arms, no extra legs, no extra limbs, no distorted bodies, no changed proportions, no mixed features between characters, no dots, no spikes, no pointy bumps, no studs, no quills, no bristles on the fur, no cropped set pieces, no figures looking at the camera, no uniform fill of identical objects, no orange objects, no brown wood, no beige burlap, no green vegetables, no motion blur, no speech bubbles, no subtitles, no characters talking, no open mouth unless the gesture asks for it, no main character duplicated, no second copy of any figure, no extra eyes, no missing third eye on the family members
```
Agregado de interiores:
```
no roofless building, no missing ceiling, no cutaway, no dollhouse section, no open sky above the room, no snow inside except a small drift at the doors
```

---

## 6. Lugares

### La casa de la familia (donde pasa casi todo "Antes de despertar")
Casa redonda, blanda, completamente tapizada de felpa, vista siempre desde
adentro (salvo las tomas de la fachada). Muebles grandes: meson de cocina
redondo enorme con una olla gigante con tapa · escalera curva con baranda
acolchada gruesa · sillon redondo sobredimensionado · mesa de comedor muy
redonda con un banco largo · arana de luces grande de felpa lila con luces
ambar (nunca dorada) · placard gigante de puertas redondas. Arriba: un pasillo
con las puertas redondas de los cuartos; la de NODI es la ultima y su cuarto
tiene una ventana redonda que da afuera. Por fuera: casa redonda en una loma
nevada, techo de nieve gruesa, puerta roja, ventanas ambar.

Desorden propio (para tomas de caos): desayuno a medio hacer, cuencos por el
piso, la olla volcada con una estela de cucharones, placard abierto con
platos que ruedan, manta desenrollada del sillon arrastrando un cojin,
alfombra enrollada contra la escalera, pila de platos al borde de la mesa,
cajon medio abierto. Todo apoyado, nada peligroso, nada en el aire.

### Los otros lugares del mundo (seis piezas grandes de cada uno)
| Lugar | Piezas |
|---|---|
| Mercado | puesto de comida con toldo a rayas, piramide de frutas, olla de sopa gigante, ovillo de lana con huso, carrito cubierto, arco de faroles |
| Campo de hielo | grua con polea y cuerda, rampa de bloques, maquina de cortar con rueda gigante, escalera de hielo, cupula de almacenamiento, carrete de cuerda |
| Parque | calesita, tobogan gigante, muralla de nieve con torres, portico de columpios, rodillo de nieve, laberinto de nieve |
| Universidad | estanteria gigante, escalera rodante, pizarron gigante, escalera de libros, globo terraqueo, dispensador |
| Museo | huevo gigante sobre pedestal, mamut fosil, rampa espiral, barrera de terciopelo, mapa mural desenrollado, mostrador con bandeja de peluches |
| Tienda de ropa | rack gigante, monton de ropa, carrete de hilo gigante, maquina de coser, escalera de biblioteca, cabina de probador |
| Estacion | locomotora de felpa, montana de valijas, reloj gigante sobre poste, puente peatonal en arco, boleteria redonda, tren de carritos de equipaje |

En video los lugares van tranquilos: pocas cosas y pocos monstruitos de
fondo, para que la accion se lea.
