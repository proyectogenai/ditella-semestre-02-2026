// Preguntas y encuestas. Las respuestas correctas están aparte, en respuestas.js,
// que solo carga la pantalla del docente.
window.LD = window.LD || {};

LD.CATS = [
  { name: "IA, Machine Learning y Deep Learning", qs: [
    { pts: 100, q: "¿Qué es más amplio: Inteligencia Artificial o Machine Learning?",
      opts: ["La IA: el ML es una de las formas de lograrla", "El ML: la IA es una de sus aplicaciones", "Son dos nombres para la misma cosa", "Ninguno: son campos sin relación"] },
    { pts: 200, q: "¿Qué hace distinto al Deep Learning?",
      opts: ["Aprende sin necesidad de datos", "Funciona con reglas escritas a mano", "Usa redes neuronales de muchas capas", "Solo puede procesar imágenes"] },
    { pts: 300, q: "¿Qué distingue a la IA generativa?",
      opts: ["Ordena y clasifica datos que ya existen", "Busca respuestas en internet", "Solo trabaja con números y tablas", "Produce contenido nuevo: texto, imagen, audio"] },
    { pts: 400, q: "Nutella hizo 7 millones de etiquetas únicas con IA. ¿Qué muestra ese caso?",
      opts: ["Que la IA ya no necesita diseñadores", "Que se puede variar a escala sin perder la marca", "Que imprimir con IA es más barato", "Que cada etiqueta se diseñó a mano"] }
  ]},
  { name: "LLMs y GPT", qs: [
    { pts: 100, q: "¿Qué hace, en el fondo, un LLM cuando le escribís?",
      opts: ["Entiende el significado como una persona", "Busca la respuesta en una base de datos", "Copia textos que ya leyó en internet", "Predice el token siguiente, una y otra vez"] },
    { pts: 200, q: "¿Qué es un token?",
      opts: ["Un pedacito de texto que procesa el modelo", "La contraseña para usar el modelo", "Una palabra completa del diccionario", "Una letra suelta del alfabeto"] },
    { pts: 300, q: "¿Por qué el modelo no se acuerda de un chat que cerraste ayer?",
      opts: ["Porque la empresa borra los chats cada noche", "Porque el modelo no cambia con cada conversación", "Porque la memoria es una función paga", "Porque hay un límite de usuarios por día"] },
    { pts: 400, q: "¿Cuál es la diferencia entre RAG y fine-tuning?",
      opts: ["RAG genera imágenes y fine-tuning, texto", "Son el mismo proceso con otro nombre", "RAG le pasa documentos; fine-tuning lo reentrena", "Fine-tuning es gratis y RAG siempre se paga"] }
  ]},
  { name: "Imagen generativa", qs: [
    { pts: 100, q: "¿Desde dónde arranca un modelo de difusión para generar una imagen?",
      opts: ["Desde una foto parecida de internet", "Desde ruido, que limpia guiado por el texto", "Desde un boceto que dibuja primero", "Desde una plantilla de colores fija"] },
    { pts: 200, q: "¿Para qué sirve el seed?",
      opts: ["Para aplicar un filtro de color", "Para subir la resolución de la imagen", "Para indicar qué no querés que aparezca", "Para poder reproducir un mismo resultado"] },
    { pts: 300, q: "¿Cuál es el problema central de la consistencia visual?",
      opts: ["Que las imágenes tardan mucho en salir", "Que todas las imágenes salen iguales", "Que el modelo no recuerda entre generaciones", "Que no se puede trabajar en alta resolución"] },
    { pts: 400, q: "¿Cómo mantenés el mismo personaje en varias imágenes?",
      opts: ["Seed fija, referencia de estilo y misma descripción", "Escribiendo \"el mismo personaje\" en el prompt", "Cambiando de modelo en cada imagen", "Subiendo el aspect ratio al máximo"] }
  ]},
  { name: "Video generativo", qs: [
    { pts: 100, q: "¿Qué da más control sobre el resultado?",
      opts: ["Text-to-video, porque describís todo", "Da igual: el control es el mismo", "Image-to-video, porque partís de tu imagen", "Ninguno: el movimiento es aleatorio"] },
    { pts: 200, q: "¿Qué hace el motion brush?",
      opts: ["Corrige el color de todo el clip", "Anima solo la zona que pintás", "Alarga el clip unos segundos más", "Le agrega sonido al video"] },
    { pts: 300, q: "Hoy, ¿en qué formato rinde mejor el video generativo?",
      opts: ["Clips cortos con una sola idea de movimiento", "Planos largos con muchos personajes", "Escenas con diálogos y cortes de cámara", "Videos de varios minutos sin edición"] },
    { pts: 400, q: "¿Qué conviene definir antes de generar muchos clips?",
      opts: ["El códec de exportación", "La red social donde se publica", "La duración exacta de cada clip", "El sistema: paleta, técnica y narrativa"] }
  ]},
  { name: "Audio: voz y música", qs: [
    { pts: 100, q: "¿Qué aprende un modelo cuando clona una voz?",
      opts: ["El timbre, para decir cosas nuevas con esa voz", "Las frases exactas que esa persona grabó", "El idioma y el acento, pero no el timbre", "Solo el volumen y la velocidad al hablar"] },
    { pts: 200, q: "¿Qué cuestión ética aparece directo con la clonación de voz?",
      opts: ["Ninguna, si el audio sale bien", "El costo de la licencia de la herramienta", "Que solo afecta a los actores de doblaje", "El consentimiento de la persona clonada"] },
    { pts: 300, q: "Para generar música con IA, ¿con qué se arma el prompt?",
      opts: ["Con una partitura escrita", "Con género, mood e instrumentación", "Con un archivo MIDI obligatorio", "Con la letra completa y nada más"] },
    { pts: 400, q: "¿Por qué la identidad sonora es parte del brand system?",
      opts: ["Porque la música siempre va de fondo", "Porque el audio es más barato que la imagen", "Porque la marca también suena con su identidad", "Porque solo aplica a marcas de música"] }
  ]},
  { name: "Skills, agentes y MCP", qs: [
    { pts: 100, q: "¿Qué diferencia a un agente de un chatbot?",
      opts: ["El agente escribe respuestas más largas", "El chatbot es más nuevo y más potente", "No hay diferencia, cambia el nombre", "El agente hace: lee archivos, corre comandos"] },
    { pts: 200, q: "¿En qué se diferencia una skill de pegar un system prompt?",
      opts: ["La skill solo sirve para generar imágenes", "La skill no se puede editar una vez creada", "Queda en un archivo y el agente la carga solo", "El system prompt dura más que la skill"] },
    { pts: 300, q: "¿Qué es MCP?",
      opts: ["Un estándar para conectar el agente con otras apps", "Un lenguaje de programación para diseñadores", "Un modelo nuevo para generar imágenes", "Una norma ética para el uso de IA"] },
    { pts: 400, q: "¿Qué cambia cuando el diseñador pasa a dirigir agentes?",
      opts: ["Deja de tomar decisiones de diseño", "Su valor pasa a ser la intención y el criterio", "Ya no hace falta revisar lo que sale", "Tiene que aprender a programar todo"] }
  ]},
  { name: "El prompt madre", qs: [
    { pts: 100, q: "¿Cuáles son las cinco partes de un buen system prompt?",
      opts: ["Título, fecha, autor, firma, adjunto", "Marca, precio, producto, target, canal", "Rol, contexto, tarea, formato, restricciones", "Intro, desarrollo, cierre, fuente, nota"] },
    { pts: 200, q: "¿Cuál es la parte que más se olvida?",
      opts: ["El formato", "El rol", "El contexto", "La tarea"] },
    { pts: 300, q: "¿Qué diferencia a un system prompt de un prompt suelto?",
      opts: ["El system prompt siempre es más corto", "El prompt suelto siempre da mejor resultado", "El system prompt solo sirve para imágenes", "Sigue activo y resuelve todos los pedidos de ese tipo"] },
    { pts: 400, q: "Tu system prompt anduvo a la primera. ¿Qué hacés?",
      opts: ["Nada: si anduvo, está terminado", "Lo pruebo en un chat limpio para intentar romperlo", "Lo reescribo de cero por las dudas", "Lo comparto con el grupo sin revisarlo"] }
  ]}
];

// segundos para responder, según el valor de la casilla
LD.SECONDS = { 100: 25, 200: 30, 300: 35, 400: 45 };

LD.SCALE = ["Nada", "Poco", "Algo", "Bastante", "Mucho"];

LD.EXPECT = [
  { id: "reemplazo", q: "¿Cuánto creés que la IA va a reemplazar al diseñador?" },
  { id: "programar", q: "¿Cuánto hace falta saber programar para usar IA en diseño?" },
  { id: "herramienta", q: "¿Cuánto depende el resultado de la herramienta, y no de tu criterio?" },
  { id: "etica", q: "¿Cuánto te preocupa el uso ético de la IA?" }
];

LD.PILLARS = [
  { tag: "Entender", q: "Si tuvieras que explicarle a alguien de primer año qué es la IA en diseño, ¿por dónde arrancarías?",
    opts: ["Es una herramienta más, como Photoshop", "Es un sistema que predice, y que se puede dirigir", "Es un colaborador creativo", "Todavía no lo sabría explicar"],
    close: "La IA en diseño no es magia ni amenaza. Es un sistema que predice, y como todo sistema se puede entender, dirigir y diseñar." },
  { tag: "Criterio", q: "¿Qué es lo que la IA no puede hacer por vos?",
    opts: ["Decidir qué está bien y qué no", "Generar variaciones", "Escribir un prompt", "Hacer tareas repetitivas"],
    close: "La herramienta genera; el criterio decide. Es lo más importante que se llevan de esta materia, y es lo único que nadie les puede automatizar." },
  { tag: "Mal uso", q: "¿Cuál de estos usos te parece más problemático?",
    opts: ["Clonar una voz sin permiso", "Imitar el estilo de un ilustrador vivo", "Presentar como propio algo hecho con IA sin decirlo", "Generar imágenes de personas reales", "Todas me parecen igual de graves"],
    close: "Casi todos los malos usos tienen algo en común: alguien no dio su permiso, o alguien no se enteró. Contar cómo trabajaron también es parte del oficio." },
  { tag: "Ética en los modelos", q: "Los modelos aprenden de los datos con que se entrenan. ¿Qué te preocupa más?",
    opts: ["Que repitan sesgos y estereotipos", "Que se entrenen con obra ajena sin permiso", "Que faciliten deepfakes", "Que no se sepa qué datos usaron"],
    close: "Los modelos amplifican lo que vieron. Detectar ese sesgo y compensarlo también es trabajo de diseño." },
  { tag: "El futuro", q: "Dentro de cinco años, ¿quién va a decidir cómo se usa la IA en el diseño?",
    opts: ["Las empresas que hacen los modelos", "Los gobiernos y las leyes", "Los diseñadores que la usan: ustedes", "Nadie: va a ir sola"],
    close: "Lo que viene todavía no está escrito. Cómo se usa la IA en el diseño lo van a decidir quienes la usen con criterio. Los actores principales son ustedes." }
];
