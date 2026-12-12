export default [
  {
    id: 'cap-meta-de-proceso', titulo: 'Apunta alto, pero planifica lo que depende de ti', materia: 'ambicion', nivel: 1, min: 2,
    entrada: '«Facturar 3.000 € al mes» es un destino. «Diez mensajes a clientes cada semana» es el camino. Solo el segundo se puede cumplir hoy.',
    bloques: [
      ['clave', 'Una **meta de resultado** dice adónde quieres llegar. Una **meta de proceso** dice qué harás cada semana para acercarte. La primera orienta; la segunda se cumple o no se cumple, sin excusas.'],
      ['comparar', {
        a: { t: 'Meta de resultado', items: ['Conseguir 20 clientes este año', 'Depende también del mercado y la suerte', 'Solo sabes si vas bien al final'] },
        b: { t: 'Meta de proceso', items: ['Hablar con 5 posibles clientes por semana', 'Depende solo de ti', 'Cada viernes sabes si la cumpliste'] },
      }],
      ['ejemplo', 'Imagina una diseñadora que empieza', 'Quiere vivir de sus encargos. Si solo mira la facturación, un mes flojo la hunde. Si su meta es «publicar 2 trabajos y escribir a 5 marcas cada semana», un mes flojo es un dato y su semana sigue teniendo algo concreto que hacer.'],
      ['p', 'No renuncies a la meta grande: úsala para elegir el proceso. Y revisa cada mes si ese proceso te está acercando; si no, cambia el proceso, no la ambición.'],
      ['aplica', ['Escribe tu meta de resultado en una línea.', 'Debajo, escribe una acción semanal medible que dependa solo de ti (con número).', 'Pon en el calendario cuándo la harás esta semana.']],
    ],
  },
  {
    id: 'cap-trocear-la-ambicion', titulo: 'Tu meta, convertida en conversaciones por semana', materia: 'ambicion', nivel: 2, min: 2,
    entrada: 'Una cifra grande asusta o se olvida. Partida hasta la semana, se convierte en una tarea que cabe en tu agenda.',
    bloques: [
      ['clave', 'Toda meta de ingresos esconde una cuenta: **cuántas ventas** necesitas y **cuántas conversaciones** hacen falta para cerrarlas. Haz la cuenta y sabrás si tu ambición es un plan o un deseo.'],
      ['calc', {
        titulo: '¿Cuánto movimiento pide tu meta?',
        vars: [
          { id: 'meta', nombre: 'Ingresos que quieres al mes', min: 500, max: 10000, paso: 100, valor: 2000, unidad: '€' },
          { id: 'precio', nombre: 'Precio medio de una venta', min: 10, max: 2000, paso: 10, valor: 100, unidad: '€' },
          { id: 'cierre', nombre: 'De cada 100 conversaciones, compran', min: 1, max: 50, paso: 1, valor: 10, unidad: '%' },
        ],
        salidas: [
          { nombre: 'Ventas al mes', formula: 'ceil(meta / precio)', unidad: 'n' },
          { nombre: 'Conversaciones al mes', formula: 'ceil(ceil(meta / precio) * 100 / cierre)', unidad: 'n' },
          { nombre: 'Conversaciones por semana', formula: 'ceil(ceil(meta / precio) * 100 / cierre / 4)', unidad: 'n', destacado: true },
        ],
        nota: 'Si no conoces tu porcentaje de cierre, empieza con un 10 % y corrígelo con tus datos reales tras un mes.',
      }],
      ['ejemplo', 'Imagina unas clases de inglés a 100 €/mes', 'Para 2.000 € hacen falta 20 alumnos. Si compra 1 de cada 10 personas que preguntan, son 200 conversaciones: unas 50 por semana. Ahí se ve claro qué toca subir: más conversaciones, mejor cierre o mejor precio.'],
      ['aplica', ['Mete tus tres números en la calculadora.', 'Si las conversaciones por semana te parecen imposibles, mueve un deslizador (precio o cierre) y decide qué palanca trabajarás este mes.']],
    ],
  },
  {
    id: 'cap-compararte-contigo', titulo: 'Compárate con quien eras hace tres meses', materia: 'ambicion', nivel: 1, min: 2,
    entrada: 'En redes ves el capítulo 30 de otros mientras escribes tu capítulo 2. La comparación útil es la que puedes medir: contigo.',
    bloques: [
      ['p', 'Mirar a quien va por delante sirve para copiar ideas, no para medir tu avance: no ves sus años previos, su dinero ni sus fracasos. Tu propio historial, en cambio, sí lo conoces entero.'],
      ['linea', {
        titulo: 'Clientes contactados por mes (tú frente a tu referente)',
        unidad: 'n',
        x: ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5', 'Mes 6'],
        series: [
          { nombre: 'Tú', puntos: [4, 7, 9, 14, 18, 22] },
          { nombre: 'Tu referente', puntos: [120, 125, 130, 128, 135, 140] },
        ],
      }],
      ['clave', 'Frente a tu referente pareces parado. Frente a ti mismo, has multiplicado por cinco. **Las dos cosas son verdad**, pero solo la segunda te dice si tu forma de trabajar funciona.'],
      ['ejemplo', 'Una regla sencilla', 'Elige una cifra que dependa de ti (horas de trabajo real, contactos, piezas publicadas) y apúntala cada mes. A los tres meses tendrás una comparación que ninguna red social te puede quitar.'],
      ['pregunta', '¿Qué puedes hacer hoy que hace tres meses no sabías o no te atrevías a hacer?'],
    ],
  },
  {
    id: 'cap-una-apuesta-cada-vez', titulo: 'Mucha ambición, una sola apuesta a la vez', materia: 'ambicion', nivel: 2, min: 2,
    entrada: 'Tener diez ideas buenas es fácil. Avanzar con diez a la vez es la forma más rápida de no terminar ninguna.',
    bloques: [
      ['clave', 'La ambición se nota en lo que terminas, no en lo que abres. Elige **una apuesta principal** para las próximas semanas y deja las demás en una lista de espera.'],
      ['matriz', {
        x: ['Poco esfuerzo', 'Mucho esfuerzo'], y: ['Poco impacto', 'Mucho impacto'],
        puntos: [
          { t: 'Llamar a antiguos clientes', x: 20, y: 82, d: 'Poco esfuerzo, mucho impacto: empieza por aquí.' },
          { t: 'Lanzar una app propia', x: 85, y: 75, d: 'Puede valer la pena, pero solo si es tu única apuesta.' },
          { t: 'Cambiar el logo', x: 30, y: 20, d: 'Apetece porque es fácil, pero mueve poco.' },
          { t: 'Abrir 4 redes a la vez', x: 78, y: 35, d: 'Mucho trabajo repartido: poco impacto en cada una.' },
        ],
      }],
      ['ejemplo', 'Imagina una tienda online pequeña', 'Quiere hacer pódcast, TikTok, una línea nueva y mejorar la web. Coloca cada idea en el mapa, elige la de arriba a la izquierda y le da seis semanas. Las demás no mueren: esperan su turno en una nota.'],
      ['aplica', ['Escribe tus ideas abiertas y sitúa cada una en el mapa (esfuerzo e impacto).', 'Elige una como apuesta principal y ponle fecha de revisión dentro de 4-6 semanas.', 'Pasa el resto a una lista llamada «después».']],
    ],
  },
  {
    id: 'cap-subir-el-liston', titulo: 'Sube el listón poco a poco, no de golpe', materia: 'ambicion', nivel: 1, min: 2,
    entrada: 'Pasar de cero a dos horas diarias suele durar una semana. Subir un poco cada semana es menos épico y llega más lejos.',
    bloques: [
      ['clave', 'Un listón que sube **un poco cada semana** te mantiene en la zona en la que cuesta pero se puede. Si una semana no lo alcanzas, repites el mismo nivel; no vuelves a empezar.'],
      ['barras', {
        titulo: 'Minutos al día dedicados al proyecto',
        unidad: 'n',
        datos: [['Semana 1', 15], ['Semana 2', 20], ['Semana 3', 25], ['Semana 4', 25], ['Semana 5', 30], ['Semana 6', 35]],
      }],
      ['ejemplo', 'Así se lee la gráfica', 'Se empieza con algo fácil (15 minutos), se sube 5 minutos por semana y en la semana 4 se repite nivel porque no se llegó. En seis semanas son 35 minutos diarios sin un solo arreón.'],
      ['p', 'No hay una cifra mágica de subida: cinco minutos o un contacto más por semana son puntos de partida razonables. Lo que importa es que el siguiente escalón te parezca posible hoy.'],
      ['quiz', 'Llevas dos semanas cumpliendo 20 minutos al día. ¿Qué es lo más sensato la semana que viene?', ['Saltar a 90 minutos para recuperar el tiempo perdido', 'Subir a 25 minutos', 'Bajar a 10 por si acaso'], 1, 'Un escalón pequeño mantiene el reto sin romper la racha. Un salto grande suele acabar en abandono, y bajar sin motivo te quita el avance.'],
    ],
  },
];
