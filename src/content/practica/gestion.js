// Práctica de Gestión: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-gestion-dia-a-dia', titulo: 'Costes, procesos y proveedores del día a día', materia: 'gestion', nivel: 1,
    preguntas: [
      ['Pagas 140 € al mes en seis herramientas y dos de ellas, que suman 45 €, casi no las usas. ¿Cuánto ahorras en un año si las cancelas?', ['45 €', '140 €', '540 €', '1.680 €'], 2, '45 € × 12 meses = 540 €. Los gastos pequeños y mensuales pasan desapercibidos: repasa tus suscripciones cada pocos meses.'],
      ['Llevar tu contabilidad te cuesta 8 horas al mes. Una gestoría te la hace por 120 € al mes. Valoras tu hora en 30 €. ¿Te conviene?', ['No: 120 € al mes es caro', 'Sí, si usas esas 8 horas en algo que te deje más de 120 €', 'Solo si la gestoría es grande', 'Nunca hay que delegar eso'], 1, 'Tus 8 horas valen 240 €, el doble de lo que pagas. Pero el ahorro solo es real si esas horas van a vender, atender o mejorar, no si se pierden.'],
      ['En tu tienda, 1 de cada 20 pedidos sale con algún error. ¿Qué haces primero?', ['Pedir que se trabaje más deprisa', 'Despedir a quien se equivoca', 'Revisarlo todo a final de mes', 'Escribir una lista con cada paso y ver en cuál se cometen los errores'], 3, 'La mayoría de errores repetidos vienen del proceso, no de la persona. Una lista de pasos hace visible dónde falla y te deja corregirlo ahí.'],
      ['El proveedor A cobra 10 € por unidad y entrega en 2 días. El B cobra 9 €, tarda 3 semanas y exige pedir 1.000 unidades. Vendes 100 al mes. ¿Cuál eliges?', ['A: pagar 1 € más por unidad te evita tener 10 meses de stock parado', 'B: siempre lo más barato', 'B: te ahorras 1.000 €', 'Da igual'], 0, 'Con B ahorras 1.000 €, pero adelantas 9.000 € en mercancía que tardarás 10 meses en vender. Ese dinero parado, el almacén y el riesgo pueden costar más que el ahorro.'],
      ['Tienes una peluquería. ¿Qué dato te dice más sobre cómo va el negocio?', ['Los «me gusta» en Instagram', 'El porcentaje de clientes que vuelve en menos de dos meses', 'Cuántos productos hay en el escaparate', 'Las horas que abres'], 1, 'Si vuelven, estás haciendo bien el trabajo y tienes ingresos previsibles. Los «me gusta» y las horas abiertas no dicen si alguien paga ni si repite.'],
      ['Dedicas 12 horas a la semana a tareas administrativas. Una herramienta lo reduciría a 4. ¿Cuánto tiempo liberas al mes?', ['8 horas', '12 horas', 'Unas 32 horas', '48 horas'], 2, 'Ahorras 8 horas a la semana. En un mes de unas 4 semanas, unas 32 horas: casi una semana entera de trabajo.'],
      ['Tus pedidos tardan 5 días en llegar y quieres bajarlo a 3. ¿Por dónde empiezas?', ['Medir cuánto tarda cada paso y atacar el más lento', 'Comprar una máquina nueva', 'Pedir al equipo que vaya más rápido', 'Cambiar de transportista sin mirar'], 0, 'Sin medir, puedes gastar en el paso equivocado. A menudo el retraso está en algo simple, como pedidos que esperan un día a que alguien los revise.'],
      ['Alquilar una furgoneta te costaría 500 € al mes. Con una empresa de mensajería pagas 6 € por envío. Haces 60 envíos al mes. ¿Qué te conviene?', ['La furgoneta: da imagen más profesional', 'La furgoneta: tener lo tuyo siempre sale más barato', 'Da igual', 'La mensajería: 360 € frente a 500 €; la furgoneta compensa a partir de unos 84 envíos'], 3, '60 × 6 = 360 €. 500 ÷ 6 ≈ 84 envíos al mes para que la furgoneta salga igual, sin contar combustible ni tu tiempo de conducir. Por debajo, mejor pagar por uso.'],
      ['Tu equipo usa tres aplicaciones distintas para lo mismo: apuntar tareas. ¿Qué haces?', ['Añadir una cuarta mejor', 'Elegir una, pasar ahí todo y dejar de pagar las otras', 'Dejar que cada uno use la suya', 'Nada'], 1, 'Tres herramientas para lo mismo significa información repartida, cosas que se pierden y tres cuotas. Una sola, aunque no sea perfecta, suele funcionar mejor.'],
    ],
  },
  {
    id: 't-gestion-eficiencia', titulo: 'Eficiencia con números: horas, stock y errores', materia: 'gestion', nivel: 3,
    preguntas: [
      ['Una persona cobra 1.800 € brutos en 14 pagas. Supón que los costes sociales de la empresa suman un 30 % más y que trabaja 1.500 horas productivas al año. ¿Cuánto te cuesta cada hora?', ['12 €', '16,80 €', '25,20 €', 'Unos 21,84 €'], 3, '1.800 × 14 = 25.200 €. Con un 30 % más: 32.760 €. Entre 1.500 horas: unos 21,84 € por hora. Si divides solo el sueldo (16,80 €) te quedas corto al poner precios.'],
      ['¿Qué es más arriesgado dejar en manos de otra empresa?', ['La relación con tus clientes más importantes', 'Las nóminas', 'La limpieza', 'Los envíos'], 0, 'Lo que te diferencia y lo que sostiene tus ingresos conviene tenerlo cerca. Las nóminas, la limpieza o los envíos son importantes, pero un buen proveedor los hace igual o mejor.'],
      ['Compras el 80 % a un solo proveedor y deja de servirte dos semanas. Vendes 4.000 € a la semana con un 40 % de margen. Sin alternativa, ¿cuánto margen pierdes?', ['8.000 €', '1.600 €', '2.560 €', '3.200 €'], 2, 'Dejas de vender lo que depende de él: 4.000 × 80 % × 2 semanas = 6.400 €. Con un 40 % de margen, pierdes 2.560 €. Los 3.200 € serían si no pudieras vender nada, y 8.000 € son ventas, no margen.'],
      ['Tus costes mensuales: sueldos 6.000 €, alquiler 2.000 €, suministros 400 €, software 300 € y otros 300 €. Quieres recortar 900 € al mes. ¿Dónde está el margen?', ['En software y otros: son fáciles de recortar', 'En sueldos y alquiler: suman 8.000 de 9.000 €; con lo pequeño tendrías que eliminarlo casi todo', 'En suministros', 'En ninguno'], 1, 'Lo pequeño suma 1.000 €: para ahorrar 900 € ahí tendrías que quitarlo casi entero. Las partidas grandes, aunque cuesten más de tocar (renegociar el alquiler, reorganizar turnos), son las que mueven la cifra.'],
      ['Gestionas 2.000 pedidos al mes y el 3 % tiene algún error que te cuesta de media 15 €. ¿Cuánto ahorras al mes si bajas los errores al 1 %?', ['900 €', '300 €', '60 €', '600 €'], 3, 'Ahora: 60 errores × 15 € = 900 €. Con el 1 %: 20 × 15 = 300 €. Ahorras 600 € al mes, sin contar los clientes que no pierdes.'],
      ['En tu almacén, preparar pedidos va a 30 por hora, pero empaquetarlos va a 20 por hora. ¿Cuántos pedidos salen por hora?', ['30', '20: el paso más lento marca el ritmo', '50', '25'], 1, 'Un proceso va tan rápido como su paso más lento (el cuello de botella). Acelerar la preparación solo acumularía pedidos esperando a ser empaquetados.'],
      ['Tienes 30.000 € en stock (a precio de coste) y vendes al año 90.000 € a precio de coste. ¿Para cuántos días de venta tienes mercancía?', ['Unos 122 días, unos 4 meses', '30 días', '365 días', '3 días'], 0, '30.000 ÷ 90.000 × 365 ≈ 122 días. Si tu proveedor sirve en dos semanas, tienes mucho dinero parado que podría estar en caja.'],
      ['Cambias a la vez el precio, la web y el proveedor, y las ventas suben un 15 %. ¿Qué has aprendido?', ['Que el precio funcionaba', 'Que todo funcionaba', 'Poco: no sabes qué cambio lo causó; la próxima vez, de uno en uno cuando puedas', 'Que hay que cambiar más cosas'], 2, 'Puede que un cambio sumara un 25 % y otro restara un 10 %. Cambiar las cosas de una en una (o en partes distintas del negocio) te dice qué repetir.'],
      ['Una herramienta cuesta 12 € por usuario al mes, o 99 € fijos hasta 15 usuarios. Sois 10 y en unos meses seréis 14. ¿Qué te conviene?', ['El plan fijo: con 14 personas pagarías 168 € frente a 99 €', 'Por usuario, siempre', 'Da igual', 'Ninguno'], 0, 'Hoy, 10 × 12 = 120 €: el fijo ya sale más barato. Con 14, son 168 € frente a 99 €. A partir de 9 usuarios (99 ÷ 12 ≈ 8,25) compensa el plan fijo.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-gestion-obrador', titulo: 'Un obrador que crece entre errores', materia: 'gestion', nivel: 2,
    contexto: 'Caso imaginario. Tienes un obrador de pastelería que vende a particulares y a algunas cafeterías. Los pedidos crecen, pero cada semana hay tartas equivocadas, entregas tarde y tú pasas las tardes con papeles.',
    datos: [['Pedidos al día', '80'], ['Pedidos con error', '6 de cada 100'], ['Coste medio de un error', '12 €'], ['Tus horas de oficina', '15 a la semana'], ['Días de trabajo', '26 al mes']],
    pasos: [
      {
        t: 'Los errores te cuestan unos 80 × 6 % × 26 × 12 ≈ 1.500 € al mes. ¿Cuál es tu primer paso?',
        ops: [
          { l: 'Pedir al equipo que tenga más cuidado', p: 0, e: 'Nadie se equivoca a propósito. Sin saber dónde nacen los errores, la petición no cambia nada y desanima.' },
          { l: 'Apuntar durante dos semanas cada error, en qué paso pasó y cómo llegó el pedido', p: 2, e: 'Es barato y te dice dónde actuar. Sin este dato, cualquier solución es una apuesta.' },
          { l: 'Comprar un programa de gestión completo', p: 1, e: 'Puede ayudar, pero si no sabes qué falla, quizá compres algo que no resuelve tu problema.' },
        ],
      },
      {
        t: 'Resultado: el 70 % de los errores viene de pedidos tomados por teléfono y apuntados a mano en papeles sueltos.',
        ops: [
          { l: 'Dejar de aceptar pedidos por teléfono', p: 1, e: 'Cortas el problema de raíz, pero pierdes a clientes, a menudo mayores o cafeterías, que prefieren llamar.' },
          { l: 'Contratar a alguien solo para atender el teléfono', p: 0, e: 'Añades un sueldo y el problema sigue: otra persona apuntando a mano en papeles sueltos.' },
          { l: 'Una hoja de pedido igual para todos (sabor, tamaño, texto, hora) que se rellena siempre, también al teléfono', p: 2, e: 'Cuesta casi nada y obliga a preguntar lo mismo cada vez. Si la mayoría de los errores desaparecen, ahorras unos 1.000 € al mes.' },
        ],
      },
      {
        t: 'Compras harina a tres proveedores distintos. Uno te ofrece un 8 % de descuento si se la compras toda a él. Gastas 1.500 € al mes en harina.',
        ops: [
          { l: 'Seguir con los tres para no complicarte', p: 0, e: 'Más pedidos, más facturas y más lío, y renuncias a unos 120 € al mes por no decidir.' },
          { l: 'Comprarle a él la mayor parte y mantener un segundo proveedor con pedidos pequeños', p: 2, e: 'Logras casi todo el descuento y, si un día te falla, tienes a quién llamar con la relación ya hecha.' },
          { l: 'Comprársela toda a él', p: 1, e: 'Ahorras 120 € al mes, pero si un día falla te quedas sin harina para trabajar. Barato hasta que falla.' },
        ],
      },
      {
        t: 'Con los cambios, tu trabajo de oficina baja de 15 a 9 horas a la semana. ¿Qué haces con las 6 horas?',
        ops: [
          { l: 'Visitar cafeterías nuevas para venderles', p: 2, e: 'Las cafeterías hacen pedidos regulares y fáciles de planificar. Usas el tiempo ganado en lo que hace crecer el negocio.' },
          { l: 'Descansar: llevas meses al límite', p: 1, e: 'Es razonable y a veces imprescindible. Pero si dejas que esas horas se llenen solas, en unos meses volverás a no tener tiempo.' },
          { l: 'Revisar más papeles para que no haya ningún error', p: 0, e: 'Persigues errores que ya son raros con un tiempo que vale más en otra cosa. Perfeccionar lo que ya funciona tiene poco retorno.' },
        ],
      },
    ],
    cierre: 'Los errores repetidos casi siempre vienen de un proceso, no de las personas: mide dónde nacen antes de comprar o contratar. Con los proveedores, busca condiciones sin quedarte sin plan B. Y decide a qué dedicas el tiempo que ganas, porque si no, se llena solo.',
  },
];
