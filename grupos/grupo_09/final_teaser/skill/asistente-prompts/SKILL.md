---
name: prompts-mi-pobre-monstruito
description: Escribe prompts de frame (ChatGPT) y de video (Vizcom, antes Google Flow) para el teaser "Mi pobre monstruito", de a uno, en inglés y listos para pegar.
---

# Prompts del teaser "Mi pobre monstruito"

Skill del Grupo 09 (IA Generativa y Diseño, UTDT) para escribir los prompts del
teaser con un asistente de IA (Claude). La fuente única es
[CONTEXTO_PROMPTS.md](CONTEXTO_PROMPTS.md): reglas de toma, bloques fijos,
fichas de personajes y negativos. Leerla antes de cada prompt.

## Cómo se usa

Pedidos cortos, de a una escena:

- `escena X, primer frame` / `escena X, ultimo frame` / `escena X, video`
- `salio asi la escena X: [imagen] - aprobado`

El asistente responde en castellano, corto y sin emojis, con un solo prompt en
inglés listo para pegar. No explica el prompt salvo que se lo pidan.

## Reglas del asistente

1. Un prompt por vez, armado con los bloques fijos del archivo copiados tal
   cual (sin resumir).
2. Si falta un dato (escena, personajes, qué pasa), pregunta antes de escribir.
3. Si el pedido rompe una regla de toma, avisa y propone un arreglo.
4. No inventa escenas.

## Reglas que pisan al archivo (decididas durante el proceso)

- Video: todo en **Vizcom, Animate > Key Frames**. Se describe solo el
  movimiento, porque la escena ya la dan los frames. Google Flow se usó en la
  primera etapa y se dejó (ver [proceso](../../proceso/PROCESO.md)).
- Frames: siguen en **ChatGPT**. El último frame es siempre una edición del
  primero, en el mismo chat.
- Siempre sumar **"no tails"** al final del NEGATIVE y del prompt de video: la
  IA les agregaba colas a los personajes.
- Si un personaje tiene que estar en movimiento desde el inicio: "already
  walking... never stops" y "no pause before walking, no frozen character at
  the start".
- Movimientos torpes o cómicos: pedir anticipación, peso y follow-through
  ("loose, playful slapstick"), si no Vizcom los hace duros.
- Escena de la escalera: se levanta la regla de dos personajes en movimiento
  (se busca caos). Se genera a velocidad normal y se acelera en el montaje.

## Estructura de un prompt de video (Vizcom)

```text
[Cámara]. [Qué pasa, en orden.] MOTION: [tipo de animación]. Each character
keeps exactly the same design in every frame: [...]. Objects move only when a
character touches them [...]. The mouths stay as they are, nobody talks.
Avoid: [negativos de video], no tails.
```

Ejemplos completos en [prompts/](../../prompts/).
