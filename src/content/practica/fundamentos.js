// Práctica de Fundamentos: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-fundamentos-validar', titulo: 'Validar una idea sin engañarte', materia: 'fundamentos', nivel: 1,
    preguntas: [
      ['Preguntas a 20 personas si comprarían tu app de recetas y 17 dicen que sí. ¿Qué has aprendido?', ['Que hay demanda: un 85 % la compraría', 'Casi nada: decir «sí» no cuesta; necesitas que paguen o dejen algo', 'Que el precio que pensabas es correcto', 'Que debes lanzar ya, antes de que te copien'], 1, 'Una respuesta amable no es una compra. La gente dice que sí para no quedar mal. Una señal útil cuesta algo a quien la da: dinero, un email para avisarle, una reunión o su tiempo.'],
      ['Montas una página de preventa a 30 €. Llegan 400 visitas y pagan 12 personas. ¿Qué porcentaje de visitas compra?', ['0,3 %', '12 %', '3 %', '33 %'], 2, '12 ÷ 400 = 0,03, es decir, un 3 %. El 0,3 % saldría de dividir entre 4.000 y el 33 % confunde el orden de la división.'],
      ['Alguien te cuenta que odia organizar las comidas de la semana. ¿Qué pregunta te da información más útil?', ['¿Usarías una app que lo hiciera por ti?', '¿Cuánto pagarías al mes por ella?', '¿Te parece buena idea?', '¿Qué hiciste la última vez que te pasó y cuánto te costó?'], 3, 'Las preguntas sobre el futuro invitan a imaginar. Lo que la persona ya hizo (una libreta, pedir comida a domicilio, nada) demuestra cuánto le duele el problema y con qué compites de verdad.'],
      ['¿Cuál de estas propuestas de valor dice más a un posible cliente?', ['Lavamos tu coche en el aparcamiento de tu oficina mientras trabajas, en 40 minutos', 'Calidad y compromiso con tu vehículo', 'La mejor solución de limpieza del mercado', 'Innovación al servicio de tu coche'], 0, 'Dice para quién es, qué resuelve (no perder tiempo) y cómo. Las otras valdrían para cualquier empresa y nadie puede comprobarlas.'],
      ['Caso inventado: en tu zona hay 2.000 clínicas dentales y calculas que un 10 % podría contratar tu servicio de 100 € al mes. ¿Cuánto facturarías al año si las consiguieras todas?', ['24.000 €', '240.000 €', '2.400.000 €', '20.000 €'], 1, '2.000 × 10 % = 200 clínicas. 200 × 100 € = 20.000 € al mes, y por 12 meses, 240.000 € al año. Es un techo, no una previsión: no las conseguirás todas.'],
      ['Puedes vender un curso por 200 € de una vez o por 20 € al mes. Quien se suscribe se queda de media 8 meses. ¿Qué deja más por cliente?', ['La suscripción: 240 € por cliente', 'Igual: los dos dejan 200 €', 'El pago único: la suscripción deja 160 € de media', 'La suscripción, porque es recurrente'], 2, '20 € × 8 meses = 160 €, menos que 200 €. Los 240 € suponen que todos se quedan un año. La suscripción solo gana si la permanencia media supera los 10 meses.'],
      ['Buscas competidores para tu idea y no encuentras a nadie que venda nada parecido. ¿Qué es lo más probable?', ['Que tengas el mercado para ti', 'Que debas patentarlo antes de nada', 'Que los demás no lo hayan pensado', 'Que la gente lo resuelva de otra forma o que no le importe lo bastante'], 3, 'Casi siempre hay una alternativa: una hoja de cálculo, un amigo, aguantarse. Esa es tu competencia. Si nadie paga por resolverlo, investiga por qué antes de invertir.'],
      ['Vendes un programa para gestorías y no tienes clientes. ¿Qué primer canal tiene más sentido?', ['Escribir a 30 gestorías una a una y pedir una llamada de 15 minutos', 'Anuncios en TikTok', 'Esperar a que te encuentren por Google', 'Una valla en una carretera'], 0, 'Con pocos clientes posibles y una venta de cierto valor, el contacto directo es barato y te enseña qué les importa. Los anuncios masivos llegan sobre todo a quien no es gestoría.'],
      ['Cobras 25 € por un servicio que te lleva una hora y gastas 15 € en material. Quieres ganar 20 € por hora. ¿Qué pasa?', ['Ganas 25 € por hora: vas sobrado', 'Ganas 15 € por hora: casi llegas', 'Ganas 20 € por hora: justo lo que buscas', 'Ganas 10 € por hora: o cobras unos 35 € o lo haces en la mitad de tiempo'], 3, '25 − 15 = 10 € por hora de trabajo. Para ganar 20 € necesitas cobrar 35 € con el mismo material, o hacer dos servicios por hora.'],
    ],
  },
  {
    id: 't-fundamentos-numeros', titulo: 'Las cuentas que separan una idea de un negocio', materia: 'fundamentos', nivel: 3,
    preguntas: [
      ['Gastas 50 € en un anuncio. Llegan 1.000 visitas, 40 dejan su email y 4 pagan una preventa de 60 €. ¿Cuánto te ha costado cada venta?', ['1,25 €', '12,50 €', '50 €', '5 €'], 1, '50 € ÷ 4 ventas = 12,50 €. El 1,25 € es el coste por email (50 ÷ 40) y 5 € sería el coste de diez visitas. Lo que paga el negocio son las ventas.'],
      ['Siguiendo con lo anterior (4 ventas de 1.000 visitas, a 0,05 € la visita), ¿cuánto gastarías para conseguir 100 ventas si todo se mantiene igual?', ['500 €', '2.500 €', '125 €', '1.250 €'], 3, 'Compra el 0,4 % (4 de 1.000). Para 100 ventas necesitas 25.000 visitas. 25.000 × 0,05 € = 1.250 €. Y ojo: al gastar más, el coste por visita suele subir.'],
      ['Un plan dice: «El mercado de mascotas mueve miles de millones; si consigo el 1 %, seré rico». ¿Cuál es el fallo principal?', ['Que no dice cuántos clientes concretos puedes alcanzar ni cómo', 'Que el 1 % es poco ambicioso', 'Que las mascotas no son buen negocio', 'Ninguno, es una forma razonable de estimar'], 0, 'Partir del total y quedarte un porcentaje no explica nada. Una estimación útil va de abajo arriba: cuántos clientes puedes alcanzar, cuántos compran y a qué precio.'],
      ['Cobras 50 € al mes por cliente, cada uno te cuesta 10 € al mes en servicio y tus gastos fijos son 2.000 € al mes. ¿Cuántos clientes necesitas para no perder dinero?', ['40', '200', '50', '34'], 2, 'Cada cliente deja 50 − 10 = 40 € para cubrir fijos. 2.000 ÷ 40 = 50 clientes. Si divides 2.000 entre 50 € (40 clientes) olvidas el coste de servirles.'],
      ['Conseguir un cliente te cuesta 120 €. Te deja 40 € de margen al mes y se queda de media 5 meses. ¿Qué deja cada cliente al final?', ['200 €', '−80 €', '320 €', '80 €'], 3, '40 € × 5 meses = 200 € de margen. Menos los 120 € de captarlo quedan 80 €. Y tardas 3 meses en recuperar lo invertido: si se va antes, pierdes.'],
      ['Pruebas tu producto con 10 amigos y lo compran 8. ¿Qué haces ahora?', ['Repetir la prueba con desconocidos que encajen con tu cliente', 'Invertir en stock: un 80 % de conversión es enorme', 'Subir el precio, porque está claro que gusta', 'Lanzar anuncios con ese 80 % como previsión'], 0, 'Tus amigos compran por ti, no por el producto. El dato que importa es el de gente que no te debe nada. Lo normal es que salga mucho más bajo.'],
      ['Tres competidores cobran el triple que tú y tienen lista de espera. ¿Qué te sugiere?', ['Que te están copiando', 'Que su clientela es tonta', 'Que tu precio probablemente esté bajo y hay demanda que paga', 'Que debes bajar más el precio para quitarles clientes'], 2, 'Lista de espera a precio alto significa demanda que paga. Antes de bajar más, averigua qué ofrecen ellos que justifica el precio y prueba a subir el tuyo.'],
      ['Tras tres meses, ¿cuál de estas señales indica mejor que tu producto resuelve algo?', ['1.000 seguidores en redes', '30 personas que lo usan cada semana sin que se lo recuerdes', '200 emails en la lista de espera', 'Un artículo en un periódico local'], 1, 'El uso repetido sin empujón es la prueba más difícil de fingir. Seguidores, emails y prensa muestran curiosidad, no que el problema se resuelva.'],
      ['Entrevistas a 15 posibles clientes. 12 mencionan el problema A sin que preguntes; 3 mencionan el B, que es el que tú querías resolver. ¿Qué haces?', ['Seguir con B: es tu visión', 'Investigar A más a fondo antes de decidir', 'Resolver A y B a la vez', 'Entrevistar solo a quien mencione B'], 1, 'Un problema que sale solo, sin preguntar, suele doler más. No significa cambiar de idea mañana, pero sí entenderlo mejor. Resolver los dos a la vez divide tu tiempo.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-fundamentos-tuppers', titulo: 'Menús para oficinas: del entusiasmo a los números', materia: 'fundamentos', nivel: 1,
    contexto: 'Caso imaginario. Quieres vender menús semanales de comida sana a quienes trabajan en un polígono de oficinas. Tienes 1.500 € ahorrados, las mañanas libres y ninguna venta todavía. Vender comida exige cocinar en un local que cumpla la normativa sanitaria.',
    datos: [['Oficinas en el polígono', '40'], ['Personas que trabajan allí', 'unas 1.200'], ['Precio pensado', '7 € por menú'], ['Ingredientes y envase', '3,20 € por menú']],
    pasos: [
      {
        t: 'Tienes ganas de empezar ya. ¿Cuál es tu primer paso?',
        ops: [
          { l: 'Ofrecer pedidos pagados por adelantado en 3 oficinas y cocinar en una cocina alquilada por horas', p: 2, e: 'Validas con dinero real y gastas poco. Si nadie paga, lo sabes en dos semanas y con casi todo el ahorro intacto.' },
          { l: 'Alquilar un local pequeño y comprar el equipo con los 1.500 €', p: 0, e: 'Te quedas sin dinero antes de saber si alguien compra. Si la idea no funciona, lo pierdes todo y además te ata un contrato.' },
          { l: 'Hacer una encuesta online a 200 personas del polígono', p: 1, e: 'Aprendes algo, pero decir «me interesa» es gratis. Muchas de esas respuestas no se convertirán en pedidos.' },
        ],
      },
      {
        t: 'La primera semana te piden 25 menús. La segunda solo repiten 9 de esas 25 personas. ¿Qué haces?',
        ops: [
          { l: 'Repartir folletos por todo el polígono para sustituir a los que no repiten', p: 0, e: 'Es llenar un cubo agujereado: si 16 de 25 no vuelven, los nuevos tampoco lo harán. Gastas en captar sin saber qué falla.' },
          { l: 'Bajar el precio a 5 € para animarles', p: 0, e: 'Tu margen pasa de 3,80 € a 1,80 € por menú y no sabes si el problema era el precio. Es la decisión más cara y menos informada.' },
          { l: 'Preguntar a los 16 que no repitieron por qué', p: 2, e: 'Es barato y rápido. Sin esa respuesta, cualquier cambio es una apuesta a ciegas.' },
        ],
      },
      {
        t: 'Casi todos te dicen lo mismo: la comida es buena, pero llega a las 14:30 y ellos comen a las 13:30. ¿Qué cambias?',
        ops: [
          { l: 'Cambiar las recetas para que gusten más', p: 0, e: 'Arreglas lo que no estaba roto. El problema es la hora, no el sabor.' },
          { l: 'Cocinar antes y limitarte de momento a las oficinas más cercanas para entregar antes de las 13:15', p: 2, e: 'Resuelves el problema real sin gastar más. Crecer en zona vendrá cuando la entrega a tiempo esté resuelta.' },
          { l: 'Contratar a alguien para repartir más rápido', p: 1, e: 'Podría funcionar, pero añade un coste fijo cuando aún vendes poco. Prueba primero lo que no cuesta.' },
        ],
      },
      {
        t: 'Un mes después vendes 60 menús a la semana. Pagas 60 € semanales por la cocina y dedicas 15 horas. ¿Qué decides?',
        ops: [
          { l: 'Dejar tu trabajo: ya funciona', p: 0, e: '60 × 3,80 € = 228 €; menos 60 € de cocina quedan 168 € por 15 horas, unos 11 € por hora. Funciona como prueba, no como sueldo.' },
          { l: 'Calcular lo que ganas por hora (unos 11 €) y fijar qué precio y volumen necesitas antes de dar el salto', p: 2, e: 'Con 8 € y 100 menús, por ejemplo, el margen sería 480 € menos 60 € de cocina: 420 € a la semana. Ahora sabes qué buscar.' },
          { l: 'Probar a subir el precio a 8 € en una sola oficina', p: 1, e: 'Buena idea, pero sin hacer antes las cuentas no sabes cuánto necesitas subir ni cuántos menús te hacen falta.' },
        ],
      },
    ],
    cierre: 'Validar no es preguntar si gusta, es conseguir que paguen y que repitan. Cuando no repiten, pregunta antes de tocar precio o publicidad: el fallo suele estar donde no miras. Y haz las cuentas por hora antes de llamar «negocio» a algo que de momento es una buena prueba.',
  },
];
