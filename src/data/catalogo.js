// Listas de la app: ampliar un negocio, una métrica o un canal es añadir una línea aquí.

// Colores de gráficos, comprobados para daltonismo sobre fondo oscuro. Orden fijo.
export const SERIES = ['#3d7bff', '#d98a1f', '#14a38b', '#8f6bf2', '#e0567a', '#5c9e31'];
export const TINTES = ['#4b82ff', '#27c3d9', '#2cc4a7', '#9ccc5a', '#f4a545', '#ff7d66', '#f2719a', '#a98bff', '#9fb2d6'];

// orbita: distancia al centro en el mapa de Inicio (1 = más cerca)
export const ESTADOS = {
  activo: { nombre: 'Activo', color: '#35d0a5', orbita: 1 },
  lanzamiento: { nombre: 'En lanzamiento', color: '#58c7ff', orbita: 2 },
  desarrollo: { nombre: 'En desarrollo', color: '#6d9bff', orbita: 2 },
  investigacion: { nombre: 'Investigación', color: '#a98bff', orbita: 3 },
  idea: { nombre: 'Idea', color: '#f4c15d', orbita: 3 },
  pausado: { nombre: 'Pausado', color: '#8a97b5', orbita: 3 },
  finalizado: { nombre: 'Finalizado', color: '#62708f', orbita: 0 },
};
export const ORDEN_ESTADOS = ['idea', 'investigacion', 'desarrollo', 'lanzamiento', 'activo', 'pausado', 'finalizado'];

const APP = ['descargas', 'usuariosActivos', 'usuariosNuevos', 'suscriptoresPago', 'retencion', 'conversiones', 'cancelaciones'];
const TIENDA = ['visitas', 'pedidos', 'productosVendidos', 'ventasEur', 'devoluciones', 'convTienda', 'valorMedio'];
const SERVICIO = ['contactos', 'leads', 'clientes', 'serviciosVendidos', 'ingresosServicio', 'convComercial'];
const CANAL = ['visualizaciones', 'suscriptores', 'retencionAudiencia', 'interacciones', 'ingresosContenido'];
const LOCAL = ['visitasLocal', 'ventasN', 'ventasEur', 'clientesNuevos', 'ticketLocal'];
export const CATEGORIAS = {
  app: { nombre: 'Aplicación móvil', icono: 'movil', metricas: APP },
  saas: { nombre: 'SaaS', icono: 'nube', metricas: ['usuariosNuevos', 'usuariosActivos', 'suscriptoresPago', 'cancelaciones', 'mrr', 'conversiones', 'retencion'] },
  automatizacion: { nombre: 'Automatizaciones', icono: 'nodos', metricas: SERVICIO },
  ia: { nombre: 'Servicios de IA', icono: 'chispa', metricas: SERVICIO },
  ecommerce: { nombre: 'E-commerce', icono: 'bolsa', metricas: TIENDA },
  ropa: { nombre: 'Marca de ropa', icono: 'camiseta', metricas: TIENDA },
  marca: { nombre: 'Marca personal', icono: 'persona', metricas: ['visualizaciones', 'suscriptores', 'interacciones', 'leads', 'clientes'] },
  youtube: { nombre: 'Canal de YouTube', icono: 'play', metricas: CANAL },
  redes: { nombre: 'Redes sociales', icono: 'ondas', metricas: CANAL },
  agencia: { nombre: 'Agencia', icono: 'equipo', metricas: SERVICIO },
  servicios: { nombre: 'Servicios profesionales', icono: 'maletin', metricas: SERVICIO },
  fisico: { nombre: 'Negocio físico', icono: 'tienda', metricas: LOCAL },
  digital: { nombre: 'Producto digital', icono: 'archivo', metricas: TIENDA.filter((m) => m !== 'productosVendidos') },
  otro: { nombre: 'Otro proyecto', icono: 'orbita', metricas: ['visitas', 'leads', 'clientes'] },
};

// modo: 'suma' se acumula en el periodo; 'ultimo' es una foto del momento; 'media' se promedia.
// formula: se calcula sola con otras dos (numerador / denominador × factor).
export const METRICAS = {
  descargas: { nombre: 'Descargas', u: 'n', modo: 'suma' },
  usuariosActivos: { nombre: 'Usuarios activos', u: 'n', modo: 'ultimo' },
  usuariosNuevos: { nombre: 'Usuarios nuevos', u: 'n', modo: 'suma' },
  suscriptoresPago: { nombre: 'Suscriptores de pago', u: 'n', modo: 'ultimo' },
  retencion: { nombre: 'Retención', u: '%', modo: 'media' },
  conversiones: { nombre: 'Conversiones', u: 'n', modo: 'suma' },
  cancelaciones: { nombre: 'Cancelaciones', u: 'n', modo: 'suma', menosMejor: true },
  mrr: { nombre: 'Ingresos recurrentes', u: '€', modo: 'ultimo' },
  visitas: { nombre: 'Visitas', u: 'n', modo: 'suma' },
  pedidos: { nombre: 'Pedidos', u: 'n', modo: 'suma' },
  productosVendidos: { nombre: 'Productos vendidos', u: 'n', modo: 'suma' },
  ventasEur: { nombre: 'Importe vendido', u: '€', modo: 'suma' },
  devoluciones: { nombre: 'Devoluciones', u: 'n', modo: 'suma', menosMejor: true },
  convTienda: { nombre: 'Conversión', u: '%', formula: ['pedidos', 'visitas', 100] },
  valorMedio: { nombre: 'Valor medio del pedido', u: '€', formula: ['ventasEur', 'pedidos', 1] },
  contactos: { nombre: 'Contactos recibidos', u: 'n', modo: 'suma' },
  leads: { nombre: 'Leads', u: 'n', modo: 'suma', ayuda: 'Personas interesadas que te han dejado sus datos' },
  clientes: { nombre: 'Clientes nuevos', u: 'n', modo: 'suma' },
  serviciosVendidos: { nombre: 'Servicios vendidos', u: 'n', modo: 'suma' },
  ingresosServicio: { nombre: 'Ingresos por servicios', u: '€', modo: 'suma' },
  convComercial: { nombre: 'Conversión comercial', u: '%', formula: ['clientes', 'leads', 100] },
  visualizaciones: { nombre: 'Visualizaciones', u: 'n', modo: 'suma' },
  suscriptores: { nombre: 'Suscriptores o seguidores', u: 'n', modo: 'ultimo' },
  retencionAudiencia: { nombre: 'Retención de audiencia', u: '%', modo: 'media' },
  interacciones: { nombre: 'Interacciones', u: 'n', modo: 'suma' },
  ingresosContenido: { nombre: 'Ingresos por contenido', u: '€', modo: 'suma' },
  visitasLocal: { nombre: 'Personas que entran', u: 'n', modo: 'suma' },
  ventasN: { nombre: 'Ventas', u: 'n', modo: 'suma' },
  clientesNuevos: { nombre: 'Clientes nuevos', u: 'n', modo: 'suma' },
  ticketLocal: { nombre: 'Compra media', u: '€', formula: ['ventasEur', 'ventasN', 1] },
};

// ---------- Marketing ----------
export const METRICAS_PUB = {
  gasto: { nombre: 'Gasto', u: '€' },
  impresiones: { nombre: 'Impresiones', u: 'n', ayuda: 'Veces que se ha mostrado' },
  alcance: { nombre: 'Alcance', u: 'n', ayuda: 'Personas distintas que lo han visto' },
  interacciones: { nombre: 'Interacciones', u: 'n' },
  enviados: { nombre: 'Correos enviados', u: 'n' },
  aperturas: { nombre: 'Correos abiertos', u: 'n' },
  contactados: { nombre: 'Personas contactadas', u: 'n' },
  clics: { nombre: 'Clics', u: 'n' },
  visitas: { nombre: 'Visitas', u: 'n' },
  leads: { nombre: 'Leads', u: 'n', ayuda: 'Interesados que dejan sus datos' },
  conversiones: { nombre: 'Conversiones', u: 'n', ayuda: 'Descargas, registros… lo que busque la campaña' },
  clientes: { nombre: 'Clientes', u: 'n' },
  ventas: { nombre: 'Ventas', u: 'n' },
  ingresos: { nombre: 'Ingresos atribuidos', u: '€', ayuda: 'Ventas que vinieron de aquí. No se suman a tus cuentas' },
};
const ORGANICO = ['impresiones', 'alcance', 'interacciones', 'visitas', 'leads', 'conversiones', 'clientes', 'ventas', 'ingresos', 'gasto'];
const PAGO = ['gasto', 'impresiones', 'alcance', 'clics', 'leads', 'conversiones', 'clientes', 'ventas', 'ingresos'];
export const CANALES = {
  tiktok: { nombre: 'TikTok orgánico', grupo: 'Orgánico', metricas: ORGANICO },
  instagram: { nombre: 'Instagram orgánico', grupo: 'Orgánico', metricas: ORGANICO },
  youtube: { nombre: 'YouTube', grupo: 'Orgánico', metricas: ORGANICO },
  seo: { nombre: 'SEO', grupo: 'Orgánico', metricas: ['impresiones', 'clics', 'visitas', 'leads', 'conversiones', 'clientes', 'ventas', 'ingresos', 'gasto'] },
  instagramAds: { nombre: 'Instagram Ads', grupo: 'De pago', metricas: PAGO },
  tiktokAds: { nombre: 'TikTok Ads', grupo: 'De pago', metricas: PAGO },
  googleAds: { nombre: 'Google Ads', grupo: 'De pago', metricas: PAGO.filter((m) => m !== 'alcance') },
  influencers: { nombre: 'Influencers', grupo: 'De pago', metricas: ['gasto', 'alcance', 'interacciones', 'clics', 'conversiones', 'clientes', 'ventas', 'ingresos'] },
  email: { nombre: 'Email marketing', grupo: 'Directo', metricas: ['enviados', 'aperturas', 'clics', 'leads', 'clientes', 'ventas', 'ingresos', 'gasto'] },
  afiliacion: { nombre: 'Afiliación', grupo: 'Directo', metricas: ['clics', 'leads', 'clientes', 'ventas', 'ingresos', 'gasto'] },
  directa: { nombre: 'Publicidad directa', grupo: 'Directo', metricas: ['contactados', 'leads', 'clientes', 'ventas', 'ingresos', 'gasto'] },
  colaboraciones: { nombre: 'Colaboraciones', grupo: 'Directo', metricas: ['alcance', 'interacciones', 'visitas', 'leads', 'clientes', 'ventas', 'ingresos', 'gasto'] },
  otro: { nombre: 'Otro canal', grupo: 'Directo', metricas: Object.keys(METRICAS_PUB).filter((m) => !['enviados', 'aperturas', 'contactados'].includes(m)) },
};

// ---------- Mejoras, ideas, dinero ----------
export const TIPOS_MEJORA = { problema: 'Problema', debilidad: 'Debilidad', error: 'Error', mejora: 'Mejora', experimento: 'Experimento' };
export const ESTADOS_MEJORA = {
  pendiente: { nombre: 'Pendiente', color: '#f4a545' }, investigando: { nombre: 'Investigando', color: '#6d9bff' },
  solucionado: { nombre: 'Solucionado', color: '#35d0a5' }, descartado: { nombre: 'Descartado', color: '#8a97b5' },
};
export const PRIORIDADES = { alta: { nombre: 'Alta', color: '#ff7d66', n: 3 }, media: { nombre: 'Media', color: '#f4a545', n: 2 }, baja: { nombre: 'Baja', color: '#8a97b5', n: 1 } };
export const CLASES_IDEA = { funcion: 'Nueva función', campana: 'Nueva campaña', posicion: 'Posicionamiento', publico: 'Nuevo público', ingresos: 'Fuente de ingresos', producto: 'Nuevo producto', crecimiento: 'Crecimiento', otra: 'Otra' };
export const SECTORES = { comercio: 'Comercio', tecnologia: 'Tecnología', contenido: 'Contenido', marcas: 'Marcas', fisicos: 'Negocio físico', servicios: 'Servicios', otro: 'Otro' };
export const ESTADOS_IDEA = { nueva: 'Nueva', interesante: 'Interesante', investigada: 'En investigación', negocio: 'Convertida', descartada: 'Descartada' };
export const CAT_INGRESO = { ventas: 'Ventas', suscripciones: 'Suscripciones', servicios: 'Servicios', publicidad: 'Publicidad y patrocinios', otros: 'Otros ingresos' };
export const CAT_GASTO = { publicidad: 'Publicidad', herramientas: 'Herramientas', suscripciones: 'Suscripciones', produccion: 'Producción', variables: 'Costes variables', otros: 'Otros gastos' };

export const PASOS_INVESTIGACION = [
  { k: 'problema', l: 'Problema que resuelve', ph: '¿Qué le duele a alguien hoy y cómo lo soluciona ahora?' },
  { k: 'publico', l: 'Público objetivo', ph: '¿Quién lo tiene más a menudo y puede pagarlo?' },
  { k: 'competencia', l: 'Competencia', ph: '¿Quién lo resuelve ya? ¿Qué se quejan sus clientes?' },
  { k: 'monetizacion', l: 'Modelos de monetización', ph: '¿Pago único, suscripción, comisión…? ¿A qué precio?' },
  { k: 'herramientas', l: 'Herramientas necesarias', ph: 'Programas, proveedores, conocimientos…' },
  { k: 'inversion', l: 'Inversión estimada', ph: '¿Cuánto para una primera prueba? ¿Y para empezar en serio?' },
  { k: 'costes', l: 'Costes', ph: 'Cuáles son fijos y cuáles crecen con cada venta' },
  { k: 'captacion', l: 'Publicidad y captación', ph: '¿Dónde están esas personas? ¿Cómo llegas a las 10 primeras?' },
  { k: 'dificultades', l: 'Posibles dificultades', ph: '¿Qué tendría que pasar para que no funcione?' },
  { k: 'conclusiones', l: 'Conclusiones', ph: '¿Sigues, lo pruebas en pequeño o lo dejas? ¿Por qué?' },
];
export const TIPOS_RECURSO = { enlace: 'Enlace', video: 'Vídeo', libro: 'Libro', curso: 'Curso', documento: 'Documento', nota: 'Nota' };
export const ESTADOS_LECTURA = { pendiente: 'Pendiente', leido: 'Leído', aprendido: 'Aprendido', aplicado: 'Aplicado' };
export const PREGUNTAS_DIARIO = [
  '¿Qué estoy evitando?', '¿Qué debería mejorar?', '¿Estoy avanzando realmente?', '¿Qué estoy haciendo por comodidad?', '¿Qué quiero construir?', '¿Qué debería cambiar?',
  '¿Qué decisión llevo semanas aplazando?', '¿Qué dejaría de hacer si nadie me viera?', '¿Qué aprendí del último error?',
];
export const CAMPOS = { nombre: 'Nombre', estado: 'Estado', objetivos: 'Objetivos', modelo: 'Modelo de negocio', publico: 'Público', propuesta: 'Propuesta de valor', descripcion: 'Descripción', archivado: 'Archivado', prioridad: 'Prioridad', resultado: 'Resultado', solucion: 'Solución', conclusiones: 'Conclusiones', titulo: 'Título', observaciones: 'Observaciones', resultados: 'Resultados', activa: 'En marcha', presupuesto: 'Presupuesto' };
