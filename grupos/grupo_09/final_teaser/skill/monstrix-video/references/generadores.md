# Generadores de video gratis

Relevamiento del 6 de noviembre de 2026, a partir de reseñas comparativas.
Los créditos, la resolución y la marca de agua cambian seguido: antes de
arrancar una historia, revisar la página de precios del generador y
corregir esta tabla si cambió.

## En uso para el teaser "Mi pobre monstruito": Google Flow (modelo Veo)
Elegido por el grupo el 12/11/2026 (antes se habia pensado en la app de
Gemini, que usa el mismo modelo). Flow es la herramienta de video de Google:
tiene creditos gratis con limite y, segun las resenas, marca de agua en el
plan gratis; revisar los creditos de cada cuenta antes de arrancar.
- Modos utiles: **Frames to Video** (frame inicial, y opcional un frame
  final para fijar donde termina la accion) y **Extend** (alargar un clip
  aprobado siguiendo desde su ultimo cuadro). Lo normal es frame inicial
  solo; el frame final se usa solo si la toma necesita terminar en una pose
  exacta, y tiene que ser una edicion del frame inicial en el mismo chat de
  ChatGPT (si no coinciden, deforma en el medio).
- Cupo chico: repartir las tomas entre las cuentas del equipo, todas en
  Flow (no mezclar generadores en la misma historia).
- Clips de unos **8 segundos** (no 10): la accion de cada toma tiene que
  entrar en 8 s.
- **Genera audio junto con el video** (voces y sonidos). Como nadie habla con
  la boca, el prompt de video para Flow suma al final: `No dialogue, no
  speech, no talking, no singing; only soft ambient sound.` y la voz en off
  se pone despues, en el montaje.
- Hace image-to-video con el frame inicial adjunto. No tiene campo de
  negativo: el VIDEO NEGATIVE va al final como `Avoid: ...`.
- Lenguaje natural, sujeto + accion + camara, en ese orden.

## Dreamina (modelo Seedance), de CapCut
- Gratis con créditos diarios que se renuevan. Corrección del 12/11/2026:
  según las páginas oficiales de Dreamina, el plan gratis exporta **con marca
  de agua** (las reseñas que decían lo contrario no eran oficiales), y los
  créditos diarios cambian según la región y la cuenta.
- Hace image-to-video (frame inicial) y text-to-video.
- Es de la misma familia que CapCut, donde se monta: los clips pasan
  directo.
- Cómo pedirle: lenguaje natural, sujeto + acción + cámara, en ese orden.
  Si no muestra campo de negativo, el VIDEO NEGATIVE va al final como
  `Avoid: ...`.

## Alternativas
| Generador | Gratis | A favor | En contra |
|---|---|---|---|
| Kling | Créditos diarios (unos 6 clips por día según reseñas) | El más citado por calidad en image-to-video; tiene campo de prompt negativo | 720p y marca de agua en el plan gratis |
| Hailuo (MiniMax) | Créditos diarios, pocos clips | Buen movimiento de personajes | Pocas tomas por día; las reseñas no coinciden sobre la marca de agua |
| Google Flow (Veo) | Créditos diarios sin suscripción | Buena calidad | Pocos créditos |
| Adobe Firefly | 30 créditos diarios | Uso comercial claro | Pocos créditos por día |
| Runway, Pika | Créditos de una sola vez o ninguno | — | No sirven para una historia de varias tomas |

Estrategia para no quedarse sin créditos: se reparten las tomas entre las
cuentas del equipo, todas con el mismo generador (mezclar generadores en una
misma historia cambia el look entre tomas).

## Registro de pruebas
Igual que con ChatGPT en las imágenes: lo que se prueba y funciona (o falla)
se anota acá, con fecha, y se convierte en regla en `SKILL.md` o en
`bloques-video.md`.

| Fecha | Generador | Toma | Qué pasó | Qué se cambió |
|---|---|---|---|---|
| 2026-11-12 | Gemini | — | El grupo elige Gemini para el teaser (2 videos gratis por cuenta) | Se suman las reglas de Gemini arriba: 8 s y sin dialogo en el audio |
| 2026-11-12 | Flow | — | El grupo cambia a Google Flow (mismo modelo Veo) | Mismas reglas (8 s, sin dialogo); se suman Frames to Video y Extend |
| 2026-11-12 | Flow, Veo 3.1 Lite | 18 (caos) | Objetos que se mueven solos, personajes demasiado lentos, platos que caen y desaparecen | Pendiente: en tomas de caos, ritmo rapido de dibujo animado; los objetos solo se mueven si un personaje los toca y quedan en el piso |
