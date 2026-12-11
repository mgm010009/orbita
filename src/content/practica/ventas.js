// Práctica de Ventas: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-ventas-primeros', titulo: 'Vender sin regalar tu trabajo', materia: 'ventas', nivel: 1,
    preguntas: [
      ['Envías 20 presupuestos y te aceptan 4. Quieres 10 clientes nuevos. ¿Cuántos presupuestos necesitas enviar más o menos?', ['40', '30', '25', '50'], 3, 'Aceptan 4 de 20, un 20 %. Para 10 clientes: 10 ÷ 0,20 = 50 presupuestos. Saber tu tasa de cierre te dice cuánto trabajo comercial necesitas.'],
      ['Empiezas como diseñador web por tu cuenta y no tienes clientes ni trabajos que enseñar. ¿Qué primer paso tiene más sentido?', ['Hacer tu propia web perfecta antes de nada', 'Ofrecer a 5 negocios cercanos un proyecto a precio reducido a cambio de un testimonio y poder enseñarlo', 'Anunciarte en Google', 'Esperar a que te recomienden'], 1, 'Necesitas pruebas de que sabes hacerlo. Un precio reducido, pactado y con contrapartida, te da trabajos reales y opiniones. Los anuncios sin nada que enseñar convierten poco.'],
      ['Una web te llevaba 10 horas y cobrabas 30 € la hora (300 €). Con plantillas propias ahora la haces en 5. ¿Cómo cobras?', ['Por proyecto: 300 € en 5 horas son 60 € la hora', 'Por hora: es lo justo', 'Bajas a 150 €, ya que tardas menos', 'Da igual'], 0, 'El cliente paga por la web, no por tus horas. Si cobras por hora, cada mejora tuya te hace ganar menos. Cobrar por proyecto te deja quedarte con lo que ganas en eficiencia.'],
      ['Un posible cliente te dice: «Es caro». ¿Cuál es la mejor respuesta?', ['Bajar el precio un 20 %', 'Explicar que tus costes son muy altos', 'Preguntar «¿caro comparado con qué?» para entender con qué te compara', 'Ofrecer pagos a plazos sin preguntar nada'], 2, '«Caro» puede significar que te compara con otro, que no ve el valor o que no tiene dinero ahora. Cada caso tiene una respuesta distinta. Bajar el precio sin saberlo regala margen.'],
      ['En un trabajo de 1.000 € ganas 300 € limpios. El cliente pide un 15 % de descuento. ¿Qué te supone?', ['Pierdes un 15 % de lo que ganas', 'Pasas de ganar 300 € a ganar 150 €: la mitad', 'Pierdes 45 €', 'Nada importante'], 1, 'El 15 % de 1.000 € son 150 €, y salen enteros de tu beneficio: 300 − 150 = 150 €. Un descuento siempre pesa mucho más sobre lo que ganas que sobre el precio.'],
      ['¿Cuándo es mejor pedir a un cliente que te recomiende?', ['Nunca: queda mal', 'En la primera reunión', 'Al enviarle la factura', 'Justo cuando te dice que está contento, con una petición concreta'], 3, 'En ese momento la satisfacción está fresca. Y «¿conoces a otra tienda que necesite fotos?» funciona mejor que «si sabes de alguien…», porque le pone una cara concreta en la cabeza.'],
      ['Te llegan 50 contactos de un formulario en un día. ¿Qué haces?', ['Responder primero a los que mejor encajan, y hacerlo el mismo día', 'Mandar a todos el mismo email dentro de una semana', 'Llamar a todos por orden de llegada aunque tardes días', 'Esperar a que vuelvan a escribir'], 0, 'El interés se enfría rápido. Ordenar por encaje (tamaño, necesidad, urgencia) te deja dedicar tu mejor tiempo a quien más probablemente compre.'],
      ['¿Qué da más confianza en la web de una empresa de reformas?', ['«Más de 20 años de experiencia»', 'Fotos de stock de cocinas bonitas', 'Fotos de antes y después de obras reales, con la zona y el presupuesto aproximado', 'Un sello de «calidad garantizada» hecho por la propia empresa'], 2, 'Lo que se puede comprobar convence más que lo que se afirma. Fotos reales con detalles concretos son difíciles de fingir; un sello propio no lo avala nadie.'],
      ['Tienes 100 clientes que compran 3 veces al año, 50 € cada vez. Si un 10 % de ellos compra una cuarta vez, ¿cuánto ingresas de más al año?', ['1.500 €', '500 €', '5.000 €', '150 €'], 1, 'Un 10 % de 100 son 10 clientes. 10 × 50 € = 500 €. Parece poco, pero sin gastar en captar a nadie: casi todo es margen.'],
    ],
  },
  {
    id: 't-ventas-negociar', titulo: 'Negociar, cualificar y cobrar por valor', materia: 'ventas', nivel: 3,
    preguntas: [
      ['Tu automatización ahorra a un cliente 10 horas a la semana de una persona que le cuesta 20 € la hora, unas 45 semanas al año. ¿Qué precio puedes defender?', ['Hasta unos 3.000 €: bastante menos que los 9.000 € al año que ahorra', '30.000 €: el valor es enorme', '200 €: es solo software', 'Lo mismo que la competencia, sin más'], 0, '10 × 20 × 45 = 9.000 € al año. Cobrar una parte clara de ese ahorro hace la decisión fácil para el cliente. Pedir más que el ahorro no tiene sentido para quien paga.'],
      ['De 40 contactos, un 25 % acepta una llamada, la mitad de esos pide propuesta y cierras el 30 % de las propuestas. Cada venta son 2.000 €. ¿Cuánto esperas vender?', ['8.000 €', '6.000 €', '3.000 €', '12.000 €'], 2, '40 × 25 % = 10 llamadas. 10 × 50 % = 5 propuestas. 5 × 30 % = 1,5 ventas. 1,5 × 2.000 = 3.000 €. Es una media: un mes cerrarás una y otro, dos.'],
      ['Un cliente te pide un 10 % de descuento para cerrar. ¿Qué respuesta suele ser mejor?', ['Aceptar para no perderlo', 'Negarte en seco', 'Decir que lo piensas y no volver a llamar', 'Ofrecer el 10 % a cambio de algo: pago por adelantado, un año de contrato o menos alcance'], 3, 'Si das sin pedir nada, enseñas que tu precio era negociable y la próxima vez pedirá más. Pedir algo a cambio mantiene el valor y a menudo te compensa.'],
      ['¿Cómo presentas una propuesta para que sea fácil elegir?', ['Una sola opción, para no confundir', 'Tres niveles, con el recomendado en medio y cada uno ligado a un resultado', 'Diez opciones a medida', 'Sin precio hasta la siguiente reunión'], 1, 'Con una sola opción, la pregunta es «¿sí o no?». Con tres, pasa a ser «¿cuál?». El nivel alto hace de referencia y el recomendado parece razonable.'],
      ['Mandas 50 propuestas al mes, cierras el 20 % y cada una es de 1.500 €. Subes el precio a 1.800 € y cierras el 17 %. ¿Qué pasa con lo que ingresas?', ['Sube un poco: 15.300 € frente a 15.000 €, con menos clientes que atender', 'Baja, porque cierras menos', 'Sube un 20 %', 'Se queda igual'], 0, 'Antes: 50 × 20 % = 10 × 1.500 = 15.000 €. Ahora: 50 × 17 % = 8,5 × 1.800 = 15.300 €. Ingresas algo más y atiendes a 1,5 clientes menos, que es tiempo libre o margen.'],
      ['Enviaste una propuesta hace cinco días y no hay respuesta. ¿Qué haces?', ['Darlo por perdido', 'Escribir cinco veces ese mismo día', 'Mandar un mensaje breve con una pregunta concreta y volver a escribir a la semana si no responde', 'Bajar el precio sin que te lo pida'], 2, 'Mucha gente no contesta por falta de tiempo, no por falta de interés. Un mensaje útil y breve lo recuerda sin presionar. Bajar el precio solo enseña que se puede.'],
      ['Un cliente tiene 500 € para un trabajo que te cuesta unos 1.200 € hacer bien. ¿Qué haces?', ['Aceptar y recortar sin decirlo', 'Explicar qué puedes hacer bien por 500 € y qué costaría el resto; si no encaja, dejarlo pasar', 'Aceptar para tener más clientes', 'Hacerlo completo por 500 €'], 1, 'Recortar en silencio da un mal resultado con tu nombre. Trabajar a pérdidas te quita tiempo para clientes que sí pagan. Una versión acotada y honesta a menudo encaja.'],
      ['El cliente A paga 3.000 € por un proyecto que te lleva 40 horas. El B paga 400 € al mes, se queda unos 18 meses y te ocupa 3 horas al mes. ¿Cuál deja más por hora?', ['A, porque paga más de golpe', 'Los dos igual', 'A: 75 € por hora', 'B: 7.200 € en 54 horas, unos 133 € por hora, frente a 75 € de A'], 3, 'A: 3.000 ÷ 40 = 75 €/h. B: 400 × 18 = 7.200 € por 3 × 18 = 54 horas, unos 133 €/h. B también es más predecible, aunque la media de 18 meses puede no cumplirse.'],
      ['Un cliente te dice: «Si me lo dejas más barato, te traeré muchos clientes». ¿Qué haces?', ['Mantener el precio y ofrecer una comisión o descuento por cada cliente que de verdad traiga', 'Aceptar: es una gran oportunidad', 'Rechazarlo de malas maneras', 'Bajar el precio a la mitad'], 0, 'Esa promesa rara vez se cumple y el descuento sí. Pagar por resultados (por cliente que llegue) alinea los intereses sin regalar nada por adelantado.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-ventas-fotografia', titulo: 'Fotos de producto: del «tengo 500 €» a cobrar bien', materia: 'ventas', nivel: 2,
    contexto: 'Caso imaginario. Haces fotos de producto para tiendas online por tu cuenta. Una tienda de cerámica te pide 50 fotos de catálogo. Te dice que tiene «unos 500 €».',
    datos: [['Tarifa habitual', '15 € por foto'], ['Tiempo por foto', '20 minutos'], ['Preparación por encargo', '2 horas'], ['Lo que quieres ganar', '40 € por hora']],
    pasos: [
      {
        t: '50 fotos te llevan unas 16,7 horas más 2 de preparación: 18,7 horas. A tu tarifa serían 750 €, unos 40 € por hora. El cliente tiene 500 €.',
        ops: [
          { l: 'Aceptar las 50 fotos por 500 €', p: 0, e: '500 ÷ 18,7 ≈ 27 € por hora, un tercio menos de lo que necesitas. Y ese precio quedará como referencia para la próxima vez.' },
          { l: 'Decir que no bajas de 750 € y esperar', p: 1, e: 'Defiendes tu precio, pero pierdes la oportunidad de encontrar algo que le encaje.' },
          { l: 'Ofrecer 33 fotos por 500 € o las 50 por 750 €', p: 2, e: 'Ajustas el alcance, no el precio. El cliente elige y tú mantienes tu hora. Muchas veces descubre que puede estirar el presupuesto.' },
        ],
      },
      {
        t: 'Le das tres opciones y elige la intermedia: 50 fotos de catálogo y 5 de ambiente por 900 €. Te pide pagar a 60 días de la entrega.',
        ops: [
          { l: 'Aceptar los 60 días con un simple email', p: 0, e: 'Adelantas todo el trabajo y cobras dentro de tres meses sin nada firmado. Si hay un desacuerdo, tu posición es muy débil.' },
          { l: 'Pedir el 50 % al reservar y el resto a la entrega', p: 2, e: 'Es habitual en trabajos por encargo. Cubres el riesgo y el cliente reparte el pago.' },
          { l: 'Exigir el 100 % por adelantado', p: 1, e: 'Te protege del todo, pero a un cliente nuevo le pides toda la confianza a ti. Puede frenar la venta.' },
        ],
      },
      {
        t: 'Tras la entrega, el cliente pide «unos retoques»: repetir 25 fotos con otro fondo. No habíais hablado de retoques.',
        ops: [
          { l: 'Hacerlas gratis para que quede contento', p: 0, e: 'Son unas 8 horas más. Tu hora en este encargo bajaría de unos 44 € a unos 31 €. Y aprenderá que los cambios no cuestan.' },
          { l: 'Cobrar cada cambio, por pequeño que sea', p: 1, e: 'Es coherente, pero cobrar hasta el último detalle puede estropear una relación que empieza.' },
          { l: 'Ofrecer un ajuste pequeño sin coste y presupuestar aparte las 25 fotos nuevas', p: 2, e: 'Separas un retoque de un trabajo nuevo. Y aprendes a incluir en la próxima propuesta cuántos cambios entran.' },
        ],
      },
      {
        t: 'El cliente está encantado con el resultado. ¿Y ahora?',
        ops: [
          { l: 'Ofrecerle un 20 % de descuento en el próximo encargo', p: 1, e: 'Puede animarle a repetir, pero regalas margen a alguien que ya estaba contento con tu precio.' },
          { l: 'Pedirle un testimonio y preguntarle qué otra tienda conoce que necesite fotos', p: 2, e: 'Una petición concreta en el mejor momento. Un testimonio con nombre y tienda vale más que cualquier anuncio.' },
          { l: 'Nada: ya volverá si quiere', p: 0, e: 'Dejas pasar el momento de más confianza. Los clientes contentos rara vez recomiendan si nadie se lo pide.' },
        ],
      },
    ],
    cierre: 'Ante un presupuesto corto, ajusta el alcance y no el precio. Deja por escrito pagos y número de cambios antes de empezar: evita la mayoría de los conflictos. Y pide recomendaciones cuando el cliente está contento, con una pregunta concreta.',
  },
  {
    id: 'c-ventas-cadena', titulo: 'La cadena de clínicas que pide un 40 %', materia: 'ventas', nivel: 3,
    contexto: 'Caso imaginario. Vendes un programa de citas online para clínicas de fisioterapia. Una cadena de 6 clínicas quiere contratarlo, pero pide un 40 % de descuento «por volumen». Precios sin IVA.',
    datos: [['Precio', '60 € al mes por clínica'], ['Coste de dar servicio', '10 € al mes por clínica'], ['Clientes actuales', '25 clínicas'], ['Ingresos actuales', '1.500 € al mes']],
    pasos: [
      {
        t: 'A precio completo, la cadena te dejaría (60 − 10) × 6 = 300 € al mes de margen. ¿Cómo respondes al 40 %?',
        ops: [
          { l: 'Aceptar: son 6 clínicas de golpe', p: 0, e: 'A 36 €, el margen cae a 26 € por clínica: 156 € al mes, casi la mitad. Y si tus 25 clientes se enteran, también pedirán rebaja.' },
          { l: 'Ofrecer un 15 % a cambio de un año pagado por adelantado', p: 2, e: 'A 51 €, el margen es de 41 € por clínica: 246 € al mes, y cobras 3.672 € de golpe. Das algo, pero recibes algo valioso.' },
          { l: 'Rechazar cualquier descuento', p: 1, e: 'Proteges tu precio, pero puede que pierdas el cliente más grande que has tenido por no negociar nada.' },
        ],
      },
      {
        t: 'Aceptan el 15 % si añades una conexión con su programa de facturación. Te llevaría 40 horas, que valoras en 50 € cada una: 2.000 €. El margen anual de la cadena serían 246 × 12 = 2.952 €.',
        ops: [
          { l: 'Hacerla sin más: así cierras', p: 1, e: 'Cierras, pero dos tercios del margen del primer año se van en la conexión. Solo compensa si renuevan.' },
          { l: 'Preguntar a tus clientes si usan ese programa: si muchos lo usan, hacerla; si no, cobrarla aparte', p: 2, e: 'Si sirve a más clínicas, es una mejora del producto que vende sola. Si solo sirve a una, es un trabajo a medida y se cobra.' },
          { l: 'Negarte y dejar pasar la venta', p: 0, e: 'Cierras la puerta sin comprobar si esa conexión podía servirte para vender a otras clínicas.' },
        ],
      },
      {
        t: 'Firmáis. A los tres meses ves que 2 de las 6 clínicas casi no usan el programa.',
        ops: [
          { l: 'Ir a esas dos clínicas, ver qué les falla y formar a su equipo', p: 2, e: 'Descubres el problema real y conviertes a dos escépticos. Es tu mejor inversión antes de la renovación.' },
          { l: 'Nada: ya han pagado el año', p: 0, e: 'Quien no lo usa no renovará y además hablará mal del programa dentro de la cadena. Llegarás a la renovación con dos votos en contra.' },
          { l: 'Mandarles un tutorial por email', p: 1, e: 'Algo es algo, pero no sabes qué les falla. Si el problema no es saber usarlo, el tutorial no sirve.' },
        ],
      },
      {
        t: 'Llega la renovación. Las 6 clínicas lo usan a diario. La cadena quiere mantener los 51 € y sumar 4 clínicas nuevas.',
        ops: [
          { l: 'Mantener 51 € para las 10 a cambio de un contrato de dos años', p: 2, e: '10 × 41 = 410 € de margen al mes asegurado dos años. Como ahora dependen del programa, también podrías subir algo; pero estabilidad a buen margen es una buena salida.' },
          { l: 'Volver a 60 € para todas: ya no pueden irse', p: 1, e: 'Es cierto que ahora dependen de ti y tienes fuerza. Pero romper lo pactado sin dar nada puede hacer que busquen alternativa.' },
          { l: 'Bajar a 45 € por el volumen, sin pedir nada', p: 0, e: 'Regalas 6 € por clínica (720 € al año) justo cuando ellos te necesitan más que tú a ellos.' },
        ],
      },
    ],
    cierre: 'Un descuento se cambia por algo: pago adelantado, duración o menos alcance. Las peticiones a medida se convierten en producto si sirven a más clientes; si no, se cobran. Y la renovación se gana durante el año, logrando que lo usen, no en la reunión final.',
  },
];
