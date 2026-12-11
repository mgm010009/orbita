// Práctica de Mentalidad aplicada: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-aplicada-constancia', titulo: 'Constancia y decisiones con números', materia: 'aplicada', nivel: 1,
    preguntas: [
      ['Opción A: 30 minutos cada día. Opción B: un arreón de 3 horas el domingo. ¿Cuál suma más tiempo a la semana?', ['B: 3 horas', 'A: 3,5 horas, y no depende de que el domingo salga bien', 'Las dos igual', 'No se puede saber'], 1, '30 × 7 = 210 minutos, 3,5 horas. Además, si el domingo surge un imprevisto, con B pierdes la semana entera; con A pierdes un día.'],
      ['Escribes a 5 posibles clientes cada día laborable (20 al mes). Responde el 4 % y de esos compra la cuarta parte. ¿Cuántos clientes consigues al mes?', ['20', '4', 'Ninguno', '1'], 3, '5 × 20 = 100 mensajes. 100 × 4 % = 4 respuestas. 4 × 25 % = 1 cliente. Parece poco, pero son 12 al año con un hábito de unos minutos al día.'],
      ['¿Cuál de estas decisiones merece más tiempo de reflexión?', ['Firmar un alquiler de 5 años', 'Cambiar el color de un botón de tu web', 'Probar un nuevo asunto de email', 'Elegir la foto de una publicación'], 0, 'Las decisiones difíciles de deshacer merecen calma y datos. Las que se pueden revertir mañana se deciden rápido y se prueban: pensarlas mucho cuesta más que equivocarse.'],
      ['Tu campaña de lanzamiento sale mal. ¿Qué reacción te ayuda más?', ['Culpar al algoritmo', 'Culpar a quien hizo el diseño', 'Revisar qué parte dependía de ti y qué cambiarás la próxima vez', 'Dejarlo todo'], 2, 'Puede que el algoritmo o el diseño influyeran, pero eso no lo controlas. Centrarte en lo que sí depende de ti es lo único que mejora el siguiente intento.'],
      ['Tienes 6.000 € ahorrados y quieres probar una idea. ¿Qué enfoque te permite fallar sin hundirte?', ['Gastar los 6.000 € en un gran lanzamiento', 'Pedir un préstamo de 20.000 € para hacerlo bien', 'No empezar hasta estar seguro', 'Fijar antes un límite, por ejemplo 1.500 €, y qué tiene que pasar para seguir'], 3, 'Decidir el límite antes de empezar evita perseguir la pérdida. Si falla, te quedan 4.500 € y lo aprendido para otro intento; esperar a estar seguro suele ser no empezar nunca.'],
      ['Supón que tras cada interrupción tardas 10 minutos en volver a concentrarte. Miras el móvil 12 veces en una mañana. ¿Cuánto tiempo pierdes?', ['12 minutos', '2 horas', '10 minutos', '1 hora'], 1, '12 × 10 = 120 minutos. Aunque cada mirada dure segundos, lo caro es volver a concentrarte. Dejar el móvil en otra habitación durante un bloque de trabajo es una solución barata.'],
      ['Tu lista de correo tiene 200 personas y crece un 5 % cada semana. ¿Cuántas tendrás dentro de 15 semanas, más o menos?', ['Unas 416: más del doble', 'Unas 350', 'Unas 215', 'Unas 3.000'], 0, '200 × 1,05 elevado a 15 ≈ 416. Cada semana crece sobre lo ya ganado. Las 350 suponen sumar 10 fijas cada semana. Al principio parece lento; es la paciencia la que lo hace notable.'],
      ['Quieres facturar 5.000 € al mes. Cada cliente paga 250 € y cierras 1 de cada 5 llamadas. ¿Cuántas llamadas necesitas al mes?', ['20', '25', '100', '250'], 2, '5.000 ÷ 250 = 20 clientes. Si cierras 1 de cada 5, necesitas 20 × 5 = 100 llamadas. Una meta ambiciosa se vuelve manejable cuando la traduces en acciones diarias: unas 5 llamadas por día laborable.'],
      ['Tienes una tarea urgente y poco importante, y otra importante sin fecha (mejorar tu oferta). ¿Cómo lo organizas?', ['Siempre primero lo urgente', 'Reservar cada semana un bloque fijo para lo importante y despachar lo urgente rápido', 'Esperar a que lo importante se vuelva urgente', 'Dejar lo importante para cuando haya tiempo'], 1, 'Lo urgente siempre gana si no proteges lo importante. Un bloque fijo en tu agenda hace que avance aunque nunca sea urgente.'],
    ],
  },
  {
    id: 't-aplicada-liderar', titulo: 'Decidir con incertidumbre y liderar', materia: 'aplicada', nivel: 3,
    preguntas: [
      ['Ir a una feria cuesta 1.200 €. Calculas un 30 % de opciones de conseguir un cliente que te dejaría 6.000 € de margen, y si no, nada. ¿Qué dicen los números?', ['Pierdes 1.200 €', 'Ganas 6.000 €', 'De media ganas 600 €: 30 % × 6.000 − 1.200', 'Ganas 4.800 €'], 2, '0,3 × 6.000 = 1.800 € de media. Menos 1.200 €: +600 €. Es una buena apuesta si puedes permitirte perder 1.200 € en el 70 % de los casos. Y tu 30 % es una estimación: revísala.'],
      ['Llevas 8 meses con un producto que no vende y te planteas 4 meses más. ¿Qué pregunta te ayuda a decidir?', ['Si empezaras hoy desde cero, ¿meterías 4 meses aquí?', '¿Cómo voy a tirar 8 meses de trabajo?', '¿Qué pensarán si lo dejo?', '¿Cuánto más puedo invertir?'], 0, 'Los 8 meses ya no vuelven hagas lo que hagas. Lo que decides es si los próximos 4 meses rinden más aquí o en otra cosa, mirando lo que has aprendido.'],
      ['Una tarea te lleva 5 horas a la semana. Enseñar a otra persona te costaría 15 horas una sola vez, y a ella le llevará 6 horas semanales. ¿Cuándo recuperas tu tiempo?', ['Nunca: tarda más que tú', 'En 15 semanas', 'En 1 semana', 'En 3 semanas, y después ganas 5 horas cada semana'], 3, 'Liberas 5 horas tuyas a la semana: 15 ÷ 5 = 3 semanas. Que tarde una hora más que tú no importa si tu hora rinde más en otra cosa.'],
      ['Alguien de tu equipo comete un error que cuesta 500 €. ¿Qué haces?', ['Señalarlo delante de todos para que no se repita', 'Hablar en privado, entender qué pasó y cambiar el proceso para que no dependa de acordarse', 'No decir nada', 'Quitarle a esa persona tareas importantes'], 1, 'Exponerlo en público hace que la gente oculte errores. Callar no evita que se repita. Entender y corregir el proceso protege al equipo y al negocio.'],
      ['Tres proyectos: A aumenta los ingresos 2.000 € al mes y lleva 4 semanas. B, 500 € al mes y 1 semana. C, 3.000 € al mes y 12 semanas. ¿Qué te dice más sobre el orden?', ['Haz C primero: es el que más da', 'Los tres a la vez', 'A y B dan 500 € al mes por cada semana de trabajo; C, 250 €: hazlos antes', 'Da igual el orden'], 2, 'A: 2.000 ÷ 4 = 500. B: 500 ÷ 1 = 500. C: 3.000 ÷ 12 = 250. A y B te dan antes más ingresos por cada semana invertida. C puede tener sentido después.'],
      ['Esperabas 50 ventas y hubo 5. La página la visitaron 120 personas. ¿Qué conclusión es más útil?', ['Compró el 4 % de quien la vio: el problema principal fue llegar a poca gente', 'La idea es mala', 'La gente no sabe lo que quiere', 'El precio es demasiado alto'], 0, '5 ÷ 120 ≈ 4 %. Para 50 ventas a ese ritmo necesitabas unas 1.250 visitas. Separar «no llegué» de «llegué y no compraron» cambia por completo qué arreglar.'],
      ['Tienes tres proyectos de 4 semanas cada uno. Si los haces a la vez, terminas los tres en la semana 12. ¿Y si los haces uno detrás de otro?', ['Igual: los tres en la semana 12', 'Peor: en la 16', 'Mejor: los tres en la 4', 'El primero en la 4, el segundo en la 8 y el tercero en la 12: empiezas a cobrar antes'], 3, 'El último termina igual, pero los dos primeros llegan antes y empiezan a dar resultado. Y en la práctica, saltar entre proyectos suele alargarlos más.'],
      ['Llevas seis meses publicando contenido. Las visitas crecen un 3 % al mes y las ventas siguen en cero. ¿Qué indica?', ['Que hay que esperar más sin cambiar nada', 'Que atraes a gente que no compra: revisa a quién te diriges o qué ofreces', 'Que debes abandonar', 'Que publiques el doble'], 1, 'Paciencia es sostener lo que funciona mientras madura, no repetir lo que no da señal. Las visitas crecen; el fallo está entre la visita y la compra.'],
      ['Tienes 20 horas libres a la semana y tres oportunidades que piden 10 horas cada una. ¿Qué haces?', ['Las tres: cuanto más, mejor', 'Ninguna, por si acaso', 'Elegir una, como mucho dos, y hacerlas bien', 'Las tres, durmiendo menos'], 2, 'Tres por 10 horas son 30: no caben en 20. Repartirte entre todas da tres resultados mediocres. La ambición rinde más concentrada.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-aplicada-primer-ano', titulo: 'Un año montando algo propio sin dejar el trabajo', materia: 'aplicada', nivel: 2,
    contexto: 'Caso imaginario. Trabajas por cuenta ajena y quieres montar un estudio de diseño gráfico por tu cuenta. De momento lo haces en tus horas libres. Tu meta es dejar el empleo cuando el estudio te dé para vivir.',
    datos: [['Horas libres a la semana', '12'], ['Ahorros', '4.000 €'], ['Precio por proyecto', '400 €'], ['Horas por proyecto', '10'], ['Tus gastos personales', '1.500 € al mes']],
    pasos: [
      {
        t: '¿Cómo organizas las 12 horas semanales?',
        ops: [
          { l: 'Cuando tengas ganas y energía', p: 0, e: 'Tras un día de trabajo, las ganas rara vez aparecen solas. Sin horario, esas 12 horas se convierten en 3.' },
          { l: 'Dos horas fijas de lunes a viernes y dos el sábado por la mañana', p: 2, e: 'Bloques fijos y cortos que no dependen de la motivación. Si un día falla, solo pierdes dos horas.' },
          { l: 'Un maratón de 12 horas el fin de semana', p: 1, e: 'Suma lo mismo, pero el cansancio hace que las últimas horas rindan poco, y si ese fin de semana surge algo, pierdes toda la semana.' },
        ],
      },
      {
        t: 'Tras tres meses tienes 2 clientes. Para cubrir tus gastos necesitarías unos 4 proyectos al mes: 40 horas, casi todas tus horas libres.',
        ops: [
          { l: 'Especializarte (por ejemplo, en marcas de restaurantes) y subir el precio a 600 €', p: 2, e: 'Con 600 € te bastan 3 proyectos al mes (30 horas). La especialización te hace más fácil de recomendar y justifica el precio.' },
          { l: 'Dejar el trabajo ya para tener más tiempo', p: 0, e: 'Con 2 clientes en 3 meses no sabes si podrás conseguir 4 al mes. Te juegas tus ahorros sin datos.' },
          { l: 'Seguir igual y esperar a que lleguen más', p: 1, e: 'Es prudente, pero con tu precio actual, aunque llegaran los clientes, no tendrías horas para atenderlos.' },
        ],
      },
      {
        t: 'Un cliente te ofrece un proyecto de 3.000 €, pero quiere reuniones y respuestas en horario de oficina.',
        ops: [
          { l: 'Aceptar y atenderlo a escondidas durante tu jornada', p: 0, e: 'Arriesgas tu empleo, que es lo que te permite construir esto con calma. Y probablemente lo harías mal en los dos sitios.' },
          { l: 'Proponer reuniones a primera hora o al final del día y un plazo adaptado a tus horas', p: 2, e: 'Muchos clientes aceptan si lo planteas con claridad y cumples. Si no, sabrás que no era para ti todavía.' },
          { l: 'Rechazarlo directamente', p: 1, e: 'Proteges tu empleo, pero renuncias sin intentar ajustar las condiciones a algo que podría funcionar.' },
        ],
      },
      {
        t: 'Mes 9. Facturas de media 1.400 € al mes y tienes 6.000 € ahorrados. Calculas que, tras impuestos y gastos del negocio, te quedarían unos 1.000 € al mes. Tus gastos son 1.500 €.',
        ops: [
          { l: 'Dejar el trabajo hoy', p: 1, e: 'Te faltarían 500 € al mes: tus ahorros dan para 12 meses si nada mejora. Con más horas podrías facturar más, pero es una apuesta con poco margen.' },
          { l: 'Fijar una condición clara: dejarlo cuando tres meses seguidos te queden 1.500 € o más y tengas 6 meses de gastos ahorrados', p: 2, e: 'Conviertes la duda en una meta medible. Mientras tanto sigues creciendo con red. Sabes exactamente qué tiene que pasar.' },
          { l: 'Dejarlo y alquilar un local para dar imagen', p: 0, e: 'Añades un coste fijo justo cuando pierdes tu ingreso estable. Tus ahorros durarían bastante menos de un año.' },
          { l: 'No dejarlo hasta facturar 3.000 € al mes', p: 1, e: 'Muy seguro, pero quizá nunca llegues con 12 horas a la semana. La condición debe ser exigente, no imposible.' },
        ],
      },
    ],
    cierre: 'La constancia se organiza con bloques fijos, no con ganas. Cuando el tiempo es el límite, sube el precio y especialízate antes de trabajar más horas. Y las grandes decisiones, como dejar un empleo, se toman mejor con una condición medible fijada antes que con un impulso.',
  },
];
