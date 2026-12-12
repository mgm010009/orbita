export default [
  {
    id: 'cap-pre-mortem', titulo: 'Pre-mortem: imagina que ya ha fallado y explica por qué', materia: 'emprendedora', nivel: 2, min: 2,
    entrada: 'Antes de lanzar algo, sitúate un año después: salió mal. ¿Qué pasó? Esa pregunta saca riesgos que el entusiasmo esconde.',
    bloques: [
      ['clave', 'En un **pre-mortem** das por hecho que el proyecto ya ha fracasado y buscas las causas. Lo propuso el psicólogo Gary Klein para que salgan las dudas que nadie se atreve a decir cuando todos están ilusionados.'],
      ['flujo', [
        ['Da por hecho el fracaso', '«Es diciembre del año que viene y el proyecto ha cerrado».'],
        ['Escribe las causas', 'Cinco minutos, sin filtro: todas las razones posibles.'],
        ['Elige las 3 más probables', 'Las que de verdad podrían pasar, no las catástrofes raras.'],
        ['Cambia el plan', 'Para cada una, una acción que la prevenga o la detecte pronto.'],
      ]],
      ['ejemplo', 'Imagina que vas a abrir una tienda de ropa online', 'Causas del fracaso imaginado: «el envío salía caro», «nadie conocía la marca», «se acabó el dinero de la publicidad en dos meses». Cambios: pedir precios a tres transportistas antes de fijar el precio, conseguir 20 primeros clientes entre conocidos y fijar un tope mensual de anuncios.'],
      ['aplica', ['Elige tu próximo proyecto o lanzamiento.', 'Escribe «Ha fracasado porque…» y completa la frase cinco veces.', 'Para las tres causas más probables, apunta una acción preventiva.']],
    ],
    refs: [
      { t: 'Gary Klein (2007), Performing a Project Premortem, Harvard Business Review', url: 'https://hbr.org/2007/09/performing-a-project-premortem', fecha: '2026-12-12' },
    ],
  },
  {
    id: 'cap-prueba-pequena', titulo: 'Antes de apostar fuerte, haz una prueba barata', materia: 'emprendedora', nivel: 1, min: 2,
    entrada: 'Emprender no es lanzarse al vacío. Es hacer apuestas pequeñas que te enseñen algo antes de meter mucho tiempo o dinero.',
    bloques: [
      ['clave', 'Antes de invertir en grande, busca la **prueba más barata** que te diga si alguien quiere lo que ofreces. Si sale mal, has perdido poco y has aprendido mucho.'],
      ['comparar', {
        a: { t: 'Apuesta grande a ciegas', items: ['Compras 500 unidades de stock', 'Meses preparando la web perfecta', 'Te enteras de si gusta al final'] },
        b: { t: 'Prueba pequeña', items: ['Preventa de 20 unidades', 'Una página sencilla con botón de reserva', 'Te enteras en dos semanas'] },
      }],
      ['ejemplo', 'Imagina un taller de cerámica', 'Antes de alquilar un local para dar clases, organiza un taller de un día en un espacio prestado y lo anuncia a sus contactos. Si se llena y la gente pregunta por el siguiente, tiene una señal. Si no, se ha ahorrado un contrato de alquiler.'],
      ['p', 'La pregunta clave de cada prueba: **¿qué tendría que pasar para que siga adelante?** Decídelo antes de empezar (por ejemplo, «10 reservas pagadas») para no reinterpretar el resultado a tu favor.'],
      ['aplica', ['Escribe la idea que quieres probar.', 'Diseña una prueba que cueste menos de 100 € y dos semanas.', 'Escribe la cifra que te haría seguir y la que te haría parar.']],
    ],
  },
  {
    id: 'cap-cuantos-noes', titulo: 'Cada «sí» viene con unos cuantos «no»', materia: 'emprendedora', nivel: 1, min: 2,
    entrada: 'Un «no» de un cliente duele menos cuando sabes que forma parte de la cuenta. Calcula cuántos te tocan antes de cada «sí».',
    bloques: [
      ['clave', 'Vender, buscar socios o pedir colaboraciones es un juego de números. Si 1 de cada 10 dice que sí, cada «no» **te acerca al siguiente sí**; no es un juicio sobre ti.'],
      ['calc', {
        titulo: '¿Cuántas veces tienes que pedir?',
        vars: [
          { id: 'tasa', nombre: 'De cada 100 peticiones, dicen sí', min: 1, max: 50, paso: 1, valor: 10, unidad: '%' },
          { id: 'sies', nombre: 'Síes que necesitas', min: 1, max: 20, paso: 1, valor: 3, unidad: 'n' },
        ],
        salidas: [
          { nombre: 'Peticiones necesarias', formula: 'ceil(sies * 100 / tasa)', unidad: 'n', destacado: true },
          { nombre: 'Noes que te tocan', formula: 'ceil(sies * 100 / tasa) - sies', unidad: 'n' },
        ],
        nota: 'Es una media: puedes encadenar varios noes seguidos y luego dos síes. Usa tu propia tasa cuando tengas datos.',
      }],
      ['ejemplo', 'Imagina que buscas tres tiendas que vendan tu producto', 'Con un 10 % de síes, toca pedir a unas 30 tiendas y oír unos 27 noes. Sabiéndolo, el quinto «no» no es una señal para rendirse: es el quinto de veintisiete.'],
      ['aplica', ['Pon tu objetivo de síes de este mes en la calculadora.', 'Apunta las peticiones necesarias y reparte ese número entre las semanas que quedan.']],
    ],
  },
  {
    id: 'cap-coste-de-esperar', titulo: 'Esperar a que esté perfecto también cuesta', materia: 'emprendedora', nivel: 2, min: 2,
    entrada: 'Cada semana que retrasas el lanzamiento es una semana sin saber qué opinan los clientes. Lo perfecto llega tarde y sin datos.',
    bloques: [
      ['p', 'Pulir antes de lanzar parece prudente, pero lo que aprendes lo aprendes sobre todo **cuando alguien usa o compra** lo que haces. Quien lanza antes empieza antes a corregir.'],
      ['linea', {
        titulo: 'Clientes acumulados según cuándo lanzas',
        unidad: 'n',
        x: ['Sem 2', 'Sem 4', 'Sem 6', 'Sem 8', 'Sem 10', 'Sem 12'],
        series: [
          { nombre: 'Lanzas en la semana 2', puntos: [1, 4, 9, 15, 22, 30] },
          { nombre: 'Lanzas en la semana 10', puntos: [0, 0, 0, 0, 2, 6] },
        ],
      }],
      ['clave', 'Lanzar pronto no es lanzar mal: es lanzar **lo mínimo que resuelve el problema** y mejorar con lo que te dicen. No vale para todo: algo que afecta a la salud o la seguridad de otros sí exige estar bien hecho antes.'],
      ['ejemplo', 'Imagina un servicio de comidas para oficinas', 'En vez de esperar a tener web, app y diez menús, empieza con un menú semanal por mensaje a cinco empresas cercanas. A la tercera semana ya sabe qué platos repiten y qué horarios funcionan.'],
      ['pregunta', '¿Qué estás puliendo ahora mismo que podrías enseñar a un cliente real esta semana tal como está?'],
    ],
  },
  {
    id: 'cap-controlable-o-no', titulo: 'Separa lo que controlas de lo que no', materia: 'emprendedora', nivel: 1, min: 2,
    entrada: 'Una subida de precios de un proveedor, un algoritmo que cambia, un cliente que no paga. Preocuparte por todo a la vez agota y no arregla nada.',
    bloques: [
      ['clave', 'Antes de agobiarte, pregúntate dos cosas: **¿cuánto me importa?** y **¿cuánto depende de mí?** Tu energía va a lo que importa y puedes tocar; lo demás, se vigila o se acepta.'],
      ['matriz', {
        x: ['No depende de mí', 'Depende de mí'], y: ['Importa poco', 'Importa mucho'],
        puntos: [
          { t: 'Cobrar a clientes morosos', x: 85, y: 85, d: 'Importa y depende de ti: aquí va tu energía primero.' },
          { t: 'Cambio de algoritmo', x: 15, y: 80, d: 'Importa, pero no lo controlas: diversifica canales y vigila.' },
          { t: 'Color de las tarjetas', x: 80, y: 20, d: 'Depende de ti, pero importa poco: decide rápido y sigue.' },
          { t: 'Opinión de un desconocido', x: 20, y: 15, d: 'Ni importa ni depende de ti: suéltalo.' },
        ],
      }],
      ['ejemplo', 'Imagina un mes con tres problemas a la vez', 'Un proveedor sube un 10 %, bajan las visitas de Instagram y un cliente se retrasa en pagar. Lo que depende de ti: reclamar el pago hoy y pedir otro presupuesto a un segundo proveedor. Lo de Instagram: lo vigilas y pruebas el correo con tus clientes.'],
      ['pregunta', 'Lo que más te preocupa esta semana: ¿qué parte depende de ti y cuál es el primer paso con esa parte?'],
    ],
  },
];
