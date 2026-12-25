// Las bases, los clips de cada lección y las explicaciones fáciles de Emma.
// Un clip es una lista de escenas: [visual, datos, lo que dice Emma]
const CLIP = {
  b1: ["Qué es la IA", [
    ["libros", ["libros", "manuales", "noticias", "recetas", "correos", "preguntas"], "Imagina a alguien que leyó millones de textos de todo tipo."],
    ["frase", ["Aprendió", "patrones"], "De tanto leer, aprendió cómo se acomodan las palabras y las ideas. No guarda una copia de todo: aprendió la forma."],
    ["chat", ["Explícame qué es el IVA con un ejemplo de tacos", "Si tus tacos cuestan $100, el cliente paga $116. Esos $16 son el IVA."], "Eso es una IA generativa: un programa que crea algo nuevo a partir de lo que le pides."],
    ["duelo", ["Buscador", "Te da ligas para que tú leas", "IA", "Te da una respuesta armada"], "Un buscador te manda a leer páginas. La IA te arma una respuesta, y tú decides si te sirve."],
    ["lista", ["Escribe", "Resume", "Explica", "Ordena", "Crea imágenes"], "Escribe, resume, explica, ordena y crea imágenes. Lo que necesita de ti es una buena petición."],
    ["duelo", ["La app", "Lo que abres: ChatGPT, Gemini, Claude", "El modelo", "El motor que trae adentro"], "La app es lo que abres. El modelo es el motor que trae adentro, y por eso cada una contesta un poco distinto."]]],
  b2: ["Cómo piensa", [
    ["trozos", ["Hoy", " des", "ayuné", " cha", "laquiles"], "Cuando le escribes, parte tu mensaje en pedacitos. Se llaman tokens."],
    ["prob", ["Hoy desayuné", [["chilaquiles", 46], ["huevo", 31], ["tarde", 12]]], "Después calcula qué pedacito es más probable que siga."],
    ["teclea", ["Hoy desayuné chilaquiles verdes con mi mamá."], "Agrega uno, vuelve a calcular y agrega otro. Así arma la respuesta completa."],
    ["duelo", ["Suena bien", "Es lo que busca", "Es cierto", "Eso lo compruebas tú"], "Busca lo que suena probable, y eso a veces es falso. Cuando inventa con mucha seguridad se le llama alucinación."],
    ["linea", ["Lo que estudió", "Hoy"], "Estudió textos hasta cierta fecha. Para noticias, precios o resultados de hoy, pídele que busque en internet."],
    ["chat", ["Ya te dije que es para mi jefa", "Claro, lo dejo formal para tu jefa."], "Dentro de un chat toma en cuenta lo que ya platicaron. Eso es el contexto. Si se hace larguísimo, los detalles del principio se le pueden escapar."]]],
  b3: ["El semáforo", [
    ["luz", [0, "Verde", "Úsala con confianza"], "Verde. Ideas, borradores, tono, resúmenes de lo que tú le das. Si algo sale mal, lo corriges y ya."],
    ["lista", ["Nombres para tu negocio", "Suavizar un mensaje", "Un menú para la semana"], "Aquí te ahorra más tiempo, porque tú puedes juzgar el resultado con solo leerlo."],
    ["luz", [1, "Amarillo", "Úsala y comprueba"], "Amarillo. Números, fechas, nombres, leyes y noticias. Te ayuda, pero cada dato se revisa en su fuente."],
    ["luz", [2, "Rojo", "Decide una persona"], "Rojo. Tu salud, tu dinero, algo legal o el futuro de alguien. La IA te prepara y un especialista decide contigo."],
    ["frase", ["¿Qué pasa", "si se equivoca?"], "Para saber el color, hazte una pregunta: ¿qué pasa si se equivoca?"]]],
  b4: ["El método de Emma", [
    ["frase", ["Pide. Lee.", "Corrige. Comprueba."], "Son cuatro pasos y los vas a usar en todo el curso."],
    ["chat", ["Escríbele a mi grupo de vecinos: el agua se corta mañana de 9 a 2. Corto y amable.", "Hola, vecinos. Mañana de 9 a 2 no habrá agua. Les conviene juntar un poco desde hoy."], "Uno, pide. Dile qué necesitas, para quién y cómo lo quieres."],
    ["lista", ["¿Dice lo que quería?", "¿Suena a mí?", "¿Le falta algo?"], "Dos, lee completo. La mayoría copia sin leer, y ahí se cuelan los errores."],
    ["chat", ["Agrega que es por mantenimiento y quita Hola", "Vecinos: mañana de 9 a 2 no habrá agua por mantenimiento. Les conviene juntar un poco desde hoy."], "Tres, corrige. Pide el cambio exacto en el mismo chat. Aquí se gana casi toda la calidad."],
    ["duelo", ["Lo que dice", "Mañana, de 9 a 2", "El aviso real", "Mañana, de 9 a 2"], "Cuatro, comprueba. Compara fechas, montos y nombres con el original antes de enviar."]]],
  a4: ["Las 4 partes", [
    ["duelo", ["Hazme un anuncio", "Sirve para cualquiera", "Hazme mi anuncio", "Sirve para ti"], "Pedir bien se parece a encargarle algo a una persona nueva en tu trabajo."],
    ["chat", ["Actúa como repostera con experiencia en eventos.", "Listo, pienso como repostera."], "Primero, quién quieres que sea. Eso le da un punto de vista."],
    ["lista", ["Pastel para 30 personas", "Presupuesto de $900", "Es para el sábado"], "Segundo, tu situación. Los datos que solo tú conoces."],
    ["chat", ["Dame 3 opciones, en lista corta, con precio.", "1. Tres leches, $780. 2. Vainilla con fresa, $850. 3. Chocolate, $890."], "Tercero, qué necesitas. Cuarto, cómo lo quieres. Con eso ya no adivina."]]],
  a5: ["Lo que se queda contigo", [
    ["lista", ["Contraseñas", "Identificaciones", "Cuentas de banco", "Datos de tus clientes"], "Hay información que se queda contigo siempre, uses la IA que uses."],
    ["duelo", ["Antes", "Rosa Díaz, calle Olivo 12, me debe $4,300", "Después", "Mi Cliente A me debe un pago"], "Cambia los nombres por Cliente A o Cliente B. El resultado te sirve igual."],
    ["frase", ["¿De dónde", "salió ese dato?"], "Y cuando te dé una cifra, pide la fuente, ábrela y confirma que lo diga."]]],
  p1: ["Tu semana en una tabla", [
    ["lista", ["Reporte el miércoles", "3 cotizaciones", "Junta el jueves", "12 correos"], "Tus pendientes llegan revueltos. No los acomodes, escríbelos como salgan."],
    ["frase", ["6 horas", "al día"], "El dato que cambia todo son tus horas reales. Sin eso te llena el lunes con diez horas de trabajo."],
    ["duelo", ["Vence primero", "El reporte", "Vale más", "Las cotizaciones"], "Dale tu criterio: primero lo que vence, luego lo que más vale."],
    ["chat", ["Antes de armarlo, hazme 3 preguntas.", "¿Quién puede ayudarte con las cotizaciones?"], "Y pídele que te pregunte antes de contestar. Ahí deja de adivinar."]]],
  p2: ["20 páginas en una", [
    ["libros", ["pág. 1", "pág. 4", "pág. 9", "pág. 13", "pág. 17", "pág. 20"], "Subes el documento completo y ella lo lee por ti."],
    ["chat", ["¿Qué me toca hacer a mí? Cita la página.", "Entregar el formato 15 días antes (pág. 4)."], "No pidas un resumen cualquiera. Pregunta qué te toca a ti."],
    ["duelo", ["Dice el resumen", "15 días, pág. 4", "Dice la página 4", "15 días hábiles"], "Con la página a la mano la abres y confirmas. Aquí faltaba una palabra importante."]]],
  p3: ["De junta a acuerdos", [
    ["trozos", ["Luis: diseño", "¿viernes?", "revisar precio", "ojo Ana"], "Así se ven casi todas las notas de una junta."],
    ["lista", ["Qué se decidió", "Quién lo hace", "Para cuándo"], "Un acuerdo tiene tres datos. Si falta uno, todavía es una plática."],
    ["chat", ["Usa solo mis notas. Si falta un dato, pregúntame.", "¿Quién revisa el precio con el proveedor?"], "Pídele que use solo tus notas y que te pregunte lo que falte. Así no rellena huecos."]]],
  p4: ["Investigar con fuentes", [
    ["duelo", ["Sin fuente", "Es una opinión", "Con su liga", "Es un dato que puedes revisar"], "Para decidir necesitas datos que puedas revisar."],
    ["chat", ["Compara 2 opciones y pon la liga de cada precio.", "Opción A, $480 al mes. Fuente: su página oficial."], "Pide cada dato con su liga y abre las dos más importantes."],
    ["frase", ["¿Y el mejor", "argumento en contra?"], "Después pídele el mejor argumento en contra. Te ayuda a decidir con los dos lados."]]],
  p5: ["Pregúntale a tu Excel", [
    ["prob", ["Ventas por vendedora", [["Sofía", 82], ["Ana", 64], ["Marco", 48]]], "Tu archivo ya tiene la respuesta. Falta hacerle la pregunta."],
    ["lista", ["Fechas iguales", "Nombres iguales", "Sin renglones vacíos"], "Primero se limpia. Un nombre escrito de dos formas cuenta como dos personas."],
    ["chat", ["¿Quién creció más contra noviembre? Dame también la fórmula.", "Sofía, 31%. =(C4-B4)/B4"], "Pide la fórmula junto con el resultado. Así lo compruebas y lo repites el próximo mes."]]],
  p6: ["Un reporte que se entiende", [
    ["prob", ["Enero a marzo", [["Enero", 100], ["Febrero", 120], ["Marzo", 90]]], "Una gráfica sola deja a la gente buscando qué significa."],
    ["frase", ["Marzo bajó", "25%"], "Escribe primero la conclusión. Quien la lee entiende antes de ver los números."],
    ["duelo", ["Tu reporte", "$310,000", "Tu archivo", "$310,000"], "Antes de enviarlo, compara los totales con tu archivo. Lleva tu nombre."]]],
  p7: ["Propuestas que cierran", [
    ["duelo", ["Hablas de ti", "Somos una empresa con 10 años", "Hablas de su problema", "Vas a recuperar 6 horas por semana"], "Quien lee una propuesta busca una sola cosa: qué gana."],
    ["lista", ["Qué incluye", "Qué se cobra aparte", "Cuándo se entrega"], "Deja claros los límites desde el principio. Eso da confianza y evita pleitos."],
    ["chat", ["Termina con un paso fácil.", "¿Te parece si empezamos el lunes con la primera visita?"], "Y cierra con un siguiente paso que se conteste con un sí."]]],
  p8: ["Primero la historia", [
    ["duelo", ["Empezar por", "Los colores", "Empezar por", "La idea que deben recordar"], "Una presentación se decide antes de abrir el programa."],
    ["lista", ["El problema", "Lo que propones", "Qué pasa después"], "Pídele a la IA el orden de la historia. Una idea por lámina."],
    ["chat", ["Hazme las 5 preguntas más difíciles que me harían.", "¿Qué pasa si cuesta el doble de lo que planeaste?"], "Y ensaya con ella. Que te haga las preguntas que no quieres que te hagan."]]],
  p9: ["Pedir un cambio de foto", [
    ["duelo", ["Cambia", "El fondo", "Se queda igual", "El producto, la luz y el tamaño"], "Una buena edición dice qué cambia y qué se queda igual."],
    ["frase", ["Un cambio", "a la vez"], "Pide un cambio a la vez. Si pides cinco, no sabes cuál salió mal."],
    ["lista", ["Manos y dedos", "Letras y logos", "Sombras"], "Revisa siempre manos, letras y sombras. Ahí se nota lo que quedó raro."]]],
  p10: ["Tu asistente propio", [
    ["duelo", ["Cada mañana", "Le explicas todo otra vez", "Con un proyecto", "Ya sabe cómo trabajas"], "Un proyecto o un Gem guarda tus instrucciones para no repetirlas."],
    ["lista", ["Quién es", "Qué sabe", "Cómo contesta", "Qué no debe hacer"], "Sus instrucciones llevan cuatro cosas. La última es la que más se olvida."],
    ["chat", ["Me contestaste muy largo. ¿Qué cambio en tus instrucciones?", "Agrega: máximo 5 líneas, sin introducción."], "Si se equivoca, corrige sus instrucciones y no solo la respuesta. Así mejora para siempre."]]],
  p11: ["Tu tablero", [
    ["lista", ["Ventas", "Clientes nuevos", "Por cobrar", "Gasto", "Entregas a tiempo"], "Con cinco números basta. Cada uno debe ayudarte a tomar una decisión."],
    ["frase", ["Si baja,", "¿qué hago?"], "Para escogerlos, pregúntate: si este número baja, ¿qué hago distinto?"],
    ["duelo", ["Lo que dice", "$268,400", "Lo que ya sabías", "$268,400"], "Pruébalo con un mes que ya conoces. Si coincide, confía en él para el siguiente."]]],
  p12: ["Tu proyecto final", [
    ["lista", ["Investigar", "Decidir", "Hacer", "Presentar"], "Un proyecto grande se vuelve fácil cuando lo partes en etapas."],
    ["duelo", ["Una IA para todo", "Se queda corta", "Cada etapa con la suya", "Rinde mejor"], "Usa en cada etapa la herramienta que mejor la hace. Ya las conoces."],
    ["frase", ["Enséñaselo", "a alguien"], "Y al terminar, enséñaselo a una persona real. Lo que te pregunte es tu siguiente mejora."]]]
};
// Cuando alguien dice Hey Emma, así lo explica más fácil
const FACIL = {
  b1: "Piensa en alguien que leyó muchísimo y contesta rápido. Le escribes, te contesta, y tú decides si te sirve.",
  b2: "Es como el teclado de tu celular cuando te sugiere la siguiente palabra, pero muchísimo más potente. Por eso suena bien, y por eso a veces se equivoca.",
  b3: "Pregúntate qué pasa si se equivoca. Si no pasa nada, úsala. Si pasa algo, revisa. Si es grave, que decida una persona.",
  b4: "Haz lo mismo que con alguien que te ayuda: le encargas, revisas, le pides un ajuste y confirmas antes de entregar.",
  a1: "La IA adivina qué palabra sigue. Entre más le cuentas, menos tiene que adivinar.",
  a2: "Son tres asistentes parecidos. Escoge uno, aprende con él y después pruebas los demás.",
  a3: "Descarga la app oficial, entra con tu correo y escribe en el cuadro de abajo. Con eso ya empezaste.",
  a4: "Dile quién quieres que sea, qué está pasando, qué necesitas y cómo lo quieres. Como si se lo encargaras a alguien nuevo.",
  a5: "Si no se lo dirías a un desconocido, tampoco se lo escribas. Y si te da un número, revísalo."
};
UNIDADES.unshift({ k: "bases", t: "Las bases", s: "Qué es, cómo piensa y cómo se le pide", base: 1, l: [
  { k: "b1", t: "Qué es la IA", i: "libro", m: 6, r: [["¿Qué es una IA generativa?", "Un programa que crea algo nuevo, como texto o imágenes, a partir de lo que le pides."], ["¿En qué se diferencia de un buscador?", "El buscador te da ligas para leer. La IA te arma una respuesta."]], tl: ["Una IA generativa crea algo nuevo a partir de lo que le pides.", "El buscador te da ligas, la IA te da una respuesta armada.", "La app es lo que abres y el modelo es su motor."], hoy: "Explícale a alguien, con tus palabras, qué es una IA. Si puedes explicarlo, ya lo entendiste.", p: [
    { y: "meta", o: ["Explicar qué es una IA en una frase", "Saber cuándo te conviene un buscador y cuándo una IA", "Reconocer las palabras que vas a escuchar en todo el curso"] },
    { y: "previa", id: "q80", t: "Le preguntas algo a una IA. ¿Qué crees que hace?", o: ["Copia la respuesta de una enciclopedia", "Arma una respuesta nueva con lo que aprendió", "Se la pregunta a una persona"] },
    { y: "clip", c: "b1" },
    { y: "clase", t: "Cuatro palabras y ya entiendes a cualquiera", x: ["Las vas a ver todo el tiempo. Léelas con el ejemplo de una llamada a tu taquería favorita."], ej: ["partes", [["App", "El teléfono con el que llamas. ChatGPT, Gemini o Claude."], ["Modelo", "Quien contesta del otro lado. El motor que hace el trabajo."], ["Instrucción o prompt", "Tu pedido. Lo que le escribes o le dices."], ["Respuesta", "Lo que te entrega. Lo revisas antes de usarlo, como cuando abres la bolsa."]]] },
    { y: "pares", id: "q81", t: "Une cada palabra con lo que es", o: [["Lo que abres en tu celular", "App"], ["El motor que trae adentro", "Modelo"], ["Lo que tú le escribes", "Prompt"]], e: "Con estas tres ya puedes leer casi cualquier noticia de IA." },
    { y: "desliza", id: "q82", t: "¿Qué te conviene abrir?", a: "Buscador", b: "IA", o: [["El teléfono de una farmacia cerca de ti", 0], ["Redactar una queja amable", 1], ["El marcador del partido de anoche", 0], ["Entender un recibo complicado", 1], ["Ideas para una fiesta con $2,000", 1], ["El horario de hoy de tu banco", 0]], e: "Para un dato exacto y del momento, ve directo a la página oficial. Para crear, entender u ordenar, usa la IA. Muchas también buscan en internet si se lo pides." },
    { y: "vuelve", id: "q80", t: "Le preguntas algo a una IA. ¿Qué hace?", o: ["Arma una respuesta nueva con lo que aprendió", "Copia la respuesta de una enciclopedia", "Se la pregunta a una persona"], ok: 0, e: "La va armando palabra por palabra. En la siguiente lección ves cómo." },
    { y: "escribe", t: "Explícalo con tus palabras", s: "Un amigo te pregunta qué es eso de la IA. ¿Qué le contestas?", mo: "Es un programa que leyó muchísimo y aprendió a contestar. Le escribes lo que necesitas y te arma una respuesta. Hay que revisarla, porque a veces se equivoca.", ck: ["Dice que crea o arma respuestas", "Dice que tú le pides", "Dice que hay que revisar"] }
  ] },
  { k: "b2", t: "Cómo piensa", i: "cerebro", m: 6, r: [["¿Qué es una alucinación?", "Cuando la IA inventa algo que suena real."], ["¿Qué haces si necesitas un dato de hoy?", "Le pido que busque en internet y me dé la fuente."]], tl: ["Arma la respuesta pedacito por pedacito, con lo más probable.", "Suena segura aunque se equivoque.", "Para datos de hoy, pídele que busque y dé la fuente."], hoy: "Pregúntale a alguien cómo cree que contesta una IA y cuéntale lo que ya sabes.", p: [
    { y: "meta", o: ["Entender por qué contesta tan bien", "Saber por qué a veces inventa", "Reconocer cuándo necesita buscar en internet"] },
    { y: "previa", id: "q83", t: "Una IA contesta con mucha seguridad. ¿Qué significa?", o: ["Que el dato es correcto", "Que así escribe siempre, aunque se equivoque", "Que ya lo comprobó"] },
    { y: "clip", c: "b2" },
    { y: "clase", t: "Un ejemplo, paso a paso", x: ["Le pides un mensaje para tu casero. Esto pasa por dentro:"], ej: ["pasos", ["Lee todo tu mensaje: casero, fuga, urgente.", "Relaciona esas palabras con los miles de avisos parecidos que estudió.", "Escribe la primera palabra probable, luego la que sigue, hasta terminar.", "Donde le falta un dato, como la fecha, puede ponerte una inventada. Esa parte te toca a ti."]] },
    { y: "caza", id: "q84", t: "Encuentra la alucinación", f: ["Lo que tú escribiste", "Hay una fuga en el baño desde el lunes. Necesito que la arreglen."], l: ["Hay una fuga en el baño.", "Empezó el lunes.", "Ya vino un plomero y cobró $600.", "Solicito que la reparen."], ok: 2, e: "Nadie habló de un plomero. Suena posible, y justo por eso es fácil que se te pase." },
    { y: "pares", id: "q85", t: "Une cada palabra con lo que es", o: [["Pedacitos en que parte tu mensaje", "Tokens"], ["Lo que ya le contaste en el chat", "Contexto"], ["Un dato inventado que suena real", "Alucinación"]], e: "Son las tres palabras que explican casi todos sus aciertos y sus errores." },
    { y: "elige", id: "q86", t: "Necesitas el precio del dólar de hoy. ¿Qué le escribes?", o: ["Busca en internet el tipo de cambio de hoy y dame la liga", "¿A cuánto está el dólar?", "Dime el precio exacto y no te equivoques"], ok: 0, e: "Le pides que busque y que te deje la liga para confirmarlo. Pedirle que no se equivoque no cambia de dónde saca el dato." },
    { y: "vuelve", id: "q83", t: "Una IA contesta con mucha seguridad. ¿Qué significa?", o: ["Que así escribe siempre, aunque se equivoque", "Que el dato es correcto", "Que ya lo comprobó"], ok: 0, e: "El tono no es una prueba. La prueba es la fuente." }
  ] },
  { k: "b3", t: "Cuándo confiar", i: "escudo", m: 6, r: [["¿Qué pregunta te dice de qué color es una tarea?", "¿Qué pasa si se equivoca?"], ["¿Qué haces en amarillo?", "La uso y compruebo cada dato en su fuente."]], tl: ["Verde: ideas y borradores, úsala con confianza.", "Amarillo: números, fechas y leyes, compruébalos.", "Rojo: salud, dinero o legal, decide una persona."], hoy: "Piensa en 3 tareas de tu día y ponles color.", p: [
    { y: "meta", o: ["Saber en qué te ahorra más tiempo", "Distinguir qué se revisa siempre", "Reconocer qué decisiones son tuyas"] },
    { y: "previa", id: "q87", t: "¿Cuál le encargarías con más confianza?", o: ["Calcular tu declaración de impuestos", "Darte 10 ideas para un regalo", "Decirte qué medicina tomar"] },
    { y: "clip", c: "b3" },
    { y: "clase", t: "El mismo tema en tres colores", x: ["El color depende de lo que pasa si se equivoca, no del tema. Este es el caso de una renta:"], ej: ["partes", [["Verde", "Escríbeme un mensaje para preguntar si aceptan mascotas."], ["Amarillo", "¿Cuánto cuesta en promedio rentar en esta colonia? Dame ligas."], ["Rojo", "¿Firmo este contrato? Aquí te prepara preguntas y decide tu abogado contigo."]]] },
    { y: "desliza", id: "q88", t: "¿La usas directo o la compruebas?", a: "Compruebo", b: "Directo", o: [["Suavizar el tono de un correo", 1], ["La suma de 40 gastos", 0], ["Nombres para tu perrita", 1], ["Un artículo de la ley que te citó", 0], ["Un menú para la semana", 1], ["La fecha límite de un trámite", 0]], e: "Números, leyes y fechas se comprueban. Ideas y borradores los juzgas tú con leerlos." },
    { y: "elige", id: "q89", t: "Te duele el pecho desde ayer y tienes la IA abierta. ¿Qué haces?", o: ["Busco atención médica ahora", "Le describo todo y sigo lo que diga", "Le pido una segunda opinión"], ok: 0, e: "Es rojo. En una urgencia va primero una persona. Después la IA te puede ayudar a entender lo que te dijo tu doctor." },
    { y: "elige", id: "q90", t: "Tu jefe pide las ventas del mes y la IA ya las sumó. ¿Qué sigue?", o: ["Comparar el total con mi archivo y luego enviarlo", "Enviarlo, para eso es la IA", "Volver a sumarlo a mano desde cero"], ok: 0, e: "Es amarillo. Te ahorró la suma y te toca un minuto de revisión." },
    { y: "vuelve", id: "q87", t: "¿Cuál le encargas con más confianza?", o: ["10 ideas para un regalo", "Tu declaración de impuestos", "Qué medicina tomar"], ok: 0, e: "Si una idea no te gusta, la descartas y no pasa nada. Eso es verde." }
  ] },
  { k: "b4", t: "Tu primera plática", i: "celular", m: 8, r: [["¿Cuáles son los 4 pasos del método?", "Pide, lee, corrige y comprueba."], ["¿Qué escribes cuando casi quedó?", "El cambio exacto que quiero, en el mismo chat."]], tl: ["Pide, lee, corrige y comprueba.", "El primer resultado casi siempre se puede mejorar.", "Los datos se comparan antes de enviar."], hoy: "Usa los 4 pasos con el próximo mensaje que tengas que escribir.", p: [
    { y: "meta", o: ["Llevar una plática completa con una IA", "Pedir cambios que sí mejoran el resultado", "Entregar algo que ya comprobaste"] },
    { y: "clip", c: "b4" },
    { y: "secuencia", id: "q91", t: "Ordena el método", o: ["Pide con detalle", "Lee completo", "Corrige con un cambio exacto", "Comprueba los datos"], e: "Pide, lee, corrige y comprueba. Lo vas a usar en los 12 proyectos." },
    { y: "platica", t: "Practica aquí, sin riesgo", s: "Tienes que avisar en tu trabajo que mañana llegas tarde porque llevas a tu hijo al doctor. Regresas a las 11.", v: [
      { q: "Paso 1. Pide", o: [["Escríbele a mi jefa Marta: mañana llego a las 11 porque llevo a mi hijo al doctor. Que sea corto y amable.", 1, "Hola, Marta. Mañana llego a las 11 porque llevo a mi hijo al doctor. Te confirmo cualquier cambio. Saludos y excelente día."], ["Hazme un mensaje para faltar", 0, "Estimado equipo: por motivos personales no podré asistir. Agradezco su comprensión.", "Dice que faltas todo el día y no sabe a quién le escribes. Le faltó tu situación."]] },
      { q: "Paso 3. Ya lo leíste. Quieres dejar claro quién atiende tus llamadas", o: [["Hazlo mejor", 0, "Hola, Marta. Espero que te encuentres muy bien. Por medio de este mensaje te informo que mañana llegaré a las 11 horas.", "Lo hizo más largo, porque no supo qué querías mejorar. Pide el cambio exacto."], ["Agrega que Ana atiende mis llamadas y quita “excelente día”", 1, "Hola, Marta. Mañana llego a las 11 porque llevo a mi hijo al doctor. Ana atiende mis llamadas mientras tanto. Saludos."]] },
      { q: "Paso 4. ¿Qué compruebas antes de enviarlo?", o: [["La hora, el nombre de mi jefa y que Ana ya sabe", 1, "Listo para enviar."], ["Que suene elegante", 0, "Suena bien.", "El tono ya está. Lo que te mete en problemas es un dato equivocado o que Ana no se haya enterado."]] }], e: "Hiciste una plática completa: pediste, leíste, corregiste y comprobaste. En la siguiente parte lo haces en una IA de verdad." },
    { y: "escribe", t: "Ahora escribe tu propia petición", s: "Piensa en un mensaje que tengas pendiente. Di para quién es, qué pasó y cómo lo quieres.", mo: "Escríbele a mi cliente don Beto. Su pedido se retrasa dos días por el proveedor y llega el viernes. Que sea corto, amable y termine preguntando si le acomoda en la tarde.", ck: ["Digo para quién es", "Cuento qué está pasando", "Digo cómo lo quiero"] },
    { y: "elige", id: "q92", t: "La respuesta casi quedó, pero está muy formal. ¿Qué escribes?", o: ["Déjalo más relajado, como le hablo a un compañero", "No me gustó", "Otra vez"], ok: 0, e: "Le dijiste qué cambiar y hacia dónde. Con eso acierta a la primera." }
  ] }
] });
UNIDADES.forEach(u => u.l.forEach(l => { if (!u.base && CLIP[l.k]) l.p.unshift({ y: "clip", c: l.k }); l.fa = FACIL[l.k]; }));
GLOSARIO.push(["App", "Lo que abres en tu celular o computadora para platicar con la IA."], ["Buscador", "Google o Bing. Te da ligas para que tú leas."]); GLOSARIO.sort((a, b) => a[0].localeCompare(b[0], "es"));
Object.assign(COMO, { clip: "Mira el clip completo. Puedes pausarlo, regresar o ponerle voz.", previa: "Contesta lo que creas. Aquí no hay calificación, sirve para comparar al final.", platica: "Toca lo que le escribirías. Si la respuesta sale floja, te digo por qué y pruebas la otra." });
