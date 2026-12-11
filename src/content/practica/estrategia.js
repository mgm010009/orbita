// Práctica de Estrategia: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-estrategia-unidad', titulo: 'Las cuentas de un cliente: CAC, LTV y techo', materia: 'estrategia', nivel: 2,
    preguntas: [
      ['Un pedido de 40 €: el producto cuesta 15 €, el envío 6 €, la pasarela 1,20 € y gastas 12 € en anuncios por pedido. ¿Cuánto deja?', ['25 €', '19 €', '17,80 €', '5,80 €'], 3, '40 − 15 − 6 − 1,20 − 12 = 5,80 €. Los 17,80 € olvidan los anuncios. Estas son las cuentas de una sola venta (unit economics): si salen justas aquí, vender más no lo arregla.'],
      ['Este mes gastas 2.000 € en publicidad y 1.000 € en el sueldo de quien vende, y consigues 30 clientes. ¿Cuánto te cuesta cada cliente (CAC)?', ['100 €', '67 €', '33 €', '30 €'], 0, '(2.000 + 1.000) ÷ 30 = 100 €. Si solo cuentas la publicidad (67 €), te engañas: el tiempo de vender también cuesta.'],
      ['Cada cliente te deja 15 € de margen al mes y se queda una media de 12 meses. ¿Cuánto vale de media un cliente (LTV)?', ['15 €', '12 €', '180 €', '1.800 €'], 2, '15 × 12 = 180 €. El LTV es el margen total que deja un cliente mientras sigue contigo. Se calcula con margen, no con lo que paga.'],
      ['Siguiendo con lo anterior: captar un cliente cuesta 100 € y deja 15 € al mes. ¿Cuántos meses tardas en recuperar lo que costó?', ['12', 'Unos 7', '100', '3'], 1, '100 ÷ 15 ≈ 6,7 meses. Hasta entonces, cada cliente nuevo es dinero que has adelantado. Si creces rápido, necesitas caja para aguantar esos meses.'],
      ['¿Cuál de estas ventajas es más difícil de copiar para un competidor?', ['300 clientes que te recomiendan y una relación de años con ellos', 'Un precio un 10 % más bajo', 'Un logo bonito', 'Una web más moderna'], 0, 'Un precio, un logo o una web se igualan en semanas. La confianza acumulada con clientes reales tarda años en construirse y no se compra.'],
      ['Tu agenda está llena. Los clientes A te dejan 80 € por hora y los B, 30 €. ¿Qué haces?', ['Aceptar todo lo que llegue', 'Bajar precios a A para atraer a más', 'Dejar a todos los B de golpe', 'Priorizar a los A y subir el precio a los B o derivarlos poco a poco'], 3, 'Cada hora con un B es una hora que no das a un A. Soltar a todos los B de golpe te deja sin ingresos mientras llenas el hueco; hazlo de forma gradual.'],
      ['Inviertes 5.000 € en una máquina que te ahorra 200 € al mes. ¿Cuándo la recuperas?', ['En 5 meses', 'En un año', 'En algo más de dos años (25 meses)', 'Nunca'], 2, '5.000 ÷ 200 = 25 meses. Comprueba que la máquina durará bastante más y que el ahorro es real. En el primer año solo recuperas 2.400 €.'],
      ['Un cliente supone el 60 % de lo que facturas. ¿Qué haces?', ['Nada, mientras pague', 'Buscar más clientes hasta que ninguno pese demasiado', 'Subirle el precio', 'Dejarlo para no depender de él'], 1, 'Si se va, pierdes más de la mitad de golpe, y en una negociación tiene mucha fuerza sobre ti. No hace falta soltarlo: basta con crecer por otro lado. Como referencia orientativa, muchos intentan que ninguno pase de una cuarta parte.'],
      ['Tienes 160 horas al mes. Cada cliente te ocupa 10 horas y paga 500 €. ¿Cuál es tu techo de ingresos?', ['8.000 € al mes: 16 clientes como máximo', '16.000 €', 'No hay techo', '5.000 €'], 0, '160 ÷ 10 = 16 clientes × 500 € = 8.000 €. Para pasar de ahí necesitas cobrar más por cliente, dedicarle menos horas o que trabaje más gente.'],
    ],
  },
  {
    id: 't-estrategia-decidir', titulo: 'Decidir con números: mercado, valor y riesgo', materia: 'estrategia', nivel: 3,
    preguntas: [
      ['En tu ciudad hay 40.000 hogares con perro. Un 10 % paga a alguien para pasearlo y gasta 60 € al mes. ¿Cuánto mueve ese mercado al año?', ['288.000 €', '2.880.000 €', '28.800 €', '240.000 €'], 1, '40.000 × 10 % = 4.000 hogares. 4.000 × 60 € × 12 = 2.880.000 €. Calcularlo de abajo arriba, con clientes y precios, te deja ver qué parte es alcanzable.'],
      ['Con ese mercado de 2,88 millones al año, quieres facturar 120.000 €. ¿Qué parte del mercado necesitas?', ['Un 0,4 %', 'Un 42 %', 'Algo más del 4 %: unos 167 clientes', 'Un 12 %'], 2, '120.000 ÷ 2.880.000 ≈ 4,2 %. Cada cliente paga 720 € al año: 120.000 ÷ 720 ≈ 167 clientes. Pensar en clientes concretos es más útil que pensar en porcentajes.'],
      ['Un cliente te deja 20 € de margen al mes y cada mes se da de baja el 5 % de tus clientes. ¿Cuánto vale de media un cliente?', ['400 €', '100 €', '240 €', '2.000 €'], 0, 'Si se va el 5 % al mes, un cliente dura de media 1 ÷ 0,05 = 20 meses. 20 × 20 € = 400 €. Bajar las bajas al 4 % alargaría la vida a 25 meses: 500 €.'],
      ['Un cliente vale 400 € de margen. Una referencia habitual es que valga al menos tres veces lo que cuesta captarlo. ¿Cuánto podrías gastar como máximo en captarlo?', ['400 €', '200 €', '40 €', 'Unos 133 €'], 3, '400 ÷ 3 ≈ 133 €. Es una regla orientativa, no una ley: deja margen para gastos generales y para que la media de vida no se cumpla.'],
      ['Tus costes crecen con el uso de cada cliente y unos usan diez veces más que otros. ¿Qué forma de cobrar encaja mejor?', ['Tarifa plana igual para todos', 'Una cuota base más un precio por uso por encima de un límite', 'Gratis con publicidad', 'Un pago único'], 1, 'Con tarifa plana, los que más usan pueden costarte más de lo que pagan. Una cuota base con un límite cobra a cada uno según lo que le cuesta servirle.'],
      ['Una gran empresa baja un 30 % el precio en tu segmento. ¿Cuál suele ser la mejor respuesta de un negocio pequeño?', ['Igualar el precio', 'Bajar un 40 %', 'Reforzar donde el grande no llega (servicio, especialización) y aceptar perder a quien solo mira el precio', 'Cerrar'], 2, 'El grande puede aguantar pérdidas mucho más tiempo que tú. Compite donde su tamaño le estorba: trato, rapidez, un nicho que no le compensa atender bien.'],
      ['El proyecto A tiene un 50 % de opciones de ganar 20.000 € y un 50 % de perder 4.000 €. El B te da 6.000 € seguros. ¿Qué dicen los números?', ['B: es seguro', 'Valen lo mismo', 'A: vale 16.000 €', 'A vale 8.000 € de media frente a 6.000 €; pero si perder 4.000 € te hunde, B puede ser mejor'], 3, 'A: 0,5 × 20.000 − 0,5 × 4.000 = 8.000 € de media. Pero la media solo se cumple si puedes repetir la apuesta muchas veces. Si perder te deja fuera, el riesgo cuenta tanto como la media.'],
      ['Una campaña cuesta 3.000 € y trae 9.000 € en ventas. Tu margen es del 40 %. ¿Qué rentabilidad (ROI) ha tenido?', ['Un 20 %: 3.600 € de margen frente a 3.000 € de coste', 'Un 200 %', 'Un 300 %', 'Un 60 %'], 0, '9.000 × 40 % = 3.600 € de margen. (3.600 − 3.000) ÷ 3.000 = 20 %. Calcularlo con ventas en lugar de margen (un 200 %) es el error más típico.'],
      ['Captas 60 clientes al mes y se va el 5 % cada mes. ¿Hasta cuántos clientes llegas como máximo? ¿Y si bajas las bajas al 4 %?', ['1.200 y 1.250', '600 y 750', '1.200 y 1.500', 'No hay techo'], 2, 'Te estancas cuando las bajas igualan a las altas: 60 ÷ 0,05 = 1.200 y 60 ÷ 0,04 = 1.500. Un punto menos de bajas sube tu techo un 25 %.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-estrategia-agencia', titulo: 'Una agencia que trabaja mucho y gana poco', materia: 'estrategia', nivel: 2,
    contexto: 'Caso imaginario. Diriges una pequeña agencia de marketing. Tenéis 12 clientes muy distintos y el equipo va siempre al límite, pero el beneficio no crece.',
    datos: [['Facturación', '18.000 € al mes'], ['Horas del equipo', '480 al mes'], ['Cliente más grande', '7.000 € y 220 horas'], ['5 restaurantes', '800 € y 25 horas cada uno'], ['4 clínicas', '1.500 € y 30 horas cada una']],
    pasos: [
      {
        t: 'El cliente grande pide un 20 % más de trabajo por el mismo precio. ¿Qué haces?',
        ops: [
          { l: 'Calcular cuánto deja cada cliente por hora y negociar precio o alcance', p: 2, e: 'El grande ya deja unos 32 € por hora, frente a 50 € de las clínicas. Con 44 horas más bajaría a 26 €. Con ese dato puedes negociar con calma.' },
          { l: 'Aceptar: es tu cliente más importante', p: 0, e: 'Le das 44 horas gratis al mes y bajas aún más tu peor margen. Y enseñas que pedir más sin pagar funciona.' },
          { l: 'Negarte en seco', p: 1, e: 'Proteges tu margen, pero puedes perder el 39 % de tu facturación sin haber explorado alternativas.' },
        ],
      },
      {
        t: 'Haces cuentas por tipo de cliente: los restaurantes dejan 32 € por hora y las clínicas, 50 €. ¿Hacia dónde vas?',
        ops: [
          { l: 'Seguir aceptando a todo tipo de clientes', p: 1, e: 'No pierdes ingresos hoy, pero el equipo sigue repartido en trabajos que se parecen poco y no ganas eficiencia en ninguno.' },
          { l: 'Dejar todos los restaurantes este mes', p: 0, e: 'Pierdes 4.000 € al mes de golpe y liberas 125 horas que aún no sabes cómo llenar.' },
          { l: 'Especializarte poco a poco en clínicas y no aceptar restaurantes nuevos', p: 2, e: 'Cada clínica nueva ocupa el hueco de un restaurante con más margen, y al repetir el mismo tipo de trabajo, el equipo va más rápido.' },
        ],
      },
      {
        t: 'El cliente grande avisa: dentro de tres meses reducirá su contrato a la mitad. Perderás 3.500 € al mes y liberarás unas 110 horas.',
        ops: [
          { l: 'Bajarle el precio para que no reduzca', p: 0, e: 'Ya era tu cliente menos rentable por hora. Bajarle el precio empeora el problema y no garantiza nada.' },
          { l: 'Usar esos tres meses para captar clínicas con las horas que quedarán libres', p: 2, e: 'Tres clínicas ocuparían 90 horas y traerían 4.500 €: más de lo que pierdes, en menos horas. Tienes tiempo de preparar el cambio.' },
          { l: 'Reducir equipo cuanto antes', p: 1, e: 'Quizá haga falta, pero si captas clínicas a tiempo necesitarás a esa gente. Primero mira si puedes llenar las horas.' },
        ],
      },
      {
        t: 'Con 8 clínicas, quieres crecer sin que cada cliente nuevo exija más horas.',
        ops: [
          { l: 'Crear un paquete cerrado para clínicas: 1.200 € con 20 horas, siempre las mismas tareas', p: 2, e: 'Sale a 60 € por hora. Repetir el mismo trabajo baja las horas por cliente, facilita formar a gente nueva y hace la venta más sencilla.' },
          { l: 'Seguir haciéndolo todo a medida', p: 1, e: 'Los clientes lo agradecen, pero cada uno exige pensar desde cero. Tu techo sigue siendo las horas del equipo.' },
          { l: 'Contratar a dos personas antes de tener los clientes', p: 0, e: 'Añades costes fijos apostando a ventas que aún no existen. Si tardan, pagas sueldos sin ingresos.' },
        ],
      },
    ],
    cierre: 'Facturar mucho no es ganar mucho: calcula cuánto deja cada cliente por hora. Especializarte en los mejores te permite repetir, cobrar más y hacerlo más rápido. Cuando un cliente grande se reduce, es una oportunidad para cambiar el reparto si actúas antes de que ocurra.',
  },
  {
    id: 'c-estrategia-software', titulo: 'Un software para academias ante su gran decisión', materia: 'estrategia', nivel: 3,
    contexto: 'Caso imaginario. Tienes un software de gestión para academias (horarios, alumnos, cobros) que pagan cada mes. Crece despacio y te planteas cómo acelerar. Precios sin IVA.',
    datos: [['Clientes', '150'], ['Precio', '40 € al mes'], ['Coste por cliente', '5 € al mes'], ['Bajas', '4 % al mes'], ['Coste de captar un cliente', '300 €']],
    pasos: [
      {
        t: 'Cada cliente deja 35 € al mes y dura de media 25 meses (1 ÷ 0,04): 875 €. Captarlo cuesta 300 € y tardas 8,6 meses en recuperarlo. Un inversor te ofrece dinero para triplicar la captación.',
        ops: [
          { l: 'Bajar el precio a 30 € para crecer más rápido', p: 0, e: 'El margen cae a 25 € y el cliente pasa a valer 625 €. Captarás algo más, pero cada cliente deja mucho menos.' },
          { l: 'Antes de acelerar, intentar bajar las bajas', p: 2, e: 'Con un 3 % de bajas, el cliente duraría 33 meses y valdría unos 1.170 €. Cada euro que inviertas después en captar rendirá más.' },
          { l: 'Aceptar y triplicar ya el gasto en captación', p: 1, e: 'Los números no son malos, pero al gastar más el coste por cliente suele subir y con un 4 % de bajas estás llenando un cubo con agujero.' },
        ],
      },
      {
        t: 'Investigas las bajas: el 70 % son academias pequeñas que se van en sus tres primeros meses. Dicen que no llegaron a configurarlo bien.',
        ops: [
          { l: 'Acompañar a cada academia nueva sus primeros 90 días: configuración guiada y una llamada al mes', p: 2, e: 'Atacas la causa concreta. Si la academia lo tiene funcionando en el primer mes, deja de ser un candidato a irse.' },
          { l: 'Añadir 10 funciones nuevas', p: 0, e: 'Quien no supo configurar lo básico no se quedará porque haya más opciones. Puede que incluso lo vea más complicado.' },
          { l: 'Dejar de venderles a las academias pequeñas', p: 1, e: 'Bajarían las bajas, pero renuncias a muchos clientes que se quedarían con un poco de ayuda. Prueba antes a arreglar la entrada.' },
        ],
      },
      {
        t: 'Las bajas caen al 3 %. Pruebas a cobrar 49 € a los clientes nuevos y el porcentaje de demos que acaban en cliente cae del 20 % al 17 %. ¿Qué haces?',
        ops: [
          { l: 'Volver a 40 €: ahora cierras menos', p: 0, e: 'Por cada 100 demos: antes 20 clientes × 1.167 € = 23.333 €. Ahora 17 × (44 ÷ 0,03 ≈ 1.467 €) ≈ 24.933 €. Ganas más con menos clientes.' },
          { l: 'Mantener 49 € para los nuevos', p: 2, e: 'Hechas las cuentas, compensa, siempre que las bajas no suban con el precio. Vigila ese dato los próximos meses.' },
          { l: 'Subir a 49 € también a los actuales, avisando con tiempo', p: 1, e: 'Puede ser razonable más adelante, pero ahora arriesgas las bajas que tanto te ha costado bajar. Primero confirma que aguantan los nuevos.' },
        ],
      },
      {
        t: 'Una gran empresa lanza un programa parecido y gratuito para academias pequeñas.',
        ops: [
          { l: 'Hacer gratis tu plan básico para no perder a nadie', p: 0, e: 'Dejas de ingresar sin poder aguantar como ellos. Entras en su terreno con menos recursos.' },
          { l: 'Ignorarlo', p: 1, e: 'Puede que no te afecte mucho, pero si las pequeñas se van en bloque lo notarás tarde. Al menos vigila de dónde vienen las bajas.' },
          { l: 'Centrarte en academias medianas que necesitan lo que el gratuito no da: cobros, varias sedes, soporte', p: 2, e: 'Te mueves donde un producto gratuito no llega bien y donde tu acompañamiento vale más. Pierdes parte de las pequeñas, pero las medianas pagan y se quedan.' },
        ],
      },
    ],
    cierre: 'Antes de acelerar la captación, arregla las bajas: multiplican el valor de cada cliente. Para decidir un precio, compara lo que deja cada cliente durante toda su vida, no solo cuántos cierras. Y frente a un gigante gratuito, sube a donde tu servicio vale más.',
  },
];
