// Práctica de Marketing: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-marketing-medir', titulo: 'Marketing con números, no con corazonadas', materia: 'marketing', nivel: 1,
    preguntas: [
      ['Tu anuncio se muestra 20.000 veces y recibe 300 clics. ¿Qué porcentaje de quienes lo ven hace clic (CTR)?', ['15 %', '1,5 %', '0,15 %', '3 %'], 1, '300 ÷ 20.000 = 0,015, es decir, un 1,5 %. El CTR (porcentaje de clics) te dice si el anuncio llama la atención, no si vende.'],
      ['Esos 300 clics te costaron 150 € y acabaron en 6 ventas. ¿Cuánto te cuesta cada venta?', ['0,50 €', '6 €', '2,50 €', '25 €'], 3, '150 € ÷ 6 ventas = 25 €. Los 0,50 € son el coste por clic (150 ÷ 300). Un clic barato no sirve si casi nadie compra después.'],
      ['Hay cuatro panaderías en tu barrio. ¿Qué frase te posiciona mejor?', ['Pan de masa madre fermentado 24 horas, para quien huye del pan industrial', 'El mejor pan del barrio', 'Pan para todos los gustos', 'Tradición y calidad desde siempre'], 0, 'Posicionarte es ocupar un hueco claro en la cabeza de un tipo de cliente. Las otras frases las podría decir cualquiera de las cuatro, así que no distinguen.'],
      ['Tienes 2.000 suscriptores. Abre el email un 30 %, de esos hace clic un 10 % y, de los que hacen clic, compra un 5 %. ¿Cuántas ventas esperas?', ['30', '60', '3', '6'], 2, '2.000 × 30 % = 600 aperturas. 600 × 10 % = 60 clics. 60 × 5 % = 3 ventas. Cada paso se calcula sobre el anterior, por eso el total baja tan rápido.'],
      ['Das clases de guitarra online a adultos que empiezan de cero. ¿Qué mensaje conecta mejor?', ['Domina la guitarra como un profesional', 'Clases para todos los niveles y edades', 'Tu primera canción completa en 30 días, aunque nunca hayas tocado', 'Las mejores clases de guitarra de España'], 2, 'Habla a quien empieza, con un resultado cercano y creíble. «Como un profesional» asusta a un principiante y «para todos» no le dice que es para él.'],
      ['Tienes 100 € para marketing. Un cliente nuevo te cuesta 25 € y que un cliente antiguo repita, 5 € (email y cupón). Cada compra deja 15 € de margen. ¿Por dónde empiezas?', ['Por la recompra: cada una deja 10 € netos, y cada cliente nuevo empieza perdiendo 10 €', 'Por captar: es la única forma de crecer', 'Mitad y mitad, sin más', 'Por ninguna: mejor ahorrar'], 0, 'Recompra: 15 − 5 = 10 € netos. Cliente nuevo: 15 − 25 = −10 € en su primera compra, que solo recuperas si vuelve. Necesitas los dos, pero si nadie repite, captar es tirar dinero.'],
      ['¿Qué titular de anuncio para una app de gastos personales es más concreto?', ['Toma el control de tus finanzas', 'Tu dinero, tu futuro', 'La app financiera más innovadora', 'Mira en un minuto en qué se fue tu dinero este mes'], 3, 'Promete algo que el lector puede imaginar y comprobar: un minuto, este mes, en qué se fue. Los otros son frases que se olvidan al pasar el dedo.'],
      ['Vendes café de especialidad online. ¿Qué artículo de tu web tiene más probabilidades de atraer a gente que va a comprar?', ['La historia del café en el mundo', 'Qué café comprar para una cafetera italiana y cómo molerlo', 'Nuestra empresa cumple dos años', '10 curiosidades sobre el café'], 1, 'Quien busca eso ya tiene la cafetera y va a comprar café pronto. Los otros temas atraen curiosos o no los busca nadie.'],
      ['Dos perfiles te ofrecen promoción. A: 200.000 seguidores por 2.000 €. B: 15.000 seguidores de tu nicho por 300 €. ¿Cómo decides?', ['Probar con B y medir con un código de descuento propio antes de gastar 2.000 €', 'A: sale a 10 € por cada mil seguidores y B a 20 €', 'A: más alcance siempre es más ventas', 'Ninguno: los influencers no venden'], 0, 'A sale más barato por seguidor, pero lo que pagas son compras, no seguidores. Con un código propio sabes cuánto vendió B por 300 € y si merece la pena escalar.'],
    ],
  },
  {
    id: 't-marketing-anuncios', titulo: 'Anuncios rentables: ROAS, embudo y retención', materia: 'marketing', nivel: 3,
    preguntas: [
      ['Gastas 1.000 € en anuncios y te atribuyen 3.000 € en ventas. Tu margen bruto es del 40 %. ¿Ganas dinero?', ['Sí: 2.000 € de beneficio', 'No: pierdes 1.000 €', 'Sí, pero poco: 1.200 € de margen menos 1.000 € de anuncios = 200 €', 'Sí: 3.000 €'], 2, 'De 3.000 € en ventas solo te quedan 1.200 € tras pagar el producto (40 %). Menos los 1.000 € de anuncios, ganas 200 €. Un ROAS de 3 (ventas ÷ gasto) puede ser poco con márgenes bajos.'],
      ['Tu margen bruto es del 25 %. ¿Qué ROAS (ventas por cada euro de anuncio) necesitas como mínimo para no perder dinero?', ['4', '1,25', '2', '25'], 0, 'Por cada euro vendido te quedan 0,25 €. Para cubrir 1 € de anuncio necesitas vender 1 ÷ 0,25 = 4 €. Por debajo de un ROAS de 4, cada venta te cuesta dinero.'],
      ['10.000 visitas; un 2 % añade al carrito y el 40 % de esos compra. ¿Cuántas ventas tienes? ¿Y si consigues que compre el 50 % de los que añaden?', ['200 y 250', '80 y 100', '80 y 160', '40 y 50'], 1, '10.000 × 2 % = 200 carritos; 200 × 40 % = 80 ventas. Con el 50 % serían 100. Mejorar un paso del embudo suele costar menos que comprar más visitas.'],
      ['Tienes 1.000 suscriptores y cada mes se da de baja el 8 %. Sin captar a nadie, ¿cuántos quedan a los tres meses?', ['760', '920', '800', 'Unos 779'], 3, '1.000 × 0,92 × 0,92 × 0,92 ≈ 779. El 760 resta 80 cada mes, pero el 8 % se aplica a los que quedan, que cada vez son menos.'],
      ['Pruebas dos versiones de tu web con 1.000 visitas cada una. A vende 30 veces y B, 36. ¿Qué concluyes?', ['B convierte un 20 % mejor: quédate con B', 'Aún nada firme: 6 ventas de diferencia pueden ser azar; sigue midiendo', 'B gana por 0,6 puntos: es definitivo', 'A es mejor porque es la original'], 1, 'Con tan pocas ventas, una diferencia así aparece por casualidad con frecuencia. Deja correr la prueba hasta tener bastantes más ventas en cada versión antes de decidir.'],
      ['Alguien ve tu vídeo en TikTok, días después busca tu marca en Google y compra desde un anuncio de Google. El panel de Google se apunta la venta. ¿Qué concluyes?', ['Apaga TikTok: no vende', 'Google es claramente tu mejor canal', 'TikTok pudo crear el interés que Google recogió: no apagues un canal solo por quién se apunta la venta', 'Ninguno funciona'], 2, 'Cada panel se atribuye las ventas que puede. Buscar tu marca suele ser consecuencia de algo anterior. Prueba a pausar un canal un tiempo y mira si caen las búsquedas y las ventas totales.'],
      ['Tras tres semanas, el porcentaje de clics de tu anuncio cae del 2 % al 0,8 % y cada clic sale más caro. ¿Qué es lo más probable?', ['Tu público ya ha visto el anuncio muchas veces: renueva la creatividad', 'La plataforma te castiga sin motivo', 'Tu producto ha dejado de gustar', 'Necesitas más presupuesto'], 0, 'Es el desgaste típico: las mismas personas ven el mismo anuncio y dejan de reaccionar. Subir presupuesto lo enseña aún más veces. Nuevas piezas o nuevas audiencias suelen recuperarlo.'],
      ['Tu cliente medio compra 3 veces al año, cada compra deja 30 € de margen y se queda 2 años. Si quieres recuperar lo invertido en el primer año, ¿cuánto puedes pagar como máximo por captarlo?', ['180 €', '30 €', '50 €', '90 €'], 3, 'En el primer año deja 3 × 30 = 90 €. En dos años serían 180 €, pero pagar eso te obliga a esperar dos años para recuperarlo, y la media puede fallar. Los 30 € serían solo la primera compra.'],
      ['Ofreces planes de 9 € y 19 € y casi todos eligen el de 9 €. Añades uno de 49 € con más servicio. ¿Qué es lo esperable?', ['Que nadie cambie', 'Que casi todos pasen al de 49 €', 'Que el de 19 € parezca más razonable y lo elija más gente; mídelo', 'Que bajen las ventas totales'], 2, 'Un plan caro hace de referencia y el intermedio parece moderado. Es un efecto frecuente, no una ley: compara las elecciones antes y después.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-marketing-jabones', titulo: '500 € para vender jabones artesanos', materia: 'marketing', nivel: 2,
    contexto: 'Caso imaginario. Haces jabones artesanos y los vendes en tu web. Tienes 1.800 seguidores en Instagram, ventas sueltas y 500 € al mes para probar publicidad. El envío lo paga el cliente. Precios sin IVA.',
    datos: [['Precio por jabón', '12 €'], ['Coste por jabón', '4 €'], ['Pedido medio', '2 jabones (24 €)'], ['Margen por pedido', '16 €'], ['Presupuesto', '500 € al mes']],
    pasos: [
      {
        t: '¿Dónde pones el dinero el primer mes?',
        ops: [
          { l: 'Anuncios en una red, unos 15 € al día, con tres creatividades, midiendo el coste por pedido', p: 2, e: 'Concentras el dinero lo justo para comparar y puedes cortar lo que no funcione a mitad de mes.' },
          { l: 'Los 500 € a una influencer con muchos seguidores', p: 0, e: 'Una sola apuesta sin forma de corregir. Si sale mal, no sabrás si falló el perfil, el mensaje o el producto, y el mes se habrá acabado.' },
          { l: '100 € en cada una de cinco redes distintas', p: 1, e: 'Diversificas, pero con tan poco en cada sitio no sacas conclusiones de ninguno.' },
        ],
      },
      {
        t: 'Tras dos semanas has gastado 210 € y tienes 12 pedidos: 17,50 € por pedido, más que los 16 € que deja cada uno. Pero el vídeo de cómo haces el jabón consiguió 8 de esos pedidos con 90 €.',
        ops: [
          { l: 'Apagar los anuncios: pierdes dinero', p: 1, e: 'De media pierdes 1,50 € por pedido, pero la media esconde algo: una pieza sí funciona. Además, aún no sabes si esos clientes repetirán.' },
          { l: 'Duplicar el presupuesto de todo', p: 0, e: 'Multiplicas también lo que pierde dinero. Las otras piezas te costaron 120 € por 4 pedidos: 30 € cada uno.' },
          { l: 'Dejar solo el vídeo del proceso y hacer variaciones de él', p: 2, e: 'Ese vídeo sale a 90 ÷ 8 = 11,25 € por pedido y deja 4,75 €. Has encontrado qué conecta: el proceso artesano.' },
        ],
      },
      {
        t: 'Al cabo de un mes tienes 40 clientes. ¿Cómo haces que cada uno deje más?',
        ops: [
          { l: 'Un descuento del 30 % para atraer más clientes nuevos', p: 0, e: 'El pedido baja a 16,80 € y deja 8,80 €, menos que los 11,25 € que cuesta conseguirlo. Cada venta nueva sería a pérdidas.' },
          { l: 'Un email a las 4-6 semanas, cuando el jabón se acaba, con un lote de reposición', p: 2, e: 'Esa venta no cuesta anuncios. Si 1 de cada 4 repite, cada cliente pasa a dejar bastante más que su primer pedido.' },
          { l: 'Publicar más a menudo en Instagram', p: 1, e: 'Ayuda a que te recuerden, pero es más lento y difuso que hablarle directamente a quien ya te compró.' },
        ],
      },
      {
        t: 'Una tienda de regalos te ofrece vender tus jabones a 12 € quedándose un 35 % de comisión. ¿Qué haces?',
        ops: [
          { l: 'Rechazar: un 35 % es abusivo', p: 0, e: 'La tienda se queda 4,20 € y te quedan 3,80 € por jabón sin gastar en anuncios. Online, tras pagar 11,25 € por pedido de dos, te quedan unos 2,40 € por jabón.' },
          { l: 'Aceptar con un surtido corto y medir cuánto vende en dos meses', p: 2, e: 'Hechas las cuentas, cada jabón en tienda deja más que uno vendido con anuncios. Probar con poco stock limita el riesgo si no rota.' },
          { l: 'Aceptar, pero pedir que lo vendan a 15 €', p: 1, e: 'Ganarías más por jabón, pero el precio final suele decidirlo la tienda, y si es más caro que en tu web, el cliente lo notará.' },
        ],
      },
    ],
    cierre: 'Una media puede esconder una pieza que funciona y otras que hunden el resultado: mira por partes antes de apagar o duplicar. El primer pedido casi nunca paga la publicidad; la recompra sí. Y compara canales por lo que te queda por unidad, no por cuánto se lleva el intermediario.',
  },
  {
    id: 'c-marketing-gimnasio', titulo: 'Un gimnasio pequeño frente a un low cost', materia: 'marketing', nivel: 3,
    contexto: 'Caso imaginario. Tienes un gimnasio de barrio con clases y sala de máquinas. Va justo pero da beneficio. Acaba de abrir a 500 metros un gimnasio de bajo coste mucho más grande.',
    datos: [['Cuota', '55 € al mes'], ['Socios', '180'], ['Costes fijos', '8.000 € al mes'], ['Bajas', '6 % de los socios al mes'], ['Cuota del low cost', '25 € al mes']],
    pasos: [
      {
        t: 'Ingresas 180 × 55 = 9.900 € y ganas 1.900 € al mes. ¿Cuál es tu primera reacción?',
        ops: [
          { l: 'Bajar la cuota a 35 € para que no se vayan', p: 0, e: '180 × 35 = 6.300 €, por debajo de los 8.000 € de fijos: pierdes dinero aunque no se vaya nadie. Necesitarías 229 socios solo para cubrir costes.' },
          { l: 'Hablar con los socios más antiguos para saber por qué siguen contigo', p: 2, e: 'Antes de mover nada, descubres qué valoran quienes no se van. Eso es lo que tienes que proteger y contar.' },
          { l: 'Lanzar anuncios diciendo que eres mejor', p: 1, e: 'Puede retener a alguien, pero «mejor» no dice en qué. Aún no sabes qué te hace distinto para tu gente.' },
        ],
      },
      {
        t: 'Te dicen que valoran las clases en grupos pequeños y que los monitores saben su nombre. Lo que menos les gusta: las máquinas siempre ocupadas. ¿Cómo te presentas?',
        ops: [
          { l: 'Gimnasio completo para todo tipo de personas', p: 0, e: 'Compites en el terreno del gigante: más máquinas y más horario. Ahí pierdes.' },
          { l: 'El gimnasio más barato con trato personal', p: 0, e: 'No puedes ser el más barato con tus costes, y prometerlo te obliga a una guerra de precios que pierdes.' },
          { l: 'Entrenamiento en grupos de máximo 8 con seguimiento, para quien quiere constancia', p: 2, e: 'Lo que el low cost no puede dar sin cambiar su modelo. Atraes a quien valora la compañía y el seguimiento, no a quien busca precio.' },
        ],
      },
      {
        t: 'Pensando en el precio, ves que unos 40 socios van a clases casi todos los días.',
        ops: [
          { l: 'Crear un plan de 79 € con seguimiento mensual y mantener el de 55 €', p: 2, e: 'Si se pasan esos 40, ingresas 40 × 24 = 960 € más al mes sin perder a quien solo quiere lo básico.' },
          { l: 'Subir a todos a 79 €', p: 0, e: 'Empujas al low cost a quien va poco y no valora las clases. Puedes perder más de lo que ganas.' },
          { l: 'No tocar precios por si acaso', p: 1, e: 'No arriesgas, pero dejas sin ofrecer algo que tus mejores socios probablemente pagarían.' },
        ],
      },
      {
        t: 'Las bajas siguen en el 6 % mensual: con 180 socios pierdes unos 11 al mes. ¿Dónde pones el esfuerzo?',
        ops: [
          { l: 'Más anuncios para captar 11 socios nuevos cada mes', p: 1, e: 'Necesario, pero solo te mantiene igual. Es correr para no moverte.' },
          { l: 'Avisar en persona a quien lleva dos semanas sin venir, antes de que se dé de baja', p: 2, e: 'Quien deja de venir suele darse de baja poco después. Bajar las bajas al 3 % te ahorraría captar unos 5 socios al mes.' },
          { l: 'Quitar la matrícula para atraer gente', p: 0, e: 'Facilita entrar, pero también salir: atraes a quien prueba y se va. No toca el problema, que son las bajas.' },
        ],
      },
    ],
    cierre: 'Frente a un rival grande y barato, bajar precio suele ser lo peor: tus costes no son los suyos. Pregunta a tus mejores clientes, conviértelo en tu posicionamiento y cobra por ello. Y antes de captar más, tapa la fuga: cada baja evitada es un socio que no tienes que volver a pagar.',
  },
];
