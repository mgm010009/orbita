// Práctica de Economía: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-economia-cuentas', titulo: 'Margen, costes y equilibrio con números', materia: 'economia', nivel: 1,
    preguntas: [
      ['Vendes un producto a 40 € (sin IVA) que te cuesta 24 €. ¿Qué margen tienes sobre el precio de venta?', ['16 %', '66 %', '40 %', '24 %'], 2, 'El margen es 40 − 24 = 16 €. Sobre el precio: 16 ÷ 40 = 40 %. El 66 % sale de dividir entre el coste (16 ÷ 24), que es otra medida: cuánto subes sobre lo que pagas.'],
      ['Tienes una tienda online de camisetas personalizadas. ¿Cuál de estos costes es variable?', ['La camiseta en blanco y su impresión', 'El alquiler del almacén', 'La cuota mensual fija de la plataforma de la tienda', 'El sueldo de quien lleva las redes'], 0, 'Variable es lo que crece con cada venta: si no vendes ninguna camiseta, no la compras ni la imprimes. Los otros los pagas vendas o no.'],
      ['Tus costes fijos son 1.800 € al mes. Vendes a 30 € y cada unidad te cuesta 12 €. ¿Cuántas unidades necesitas vender al mes para no perder?', ['60', '150', '72', '100'], 3, 'Cada unidad deja 30 − 12 = 18 € para pagar los fijos. 1.800 ÷ 18 = 100 unidades. Si divides entre 30 € (60 unidades) olvidas que cada venta también tiene su coste.'],
      ['Dejas un trabajo de 1.600 € netos al mes por un negocio que te deja 900 € al mes. ¿Cuál es la cuenta completa?', ['Ganas 900 €: no hay coste', 'Ingresas 700 € al mes menos que si siguieras con tu empleo', 'Ganas 2.500 € entre las dos cosas', 'Pierdes 1.600 € al mes'], 1, 'El coste de oportunidad es lo que dejas de ganar con la mejor alternativa. 900 − 1.600 = −700 € al mes. Puede compensar si el negocio crece, pero conviene saber cuánto pagas por esa apuesta.'],
      ['Subes el precio de 10 a 12 € y las ventas bajan de 500 a 450 al mes. ¿Qué pasa con lo que ingresas?', ['Baja, porque vendes menos', 'Se queda igual', 'Sube de 5.000 € a 5.400 €', 'Sube de 5.000 € a 6.000 €'], 2, 'Antes: 500 × 10 = 5.000 €. Ahora: 450 × 12 = 5.400 €. Vendes un 10 % menos, pero cobras un 20 % más por cada venta. Los 6.000 € suponen que no pierdes a nadie.'],
      ['En marzo vendes 10.000 €, pero tus clientes pagan a 60 días. Tu proveedor cobra al contado 6.000 €. ¿Qué pasa con tu caja en marzo por esas ventas?', ['Entran 10.000 €', 'No entra nada y salen 6.000 €: cobrarás en mayo', 'Entran 4.000 €', 'Entran 6.000 €'], 1, 'Has vendido, pero el dinero llega en mayo. Los 6.000 € del proveedor salen ya. Por eso un negocio con beneficio puede quedarse sin dinero para pagar.'],
      ['Vendes a 50 € algo que te costaba 30 €. Tus costes suben un 8 % y no tocas el precio. ¿Qué le pasa a tu margen?', ['Baja de 20 € a 17,60 €, un 12 % menos', 'Baja un 8 %, igual que los costes', 'No cambia si no subes el precio', 'Baja a 12 €'], 0, 'El coste pasa a 30 × 1,08 = 32,40 €. Margen: 50 − 32,40 = 17,60 €. Has perdido 2,40 € de 20, un 12 %. Una subida de costes pega más fuerte al margen que al coste.'],
      ['Un molde cuesta 600 € y cada pieza, 2 € más. ¿Cuánto cuesta cada pieza si fabricas 100? ¿Y si fabricas 1.000?', ['8 € y 8 €', '6 € y 2,60 €', '8 € y 0,80 €', '8 € y 2,60 €'], 3, 'Con 100: (600 + 200) ÷ 100 = 8 €. Con 1.000: (600 + 2.000) ÷ 1.000 = 2,60 €. El molde se reparte entre más piezas: eso es la economía de escala. Pero solo ahorras si vendes las 1.000.'],
      ['El negocio A gana 10.000 € al año con 100.000 € invertidos. El B gana 6.000 € con 30.000 €. ¿Cuál rinde más por cada euro invertido?', ['A, porque gana más dinero', 'Los dos igual', 'B: un 20 % frente al 10 % de A', 'A: un 10 % frente al 6 % de B'], 2, 'A: 10.000 ÷ 100.000 = 10 %. B: 6.000 ÷ 30.000 = 20 %. Ganar más no es rendir más. Con lo que te sobra de no invertir 70.000 € podrías hacer otras cosas.'],
    ],
  },
  {
    id: 't-economia-decisiones', titulo: 'Precios, caja y escala: decisiones con trampa', materia: 'economia', nivel: 3,
    preguntas: [
      ['Tus fijos son 3.000 € al mes y quieres ganar 2.000 €. Vendes a 80 € y cada unidad te cuesta 30 €. ¿Cuántas unidades al mes necesitas?', ['63', '100', '167', '40'], 1, 'Necesitas cubrir 3.000 + 2.000 = 5.000 €. Cada unidad deja 80 − 30 = 50 €. 5.000 ÷ 50 = 100. El 63 sale de dividir entre el precio y el 167, entre el coste.'],
      ['Vendes a 100 € algo que te cuesta 60 €. Haces un 20 % de descuento. ¿Cuántas ventas más necesitas para ganar lo mismo que antes?', ['Un 20 % más', 'Un 40 % más', 'Un 50 % más', 'El doble: un 100 % más'], 3, 'Antes ganabas 40 € por venta. Con el descuento vendes a 80 € y ganas 20 €: la mitad. Necesitas el doble de ventas. Con márgenes de este tamaño, un descuento «pequeño» cuesta muchísimo.'],
      ['Subes de 20 a 25 € y las ventas caen de 400 a 280 al mes. Cada unidad te cuesta 8 €. ¿Qué ha pasado con lo que ganas?', ['Casi igual: 4.800 € antes y 4.760 € después, aunque ingresas 1.000 € menos', 'Ganas mucho menos: ingresas 1.000 € menos', 'Ganas un 25 % más por la subida', 'Ganas 6.000 €'], 0, 'Antes: 400 × (20 − 8) = 4.800 €. Después: 280 × (25 − 8) = 4.760 €. Ingresas menos (8.000 → 7.000 €) pero el margen casi no cambia y atiendes a 120 clientes menos. Mira margen, no solo ingresos.'],
      ['Tienes 5.000 € en caja y 2.000 € de fijos al mes. Un cliente te encarga 12.000 €, pero tienes que comprar ya 8.000 € de material y él paga a 90 días. Si no entra otro dinero, ¿qué pasa?', ['Ganas 4.000 €: acéptalo sin más', 'Nada, el pedido es rentable', 'Te faltan 3.000 € ya y unos 9.000 € antes de cobrar, contando tres meses de fijos', 'Te faltan 8.000 €'], 2, '5.000 − 8.000 = −3.000 € el primer día. Sumando 6.000 € de fijos en tres meses, el agujero llega a 9.000 €. Es rentable, pero sin anticipo ni financiación no llegas a cobrarlo.'],
      ['Has gastado 4.000 € en un prototipo que no funciona. Arreglarlo cuesta 3.000 €; hacer una versión nueva y mejor, 2.500 €. ¿Qué cifras deben decidir?', ['Los 4.000 € gastados: no puedes tirarlos', 'Solo lo que falta: 3.000 € frente a 2.500 €, y qué consigues con cada uno', 'Los totales: 7.000 € frente a 6.500 €', 'Ninguna: hay que acabar lo empezado'], 1, 'Los 4.000 € ya no vuelven hagas lo que hagas (es un coste hundido). Sumarlos no cambia la comparación; solo empuja a seguir por orgullo. Decide por lo que te queda por gastar y lo que obtienes.'],
      ['Si compras 2.000 unidades te salen a 4 €; si compras 500, a 6 €. Vendes unas 600 al año. ¿Qué es más sensato?', ['Comprar 2.000: ahorras 4.000 €', 'Comprar 2.000: el coste baja un 33 %', 'Da igual: al final las vendes', 'Comprar 500 o algo más: las 2.000 cuestan 8.000 € y tardarías más de tres años en venderlas'], 3, '2.000 × 4 = 8.000 € frente a 500 × 6 = 3.000 €. Al ritmo de 600 al año, el stock te dura más de tres años: dinero parado, almacén y riesgo de que pase de moda. La escala solo ahorra si vendes lo que compras.'],
      ['Eres una de las tres gasolineras de un pueblo y bajas el precio 5 céntimos. ¿Qué es lo más probable?', ['Que las otras dos también bajen y las tres ganéis menos', 'Que te lleves a todos sus clientes', 'Que no pase nada', 'Que las otras suban el suyo'], 0, 'Con pocos vendedores y un producto igual, cada uno vigila al resto. La bajada se copia en días y el reparto de clientes vuelve a ser parecido, pero con menos margen para todos.'],
      ['Tu coste sube de 60 a 66 € y vendías a 100 €. Quieres mantener el margen en porcentaje (40 %). ¿A cuánto tienes que vender?', ['106 €', '104 €', '110 €', '140 €'], 2, 'Si el margen es el 40 %, el coste es el 60 % del precio: 66 ÷ 0,6 = 110 €. Con 106 € mantienes los 40 € de margen, pero el porcentaje baja al 37,7 %.'],
      ['El mes 1 vendes 1.000 €. Si las ventas crecen un 10 % cada mes, ¿cuánto vendes el mes 4?', ['1.300 €', '1.331 €', '1.400 €', '1.464 €'], 1, '1.000 → 1.100 → 1.210 → 1.331 €. Cada 10 % se calcula sobre el mes anterior, no sobre el primero. 1.464 € sería el mes 5.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-economia-cafeteria', titulo: 'La cafetería que sube el café', materia: 'economia', nivel: 2,
    contexto: 'Caso imaginario. Llevas una cafetería de barrio que abre por las mañanas. Ganas algo, pero poco, y el entorno empieza a moverse. Precios sin IVA.',
    datos: [['Tiques al día', '150'], ['Tique medio', '4 €'], ['Coste variable por tique', '1,20 €'], ['Costes fijos', '9.000 € al mes'], ['Días abiertos', '26 al mes']],
    pasos: [
      {
        t: 'Hoy cada tique deja 2,80 €: 3.900 tiques al mes dan 10.920 € y, tras los fijos, ganas 1.920 €. Tu proveedor sube y el coste por tique pasa a 1,40 €. ¿Qué haces?',
        ops: [
          { l: 'Absorberlo: no quieres asustar a la clientela', p: 0, e: 'Cada tique deja 2,60 €: 3.900 × 2,60 = 10.140 €. Tu beneficio cae a 1.140 €, un 40 % menos, por 20 céntimos.' },
          { l: 'Subir el tique medio a 4,20 €', p: 2, e: 'Recuperas los 2,80 € por tique. Aunque perdieras un 3 % de tiques (unos 3.780), ganarías 10.584 €, más que absorbiendo la subida.' },
          { l: 'Cambiar a un café más barato', p: 1, e: 'Salvas el margen, pero si tu clientela viene por el café arriesgas lo que te distingue. Pruébalo antes en algo menos visible.' },
        ],
      },
      {
        t: 'Te planteas abrir también por la tarde: 1.350 € más al mes en personal y luz. Calculas 30 tiques por tarde a 2,80 € de margen. ¿Qué haces?',
        ops: [
          { l: 'Abrir ya y contratar a alguien de forma indefinida', p: 1, e: 'Con 30 tiques ganarías 2.184 − 1.350 = 834 € más. Pero necesitas 19 tiques por tarde solo para cubrir el coste; si tu estimación falla, ese contrato pesa.' },
          { l: 'Probar un mes con un contrato temporal y contar tiques cada tarde', p: 2, e: 'Compruebas la cifra que decide todo (19 tiques para cubrir costes) antes de comprometerte. Si sale bien, ya tienes los datos.' },
          { l: 'No abrir: ya trabajas bastante', p: 1, e: 'Es una decisión legítima, pero renuncias a probar unos 800 € al mes sin saber si estaban ahí.' },
        ],
      },
      {
        t: 'Una cadena abre enfrente con el café solo a 1,50 €. El tuyo está a 1,80 €. ¿Cómo respondes?',
        ops: [
          { l: 'Bajar a 1,50 € para no perder clientes', p: 0, e: 'Entras en una guerra de precios con quien compra más barato que tú. Perderías margen en todos los cafés para retener a quien solo mira el precio.' },
          { l: 'Bajar solo el café solo y subir un poco la bollería', p: 1, e: 'Puede funcionar como gancho, pero la comparación con la cadena sigue siendo por precio. Es un parche, no una diferencia.' },
          { l: 'Mantener el precio y reforzar lo que la cadena no da: trato, bollería propia, tarjeta de fidelidad', p: 2, e: 'Compites donde una cadena lo tiene difícil. Perderás a quien solo mira el precio, pero no era tu cliente más rentable.' },
        ],
      },
      {
        t: 'Tres meses después: 140 tiques al día por la mañana y 25 por la tarde. Ganas menos que al principio. ¿Qué haces con la tarde?',
        ops: [
          { l: 'Hacer promociones solo por la tarde', p: 1, e: 'Puede subir algo los tiques, pero primero hay que saber si la tarde gana o pierde dinero.' },
          { l: 'Calcular cada franja por separado antes de decidir', p: 2, e: 'Tarde: 25 × 26 × 2,80 = 1.820 € menos 1.350 € = +470 €. La caída viene de la mañana (10.192 € frente a 10.920 €). Cerrar la tarde te dejaría peor.' },
          { l: 'Cerrar la tarde: el negocio va peor desde que abriste', p: 0, e: 'Confundes coincidencia con causa. La tarde aporta 470 € al mes; cerrarla rebaja el beneficio de unos 1.660 € a unos 1.190 €.' },
        ],
      },
    ],
    cierre: 'Las decisiones de precio se miran en margen por unidad, no en lo que «parece caro». Antes de añadir costes fijos, calcula cuántas ventas los cubren y pruébalo. Y cuando algo va peor, separa las cuentas por partes: el problema casi nunca está donde llegó la última novedad.',
  },
  {
    id: 'c-economia-pedido-grande', titulo: 'El pedido que podía hundir el taller', materia: 'economia', nivel: 3,
    contexto: 'Caso imaginario. Tienes un pequeño taller de muebles. Tus ventas habituales cubren justo los costes fijos. Un hotel te ofrece el pedido más grande que has tenido, pero ocupará el taller un mes entero, sin poder atender otros encargos.',
    datos: [['Caja disponible', '6.000 €'], ['Costes fijos', '2.500 € al mes'], ['Pedido', '30 mesas a 400 €'], ['Material', '150 € por mesa'], ['Pago del hotel', 'a 60 días de la entrega']],
    pasos: [
      {
        t: 'El pedido son 12.000 € y el material 4.500 €. Durante el mes de fabricación no entra otro dinero y pagas los 2.500 € de fijos. ¿Cómo respondes?',
        ops: [
          { l: 'Aceptar tal cual: deja 7.500 € de margen', p: 0, e: '6.000 − 4.500 − 2.500 = −1.000 € a final de mes. Te quedas sin caja y sin colchón durante dos meses más esperando el pago. Cualquier imprevisto te ahoga.' },
          { l: 'Aceptar pidiendo un 40 % por adelantado', p: 2, e: 'Con 4.800 € por adelantado, la caja queda en 3.800 € tras pagar material y fijos. Es una petición normal en pedidos grandes y a medida.' },
          { l: 'Aceptar y pedir un préstamo para cubrir el hueco', p: 1, e: 'Funciona, pero pagas intereses por financiar a tu cliente. Primero intenta que el cliente adelante parte.' },
          { l: 'Rechazarlo: es demasiado riesgo', p: 0, e: 'Renuncias a unos 5.000 € netos (7.500 de margen menos el mes de encargos que pierdes) por un problema de caja que tiene solución.' },
        ],
      },
      {
        t: 'El hotel acepta un 30 % (3.600 €), no más. El proveedor de madera te ofrece un 5 % de descuento si pagas al contado, o pagar a 60 días sin descuento. ¿Qué eliges?',
        ops: [
          { l: 'Pagar a 60 días sin descuento', p: 2, e: 'Tu caja tras el primer mes queda en 7.100 € en lugar de unos 2.800 €. Renuncias a 225 € de descuento, pero tu problema ahora es la caja, no el margen.' },
          { l: 'Pagar al contado: 225 € de ahorro', p: 1, e: 'No es un error grave: te quedan unos 2.800 €, poco más de un mes de fijos. Pero con un cliente que paga a 60 días, ese colchón es fino.' },
          { l: 'Pagar a 60 días y usar la caja para comprar una máquina', p: 0, e: 'Conviertes la holgura que te daba el proveedor en otro gasto. Cuando toque pagar la madera, volverás a estar sin margen.' },
        ],
      },
      {
        t: 'El hotel quiere 10 mesas más, pero a 380 €. Te ocuparán una semana y media del taller.',
        ops: [
          { l: 'Rechazar: no bajas precios', p: 0, e: 'Cada mesa deja 380 − 150 = 230 €: 2.300 € en total. Aunque pierdas unos 850 € de encargos habituales esos días, ganas unos 1.450 €.' },
          { l: 'Aceptar con el mismo 30 % por adelantado', p: 2, e: 'Es rentable y mantienes la regla que te protegió la caja. Un descuento por volumen tiene sentido si lo pides a cambio de algo.' },
          { l: 'Aceptar sin adelanto para cuidar la relación', p: 1, e: 'Ganas dinero, pero aumentas lo que el hotel te debe y tu dependencia de un solo cliente.' },
        ],
      },
      {
        t: 'Pasan los 60 días. El hotel no paga y dice que lo hará «en unas semanas». Aún no has entregado las 10 mesas extra.',
        ops: [
          { l: 'Esperar sin decir nada para no molestar', p: 0, e: 'Te conviertes en su banco gratis. Cuanto más esperas, más normal parece el retraso y más débil es tu posición.' },
          { l: 'Reclamar por escrito y entregar las 10 mesas cuando cobres lo vencido', p: 2, e: 'Firme y razonable: recuerdas lo acordado y no aumentas la deuda. La entrega pendiente es tu mejor argumento.' },
          { l: 'Amenazar con abogados desde el primer día', p: 1, e: 'Puede funcionar, pero quema la relación cuando quizás bastaba una reclamación clara. Guárdalo para si no responden.' },
        ],
      },
    ],
    cierre: 'Beneficio no es caja: un pedido rentable puede hundirte si pagas antes de cobrar. Pide anticipos en encargos grandes, usa los plazos de tus proveedores cuando la caja aprieta y no aumentes lo que te deben mientras haya facturas vencidas.',
  },
];
