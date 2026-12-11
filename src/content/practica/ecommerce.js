// Práctica de E-commerce: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-ecommerce-pedido', titulo: 'Las cuentas de un pedido online', materia: 'ecommerce', nivel: 1,
    preguntas: [
      ['Un pedido de 40 € (sin IVA). El producto te cuesta 14 €, el envío 5 €, la pasarela de pago cobra un 3 % y el embalaje 1 €. ¿Cuánto te queda?', ['26 €', '18,80 €', '21 €', '35 €'], 1, 'El 3 % de 40 € son 1,20 €. 40 − 14 − 5 − 1,20 − 1 = 18,80 €. Y aún falta lo que te costó conseguir el pedido (anuncios) y los fijos de la tienda.'],
      ['Tu tienda recibe 5.000 visitas al mes, compra el 1,5 % y el pedido medio es de 35 €. ¿Cuánto vendes?', ['1.750 €', '5.250 €', '262,50 €', '2.625 €'], 3, '5.000 × 1,5 % = 75 pedidos. 75 × 35 € = 2.625 €. Para vender más puedes subir visitas, conversión o pedido medio; cualquiera de los tres mueve el total.'],
      ['Tu pedido medio es de 30 € y el envío te cuesta 5 €. Pones envío gratis a partir de 45 €. ¿Qué buscas?', ['Perder dinero en cada pedido', 'Nada concreto', 'Que más gente añada otro producto para llegar a 45 € y que el envío salga de ese margen extra', 'Más visitas a la web'], 2, 'El umbral empuja a añadir algo más. Si ese producto extra deja más de 5 €, ganas. Ponlo algo por encima de tu pedido medio, no muy lejos, o nadie intentará llegar.'],
      ['Haces dropshipping: vendes a 25 €, el proveedor te cobra 12 € con el envío incluido y gastas 10 € en anuncios por cada pedido. ¿Cómo lo ves?', ['Te quedan unos 3 € antes de comisiones y devoluciones: muy justo', 'Ganas 13 € por pedido', 'Ganas 15 € por pedido', 'Pierdes 7 € por pedido'], 0, '25 − 12 − 10 = 3 €. Basta una devolución de cada diez o una subida de los anuncios para perder dinero. Los 13 € olvidan lo que cuesta conseguir el pedido.'],
      ['Vendes ropa: de 100 pedidos devuelven 25. Cada pedido que se queda deja 15 € y cada devolución te cuesta 8 € en envíos. ¿Cuánto ganas con esos 100 pedidos?', ['1.500 €', '1.125 €', '1.300 €', '925 €'], 3, 'Se quedan 75 × 15 = 1.125 €. Las 25 devoluciones te cuestan 25 × 8 = 200 €. 1.125 − 200 = 925 €. En moda, las devoluciones pueden decidir si ganas o no.'],
      ['Vendes 20 unidades por semana y el proveedor tarda 3 semanas en servir. ¿Cuándo haces el pedido?', ['Cuando se agote', 'Cuando queden unas 60 unidades, más un margen de seguridad', 'Cuando queden 20', 'Cada tres meses, sin mirar'], 1, 'En 3 semanas venderás 20 × 3 = 60 unidades mientras esperas. Si pides con menos, te quedas sin stock. El margen extra cubre una semana mejor de lo normal o un retraso.'],
      ['Empiezas una marca de camisetas y no sabes qué diseños gustarán. ¿Qué modelo tiene más sentido?', ['Encargar 500 de cada diseño', 'Abrir una tienda física', 'Impresión bajo demanda aunque ganes menos por unidad, y pasar a stock propio con los diseños que se vendan', 'Fabricar 2.000 unidades en origen para abaratar'], 2, 'La impresión bajo demanda (se fabrica cuando alguien compra) cuesta más por unidad, pero no arriesgas dinero en diseños que no se venden. Cuando sabes cuáles funcionan, el stock abarata.'],
      ['Vendes una plantilla digital a 15 € y cada venta te cuesta 1 € de comisiones. ¿Cuánto ganas con 200 ventas, sin contar el tiempo de crearla?', ['2.800 €', '3.000 €', '200 €', '1.500 €'], 0, '(15 − 1) × 200 = 2.800 €. Un producto digital casi no tiene coste por unidad: lo difícil es conseguir que lo encuentren, no fabricarlo.'],
      ['Tienes 120 suscriptores de una caja mensual y cada mes se da de baja el 10 %. Sin captar a nadie, ¿cuántos quedan dentro de dos meses?', ['96', '97', '108', '100'], 1, '120 × 0,9 = 108 tras el primer mes; 108 × 0,9 ≈ 97 tras el segundo. El 96 resta 12 cada mes, pero la baja se calcula sobre los que quedan.'],
    ],
  },
  {
    id: 't-ecommerce-rentable', titulo: 'Tienda online rentable: márgenes, stock y canales', materia: 'ecommerce', nivel: 3,
    preguntas: [
      ['Tu pedido medio es de 50 € y, tras producto y envío, te quedan 20 €. ¿Qué ROAS (ventas por cada euro de anuncio) necesitas como mínimo para no perder?', ['2,5', '2', '4', '1,4'], 0, 'Cada 50 € vendidos dejan 20 €: el 40 %. Para cubrir 1 € de anuncio necesitas vender 1 ÷ 0,4 = 2,5 €. Por encima de ese ROAS ganas; por debajo, cada venta te cuesta dinero.'],
      ['Captar un cliente te cuesta 30 €. Su primer pedido deja 20 € de margen y el 40 % vuelve a comprar una vez en el año, con otros 20 €. ¿Qué tal el primer año?', ['Ganas 10 € por cliente', 'Ganas 18 € por cliente', 'Pierdes unos 2 € por cliente: 28 € de margen frente a 30 € de captación', 'Pierdes 10 € por cliente'], 2, 'Margen esperado: 20 + 40 % × 20 = 28 €. Menos 30 € de captación: −2 €. Estás casi en el límite: una mejora pequeña en la recompra o en el coste de captar lo cambia todo.'],
      ['Para tener marca propia, el fabricante exige 500 unidades por 4.000 €. Calculas vender 40 al mes. ¿Qué supone?', ['Que lo vendes en unos 4 meses', 'Algo más de un año (12,5 meses) con dinero parado en el almacén', '40 meses de stock', 'Que lo vendes en 2 meses'], 1, '500 ÷ 40 = 12,5 meses. Durante ese tiempo tienes dinero inmovilizado, pagas almacén y corres el riesgo de que cambie la demanda. Negocia lotes más pequeños, aunque salgan algo más caros.'],
      ['Vendes un producto a 24,20 € con el IVA incluido. Si el IVA es del 21 %, ¿cuánto es para ti?', ['19,12 €', '24,20 €', '21 €', '20 €'], 3, '24,20 ÷ 1,21 = 20 €. El IVA se suma al precio, así que se quita dividiendo, no restando el 21 %. Restar un 21 % (19,12 €) da una cifra que no cuadra.'],
      ['Cada pedido te cuesta 6 € entre envío y embalaje, y tus productos tienen un 50 % de margen. ¿Cuánto deja un pedido de 30 €? ¿Y uno de 36 €?', ['15 € y 18 €', '9 € y 10,80 €', '9 € y 12 €: un 33 % más', '12 € y 15 €'], 2, '30 × 50 % − 6 = 9 €. 36 × 50 % − 6 = 12 €. El pedido sube un 20 %, pero lo que ganas sube un 33 %, porque el envío pesa igual. Por eso compensa subir el pedido medio.'],
      ['El producto A vende 100 unidades al mes y deja 3 € cada una. El B vende 10 y deja 20 €. ¿Cuál aporta más al mes?', ['A: 300 € frente a 200 €, aunque cada unidad deje menos', 'B: deja 20 € por unidad', 'Los dos igual', 'No se puede saber'], 0, 'A: 100 × 3 = 300 €. B: 10 × 20 = 200 €. El matiz: compara también cuánto dinero tienes parado en el stock de cada uno; un producto que rota rápido suele necesitar menos.'],
      ['Ofrecer devolución gratis sube la conversión del 2 % al 2,4 %, pero las devoluciones pasan del 10 % al 18 %. Cada pedido que se queda deja 15 € y cada devolución cuesta 8 €. Por cada 1.000 visitas, ¿compensa?', ['No: las devoluciones casi se duplican', 'Sí, y mucho: un 20 % más de pedidos', 'No se puede calcular', 'Por poco: unos 261 € frente a 254 €; vigila que no suban más'], 3, 'Antes: 20 pedidos, se quedan 18 × 15 = 270 € menos 2 × 8 = 16 € → 254 €. Después: 24 pedidos, se quedan 19,7 × 15 ≈ 295 € menos 4,3 × 8 ≈ 35 € → unos 261 €. Gana por poco.'],
      ['En un marketplace pagas un 15 % de comisión y no gastas en anuncios. En tu web, cada pedido te cuesta 9 € de anuncios y 1,20 € de pasarela. ¿Dónde te queda más en un pedido de 40 €?', ['En tu web: no pagas comisión', 'En el marketplace: 6 € de comisión frente a unos 10 € en tu web, aunque el cliente no es tuyo', 'Igual en los dos', 'En ninguno'], 1, 'Comisión: 40 × 15 % = 6 €. Web: 9 + 1,20 = 10,20 €. El marketplace sale mejor en este pedido, pero no te da los datos del cliente para que vuelva a comprarte sin pagar otra vez.'],
      ['Un cliente compra café suelto cada 5 semanas a 18 €. Le ofreces una suscripción mensual a 16 €. ¿Qué pasa con lo que te paga en un año?', ['Baja: le cobras menos', 'Sube a 216 €', 'Casi igual (unos 187 € frente a 192 €), pero más previsible y con menos riesgo de que se vaya', 'Baja a 160 €'], 2, 'Suelto: 52 ÷ 5 ≈ 10,4 compras × 18 ≈ 187 €. Suscripción: 12 × 16 = 192 €. Más que ganar por compra, ganas en previsión y en que no se le olvide volver.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-ecommerce-mascotas', titulo: 'Dropshipping de mascotas: del primer pedido al stock', materia: 'ecommerce', nivel: 2,
    contexto: 'Caso imaginario. Abres una tienda online de accesorios para perros con dropshipping: el proveedor envía directamente al cliente y tú no tocas el producto. Precios sin IVA.',
    datos: [['Precio de venta', '25 €'], ['Coste del proveedor con envío', '11 €'], ['Anuncios por pedido', '9 €'], ['Pasarela de pago', '1 € por pedido'], ['Plazo de entrega', '12 a 18 días']],
    pasos: [
      {
        t: 'Cada pedido deja 25 − 11 − 9 − 1 = 4 €. ¿Qué producto eliges para empezar?',
        ops: [
          { l: 'El juguete viral del momento, que ya venden cientos de tiendas', p: 0, e: 'Compites con todas por precio y anuncios. Tus 4 € de margen desaparecerán en cuanto alguien venda un euro más barato.' },
          { l: 'Un arnés para perros grandes que tiran, con pocos vendedores y que puedes explicar mejor que nadie', p: 2, e: 'Un problema concreto y un cliente claro. Puedes destacar con fotos y explicaciones útiles, y aguanta mejor un precio algo más alto.' },
          { l: 'Un catálogo de 200 productos distintos', p: 1, e: 'Más opciones, pero ninguna destaca. Y no puedes hacer buenos anuncios ni buenas fichas para 200 productos.' },
        ],
      },
      {
        t: 'En el primer mes tienes 60 pedidos. En 5 te piden la devolución y, como el proveedor no las acepta, devuelves tú el dinero sin recuperar nada. ¿Con qué cifra decides si escalar?',
        ops: [
          { l: 'Gano unos 115 €: 55 × 4 menos 5 devoluciones de 21 € cada una', p: 2, e: 'Cada devolución te cuesta los 21 € ya gastados (11 + 9 + 1). 220 − 105 = 115 €. Esa es la cifra con la que decidir.' },
          { l: 'Gano 240 €: 60 × 4', p: 0, e: 'Cuentas como ganados los pedidos devueltos. Esa cifra te haría escalar algo que gana mucho menos.' },
          { l: 'Gano 220 €: 55 × 4', p: 1, e: 'Quitas los devueltos, pero no lo que te costaron: proveedor, anuncio y pasarela ya estaban pagados.' },
        ],
      },
      {
        t: 'Llegan quejas por el plazo: muchos clientes esperan más de dos semanas.',
        ops: [
          { l: 'Poner «envío en 3-5 días» en la web para vender más', p: 0, e: 'Es engañar al cliente. Más quejas, más devoluciones y reseñas malas que te costarán mucho más que las ventas que ganes.' },
          { l: 'Avisar claramente del plazo en la ficha y en el pago', p: 1, e: 'Honesto, y bajan las quejas. Pero algunas personas no comprarán con ese plazo y el problema de fondo sigue.' },
          { l: 'Buscar un proveedor con almacén en Europa (3 € más) y subir el precio a 28 €, comprobando si aguantan las ventas', p: 2, e: 'Mantienes los 4 € de margen con plazos mucho más cortos. El matiz: si la conversión cae demasiado a 28 €, tendrás que replantearlo.' },
        ],
      },
      {
        t: 'Tres meses después vendes 300 arneses al mes y casi no hay devoluciones. ¿Siguiente paso?',
        ops: [
          { l: 'Seguir igual: funciona', p: 0, e: 'Dependes de un proveedor que no controlas y con un margen muy fino. En cuanto alguien te copie, te quedas sin colchón.' },
          { l: 'Comprar stock para unos dos meses y enviarlo desde aquí para mejorar margen y plazos', p: 2, e: 'Arriesgas lo que ya sabes que vendes y compruebas si comprando por volumen y enviando tú mejoran los números.' },
          { l: 'Encargar 1.000 unidades con tu marca a un fabricante', p: 1, e: 'Mejoraría el margen, pero inmovilizas mucho dinero de golpe. Puede ser el paso correcto, aunque más adelante.' },
        ],
      },
    ],
    cierre: 'En dropshipping el margen es tan fino que una devolución se come varios pedidos: cuéntalas con todo lo que ya pagaste. Elige un producto donde puedas aportar algo más que precio y no prometas plazos que no controlas. Cuando algo se vende de forma estable, comprar stock con prudencia es el paso natural.',
  },
  {
    id: 'c-ecommerce-temporada', titulo: 'Cuánto stock pedir para la temporada', materia: 'ecommerce', nivel: 3,
    contexto: 'Caso imaginario. Tienes una marca online de ropa deportiva. La temporada pasada vendiste 1.000 prendas y este año las visitas han crecido un 30 %. Tienes que hacer el pedido al fabricante. Precios sin IVA.',
    datos: [['Caja disponible', '20.000 €'], ['Coste por prenda', '15 €'], ['Precio de venta', '45 €'], ['Ventas de la temporada pasada', '1.000 prendas'], ['Modelos el año pasado', '6']],
    pasos: [
      {
        t: '¿Cuánto pides?',
        ops: [
          { l: '2.000 prendas: las visitas crecen y así no te quedas corto', p: 0, e: '2.000 × 15 = 30.000 €, más de lo que tienes. Y más visitas no significa el doble de ventas.' },
          { l: '1.100 prendas, sobre todo de los modelos que más se vendieron, y guardar caja para reponer', p: 2, e: '16.500 € y te quedan 3.500 € para reponer lo que se agote. Apuestas fuerte en lo probado y dejas margen para corregir.' },
          { l: '1.000 prendas repartidas en 10 modelos nuevos', p: 1, e: 'Cantidad prudente, pero al ser todo nuevo no sabes qué funcionará y cada modelo tiene poco stock.' },
        ],
      },
      {
        t: 'A mitad de temporada, el modelo A está vendido al 90 %. Del modelo C (300 unidades) solo has vendido el 20 %.',
        ops: [
          { l: 'Rebajar un 30 % toda la tienda para animar las ventas', p: 0, e: 'Regalas margen en A, que se vendía solo. El problema está en un modelo, no en toda la tienda.' },
          { l: 'Reponer A cuanto antes y rebajar C un 20 % ya', p: 2, e: 'C a 36 € aún deja 21 € por prenda, y vender ahora es mejor que llegar al final con 240 unidades. A se vende a precio completo.' },
          { l: 'Esperar a las rebajas de final de temporada para C', p: 1, e: 'Puede funcionar, pero entonces todo el mundo rebaja y tendrás que bajar más. Y mientras, no repones A por falta de caja.' },
        ],
      },
      {
        t: 'Fin de temporada: quedan 150 unidades de C. Es una camiseta básica negra que no pasa de moda. Para el próximo pedido te faltan 1.000 € de caja.',
        ops: [
          { l: 'Liquidar las 150 a 16 €', p: 0, e: 'Consigues 2.400 € cuando solo te faltaban 1.000, y casi sin ganar nada. Quemas un producto que podías vender a buen precio.' },
          { l: 'Guardarlas todas para el año que viene', p: 1, e: 'No caducan, así que no es mala idea, pero no resuelves los 1.000 € que te faltan para el siguiente pedido.' },
          { l: 'Vender unas 50 a 25 € y guardar el resto', p: 2, e: '50 × 25 = 1.250 €: cubres lo que falta y conservas 100 unidades que no pierden valor. Aquí el dato clave era que la prenda no pasa de moda.' },
        ],
      },
      {
        t: 'El fabricante te ofrece un 10 % de descuento si pides 3.000 prendas para la próxima temporada (40.500 €).',
        ops: [
          { l: 'Proponer 1.500 prendas en dos entregas a cambio de un descuento menor', p: 2, e: 'Negocias algo de mejora sin hipotecarte. Las dos entregas te dejan ajustar la segunda según lo que se venda.' },
          { l: 'Aceptar: un 10 % es mucho ahorro', p: 0, e: 'Ahorras 4.500 € pero pides el triple de lo que vendes, con dinero que no tienes. El ahorro no compensa el stock que te sobrará.' },
          { l: 'Rechazarlo y pedir como siempre', p: 1, e: 'Prudente, pero ni siquiera intentas mejorar condiciones con un proveedor que quiere venderte más.' },
        ],
      },
    ],
    cierre: 'Pide fuerte en lo que ya sabes que se vende y guarda caja para reponer. Corrige pronto lo que no rota, antes de que lo haga todo el mercado. Y un descuento por volumen solo es ahorro si vas a vender ese volumen: si no, es dinero parado en el almacén.',
  },
];
