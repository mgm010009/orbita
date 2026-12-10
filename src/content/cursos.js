// Minicursos: itinerarios sobre los artículos de la biblioteca.
const m = (titulo, articulos, ejercicio) => ({ titulo, articulos: articulos.split(' '), ejercicio });

export const CURSOS = [
  { id: 'negocio-desde-cero', titulo: 'Crea un negocio desde cero', nivel: 1, color: '#6d9bff', resumen: 'De una molestia que has visto a una primera venta, gastando lo mínimo para saber si funciona.',
    modulos: [
      m('Encuentra algo que merezca la pena', 'detectar-oportunidades identificar-problemas estudiar-competencia', 'Describe un problema concreto que hayas visto esta semana: quién lo tiene, cuándo y cómo lo resuelve hoy.'),
      m('Pruébalo antes de construirlo', 'validar-ideas propuesta-de-valor modelo-de-negocio', 'Escribe la prueba más barata que se te ocurra para tu idea y el resultado que te haría abandonarla.'),
      m('Consigue que alguien pague', 'establecer-precios primeros-clientes encontrar-clientes negocio-sostenible', 'Haz una lista de diez personas reales a las que se lo ofrecerías mañana.'),
    ], conclusion: 'Un negocio empieza cuando alguien que no te debe nada te paga. Todo lo anterior es preparar esa prueba lo antes posible.' },
  { id: 'marketing-digital', titulo: 'Marketing digital con cabeza', nivel: 1, color: '#f2719a', resumen: 'Qué decir, a quién y dónde, antes de pensar en herramientas.',
    modulos: [
      m('El mensaje', 'posicionamiento psicologia-consumidor copywriting storytelling', 'Explica lo que vendes en una frase, sin adjetivos y sin la palabra «calidad».'),
      m('Los canales', 'estrategias-captacion marketing-contenidos seo email-marketing influencer-marketing', 'Elige un solo canal para los próximos 30 días. ¿Por qué ese y no otro?'),
      m('El recorrido hasta la compra', 'embudo-conversion mejorar-conversiones retencion-clientes', 'Dibuja los pasos de tu cliente y marca dónde crees que se pierde más gente.'),
    ], conclusion: 'Un buen canal con un mal mensaje solo enseña tu error a más gente. Primero el mensaje, luego un canal, y después medir.' },
  { id: 'publicidad-online', titulo: 'Domina la publicidad online', nivel: 2, color: '#ff7d66', resumen: 'Cómo piensa cada plataforma, cuánto puedes pagar por un cliente y cuándo parar un anuncio.',
    modulos: [
      m('Antes de poner dinero', 'cac margenes-ecommerce publicidad-emocional publicidad-redes', 'Calcula lo máximo que puedes pagar por un cliente sin perder dinero en su primera compra.'),
      m('Las plataformas', 'meta-ads google-ads tiktok-ads', '¿Tu cliente te busca o hay que interrumpirle? Decide qué plataforma encaja y escribe el porqué.'),
      m('Leer los resultados', 'embudo-conversion roi ltv medir-resultados', 'Define por escrito con qué cifra y en qué fecha apagarías tu próximo anuncio.'),
    ], conclusion: 'La publicidad amplifica lo que ya hay. Si un cliente no deja margen, anunciarte solo acelera la pérdida.' },
  { id: 'economia-emprendedores', titulo: 'Economía para emprendedores', nivel: 1, color: '#2cc4a7', resumen: 'Los conceptos que cambian decisiones: precio, margen, caja y riesgo.',
    modulos: [
      m('El mercado', 'oferta-demanda tipos-de-mercado competencia-y-precios elasticidad', '¿Qué pasaría con tus ventas si subes el precio un 10 %? Argumenta a favor y en contra.'),
      m('Tus costes', 'costes-fijos-variables margen punto-equilibrio economia-escala', 'Separa los costes de tu negocio en fijos y variables. ¿Cuántas ventas necesitas para cubrirlos?'),
      m('Tu dinero en el tiempo', 'flujo-caja gestion-dinero rentabilidad coste-oportunidad prevision-economica inflacion', 'Escribe qué entrará y qué saldrá de la caja en los próximos tres meses, en el peor caso razonable.'),
    ], conclusion: 'Ganar dinero y tener dinero no son lo mismo. Quien controla margen y caja puede equivocarse en casi todo lo demás.' },
  { id: 'aprender-vender', titulo: 'Aprende a vender', nivel: 1, color: '#f4a545', resumen: 'Vender sin presionar: entender, proponer, negociar y seguir en contacto.',
    modulos: [
      m('Llegar a la conversación', 'primeros-clientes generar-confianza gestionar-leads', 'Escribe el mensaje exacto que enviarías hoy a un posible cliente. Máximo cinco líneas.'),
      m('Cerrar bien', 'vender-servicios presentar-propuesta establecer-precios negociar', '¿Cuál es tu precio mínimo y qué quitarías de la propuesta antes de bajar de ahí?'),
      m('Que vuelvan y te recomienden', 'fidelizar recomendaciones', 'Elige un cliente satisfecho. ¿Qué le pedirías y en qué momento?'),
    ], conclusion: 'La venta suele decidirse en las preguntas que haces, no en el discurso. Escucha hasta poder explicar su problema mejor que él.' },
  { id: 'construye-marca-personal', titulo: 'Construye tu marca personal', nivel: 1, color: '#e08cf0', resumen: 'Que te reconozcan por algo concreto y que eso acabe generando ingresos.',
    modulos: [
      m('Por qué te recordarán', 'marca-personal desarrollar-marca-personal contenido-diferencial', 'Completa: «Cuando alguien tiene el problema ___, quiero que piense en mí».'),
      m('Reunir a una audiencia', 'construir-audiencia distribucion retencion-audiencia newsletters', 'Planifica cuatro publicaciones que respondan a cuatro dudas reales de tu público.'),
      m('Vivir de ello', 'monetizar-videos patrocinios afiliacion comunidades-pago', '¿Qué venderías si mañana desapareciera la plataforma donde publicas?'),
    ], conclusion: 'La audiencia es un medio. Lo que sostiene una marca personal es resolver algo concreto a personas que confían en ti.' },
  { id: 'automatizacion-empresarial', titulo: 'Automatización empresarial', nivel: 2, color: '#43c6f5', resumen: 'Entiende APIs, n8n y agentes de IA sin programar, y decide qué merece la pena automatizar.',
    modulos: [
      m('Las piezas', 'como-funcionan-automatizaciones que-es-api conectar-aplicaciones no-code', 'Apunta tres tareas que repites cada semana y cuántos minutos te cuesta cada una.'),
      m('Construir flujos', 'n8n flujos-empresariales integraciones agentes-ia', 'Dibuja una de esas tareas como un flujo: qué la dispara, qué pasos tiene y qué puede fallar.'),
      m('Dónde aplicarlo', 'automatizar-atencion automatizar-marketing automatizar-ventas ia-en-empresas', '¿Qué parte no automatizarías nunca y por qué?'),
    ], conclusion: 'Automatizar un proceso malo lo hace malo más rápido. Primero hazlo bien a mano, luego repártelo con las máquinas.' },
  { id: 'desarrollar-saas', titulo: 'Desarrolla un SaaS', nivel: 3, color: '#4b82ff', resumen: 'De la idea pequeña a los ingresos recurrentes, con los números que deciden si aguanta.',
    modulos: [
      m('Elegir el tamaño', 'crear-saas micro-saas segmentacion validar-ideas', 'Describe el grupo de clientes más pequeño que bastaría para que tu SaaS te compense.'),
      m('El dinero recurrente', 'suscripciones-saas modelos-ingresos unit-economics ltv cac', 'Calcula en cuántos meses recuperarías un cliente con tu precio y tu margen.'),
      m('Que se queden', 'retencion-estrategia escalabilidad ventaja-competitiva', '¿Qué tendría que pasar en la primera semana para que alguien no cancele?'),
    ], conclusion: 'En un negocio de suscripción, lo difícil no es que entren: es que sigan. La retención decide el techo.' },
  { id: 'domina-ecommerce', titulo: 'Domina el e-commerce', nivel: 2, color: '#a98bff', resumen: 'Producto, márgenes, logística y repetición. Lo que hay detrás de una tienda que gana dinero.',
    modulos: [
      m('Qué vender', 'encontrar-productos analizar-proveedores dropshipping print-on-demand private-label', 'Elige un producto y calcula su margen con todos los costes, también las devoluciones.'),
      m('Montar la tienda', 'tienda-online margenes-ecommerce logistica inventario devoluciones', 'Haz una compra de prueba en la tienda de un competidor. Apunta cada duda que te surja.'),
      m('Crecer', 'dtc suscripciones-ecommerce productos-digitales monetizacion retencion-clientes', '¿Qué le venderías a quien ya te compró hace dos meses?'),
    ], conclusion: 'Una tienda online es un negocio de márgenes y repetición. La web es la parte más fácil.' },
  { id: 'negocio-rentable', titulo: 'Gestiona un negocio rentable', nivel: 2, color: '#9ccc5a', resumen: 'Procesos, costes, proveedores y decisiones cuando el negocio ya funciona.',
    modulos: [
      m('Orden', 'procesos gestion-recursos gestion-herramientas externalizacion', 'Escribe paso a paso una tarea que solo sabes hacer tú, para que otra persona pueda hacerla.'),
      m('Números', 'control-costes gestion-proveedores medir-resultados unit-economics', 'Elige tres cifras que mirarás cada semana. ¿Qué harías si cada una cae un 20 %?'),
      m('Dirección', 'mejora-continua decisiones-estrategicas diversificacion tomar-decisiones liderazgo', '¿Qué vas a dejar de hacer este trimestre?'),
    ], conclusion: 'Gestionar es decidir con qué te quedas y qué dejas de hacer, con cifras delante. El orden libera tiempo para lo que hace crecer.' },
];
