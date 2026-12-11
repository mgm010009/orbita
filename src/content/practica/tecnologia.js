// Práctica de Tecnología: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-tecnologia-automatizar', titulo: 'Automatizar: cuándo compensa y cuándo no', materia: 'tecnologia', nivel: 1,
    preguntas: [
      ['Una tarea manual te lleva 10 minutos y la haces 30 veces por semana. Automatizarla te costaría 12 horas de montaje. ¿Cuándo lo recuperas?', ['Nunca', 'En 12 semanas', 'En menos de 3 semanas', 'En un año'], 2, '30 × 10 minutos = 300 minutos, 5 horas a la semana. 12 ÷ 5 = 2,4 semanas. Las tareas pequeñas y frecuentes son las que más compensa automatizar.'],
      ['Quieres que cada venta de tu tienda online cree sola una factura en tu programa de facturación. ¿Qué necesitas?', ['Que los dos programas puedan conectarse, con una API o una integración ya hecha, para leer ventas y crear facturas', 'Que sean de la misma marca', 'Que estén en el mismo ordenador', 'Nada: se hace solo'], 0, 'Una API es una puerta por la que un programa pide datos o acciones a otro. Si alguno de los dos no la tiene (ni una integración hecha), solo queda copiar a mano.'],
      ['Montas esto: «cuando llegue un email con una factura, guarda el adjunto en una carpeta». ¿Qué es lo que pone en marcha la automatización?', ['Guardar el adjunto', 'Que llegue un email con una factura', 'La carpeta', 'El programa de correo'], 1, 'Toda automatización tiene un disparador (lo que la pone en marcha) y acciones (lo que hace después). Aquí el disparador es la llegada del email; guardar es la acción.'],
      ['Una herramienta cuesta 30 € al mes y te ahorra 4 horas al mes. Valoras tu hora en 25 €. ¿Compensa?', ['No: 30 € al mes es caro', 'Solo si ahorra más de 10 horas', 'Depende de lo conocida que sea', 'Sí: ahorras unos 100 € de tu tiempo por 30 €, si usas esas horas en algo útil'], 3, '4 × 25 = 100 € de tiempo por 30 €. El matiz: el ahorro es real solo si esas horas se dedican a algo que dé valor, no si se diluyen.'],
      ['¿Cuál de estas tareas NO conviene automatizar del todo?', ['Responder a quejas delicadas de clientes enfadados', 'Enviar un recordatorio de cita el día antes', 'Copiar los datos de un formulario a una hoja', 'Avisarte cuando queda poco stock'], 0, 'Una queja delicada necesita criterio y trato humano; una respuesta automática puede empeorarla. Las otras son repetitivas, con reglas claras y poco riesgo si fallan.'],
      ['Tu automatización de emails de bienvenida falla y envía el mismo correo tres veces a 200 personas. ¿Qué lo habría evitado?', ['No automatizar nada', 'Revisar cada email a mano', 'Probarla antes con tu propio correo y poner un aviso si falla o se repite', 'Cambiar de herramienta'], 2, 'Probar con datos tuyos antes de usarla con clientes y tener una alarma cuando algo se sale de lo normal evita la mayoría de los sustos. Revisarlo todo a mano anula la ventaja.'],
      ['Un asistente con IA resuelve el 60 % de las 500 consultas que recibes al mes; el resto te las pasa. Cada consulta te llevaba 4 minutos. ¿Cuántas horas ahorras?', ['33 horas', '12 horas', '8 horas', '20 horas'], 3, '500 × 60 % = 300 consultas. 300 × 4 = 1.200 minutos, 20 horas. Las 33 horas serían si resolviera todas. Mira también si las respuestas automáticas son correctas.'],
      ['Tienes 100 clientes que pagan 15 € al mes. Cada mes se van 5 y llegan 8. ¿Cuánto ingresas al mes dentro de seis meses?', ['1.500 €', '1.770 €', '2.700 €', '1.950 €'], 1, 'Ganas 8 − 5 = 3 clientes netos al mes. En seis meses: 100 + 18 = 118. 118 × 15 = 1.770 €. Las 5 bajas mensuales se comen más de la mitad de lo que captas.'],
      ['Quieres comprobar si alguien usaría tu idea de app. ¿Cómo empiezas?', ['Con una herramienta sin código para tener algo usable en días y ver si alguien lo usa', 'Encargando un desarrollo a medida de 15.000 €', 'Aprendiendo a programar durante seis meses', 'Esperando a encontrar inversión'], 0, 'Lo primero es saber si el problema importa a alguien. Las herramientas sin código (no-code) te dan algo funcional rápido y barato. Si funciona, ya habrá tiempo de reescribirlo.'],
    ],
  },
  {
    id: 't-tecnologia-saas', titulo: 'Las cuentas de un software por suscripción', materia: 'tecnologia', nivel: 3,
    preguntas: [
      ['Tienes 200 clientes a 20 € al mes y cada mes se va el 5 %. Quieres que tus ingresos crezcan un 10 % al mes. ¿Cuántos clientes nuevos necesitas este mes?', ['20', '10', '40', '30'], 3, 'Pierdes 200 × 5 % = 10 clientes. Crecer un 10 % es llegar a 220. Necesitas 10 para reponer y 20 para crecer: 30. Las bajas son un impuesto sobre tu crecimiento.'],
      ['Precio inventado: cada consulta a un servicio de IA te cuesta 0,02 €. Un usuario medio hace 300 al mes y paga 9 €. ¿Cuánto te queda por usuario?', ['8,98 €', '3 €, antes de otros costes', 'Nada: pierdes dinero', '6 €'], 1, '300 × 0,02 = 6 € de coste. 9 − 6 = 3 €. Cuando cada uso te cuesta dinero, tu margen depende de cuánto use cada cliente, no solo de cuántos tengas.'],
      ['Siguiendo con lo anterior, un 5 % de tus usuarios hace 1.500 consultas al mes. ¿Qué haces?', ['Nada: la media sale bien', 'Darles de baja', 'Poner un límite de uso por plan y un plan superior para quien necesite más', 'Subir el precio de todos a 30 €'], 2, 'Cada uno te cuesta 30 € y paga 9 €: pierdes 21 € al mes con cada uno. Un límite con plan superior cobra a quien más usa sin espantar al resto.'],
      ['Una automatización encadena pasos que funcionan bien el 99 % de las veces cada uno. ¿Qué parte de las ejecuciones sale bien con 3 pasos? ¿Y con 10?', ['Un 97 % y un 90 %', 'Un 99 % en los dos casos', 'Un 97 % y un 99 %', 'Un 70 % y un 10 %'], 0, '0,99³ ≈ 0,97 y 0,99¹⁰ ≈ 0,90. Con 10 pasos, 1 de cada 10 ejecuciones falla en algún punto. Cuantos más pasos, más importa tener avisos de error.'],
      ['¿Qué tarea encargarías primero a un agente de IA sin que lo revise una persona?', ['Enviar ofertas personalizadas a clientes', 'Aprobar devoluciones de más de 500 €', 'Clasificar los emails que llegan por tema, para revisarlos tú después', 'Cambiar los precios de la tienda'], 2, 'Empieza por tareas donde un error se corrige fácil y no llega al cliente. Las demás tocan dinero o clientes: si falla, el coste es alto y a veces no se puede deshacer.'],
      ['Tu pequeño software cobra 29 € al mes. Captar un cliente te cuesta 90 €, el servidor 3 € al mes por cliente, y se queda unos 10 meses. ¿Cuánto deja cada cliente?', ['290 €', '170 €', '200 €', '260 €'], 1, '(29 − 3) × 10 = 260 € de margen. Menos 90 € de captación: 170 €. Los 290 € son solo lo que paga, sin restar costes.'],
      ['Tu plan mensual cuesta 20 € y el anual 192 € (un 20 % menos). Quien paga mes a mes se queda de media 7 meses. ¿Qué te conviene más empujar?', ['El mensual siempre', 'Da igual', 'El mensual: con el anual pierdes 48 €', 'El anual: 192 € por adelantado frente a unos 140 € de media en mensual'], 3, 'Con 7 meses de media, el mensual deja 7 × 20 = 140 €. El anual asegura 192 € y los cobras al principio. El descuento solo sale caro si tus clientes se quedan más de 10 meses.'],
      ['Tu automatización mira cada 15 minutos si hay pedidos nuevos y los clientes se quejan de que la confirmación tarda. ¿Qué lo arregla mejor?', ['Que la tienda avise al instante cuando entra un pedido (un webhook) en lugar de preguntar cada 15 minutos', 'Mirar cada segundo', 'Enviar las confirmaciones a mano', 'Avisar en la web de que tarda'], 0, 'Un webhook es un aviso que un programa manda a otro en cuanto pasa algo. Preguntar cada segundo gasta recursos y suele chocar con los límites de uso del servicio.'],
      ['Tu negocio depende de una integración con una sola plataforma, que acaba de cambiar sus condiciones. ¿Qué haces?', ['Ignorarlo, siempre se ha hecho así', 'Asegurarte de poder exportar tus datos y clientes y valorar una segunda integración antes de necesitarla', 'Abandonar la plataforma hoy mismo', 'Quejarte en redes'], 1, 'No hace falta huir, pero sí reducir el riesgo: si tus datos y clientes son tuyos y tienes una alternativa, un cambio ajeno no te deja sin negocio.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-tecnologia-inmobiliaria', titulo: 'Automatizar los contactos de una inmobiliaria', materia: 'tecnologia', nivel: 2,
    contexto: 'Caso imaginario. Montas automatizaciones para negocios. Una inmobiliaria recibe por email los contactos de varios portales de pisos y los responde a mano, tarde y mal. Te pide una solución.',
    datos: [['Contactos al mes', '400'], ['Tiempo por contacto', '6 minutos'], ['Respuesta media actual', '5 horas'], ['Coste por hora de su personal', '18 €'], ['Tu hora', '40 €']],
    pasos: [
      {
        t: 'Hoy dedican 400 × 6 = 2.400 minutos al mes, 40 horas (720 €). ¿Qué propones automatizar primero?',
        ops: [
          { l: 'Una IA que responda a cada interesado y negocie las visitas sola', p: 0, e: 'Mucho riesgo para empezar: un error con un cliente o una cita mal dada cuesta caro. Y es lo más difícil de montar bien.' },
          { l: 'Respuesta inmediata con los datos del piso, ficha en su base de clientes y aviso al agente', p: 2, e: 'Es lo repetitivo y con reglas claras. Bajas la respuesta de horas a segundos y el agente solo entra cuando aporta.' },
          { l: 'Un chat en su web', p: 1, e: 'Puede ayudar, pero los contactos llegan de los portales, no de su web. No ataca el problema que te han contado.' },
        ],
      },
      {
        t: 'Calculas que ahorra unas 30 horas al mes (540 € de su personal). Montarlo te lleva 20 horas. ¿Cuánto cobras?',
        ops: [
          { l: '1.200 € de montaje y 90 € al mes de mantenimiento', p: 2, e: 'Al cliente le quedan 450 € al mes de ahorro neto y recupera el montaje en menos de 3 meses. Tú cobras por el valor y por mantenerlo funcionando.' },
          { l: '800 €: tus 20 horas a 40 €', p: 1, e: 'Es justo para ti, pero no cubre lo que pasará después: los portales cambian y alguien tendrá que arreglarlo.' },
          { l: '6.000 €, porque ahorra 6.480 € al año', p: 0, e: 'Tardaría casi un año en recuperarlo y la decisión se vuelve difícil. Cobrar casi todo el valor deja al cliente sin motivo para decir que sí.' },
        ],
      },
      {
        t: 'Dos meses después, un portal cambia el formato de sus emails. La automatización deja de crear fichas durante tres días y nadie se entera.',
        ops: [
          { l: 'Explicar que la culpa es del portal', p: 0, e: 'Puede ser verdad, pero al cliente le da igual: ha perdido contactos. Y no has evitado que se repita.' },
          { l: 'Revisar a mano cada mañana que todo funcione', p: 1, e: 'Funciona, pero te ata a una tarea diaria y depende de que no lo olvides.' },
          { l: 'Arreglarlo y añadir una alerta si pasan 6 horas sin que entre ningún contacto', p: 2, e: 'Arreglas y además detectas el siguiente fallo en horas, no en días. Es justo lo que paga el mantenimiento.' },
        ],
      },
      {
        t: 'Contentos, te piden que la IA conteste también preguntas sobre hipotecas y financiación.',
        ops: [
          { l: 'Que la IA responda solo sobre el piso y pase las dudas de financiación a una persona, con la pregunta ya recogida', p: 2, e: 'Ahorras tiempo sin poner a la IA a decidir algo delicado. La persona responde con contexto y más rápido.' },
          { l: 'Hacerlo: la IA sabe mucho de hipotecas', p: 0, e: 'Una respuesta equivocada sobre condiciones financieras puede causar un problema serio al interesado y a la inmobiliaria. No es terreno para respuestas automáticas sin revisión.' },
          { l: 'Negarte sin más', p: 1, e: 'Evitas el riesgo, pero dejas sin resolver una necesidad real del cliente.' },
        ],
      },
    ],
    cierre: 'Automatiza primero lo repetitivo, con reglas claras y donde un error se corrige fácil. Cobra por el valor y por el mantenimiento, porque todo lo que conecta con otros servicios acaba rompiéndose. Y pon avisos de fallo: lo grave no es que algo falle, sino tardar días en saberlo.',
  },
];
