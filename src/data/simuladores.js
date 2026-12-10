// Simuladores del Laboratorio. Cada uno declara sus variables y calcula 12 meses.
// s (sentido): 1 = cuanto más alto, mejor; -1 = cuanto más bajo, mejor; 0 = no cambia entre escenarios.
// Añadir un simulador nuevo es añadir una entrada: la pantalla se adapta sola.
const V = (id, nombre, valor, min, max, paso, u, s, g) => ({ id, nombre, valor, min, max, paso, u, s, g });
const MESES = Array.from({ length: 12 }, (_, i) => i);

// filas: [{ ingresos, costes: { nombre: importe } }] → resumen común a todos
function cerrar(filas, inicial, extra) {
  let acum = -inicial;
  const serie = filas.map((f) => {
    const costes = Object.values(f.costes).reduce((a, b) => a + b, 0);
    acum += f.ingresos - costes;
    return { ingresos: f.ingresos, costes, beneficio: f.ingresos - costes, acum };
  });
  const rec = serie.findIndex((x) => x.acum >= 0);
  const ult = filas.at(-1);
  return {
    serie, beneficioMes: serie.at(-1).beneficio, ingresosMes: serie.at(-1).ingresos, total: acum, recupera: rec < 0 ? null : rec + 1,
    margen: ult.ingresos > 0 ? (serie.at(-1).beneficio / ult.ingresos) * 100 : null,
    desglose: Object.entries(ult.costes).filter(([, v]) => v > 0.004), kpis: extra,
  };
}
const ratio = (a, b) => (b > 0 ? a / b : null);

export const SIMULADORES = {
  ecommerce: {
    nombre: 'Tienda online', icono: 'bolsa', color: '#a98bff', lema: 'De cada venta, ¿cuánto te queda?',
    vars: [
      V('visitas', 'Visitas al mes', 4000, 100, 50000, 100, 'n', 1, 'Demanda'),
      V('conv', 'Visitas que compran', 1.8, 0.1, 8, 0.1, '%', 1, 'Demanda'),
      V('precio', 'Precio de venta, sin IVA', 35, 3, 300, 1, '€', 0, 'Producto'),
      V('coste', 'Coste del producto', 11, 0.5, 200, 0.5, '€', -1, 'Producto'),
      V('envio', 'Envío y embalaje', 5, 0, 30, 0.5, '€', 0, 'Producto'),
      V('dev', 'Pedidos devueltos', 8, 0, 50, 1, '%', -1, 'Producto'),
      V('pub', 'Publicidad al mes', 600, 0, 10000, 50, '€', 0, 'Gastos'),
      V('com', 'Comisión de pago', 2, 0, 15, 0.5, '%', 0, 'Gastos'),
      V('fijos', 'Plataforma y fijos al mes', 90, 0, 3000, 10, '€', 0, 'Gastos'),
      V('inicial', 'Inversión inicial', 1500, 0, 30000, 100, '€', 0, 'Gastos'),
    ],
    calc(v) {
      const pedidos = v.visitas * v.conv / 100; const ok = 1 - v.dev / 100;
      const fila = {
        ingresos: pedidos * v.precio * ok,
        costes: { Producto: pedidos * ok * v.coste, 'Envíos y devoluciones': pedidos * v.envio * (1 + v.dev / 100), Publicidad: v.pub, 'Comisión de pago': pedidos * v.precio * v.com / 100, Fijos: v.fijos },
      };
      const porPedido = v.precio * ok - v.coste * ok - v.envio * (1 + v.dev / 100) - v.precio * v.com / 100;
      return cerrar(MESES.map(() => fila), v.inicial, [
        ['Pedidos al mes', pedidos, 'n'], ['Te deja cada pedido', porPedido, '€', 'Antes de publicidad y fijos'],
        ['Pedidos para no perder', porPedido > 0 ? Math.ceil((v.pub + v.fijos) / porPedido) : null, 'n'], ['Publicidad por pedido', ratio(v.pub, pedidos), '€'],
      ]);
    },
    hipotesis: ['Todos los meses se vende lo mismo: no hay temporada alta ni crecimiento.', 'Lo devuelto se puede volver a vender; pagas el envío de ida y el de vuelta.', 'Los precios y los costes van sin IVA.'],
    fuera: ['Impuestos y cuota de autónomos', 'Tus horas de trabajo', 'Stock que no se vende', 'Fotos y diseño, si no están en la inversión inicial'],
  },
  agencia: {
    nombre: 'Agencia de servicios', icono: 'equipo', color: '#f4a545', lema: '¿Hasta dónde llegan tus horas?',
    vars: [
      V('clientes', 'Clientes al empezar', 2, 0, 40, 1, 'n', 0, 'Clientes'),
      V('altas', 'Clientes nuevos al mes', 1, 0, 10, 0.5, 'n', 1, 'Clientes'),
      V('bajas', 'Clientes que se van al mes', 5, 0, 40, 1, '%', -1, 'Clientes'),
      V('precio', 'Precio al mes por cliente', 450, 50, 5000, 10, '€', 0, 'Clientes'),
      V('horas', 'Horas al mes por cliente', 10, 1, 80, 1, 'h', -1, 'Trabajo'),
      V('disp', 'Horas que puedes trabajar al mes', 100, 10, 400, 5, 'h', 0, 'Trabajo'),
      V('ext', 'Coste externo por cliente', 40, 0, 2000, 10, '€', -1, 'Gastos'),
      V('herr', 'Herramientas al mes', 80, 0, 2000, 10, '€', 0, 'Gastos'),
      V('capt', 'Captación al mes', 100, 0, 3000, 10, '€', 0, 'Gastos'),
      V('inicial', 'Inversión inicial', 500, 0, 20000, 100, '€', 0, 'Gastos'),
    ],
    calc(v) {
      const tope = v.disp / v.horas; let c = Math.min(v.clientes, tope);
      const filas = MESES.map((m) => {
        if (m) c = Math.min(tope, c * (1 - v.bajas / 100) + v.altas);
        return { c, ingresos: c * v.precio, costes: { 'Costes externos': c * v.ext, Herramientas: v.herr, Captación: v.capt } };
      });
      const r = cerrar(filas, v.inicial, null);
      const llena = filas.findIndex((f) => f.c >= tope - 0.01);
      r.kpis = [
        ['Clientes en el mes 12', filas[11].c, 'n'], ['Ganas por hora', ratio(r.beneficioMes, filas[11].c * v.horas), '€', 'En el mes 12, antes de impuestos'],
        ['Clientes que te caben', Math.floor(tope), 'n', 'Con tus horas actuales'], ['Llenas tu agenda', llena < 0 ? null : llena + 1, 'mes', llena < 0 ? 'No en el primer año' : 'A partir de ahí: subir precio, delegar o parar'],
      ];
      return r;
    },
    hipotesis: ['Entran los mismos clientes cada mes y todos pagan lo mismo.', 'Al llenar tus horas dejas de aceptar clientes.', 'Los clientes pueden salir con decimales: son una media.'],
    fuera: ['Impuestos y cuota de autónomos', 'Horas de vender y de administración', 'Impagos y retrasos', 'Contratar a alguien'],
  },
  saas: {
    nombre: 'SaaS o app de pago', icono: 'nube', color: '#43c6f5', lema: '¿Entran más de los que se van?',
    vars: [
      V('nuevos', 'Registros nuevos al mes', 300, 10, 20000, 10, 'n', 1, 'Usuarios'),
      V('crece', 'Los registros crecen al mes', 5, 0, 40, 1, '%', 1, 'Usuarios'),
      V('conv', 'Registros que pagan', 4, 0.2, 30, 0.2, '%', 1, 'Usuarios'),
      V('baja', 'Cancelan cada mes', 6, 0.5, 40, 0.5, '%', -1, 'Usuarios'),
      V('precio', 'Suscripción al mes, sin IVA', 12, 1, 300, 1, '€', 0, 'Precio y gastos'),
      V('com', 'Comisión de tienda o pago', 15, 0, 30, 1, '%', 0, 'Precio y gastos'),
      V('cpr', 'Coste por registro captado', 0.6, 0, 30, 0.1, '€', -1, 'Precio y gastos'),
      V('infraU', 'Servidor por cliente de pago', 0.5, 0, 30, 0.1, '€', -1, 'Precio y gastos'),
      V('infra', 'Servidor y herramientas al mes', 60, 0, 5000, 10, '€', 0, 'Precio y gastos'),
      V('inicial', 'Inversión inicial', 1000, 0, 50000, 100, '€', 0, 'Precio y gastos'),
    ],
    calc(v) {
      let subs = 0; let reg = v.nuevos;
      const filas = MESES.map((m) => {
        if (m) reg *= 1 + v.crece / 100;
        subs = subs * (1 - v.baja / 100) + reg * v.conv / 100;
        return { subs, ingresos: subs * v.precio, costes: { Captación: reg * v.cpr, 'Comisión de pago': subs * v.precio * v.com / 100, 'Servidor por cliente': subs * v.infraU, 'Servidor y herramientas': v.infra } };
      });
      const margenU = v.precio * (1 - v.com / 100) - v.infraU; const ltv = margenU / (v.baja / 100); const cac = v.cpr / (v.conv / 100);
      return cerrar(filas, v.inicial, [
        ['Clientes de pago, mes 12', filas[11].subs, 'n'], ['Conseguir un cliente cuesta', cac, '€', 'CAC'],
        ['Un cliente deja en total', ltv, '€', 'LTV: margen mensual × meses que se queda'], ['LTV ÷ CAC', ratio(ltv, cac), 'x', 'Por debajo de 1 pierdes con cada cliente'],
      ]);
    },
    hipotesis: ['Empiezas sin clientes de pago.', 'El porcentaje que cancela es igual todos los meses.', 'Quien paga lo hace el mismo mes en que se registra.'],
    fuera: ['Impuestos y cuota de autónomos', 'Tus horas de programar y dar soporte', 'Devoluciones', 'Publicidad de marca'],
  },
  contenido: {
    nombre: 'Canal de contenido', icono: 'play', color: '#ff7d66', lema: '¿Cuándo se paga solo el canal?',
    vars: [
      V('pubs', 'Publicaciones al mes', 8, 1, 90, 1, 'n', 0, 'Audiencia'),
      V('vistas', 'Vistas por publicación, al empezar', 1500, 50, 200000, 50, 'n', 1, 'Audiencia'),
      V('crece', 'Las vistas crecen al mes', 10, 0, 60, 1, '%', 1, 'Audiencia'),
      V('rpm', 'Publicidad por 1.000 vistas', 2, 0, 25, 0.1, '€', 1, 'Monetización'),
      V('desde', 'La publicidad empieza el mes', 5, 1, 12, 1, 'mes', 0, 'Monetización'),
      V('afil', 'Afiliación por 1.000 vistas', 0.8, 0, 30, 0.1, '€', 1, 'Monetización'),
      V('patro', 'Patrocinios al mes, desde entonces', 0, 0, 5000, 25, '€', 1, 'Monetización'),
      V('costeP', 'Coste por publicación', 10, 0, 1000, 5, '€', -1, 'Gastos'),
      V('fijos', 'Programas al mes', 30, 0, 1000, 5, '€', 0, 'Gastos'),
      V('inicial', 'Equipo inicial', 400, 0, 10000, 50, '€', 0, 'Gastos'),
    ],
    calc(v) {
      const filas = MESES.map((m) => {
        const vistas = v.pubs * v.vistas * (1 + v.crece / 100) ** m; const on = m + 1 >= v.desde;
        return { vistas, ingresos: (vistas / 1000) * (v.afil + (on ? v.rpm : 0)) + (on ? v.patro : 0), costes: { Producción: v.pubs * v.costeP, Programas: v.fijos } };
      });
      const tot = filas.reduce((a, f) => a + f.vistas, 0);
      return cerrar(filas, v.inicial, [
        ['Vistas en el mes 12', filas[11].vistas, 'n'], ['Vistas en el año', tot, 'n'],
        ['Ingresos por 1.000 vistas', ratio(filas[11].ingresos * 1000, filas[11].vistas), '€', 'Sumando todas las vías, mes 12'],
        ['Vistas para cubrir el mes', ratio((v.pubs * v.costeP + v.fijos) * 1000, v.rpm + v.afil), 'n', 'Con publicidad y afiliación'],
      ]);
    },
    hipotesis: ['Las vistas crecen a ritmo constante. En la realidad llegan a saltos y pueden bajar.', 'Cada plataforma tiene requisitos para activar la publicidad: ajusta el mes de inicio.', 'El pago por 1.000 vistas varía mucho según tema, país y formato.'],
    fuera: ['Impuestos y cuota de autónomos', 'Tus horas de grabar y editar', 'Vistas que siguen dando los vídeos antiguos'],
  },
  marca: {
    nombre: 'Marca personal', icono: 'persona', color: '#f2719a', lema: 'De que te vean a que te compren',
    vars: [
      V('alcance', 'Personas alcanzadas al mes', 20000, 500, 1000000, 500, 'n', 1, 'Audiencia'),
      V('crece', 'El alcance crece al mes', 6, 0, 50, 1, '%', 1, 'Audiencia'),
      V('inter', 'Interactúan', 4, 0.2, 20, 0.2, '%', 1, 'Audiencia'),
      V('lead', 'De esas, dejan su contacto', 5, 0.2, 40, 0.2, '%', 1, 'Venta'),
      V('conv', 'Contactos que compran', 5, 0.5, 50, 0.5, '%', 1, 'Venta'),
      V('precio', 'Precio de lo que ofreces', 120, 5, 3000, 5, '€', 0, 'Venta'),
      V('entrega', 'Coste de entregarlo', 10, 0, 1500, 5, '€', -1, 'Gastos'),
      V('prod', 'Crear contenido al mes', 60, 0, 3000, 10, '€', 0, 'Gastos'),
      V('herr', 'Herramientas al mes', 30, 0, 1000, 5, '€', 0, 'Gastos'),
      V('inicial', 'Inversión inicial', 300, 0, 10000, 50, '€', 0, 'Gastos'),
    ],
    calc(v) {
      const filas = MESES.map((m) => {
        const al = v.alcance * (1 + v.crece / 100) ** m; const leads = al * v.inter * v.lead / 1e4; const cl = leads * v.conv / 100;
        return { leads, cl, ingresos: cl * v.precio, costes: { 'Entregar el servicio': cl * v.entrega, Contenido: v.prod, Herramientas: v.herr } };
      });
      return cerrar(filas, v.inicial, [
        ['Contactos en el mes 12', filas[11].leads, 'n'], ['Clientes en el mes 12', filas[11].cl, 'n'],
        ['Personas por cada cliente', ratio(1e6, v.inter * v.lead * v.conv), 'n', 'Alcance necesario para una venta'],
        ['Vale llegar a 1.000 personas', (v.inter * v.lead * v.conv / 1e6) * v.precio * 1000, '€'],
      ]);
    },
    hipotesis: ['Los porcentajes no cambian al crecer. Con públicos más amplios suelen bajar.', 'Cada cliente compra una vez.', 'Se vende una sola oferta con un precio.'],
    fuera: ['Impuestos y cuota de autónomos', 'Tus horas de crear y de atender', 'Publicidad de pago'],
  },
};

export const ESCENARIOS = { c: { nombre: 'Conservador', k: -1, color: '#d98a1f' }, m: { nombre: 'Intermedio', k: 0, color: '#3d7bff' }, o: { nombre: 'Optimista', k: 1, color: '#14a38b' } };
export const porDefecto = (id) => Object.fromEntries(SIMULADORES[id].vars.map((v) => [v.id, v.valor]));

// El escenario mueve a la vez todas las variables inciertas el porcentaje «amplitud».
export function valoresEscenario(id, valores, esc, amplitud) {
  const k = ESCENARIOS[esc].k * amplitud / 100;
  return Object.fromEntries(SIMULADORES[id].vars.map((v) => {
    const x = (valores[v.id] ?? v.valor) * (1 + k * v.s);
    return [v.id, v.u === '%' ? Math.min(100, x) : x];
  }));
}
export const simular = (id, valores, esc = 'm', amplitud = 25) => SIMULADORES[id].calc(valoresEscenario(id, { ...porDefecto(id), ...valores }, esc, amplitud));
