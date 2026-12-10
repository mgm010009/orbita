// Índice editorial: qué artículos debe tener cada materia y en qué orden.
export const PLAN = {
  fundamentos: 'detectar-oportunidades identificar-problemas validar-ideas propuesta-de-valor modelo-de-negocio encontrar-clientes estudiar-competencia negocio-sostenible',
  economia: 'oferta-demanda tipos-de-mercado competencia-y-precios monopolios-oligopolios elasticidad costes-fijos-variables margen punto-equilibrio coste-oportunidad economia-escala inflacion rentabilidad flujo-caja gestion-dinero prevision-economica',
  marketing: 'crear-marca identidad-visual posicionamiento diferenciacion-marca branding marca-personal psicologia-consumidor storytelling copywriting publicidad-emocional marketing-contenidos publicidad-redes meta-ads google-ads tiktok-ads seo email-marketing influencer-marketing estrategias-captacion embudo-conversion retencion-clientes',
  ventas: 'primeros-clientes vender-servicios presentar-propuesta negociar establecer-precios generar-confianza recomendaciones mejorar-conversiones gestionar-leads fidelizar',
  tecnologia: 'como-funcionan-automatizaciones que-es-api conectar-aplicaciones n8n flujos-empresariales agentes-ia automatizar-atencion automatizar-marketing automatizar-ventas ia-en-empresas crear-saas suscripciones-saas micro-saas no-code integraciones',
  ecommerce: 'tienda-online encontrar-productos analizar-proveedores dropshipping print-on-demand private-label dtc logistica inventario margenes-ecommerce devoluciones suscripciones-ecommerce productos-digitales monetizacion',
  creadores: 'canal-youtube desarrollar-marca-personal construir-audiencia contenido-diferencial monetizar-videos patrocinios afiliacion newsletters comunidades-pago distribucion produccion-audiovisual retencion-audiencia',
  estrategia: 'ventaja-competitiva diferenciacion analisis-mercado analisis-competencia segmentacion escalabilidad modelos-ingresos diversificacion retencion-estrategia unit-economics cac ltv roi decisiones-estrategicas',
  gestion: 'gestion-recursos procesos control-costes gestion-proveedores externalizacion gestion-herramientas medir-resultados mejora-continua',
  aplicada: 'disciplina-negocio constancia-negocio tomar-decisiones ambicion-negocio responsabilidad-negocio gestionar-fracaso paciencia-negocio pensamiento-estrategico concentracion liderazgo',
  mentalidad: 'mentalidad-ganadora ambicion disciplina excelencia superacion responsabilidad-personal independencia largo-plazo constancia resiliencia diferenciarse valentia tolerancia-fracaso capacidad-ejecucion',
  productividad: 'por-que-procrastinamos resistencia-inicial empezar-tareas-dificiles mejorar-concentracion evitar-distracciones autodisciplina gestionar-energia mantener-constancia evitar-dispersion ambicion-sin-saturarse mentalidad-ejecucion actividad-o-progreso',
  filosofia: 'mediocridad busqueda-excelencia valor-tiempo futuro-propio importancia-diferenciarse precio-comodidad paciencia independencia-economica disciplina-sin-motivacion querer-o-trabajar',
  historias: 'historia-airbnb historia-inditex historia-dyson historia-spanx historia-lego historia-netflix historia-quibi historia-mercadona',
};
export const PLAN_MODELOS = {
  comercio: 'tienda-online-nicho marca-propia dropshipping-modelo print-on-demand-modelo productos-especializados caja-suscripcion venta-directa-dtc productos-digitales-modelo',
  tecnologia: 'agencia-automatizacion automatizaciones-n8n integraciones-herramientas agentes-ia-modelo servicios-ia saas-vertical app-movil micro-saas-modelo herramientas-empresariales',
  contenido: 'canal-youtube-modelo canal-sin-rostro productora-audiovisual marca-personal-modelo newsletter-modelo comunidad-pago medio-especializado monetizacion-redes',
  marcas: 'marca-ropa cosmetica accesorios producto-nicho marca-especializada fabricacion-bajo-demanda',
  fisicos: 'servicios-locales comercio-especializado hosteleria franquicia negocio-proximidad servicios-empresas',
  servicios: 'agencia-especializada consultoria formacion servicios-tecnologicos servicios-marketing gestion-redes produccion-contenido',
};
export const ids = (plan) => Object.entries(plan).flatMap(([k, v]) => v.split(' ').map((id) => [k, id]));
