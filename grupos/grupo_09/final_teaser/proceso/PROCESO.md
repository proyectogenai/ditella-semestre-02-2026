# Proceso

Cómo hicimos el teaser, en orden, con las decisiones y los errores que
cambiaron el flujo. El proceso se evalúa, por eso guardamos cada versión.

## Línea de tiempo

| Fecha | Etapa | Qué pasó |
| --- | --- | --- |
| 13/11 | Guion v1, v2, v3 | Se define la parodia de *Mi pobre angelito* y el olvido de Nodi |
| — | Storyboard inicial | Una sola imagen generada con ChatGPT |
| — | Storyboard v2 y v4 | 32 tomas, después 38 tomas cortas |
| 20/11 | Escenas de 8 s | Primer y último frame por escena (ChatGPT) y video en Google Flow. Todo en el Doc del grupo ([prompts/01](../prompts/01-doc-escenas-flow.md)) |
| 07/12 | Checklist de 90 s | 23 escenas. Entran el grito, la casa vacía y el salto en la cama. Se regeneran todos los prompts desde cero |
| 07/12 | Cambio a Vizcom | Todos los videos pasan a Vizcom (Animate > Key Frames). Los frames siguen en ChatGPT |
| 08/12 | Web y dossier | Web "El mundo de Nodi" y dossier del TP |
| 11/12 | Entrega | |

## Flujo de trabajo

| Paso | Herramienta | Cómo |
| --- | --- | --- |
| Guion, storyboard y prompts | Claude (skills y agente) | Ver [skill/](../skill/) |
| Frames | ChatGPT | El último frame, siempre como edición del primero, en el mismo chat |
| Video, etapa 1 | Google Flow | Frames to Video, 8 s, 16:9, primer y último frame |
| Video, etapa 2 | Vizcom | Animate > Key Frames: solo se describe el movimiento |
| Música | Suno | Score instrumental navideño original |
| Voces | ElevenLabs | Voice Design, rioplatense con voseo |
| Montaje | Edición manual | Voces, gritos, títulos y placas van en el montaje |

## Iteraciones y decisiones

| Área | Problema observado | Decisión |
| --- | --- | --- |
| Video | Flow ignoraba los dos frames | FRAMES y DURATION al principio de cada prompt |
| Video | El último frame hecho en otro chat deformaba a los personajes en el medio | El último frame siempre en el mismo chat, como edición del primero |
| Video | Ingredients to Video mezclaba las referencias e inventaba caras | Solo Frames to Video |
| Movimiento | Personajes que arrancaban congelados | "already walking... never stops", "no pause before walking" |
| Movimiento | La caída de la sopa en Vizcom quedó dura | Se reescribió como tropiezo sin querer, con anticipación y peso |
| Escenario | Interiores sin techo o en corte de casa de muñecas | Negativos específicos (no roofless building, no cutaway...) |
| Personajes | Papá y el hermano (los dos azules) se mezclaban | Bloque DO NOT CONFUSE y nunca juntos en plano medio |
| Personajes | Más de dos personajes moviéndose se mezclaban | Máximo dos en movimiento por toma (salvo la escalera) |
| Anatomía | Aparecían colas | "no tails" en todos los prompts |
| Actuación | Bocas que hablaban | Nadie mueve los labios; las voces van en el montaje |
| Color | Se colaban dorados y naranjas | Negativos |
| Continuidad | Las tomas 00b y 00c no coincidían con la mesa de CASA | Se descartaron; el comedor sale de esa imagen |
| Voz | ElevenLabs bloqueó la voz de Nodi descrita como "un nene de 10 años" | Se describió el timbre y la actuación, sin la edad |
| Herramienta | Flow no podía con movimientos complejos, largos o con mucha gente | Pasamos a Vizcom, con cuadros clave |

## De Flow a Vizcom

Probamos las mismas escenas en las dos herramientas. Con movimientos
complejos, más largos o con mucha gente, Flow no respondía y Vizcom sí.

Caso escalera: cámara fija y nueve cuadros clave hechos como ediciones de la
escalera vacía en el mismo chat de ChatGPT (vacía, Mamá baja y Hermana sube,
Papá baja y Abuelo sube, Hermano cruza al pie, Hermana baja y Hermano sube,
Abuelo tropieza y Mamá sube, Papá y Mamá se acercan en el descanso, Hermano
baja y Hermana cruza al pie, vacía). El choque entre Papá y Mamá lo resuelve
Vizcom, porque como frame quedaba mal.

## Uso crítico

- Atribución honesta: imágenes y videos generados con IA a partir de nuestros
  prompts y referencias.
- Voces creadas con ElevenLabs, sin imitar a personas reales.
- Ninguna clave de API en el repositorio.
