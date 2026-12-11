// Minicursos: itinerarios sobre los artículos de la biblioteca, con ejercicio y práctica en cada módulo.
// m(título, ids de artículos, ejercicio, ids de tests o casos para practicar)
const m = (titulo, articulos, ejercicio, practica = '') => ({ titulo, articulos: articulos.split(' '), ejercicio, practica: practica ? practica.split(' ') : [] });

export const CURSOS = [
  { id: 'negocio-desde-cero', titulo: 'Crea un negocio desde cero', nivel: 2, color: '#6d9bff', resumen: 'El recorrido completo de una empresa real: validar, diseñar la oferta, hacer números, darte de alta, vender, operar y protegerte.',
    modulos: [
      m('Encuentra un problema que alguien pague por resolver', 'detectar-oportunidades identificar-problemas validar-ideas estudiar-competencia', 'Habla con cinco personas que tengan el problema. Anota la última vez que les pasó, qué hicieron y cuánto les costó.', 't-fundamentos-validar'),
      m('Diseña la oferta y el modelo de negocio', 'propuesta-de-valor encontrar-clientes segmentacion modelo-de-negocio analisis-mercado', 'Escribe tu oferta en una frase: para quién, qué resuelve, en lugar de qué y a qué precio. Calcula cuántos clientes como ese hay en tu zona o canal.'),
      m('Haz los números antes de gastar', 'costes-fijos-variables precio-costes-reales margen punto-equilibrio unit-economics', 'Con tus costes reales, calcula el precio mínimo y cuántas ventas al mes necesitas para cubrir gastos y pagarte un sueldo.', 't-fundamentos-numeros c-fundamentos-tuppers'),
      m('Monta la empresa: forma jurídica, altas e impuestos', 'autonomo-o-sociedad alta-paso-a-paso cuota-autonomos iva-irpf-trimestres facturar-bien', 'Decide si empiezas como autónomo o sociedad y apunta en un calendario las fechas de los próximos cuatro trimestres.'),
      m('Consigue los primeros clientes', 'mvp-primera-venta primeros-clientes vender-servicios presentar-propuesta generar-confianza', 'Haz una lista de 20 posibles clientes reales y escribe el mensaje que les enviarás. Envíalo a los cinco primeros esta semana.', 't-ventas-primeros'),
      m('Opera y controla el dinero', 'cuenta-cobros-cierre tesoreria-12-meses proveedores-contratos indicadores-dirigir', 'Prepara una hoja de tesorería de 12 meses con el peor caso razonable. ¿Qué mes se queda en rojo?', 'c-economia-pedido-grande'),
      m('Protégete y prepárate para crecer', 'web-legal-datos registrar-marca seguros-riesgos financiacion-inicial', 'Haz la lista de lo que podría cerrarte el negocio y, para cada riesgo, si lo evitas, lo aseguras o lo aceptas.'),
    ], conclusion: 'Un negocio empieza cuando alguien que no te debe nada te paga, y se sostiene cuando los números, los papeles y la caja aguantan el día a día. Valida antes de construir, calcula antes de gastar y ordena el dinero desde el primer euro.' },
  { id: 'papeles-en-regla', titulo: 'Papeles en regla: legal y fiscal', nivel: 3, color: '#5fd4c4', resumen: 'Lo que hay que hacer en España para facturar tranquilo: altas, cuotas, impuestos, facturas, contratos, socios y empleados.',
    modulos: [
      m('Empezar bien', 'autonomo-o-sociedad alta-paso-a-paso cuota-autonomos', '¿Qué beneficio anual esperas? Con esa cifra, compara cuota de autónomos e impuestos frente a una sociedad.'),
      m('Impuestos y facturas', 'iva-irpf-trimestres facturar-bien cuenta-cobros-cierre', 'Simula un trimestre: suma el IVA cobrado y el soportado de tus facturas y calcula lo que pagarías.'),
      m('Contratos, datos y marca', 'proveedores-contratos web-legal-datos registrar-marca seguros-riesgos', 'Revisa tu web o perfil: ¿tienes aviso legal, privacidad y cookies? Anota lo que falta.'),
      m('Socios, dinero y personas', 'financiacion-inicial pacto-socios primera-contratacion', 'Escribe tres cláusulas que querrías en un pacto de socios: salida, dedicación y decisiones.'),
    ], conclusion: 'Los papeles no hacen crecer un negocio, pero un error con ellos puede hundirlo. Calendario fiscal, facturas correctas, contratos por escrito y una gestoría a mano cuando la duda pese.' },
  { id: 'finanzas-negocio', titulo: 'Domina las finanzas de tu negocio', nivel: 3, color: '#2cc4a7', resumen: 'Margen, caja, previsión y sensibilidad: los números que separan un negocio que crece de uno que se queda sin dinero.',
    modulos: [
      m('Lo que de verdad ganas', 'margen rentabilidad roi unit-economics', 'Calcula el margen de contribución de tu producto principal con todos sus costes variables.', 't-economia-cuentas'),
      m('La caja manda', 'flujo-caja gestion-dinero tesoreria-12-meses pronto-pago', '¿Cuántos días pasan desde que pagas a un proveedor hasta que cobras al cliente? Busca cómo acortarlo.', 'c-economia-pedido-grande'),
      m('Prever y decidir', 'prevision-economica sensibilidad apalancamiento-operativo punto-equilibrio', 'Haz tu previsión con tres escenarios y localiza la variable que más mueve el resultado.', 't-economia-decisiones'),
      m('Dirigir con números', 'indicadores-dirigir medir-resultados control-costes', 'Elige cinco cifras para revisar cada lunes y decide qué harás si cada una cae un 20 %.'),
    ], conclusion: 'Ganar dinero y tener dinero no son lo mismo. Quien controla margen, caja y previsión puede equivocarse en casi todo lo demás y seguir en pie.' },
  { id: 'marketing-digital', titulo: 'Marketing digital con cabeza', nivel: 1, color: '#f2719a', resumen: 'Qué decir, a quién y dónde, antes de pensar en herramientas.',
    modulos: [
      m('El mensaje', 'posicionamiento psicologia-consumidor copywriting storytelling', 'Explica lo que vendes en una frase, sin adjetivos y sin la palabra «calidad».'),
      m('Los canales', 'estrategias-captacion marketing-contenidos seo email-marketing influencer-marketing', 'Elige un solo canal para los próximos 30 días. ¿Por qué ese y no otro?', 't-marketing-medir'),
      m('El recorrido hasta la compra', 'embudo-conversion mejorar-conversiones retencion-clientes', 'Dibuja los pasos de tu cliente y marca dónde crees que se pierde más gente.', 'c-marketing-jabones'),
    ], conclusion: 'Un buen canal con un mal mensaje solo enseña tu error a más gente. Primero el mensaje, luego un canal, y después medir.' },
  { id: 'publicidad-online', titulo: 'Domina la publicidad online', nivel: 3, color: '#ff7d66', resumen: 'Cuánto puedes pagar por un cliente, cómo piensa cada plataforma, cómo crear anuncios que convierten y cuándo parar.',
    modulos: [
      m('Antes de poner dinero', 'cac margenes-ecommerce publicidad-redes ltv-por-canal', 'Calcula lo máximo que puedes pagar por un cliente sin perder dinero en su primera compra.'),
      m('Las plataformas', 'meta-ads google-ads tiktok-ads', '¿Tu cliente te busca o hay que interrumpirle? Decide qué plataforma encaja y escribe el porqué.'),
      m('Creatividades que venden', 'angulos-creativos publicidad-emocional copywriting', 'Escribe tres ángulos distintos para el mismo producto: miedo, deseo y prueba social.'),
      m('Medir sin engañarte', 'incrementalidad rendimientos-decrecientes mejorar-conversiones roi', 'Define por escrito con qué cifra y en qué fecha apagarías tu próximo anuncio.', 't-marketing-anuncios c-marketing-gimnasio'),
    ], conclusion: 'La publicidad amplifica lo que ya hay. Si un cliente no deja margen, anunciarte solo acelera la pérdida; si lo deja, el trabajo es probar ideas distintas y saber cuándo el último euro ya no rinde.' },
  { id: 'aprender-vender', titulo: 'Aprende a vender', nivel: 2, color: '#f4a545', resumen: 'Vender sin presionar: prospectar, proponer, negociar, cerrar y conseguir que vuelvan.',
    modulos: [
      m('Llegar a la conversación', 'primeros-clientes generar-confianza gestionar-leads', 'Escribe el mensaje exacto que enviarías hoy a un posible cliente. Máximo cinco líneas.', 't-ventas-primeros'),
      m('Proponer y poner precio', 'vender-servicios presentar-propuesta establecer-precios precios-paquetes', '¿Cuál es tu precio mínimo y qué quitarías de la propuesta antes de bajar de ahí?', 'c-ventas-fotografia'),
      m('Negociar y cerrar', 'negociar objeciones-cierre pipeline-ponderado velocidad-ventas', 'Lista tus oportunidades abiertas con su etapa y probabilidad. ¿Cuánto vale de verdad tu pipeline?', 't-ventas-negociar c-ventas-cadena'),
      m('Que vuelvan y te recomienden', 'fidelizar recomendaciones retencion-clientes', 'Elige un cliente satisfecho. ¿Qué le pedirías y en qué momento?'),
    ], conclusion: 'La venta suele decidirse en las preguntas que haces, no en el discurso. Escucha hasta poder explicar su problema mejor que él, y cobra por el valor, no por las horas.' },
  { id: 'economia-emprendedores', titulo: 'Economía para emprendedores', nivel: 1, color: '#14a38b', resumen: 'Los conceptos que cambian decisiones: mercado, precio, costes y riesgo.',
    modulos: [
      m('El mercado', 'oferta-demanda tipos-de-mercado competencia-y-precios elasticidad monopolios-oligopolios', '¿Qué pasaría con tus ventas si subes el precio un 10 %? Argumenta a favor y en contra.', 'c-economia-cafeteria'),
      m('Tus costes', 'costes-fijos-variables margen punto-equilibrio economia-escala', 'Separa los costes de tu negocio en fijos y variables. ¿Cuántas ventas necesitas para cubrirlos?', 't-economia-cuentas'),
      m('El dinero en el tiempo', 'coste-oportunidad inflacion rentabilidad flujo-caja', '¿Qué estás dejando de hacer por dedicar tus tardes a este proyecto? Ponle un precio.'),
    ], conclusion: 'Precio, coste y tiempo deciden más que la idea. Entenderlos te evita las dos trampas más comunes: vender barato para crecer y confundir ventas con beneficio.' },
  { id: 'lanza-marca-producto', titulo: 'Lanza tu marca de ropa o producto', nivel: 2, color: '#e08cf0', resumen: 'De la idea a una marca con producto propio: elegir, fabricar, posicionar, vender en redes y no ahogarse con el stock.',
    modulos: [
      m('Producto y proveedor', 'encontrar-productos analizar-proveedores print-on-demand private-label', 'Pide precio a tres proveedores y calcula el coste real por unidad puesta en tu casa.', 't-ecommerce-pedido'),
      m('La marca', 'crear-marca identidad-visual posicionamiento diferenciacion-marca registrar-marca', 'Escribe tu marca en una frase y comprueba en la OEPM que el nombre está libre.'),
      m('Vender en redes', 'tiktok-ads influencer-marketing marketing-contenidos dtc', 'Planifica 10 vídeos que enseñen el producto en uso, no en un fondo blanco.'),
      m('Stock y márgenes', 'inventario margenes-ecommerce devoluciones rebajas-adelantadas', 'Calcula cuántas unidades del segundo pedido puedes pagar sin quedarte sin caja.', 'c-ecommerce-temporada'),
    ], conclusion: 'Una marca pequeña gana por comunidad y diferencia, no por precio. El riesgo casi nunca está en el primer pedido: está en el segundo, cuando el éxito te pide más stock del que puedes pagar.' },
  { id: 'domina-ecommerce', titulo: 'Domina el e-commerce', nivel: 3, color: '#a98bff', resumen: 'Producto, márgenes, logística, conversión y repetición. Lo que hay detrás de una tienda que gana dinero.',
    modulos: [
      m('Qué vender y a quién comprarlo', 'tienda-online encontrar-productos analizar-proveedores dropshipping', 'Elige un producto y calcula su margen con todos los costes, también las devoluciones.', 'c-ecommerce-mascotas'),
      m('Operar la tienda', 'margenes-ecommerce logistica inventario devoluciones analisis-abc', 'Clasifica tus productos en A, B y C. ¿Cuáles retirarías?'),
      m('Convertir y repetir', 'cro-ficha-checkout suscripciones-ecommerce productos-digitales monetizacion retencion-clientes', 'Haz una compra de prueba en tu tienda desde el móvil y apunta cada fricción.', 't-ecommerce-rentable'),
    ], conclusion: 'Una tienda online es un negocio de márgenes, operaciones y repetición. La web es la parte más fácil.' },
  { id: 'construye-marca-personal', titulo: 'Construye tu marca personal', nivel: 2, color: '#c77dff', resumen: 'Que te reconozcan por algo concreto y que eso acabe generando ingresos sin depender de una plataforma.',
    modulos: [
      m('Por qué te recordarán', 'marca-personal desarrollar-marca-personal contenido-diferencial pilares-contenido', 'Completa: «Cuando alguien tiene el problema ___, quiero que piense en mí».'),
      m('Reunir a una audiencia', 'construir-audiencia distribucion reutilizar-contenido newsletters', 'Planifica cuatro publicaciones que respondan a cuatro dudas reales de tu público.', 't-creadores-audiencia'),
      m('Vivir de ello', 'patrocinios afiliacion comunidades-pago ingresos-por-mil', '¿Qué venderías si mañana desapareciera la plataforma donde publicas?', 't-creadores-negocio'),
    ], conclusion: 'La audiencia es un medio. Lo que sostiene una marca personal es resolver algo concreto a personas que confían en ti, y tener una forma de llegar a ellas que no dependa de un algoritmo.' },
  { id: 'creador-contenido', titulo: 'Vive de crear contenido', nivel: 2, color: '#ff9a7a', resumen: 'Canal, retención, producción y monetización: el negocio detrás de un creador.',
    modulos: [
      m('Empezar con criterio', 'canal-youtube produccion-audiovisual contenido-diferencial', 'Escribe diez títulos antes de grabar nada. Graba el que más te gustaría pinchar.'),
      m('Que se queden', 'retencion-audiencia pilares-contenido distribucion reutilizar-contenido', 'Mira la curva de retención de tu último vídeo y apunta el segundo exacto en que cae.', 'c-creadores-bricolaje'),
      m('Cobrar', 'monetizar-videos patrocinios afiliacion ingresos-por-mil comunidades-pago', 'Calcula cuánto te deja cada vía de ingresos por cada 1.000 seguidores.', 't-creadores-negocio'),
    ], conclusion: 'Los creadores que duran tratan el canal como un negocio: miden la retención, reutilizan con sistema y no dependen de una sola vía de ingresos.' },
  { id: 'automatizacion-empresarial', titulo: 'Automatización e IA en la empresa', nivel: 3, color: '#43c6f5', resumen: 'APIs, n8n y agentes de IA sin programar, y cómo decidir qué automatizar sin perder el control de la calidad ni del coste.',
    modulos: [
      m('Las piezas', 'como-funcionan-automatizaciones que-es-api conectar-aplicaciones no-code', 'Apunta tres tareas que repites cada semana y cuántos minutos te cuesta cada una.', 't-tecnologia-automatizar'),
      m('Construir flujos', 'n8n flujos-empresariales integraciones agentes-ia', 'Dibuja una de esas tareas como un flujo: qué la dispara, qué pasos tiene y qué puede fallar.', 'c-tecnologia-inmobiliaria'),
      m('IA con control', 'ia-en-empresas ia-control-calidad evaluar-prompts cascada-modelos', 'Prepara diez casos de prueba con la respuesta correcta antes de cambiar nada de tu prompt.'),
      m('Dónde aplicarlo', 'automatizar-atencion automatizar-marketing automatizar-ventas', '¿Qué parte no automatizarías nunca y por qué?'),
    ], conclusion: 'Automatizar un proceso malo lo hace malo más rápido. Primero hazlo bien a mano, mide su coste real, y luego repártelo con las máquinas con controles de calidad.' },
  { id: 'desarrollar-saas', titulo: 'Desarrolla un SaaS', nivel: 3, color: '#4b82ff', resumen: 'De la idea pequeña a los ingresos recurrentes, con los números que deciden si aguanta.',
    modulos: [
      m('Elegir el tamaño', 'crear-saas micro-saas segmentacion validar-ideas analisis-mercado', 'Describe el grupo de clientes más pequeño que bastaría para que tu SaaS te compense.'),
      m('El dinero recurrente', 'suscripciones-saas modelos-ingresos unit-economics ltv cac', 'Calcula en cuántos meses recuperarías un cliente con tu precio y tu margen.', 't-tecnologia-saas'),
      m('Que se queden y crecer', 'retencion-estrategia escalabilidad ventaja-competitiva precios-paquetes', '¿Qué tendría que pasar en la primera semana para que alguien no cancele?', 'c-estrategia-software'),
    ], conclusion: 'En un negocio de suscripción, lo difícil no es que entren: es que sigan. La retención decide el techo.' },
  { id: 'crecer-escalar', titulo: 'Crece y escala tu negocio', nivel: 3, color: '#8fb1d9', resumen: 'Cuando ya funciona: ventaja competitiva, prioridades, precios, equipo y decisiones que cierran puertas.',
    modulos: [
      m('Dónde está tu ventaja', 'ventaja-competitiva diferenciacion analisis-competencia', '¿Qué tienes que a un competidor le costaría más de un año copiar?', 't-estrategia-decidir'),
      m('Crecer sin romperse', 'escalabilidad diversificacion capacidad-ocupacion ltv-por-canal', 'Imagina diez veces más clientes mañana. Escribe qué se rompería primero.', 'c-estrategia-agencia'),
      m('Elegir apuestas', 'priorizar-apuestas decisiones-estrategicas precios-paquetes okr-semanales', 'Puntúa tus cinco ideas de crecimiento por impacto, confianza y facilidad.', 't-estrategia-unidad'),
      m('Un equipo', 'primera-contratacion sops-delegar liderazgo externalizacion', 'Escribe el SOP de la tarea que más te gustaría delegar.'),
    ], conclusion: 'Crecer es elegir: qué haces, qué dejas y en quién confías. Las decisiones estratégicas se reconocen por las puertas que cierran.' },
  { id: 'negocio-rentable', titulo: 'Gestiona un negocio rentable', nivel: 2, color: '#9ccc5a', resumen: 'Procesos, costes, proveedores y métricas cuando el negocio ya funciona.',
    modulos: [
      m('Orden', 'procesos sops-delegar gestion-recursos gestion-herramientas', 'Escribe paso a paso una tarea que solo sabes hacer tú, para que otra persona pueda hacerla.', 't-gestion-dia-a-dia'),
      m('Números', 'control-costes gestion-proveedores medir-resultados indicadores-dirigir', 'Elige tres cifras que mirarás cada semana. ¿Qué harías si cada una cae un 20 %?', 'c-gestion-obrador'),
      m('Mejorar cada semana', 'mejora-continua okr-semanales capacidad-ocupacion', '¿Qué vas a dejar de hacer este trimestre?', 't-gestion-eficiencia'),
    ], conclusion: 'Gestionar es decidir con qué te quedas y qué dejas de hacer, con cifras delante. El orden libera tiempo para lo que hace crecer.' },
  { id: 'mentalidad-ejecucion', titulo: 'Mentalidad de ejecución', nivel: 2, color: '#e8bd6a', resumen: 'Decidir, concentrarte y aguantar los meses difíciles sin engañarte.',
    modulos: [
      m('Decidir', 'tomar-decisiones pensamiento-estrategico ambicion-negocio', 'Escribe una decisión que llevas semanas aplazando y si se puede deshacer o no.', 't-aplicada-liderar'),
      m('Hacer', 'disciplina-negocio concentracion constancia-negocio', 'Elige un solo proyecto para las próximas cuatro semanas y escribe qué dejas en pausa.', 't-aplicada-constancia'),
      m('Aguantar', 'gestionar-fracaso paciencia-negocio responsabilidad-negocio', '¿Cuántos meses de caja tienes? ¿Qué harás si en tres no hay señales?', 'c-aplicada-primer-ano'),
    ], conclusion: 'La ejecución no depende de la motivación: depende de decidir rápido lo reversible, concentrarte en una cosa y saber cuánto tiempo te puedes permitir esperar.' },
];
