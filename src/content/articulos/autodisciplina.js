export default [
  {
    id: 'cap-si-entonces', titulo: '«Si pasa X, haré Y»: el plan que se ejecuta solo', materia: 'autodisciplina', nivel: 1, min: 2,
    entrada: '«Esta semana haré la contabilidad» falla a menudo. «El lunes al acabar de comer, abro la hoja de gastos» falla bastante menos.',
    bloques: [
      ['clave', 'Una **intención de implementación** es un plan con la forma «si ocurre esta situación, entonces hago esta acción». Decides el cuándo y el dónde por adelantado, y el momento te recuerda qué toca.'],
      ['flujo', [
        ['Situación concreta', 'Una hora, un lugar o algo que ya haces: «al sentarme con el café».'],
        ['Acción pequeña', 'Lo primero que harás, sin ambigüedad: «abro el correo de clientes».'],
        ['Obstáculo previsto', 'Lo que suele frenarte: «si me apetece mirar el móvil…».'],
        ['Respuesta preparada', '«…lo dejo en otra habitación hasta terminar».'],
      ]],
      ['p', 'Hay bastante investigación detrás. Un metaanálisis (un estudio que junta muchos estudios) de Gollwitzer y Sheeran reunió 94 pruebas y encontró un efecto de tamaño medio a grande sobre lograr metas frente a solo tener la intención.'],
      ['ejemplo', 'Imagina un fontanero que odia presupuestar', 'Su plan: «Si termino la última visita del día, entonces envío los presupuestos pendientes desde la furgoneta antes de arrancar». Ya no tiene que acordarse ni decidir: el final de la visita es la señal.'],
      ['aplica', ['Elige la tarea que más aplazas.', 'Escribe una frase «Si [momento concreto], entonces [primera acción]».', 'Añade otra para tu excusa habitual: «Si [excusa], entonces [respuesta]».']],
    ],
    refs: [
      { t: 'Wieber, Thürmer y Gollwitzer (2015), revisión en Frontiers in Human Neuroscience sobre intenciones de implementación (resume el metaanálisis de Gollwitzer y Sheeran, 2006)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4500900', fecha: '2026-12-12' },
    ],
  },
  {
    id: 'cap-regla-de-los-dos-minutos', titulo: 'Empieza con la versión de dos minutos', materia: 'autodisciplina', nivel: 1, min: 1,
    entrada: 'No te pidas «hacer la web». Pídete abrir el documento y escribir el título. Lo difícil casi nunca es seguir: es empezar.',
    bloques: [
      ['clave', 'Reduce la tarea hasta que su arranque dure **dos minutos**. Al acabar puedes parar con la conciencia tranquila. A menudo seguirás, porque la resistencia está sobre todo en la puerta.'],
      ['ciclo', [
        ['2 minutos', 'Haces la versión mínima: abrir, escribir una línea, marcar un número.'],
        ['Baja la resistencia', 'La tarea deja de ser una nube enorme y pasa a ser algo concreto.'],
        ['Sigues o paras', 'Las dos opciones valen. Lo importante es que has empezado.'],
        ['Mañana cuesta menos', 'Repetir el gesto lo vuelve rutina y la puerta se hace más pequeña.'],
      ]],
      ['ejemplo', 'Versiones de dos minutos', '«Hacer la contabilidad» → abrir la hoja y apuntar un gasto. «Grabar un vídeo» → poner el móvil en el trípode. «Llamar a clientes» → buscar el primer número.'],
      ['p', 'Es una regla práctica popularizada en libros de productividad, no un resultado de laboratorio. Pruébala una semana y juzga por ti mismo.'],
      ['aplica', ['Escribe la tarea que llevas días aplazando.', 'Escribe su versión de dos minutos y hazla ahora, antes de seguir con otra cosa.']],
    ],
  },
  {
    id: 'cap-disenar-el-entorno', titulo: 'Gana la batalla antes de que empiece: cambia tu entorno', materia: 'autodisciplina', nivel: 1, min: 2,
    entrada: 'Resistir una tentación que tienes delante gasta fuerza cada vez. Quitarla de en medio solo cuesta una vez.',
    bloques: [
      ['clave', 'La autodisciplina que funciona se parece menos a aguantar y más a **ordenar el sitio**: lo bueno, a un paso; lo que te distrae, a varios pasos.'],
      ['comparar', {
        a: { t: 'Entorno que te sabotea', items: ['Móvil boca arriba junto al teclado', 'Redes abiertas en otra pestaña', 'Material del proyecto guardado en un cajón'] },
        b: { t: 'Entorno que te ayuda', items: ['Móvil en otra habitación', 'Solo la pestaña de la tarea abierta', 'Lo que necesitas preparado la noche antes'] },
      }],
      ['ejemplo', 'Imagina a alguien que quiere escribir a clientes cada mañana', 'Deja la noche antes una lista con 5 nombres y el borrador abierto. Por la mañana no tiene que decidir nada: se sienta y la tarea está ahí. El móvil se carga en la cocina.'],
      ['p', 'No hace falta rediseñar tu casa. Basta con **añadir un paso** entre tú y la distracción (cerrar sesión, alejar el móvil) y **quitar un paso** entre tú y la tarea.'],
      ['aplica', ['Identifica la distracción que más tiempo te roba.', 'Añádele un obstáculo hoy (cerrar sesión, borrar la app del inicio, cargar el móvil en otro sitio).', 'Deja preparada la primera tarea de mañana antes de acostarte.']],
    ],
  },
  {
    id: 'cap-tentacion-agrupada', titulo: 'Junta lo que te cuesta con algo que te gusta', materia: 'autodisciplina', nivel: 2, min: 2,
    entrada: 'Un experimento con audiolibros que solo se podían escuchar en el gimnasio aumentó las visitas. La idea se puede copiar.',
    bloques: [
      ['clave', '**Tentación agrupada**: te permites un capricho (una serie, un pódcast, tu café favorito) **solo mientras** haces la tarea que aplazas. El capricho tira de la tarea.'],
      ['barras', {
        titulo: 'Más visitas al gimnasio que el grupo de control (primera semana)',
        unidad: '%',
        datos: [['Audiolibro solo en el gimnasio', 51], ['Audiolibro en casa, norma propia', 29]],
        fuente: 0,
      }],
      ['p', 'En el estudio de Milkman, Minson y Volpp, con 226 personas, el efecto de la norma propia fue dudoso (estadísticamente poco firme), y el del audiolibro guardado en el gimnasio fue claro al principio y se fue debilitando con las semanas, sobre todo tras unas vacaciones. Ayuda a arrancar; no sustituye al hábito.'],
      ['ejemplo', 'Versiones para emprender', 'Tu pódcast favorito, solo mientras preparas pedidos. Tu café de la cafetería buena, solo el día que haces la contabilidad. Tu serie, solo mientras editas vídeos.'],
      ['aplica', ['Escribe una tarea que aplazas y un pequeño placer que te apetece casi a diario.', 'Haz una regla: ese placer, solo durante esa tarea. Pruébala esta semana.']],
    ],
    refs: [
      { t: 'Milkman, Minson y Volpp (2014), Holding the Hunger Games Hostage at the Gym: An Evaluation of Temptation Bundling, Management Science', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4381662/', fecha: '2026-12-12' },
    ],
  },
  {
    id: 'cap-reglas-claras', titulo: 'Una regla clara cansa menos que mil decisiones', materia: 'autodisciplina', nivel: 2, min: 2,
    entrada: '«Intentaré no mirar el móvil por la mañana» abre un debate cada día. «Nada de móvil antes de las 10» lo cierra.',
    bloques: [
      ['clave', 'Cada vez que negocias contigo, la tentación tiene una oportunidad. Una **regla con línea nítida** (sí o no, sin matices) evita la negociación: ya decidiste en frío.'],
      ['flujo', [
        ['Aparece la tentación', '«Solo un vistazo a los mensajes…».'],
        ['¿Hay regla?', 'Si no la hay, empieza el debate interno, y ahí sueles perder.'],
        ['Aplicas la regla', '«Antes de las 10, no». No hay nada que pensar.'],
        ['Revisas cada mes', 'Si la regla no te sirve, la cambias en frío, nunca en el momento.'],
      ]],
      ['ejemplo', 'Reglas que usan muchos autónomos', '«No acepto encargos por debajo de X €». «Nada de redes antes de enviar el primer presupuesto del día». «Las facturas salen el mismo día que termino el trabajo».'],
      ['quiz', '¿Cuál de estas es una regla con línea nítida?', ['Intentaré trabajar más concentrado', 'Miraré menos el móvil', 'El móvil se queda en la cocina hasta las 12'], 2, 'Solo la tercera se cumple o no se cumple sin interpretación. Las otras dos dejan abierta la negociación de cada día.'],
      ['aplica', ['Escribe una regla de sí o no para tu mayor tentación diaria.', 'Pon la fecha de revisión dentro de un mes.']],
    ],
  },
];
