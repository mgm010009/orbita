export default [
  {
    id: 'cap-nunca-fallar-dos-veces', titulo: 'Fallar un día no rompe nada. Fallar dos empieza a hacerlo', materia: 'constancia', nivel: 1, min: 2,
    entrada: 'La racha perfecta es frágil: al primer fallo parece que todo se ha perdido. La regla útil es otra: nunca fallar dos veces seguidas.',
    bloques: [
      ['p', 'En un estudio del University College de Londres sobre cómo se forman hábitos, saltarse un día suelto apenas afectó al progreso. Lo que sí pesó fue fallar muchas veces: los fallos repetidos se acumulaban y el hábito quedaba más flojo.'],
      ['linea', {
        titulo: 'Lo automático que se vuelve el hábito (más alto, menos cuesta)',
        unidad: 'pts',
        x: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'],
        series: [
          { nombre: 'Fallas un día suelto', puntos: [10, 22, 33, 41, 48, 54, 58, 62] },
          { nombre: 'Fallas a menudo', puntos: [10, 16, 18, 24, 25, 29, 30, 33] },
        ],
      }],
      ['clave', 'Un fallo es un accidente. Dos seguidos son **el principio de otro hábito**: el de no hacerlo. Por eso, el día después de fallar, la única meta es volver, aunque sea con la versión mínima.'],
      ['ejemplo', 'Imagina que publicas en tu tienda online cada día', 'El martes no publicas por un pedido urgente. El miércoles no te exiges compensar con tres publicaciones: publicas una foto sencilla y la racha sigue viva.'],
      ['aplica', ['Define la versión mínima de tu hábito (la que harías incluso un día horrible).', 'Escribe: «Si fallo un día, al día siguiente hago al menos la versión mínima».']],
    ],
    refs: [
      { t: 'BPS Research Digest (2010): resumen de Lally y otros, How are habits formed, European Journal of Social Psychology', url: 'https://bps.org.uk/research-digest/how-form-habit', fecha: '2026-12-12' },
    ],
  },
  {
    id: 'cap-revision-semanal', titulo: 'Quince minutos el viernes: mira lo que hiciste', materia: 'constancia', nivel: 1, min: 2,
    entrada: 'Sin revisar, una semana floja y una buena se sienten igual de borrosas. Apuntar el avance cambia lo que haces la semana siguiente.',
    bloques: [
      ['p', 'Un metaanálisis de Harkin y otros juntó 138 experimentos con casi 20.000 personas: pedir a la gente que vigilara su progreso la ayudaba a cumplir sus metas. El efecto fue mayor cuando el progreso **se anotaba físicamente** o **se compartía con alguien**.'],
      ['flujo', [
        ['Mira los números', 'Qué hiciste esta semana: contactos, ventas, horas, piezas publicadas.'],
        ['Qué funcionó', 'Una cosa que repetirías tal cual.'],
        ['Qué falló', 'Una cosa que se torció y por qué, sin juzgarte.'],
        ['Un solo cambio', 'Elige un ajuste para la semana que viene, no cinco.'],
        ['Agenda', 'Pon en el calendario las 2-3 tareas clave de la próxima semana.'],
      ]],
      ['ejemplo', 'Una revisión real cabe en cinco líneas', '«Contacté a 12 tiendas (meta: 15). Funcionó escribir por la mañana. Falló el jueves: me lié con la web. Cambio: la web, solo el viernes por la tarde. Próxima semana: 15 contactos, 2 visitas, 1 presupuesto».'],
      ['aplica', ['Pon una cita fija de 15 minutos cada viernes en el calendario.', 'Usa estas cinco preguntas y escribe las respuestas en un sitio que puedas releer.', 'Si puedes, envía el resumen a una persona de confianza.']],
    ],
    refs: [
      { t: 'Harkin y otros (2016), Does monitoring goal progress promote goal attainment? A meta-analysis of the experimental evidence, Psychological Bulletin', url: 'https://eprints.whiterose.ac.uk/id/eprint/87431/', fecha: '2026-12-12' },
    ],
  },
  {
    id: 'cap-lo-pequeno-suma', titulo: 'Veinte minutos al día son 87 horas al año', materia: 'constancia', nivel: 1, min: 1,
    entrada: 'Esperar a tener una tarde libre para el proyecto es esperar mucho. Los ratos pequeños, sumados, son semanas de trabajo.',
    bloques: [
      ['clave', 'No necesitas grandes bloques de tiempo para avanzar. Necesitas un rato **pequeño y fijo** que se repita. Mueve los deslizadores y mira cuánto suma.'],
      ['calc', {
        titulo: 'Lo que suman tus ratos pequeños',
        vars: [
          { id: 'minutos', nombre: 'Minutos al día', min: 5, max: 120, paso: 5, valor: 20, unidad: 'n' },
          { id: 'dias', nombre: 'Días por semana', min: 1, max: 7, paso: 1, valor: 5, unidad: 'días' },
        ],
        salidas: [
          { nombre: 'Horas al año', formula: 'round(minutos * dias * 52 / 60)', unidad: 'h', destacado: true },
          { nombre: 'Jornadas de 8 horas', formula: 'round(minutos * dias * 52 / 60 / 8)', unidad: 'n' },
        ],
        nota: 'Cuenta 52 semanas. Si descansas en vacaciones, réstale unas cuantas.',
      }],
      ['ejemplo', 'Imagina que preparas una tienda online', '20 minutos de lunes a viernes son unas 87 horas al año: casi 11 jornadas completas. Da para fotos, fichas de producto y los primeros contactos, sin dejar tu trabajo actual.'],
      ['pregunta', '¿En qué momento fijo de tu día caben 20 minutos para tu proyecto, empezando mañana?'],
    ],
  },
  {
    id: 'cap-motivacion-llega-despues', titulo: 'La motivación suele llegar después de empezar', materia: 'constancia', nivel: 1, min: 2,
    entrada: 'Esperar a tener ganas es esperar a un autobús sin horario. Muchas veces las ganas aparecen cuando ya estás en marcha.',
    bloques: [
      ['clave', 'Tratamos la motivación como requisito para actuar. A menudo funciona al revés: **actúas, ves un pequeño avance y eso te motiva** a seguir.'],
      ['ciclo', [
        ['Acción pequeña', 'Algo que puedes hacer sin ganas: enviar un mensaje, escribir un párrafo.'],
        ['Avance visible', 'Hay algo hecho que antes no existía. Lo marcas o lo apuntas.'],
        ['Algo de ganas', 'Ver progreso da energía para el siguiente paso.'],
        ['Acción algo mayor', 'Ahora te ves capaz de una tarea un poco más grande.'],
      ]],
      ['ejemplo', 'Imagina una mañana sin ganas', 'No apetece preparar la propuesta para un cliente. Te comprometes solo a escribir el título y tres puntos. Al ver los tres puntos, el cuarto sale casi solo. No siempre pasa, pero pasa más que esperando en el sofá.'],
      ['p', 'Esto no es magia: hay días en que la acción no despierta las ganas. Ese día la meta es la versión mínima y descansar sin culpa.'],
      ['aplica', ['Elige una tarea que llevas días esperando a «tener ganas» de hacer.', 'Haz solo su primer paso, de menos de cinco minutos, ahora mismo.', 'Apunta cómo te sientes justo después.']],
    ],
  },
  {
    id: 'cap-plan-para-dias-malos', titulo: 'Ten un plan para los días malos', materia: 'constancia', nivel: 2, min: 2,
    entrada: 'Tu plan está pensado para un día normal. Pero habrá días de gripe, de cansancio o de cliente urgente. Si no tienes plan B, el plan es parar.',
    bloques: [
      ['clave', 'La constancia no consiste en hacer siempre lo mismo, sino en **no llegar nunca a cero**. Decide por adelantado qué haces cuando el día se tuerce.'],
      ['comparar', {
        a: { t: 'Plan de día normal', items: ['1 hora de trabajo en el proyecto', '5 mensajes a clientes', 'Publicar una pieza completa'] },
        b: { t: 'Plan de día malo', items: ['10 minutos en el proyecto', '1 mensaje a un cliente', 'Guardar una idea para publicar mañana'] },
      }],
      ['ejemplo', 'Imagina una semana con un niño enfermo', 'Lunes y martes, plan de día malo: 10 minutos y un mensaje. Parece poco, pero el miércoles no hay que «volver a empezar»: el proyecto sigue caliente y retomas el plan normal sin esfuerzo extra.'],
      ['quiz', 'Llevas un día agotador y te quedan 15 minutos de energía. ¿Qué hace más por tu constancia?', ['Dejarlo para mañana y hacer el doble', 'Hacer la versión de día malo y parar', 'Forzarte a cumplir la hora completa'], 1, 'Mantienes el hábito vivo sin quemarte. Dejarlo suele acabar en dos días fuera, y forzarte hoy suele pasar factura mañana.'],
      ['aplica', ['Escribe tu plan de día malo: la versión de 10 minutos de tus tareas clave.', 'Guárdalo donde lo veas (nota fija del móvil o papel junto al escritorio).']],
    ],
  },
];
