// Respuesta correcta (0 = A, 1 = B, 2 = C, 3 = D) y explicación de cada casilla.
// Solo lo carga la pantalla del docente.
window.LD = window.LD || {};

LD.ANSWERS = [
  [
    { c: 0, exp: "IA es el campo general. Machine Learning es una de las formas de lograrla: la máquina aprende de datos en vez de seguir reglas escritas a mano." },
    { c: 2, exp: "Deep Learning es Machine Learning con redes neuronales profundas, de muchas capas. Eso le permite aprender patrones mucho más complejos." },
    { c: 3, exp: "La mayoría del Machine Learning clasifica o predice sobre datos existentes. La IA generativa produce contenido nuevo, y es la que usamos todo el cuatrimestre." },
    { c: 1, exp: "Cada etiqueta era distinta y todas eran Nutella. Alguien diseñó el sistema que hizo posible esa variación." }
  ],
  [
    { c: 3, exp: "Predice, token a token, la continuación más probable. La coherencia sale de haber visto patrones de lenguaje humano a una escala enorme." },
    { c: 0, exp: "Puede ser una palabra o una parte de una. Por eso las herramientas cobran por token y no por palabra." },
    { c: 1, exp: "Dentro de un chat, se le reenvía toda la conversación en cada mensaje: eso parece memoria. Cerrado el chat, el modelo arranca de cero." },
    { c: 2, exp: "RAG es pasarle una carpeta antes de la reunión. Fine-tuning es mandarlo a hacer un posgrado." }
  ],
  [
    { c: 1, exp: "El modelo aprendió a sacar ruido paso a paso hasta que aparece una imagen, y el prompt guía hacia cuál." },
    { c: 3, exp: "Con el mismo seed y el mismo prompt, volvés a llegar a algo muy parecido. Lo de indicar qué no querés es el negative prompt." },
    { c: 2, exp: "La consistencia no viene sola: se construye con un sistema. Por eso el parcial pedía paleta, seed, referencias y reglas definidas antes de generar." },
    { c: 0, exp: "Cada recurso suma un ancla. Juntos dan mucha más consistencia que el texto solo." }
  ],
  [
    { c: 2, exp: "La imagen de partida fija el encuadre, la paleta y los personajes. El modelo solo tiene que resolver el movimiento." },
    { c: 1, exp: "Elegís qué parte del cuadro se mueve. Alargar el clip es otra función: extend." },
    { c: 0, exp: "Cuanto más largo y complejo el clip, más se nota el límite actual. Lo que funciona son 3 a 10 segundos con una idea de cámara clara." },
    { c: 3, exp: "Es el mismo principio que en imagen. Sin sistema previo, cada clip tira para un lado distinto." }
  ],
  [
    { c: 0, exp: "Aprende cómo suena, no qué dice. Por eso puede hacerle decir a alguien algo que nunca dijo." },
    { c: 3, exp: "La misma técnica sirve para la voz de una marca o para suplantar a alguien. La diferencia la marca el permiso." },
    { c: 1, exp: "Se describe como se le describiría una canción a un músico: género, clima e instrumentos." },
    { c: 2, exp: "Una marca coherente se ve, se lee y se escucha con la misma personalidad." }
  ],
  [
    { c: 3, exp: "opencode y Claude Code, los que usamos en la materia, son agentes: trabajan sobre archivos reales." },
    { c: 2, exp: "El contenido es casi el mismo. Lo que cambia es que no hay que pegarla cada vez y queda versionada." },
    { c: 0, exp: "Es el USB-C de la IA: un enchufe común entre el agente y herramientas como Figma, Drive o GitHub." },
    { c: 1, exp: "La herramienta ejecuta. Qué pedir y cómo evaluar lo que sale sigue siendo trabajo del diseñador." }
  ],
  [
    { c: 2, exp: "Rol, contexto, tarea, formato y restricciones: la anatomía de todos los asistentes que armaron." },
    { c: 0, exp: "Sin formato, el modelo decide solo qué forma darle a la respuesta. Es la parte que más frustración evita." },
    { c: 3, exp: "Un prompt resuelve un pedido. Un system prompt resuelve todos los pedidos de ese tipo que vengan después." },
    { c: 1, exp: "Un sistema se prueba intentando romperlo. Es lo que hicieron con las skills en la Clase 3." }
  ]
];
