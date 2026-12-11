// Práctica de Creadores: tests y casos (los casos son imaginarios).
export const TESTS = [
  {
    id: 't-creadores-audiencia', titulo: 'Audiencia e ingresos: las cuentas de un creador', materia: 'creadores', nivel: 1,
    preguntas: [
      ['Tus vídeos duran 10 minutos, pero de media se ven 3. Empiezas con 90 segundos de presentación antes de ir al grano. ¿Qué pruebas primero?', ['Quitar la presentación y empezar por lo que promete el título', 'Hacer vídeos más largos', 'Publicar más a menudo', 'Cambiar solo la miniatura'], 0, 'Si el título promete algo y tardas en darlo, mucha gente se va en el primer minuto. La miniatura trae el clic; lo que retiene es cumplir rápido lo prometido.'],
      ['Imagina que cobras 2 € por cada 1.000 visualizaciones con anuncios. Este mes tienes 50.000. ¿Cuánto ingresas?', ['1.000 €', '10 €', '100 €', '2.000 €'], 2, '50.000 ÷ 1.000 = 50 bloques de mil. 50 × 2 € = 100 €. Por eso pocos creadores viven solo de los anuncios: hacen falta muchísimas visualizaciones.'],
      ['Una marca te propone un patrocinio. ¿Qué dato te sirve más para poner precio?', ['Tus seguidores totales', 'Cuántos vídeos has publicado', 'Cuánto tiempo llevas en la plataforma', 'Las visualizaciones medias de tus últimos vídeos y quién te ve'], 3, 'La marca paga por las personas que verán su mención. Muchos seguidores ya no ven tus vídeos; las visualizaciones recientes y el tipo de público dicen lo que vas a entregar.'],
      ['Recomiendas un producto de 80 € con un 5 % de comisión. 1.000 personas hacen clic en tu enlace y compra el 2 %. ¿Cuánto ganas?', ['800 €', '80 €', '40 €', '1.600 €'], 1, '1.000 × 2 % = 20 ventas. Cada una te deja 80 × 5 % = 4 €. 20 × 4 = 80 €. La afiliación suma, pero con comisiones pequeñas necesita mucho volumen.'],
      ['Tienes 3.000 suscriptores en tu newsletter gratuita y el 1 % se pasa a una versión de pago de 5 € al mes. ¿Cuánto ingresas al mes?', ['1.500 €', '15 €', '150 €', '300 €'], 2, '3.000 × 1 % = 30 personas. 30 × 5 € = 150 € al mes. Un buen punto de partida: ingresos que se repiten y que dependen de ti, no de una plataforma.'],
      ['Hay miles de canales de recetas. ¿Qué enfoque tiene más opciones de destacar?', ['Recetas de 15 minutos para quien cocina para una sola persona', 'Recetas de todo tipo', 'Las mismas recetas que los canales grandes', 'Recetas que estén de moda'], 0, 'Un público concreto con un problema concreto te convierte en la referencia para esa gente. «De todo» compite con los grandes en su terreno, y ahí pierdes.'],
      ['Tienes 10 horas a la semana para tu canal. ¿Qué suele dar mejor resultado a medio plazo?', ['Cinco vídeos rápidos de dos horas', 'Un vídeo bien trabajado cada semana, el mismo día, y medir cuál funciona', 'Publicar cuando te apetezca', 'Un vídeo al mes muy producido'], 1, 'Es una opinión basada en cómo suelen funcionar las plataformas: la regularidad crea hábito y cada vídeo trabajado te enseña algo. Muchos vídeos flojos rara vez se ven; uno al mes da pocas ocasiones de aprender.'],
      ['Tienes 50.000 seguidores en una red social y ningún email de tu audiencia. ¿Cuál es el riesgo principal?', ['Ninguno', 'Que te copien', 'Que te canses', 'Que un cambio de la red te deje sin llegar a tu gente: empieza a llevar parte a una lista de correo'], 3, 'La red decide a cuántos de tus seguidores enseña cada publicación y puede cambiar sus reglas. Una lista de correo es un canal que no depende de nadie.'],
      ['Tu comunidad de pago tiene 200 miembros a 10 € al mes y la plataforma se queda un 10 %. ¿Cuánto te queda este mes?', ['2.000 €', '1.600 €', '1.800 €', '180 €'], 2, '200 × 10 = 2.000 €. Menos el 10 %: 1.800 €. Y si cada mes se va una parte de los miembros, tendrás que captar solo para mantenerte.'],
    ],
  },
  {
    id: 't-creadores-negocio', titulo: 'Convertir una audiencia en un negocio', materia: 'creadores', nivel: 3,
    preguntas: [
      ['Cifras inventadas: una marca paga 25 € por cada 1.000 visualizaciones y tus vídeos tienen una media de 40.000. ¿Qué precio pides por mención?', ['100 €', '1.000 €', '40 €', '10.000 €'], 1, '40.000 ÷ 1.000 = 40. 40 × 25 € = 1.000 €. Usa tu media, no tu mejor vídeo: si prometes lo excepcional y das lo normal, no repetirán.'],
      ['El 70 % de lo que ganas viene de un mismo patrocinador. ¿Qué haces?', ['Nada, es estable', 'Pedirle más a ese patrocinador', 'Dejar los patrocinios', 'Buscar otras fuentes poco a poco: si se va, pierdes el 70 % de golpe'], 3, 'Mientras dure, bien. Pero la decisión de seguir no depende de ti. Sumar otros patrocinadores, un producto o suscriptores reduce el golpe si un día no renueva.'],
      ['Tus vídeos tienen 2.000 visualizaciones. Dudas entre una cámara de 2.000 € o trabajar mejor el guion, el título y la miniatura. ¿Qué suele mover más las cifras?', ['Guion, título y miniatura: deciden si alguien hace clic y si se queda', 'La cámara: la imagen lo es todo', 'Un micrófono de 1.000 €', 'Ninguno de los dos'], 0, 'Con una imagen y un sonido correctos, lo que más pesa es por qué alguien elige tu vídeo y si cumple. La cámara mejora algo que el espectador rara vez echa en falta.'],
      ['El vídeo A dura 10 minutos y se ve de media el 40 %. El B dura 4 minutos y se ve el 70 %. ¿Cuál da más minutos vistos por visualización?', ['B, porque retiene más', 'Los dos igual', 'A: 4 minutos frente a 2,8', 'No se puede saber'], 2, 'A: 10 × 40 % = 4 minutos. B: 4 × 70 % = 2,8 minutos. Un porcentaje alto en un vídeo corto puede dar menos tiempo total. Mira las dos cifras juntas.'],
      ['Cifras inventadas: tu newsletter tiene 10.000 suscriptores y los patrocinadores pagan 30 € por cada 1.000 por envío. Envías 4 al mes con un patrocinador cada uno. ¿Cuánto ingresas al mes?', ['300 €', '12.000 €', '120 €', '1.200 €'], 3, '10.000 ÷ 1.000 = 10. 10 × 30 € = 300 € por envío. 4 envíos: 1.200 € al mes. Si la gente deja de abrirla, el precio por envío bajará.'],
      ['Tu web tiene 20.000 visitas al mes. Un 4 % se suscribe a tu lista y el 3 % de esos compra tu curso de 99 €. ¿Cuánto vendes al mes?', ['Unos 2.376 €', '79.200 €', '792 €', '23.760 €'], 0, '20.000 × 4 % = 800 suscriptores. 800 × 3 % = 24 compras. 24 × 99 € = 2.376 €. Cada paso multiplica: mejorar un poco cualquiera de los dos porcentajes mueve el total.'],
      ['Una marca te ofrece 500 € a cambio de no trabajar con ninguna otra de su sector durante 12 meses. ¿Qué haces?', ['Aceptar: es dinero seguro', 'Rechazarla sin más', 'Negociar: cobrar más por la exclusividad, o acortarla o limitarla a menos productos', 'Aceptar y saltarte la exclusividad'], 2, 'La exclusividad tiene un coste: todas las colaboraciones de ese sector que no podrás aceptar en un año. Si la pagan como una mención normal, sale cara para ti.'],
      ['Una marca te paga por hablar de su producto y te pide que no se note que es publicidad. ¿Qué haces?', ['Hacerlo como pide', 'Indicar claramente que es una colaboración pagada', 'Rechazar todas las colaboraciones', 'Decirlo solo si alguien pregunta'], 1, 'Ocultar la publicidad va contra las normas de las plataformas y de muchos países, y si se descubre pierdes lo que te hace valioso: que te crean. Avisar no suele restar ventas.'],
      ['Tu comunidad tiene 300 miembros. Cada mes se va el 10 % y entran 25 nuevos. Si nada cambia, ¿hacia dónde va?', ['Baja hacia unos 250, donde las bajas igualan a las 25 altas', 'Crece sin parar', 'Se queda en 300', 'Baja hasta cero'], 0, 'Con 300 se van 30 y entran 25: baja. Se estabiliza cuando el 10 % que se va son 25 personas, o sea en 250. Para crecer necesitas más altas o menos bajas.'],
    ],
  },
];

export const CASOS = [
  {
    id: 'c-creadores-bricolaje', titulo: 'Un canal de bricolaje que quiere vivir de esto', materia: 'creadores', nivel: 2,
    contexto: 'Caso imaginario. Tienes un canal de vídeos de bricolaje y reparaciones en casa. Publicas cuatro vídeos al mes y los anuncios pagan poco. Las cifras de ingresos por anuncios son inventadas.',
    datos: [['Suscriptores', '30.000'], ['Visualizaciones medias por vídeo', '12.000'], ['Ingresos por anuncios', '3 € por cada 1.000'], ['Horas por vídeo', '10']],
    pasos: [
      {
        t: 'Los anuncios te dan 36 € por vídeo: 144 € al mes por 40 horas, unos 3,60 € por hora. Una marca de taladros te ofrece 300 € por mencionarla. Has usado sus taladros y no te convencen.',
        ops: [
          { l: 'Aceptar y hablar bien del taladro: son 300 €', p: 0, e: 'Tu audiencia sigue tus consejos para gastar dinero. Si recomiendas algo que no usarías, el día que lo noten perderás lo que te hace valioso.' },
          { l: 'Proponer probar su modelo nuevo y hablar de él con libertad; si no te convence, rechazarlo', p: 2, e: 'Proteges tu credibilidad y no cierras la puerta. Las marcas serias aceptan opiniones sinceras; las que no, no te convienen.' },
          { l: 'Aceptar diciendo que es publicidad, pero sin probarlo', p: 1, e: 'Es honesto sobre el pago, pero recomiendas algo que no has comprobado. Mejor que ocultarlo, peor que probarlo.' },
        ],
      },
      {
        t: 'Quieres ingresos que no dependan de los anuncios. ¿Por dónde empiezas?',
        ops: [
          { l: 'Camisetas con el logo del canal', p: 0, e: 'Pocas audiencias de bricolaje se identifican con un canal hasta el punto de llevar su ropa. Arriesgas dinero en stock sin señales de que lo quieran.' },
          { l: 'Preguntar a tu audiencia qué le cuesta más y ofrecer en preventa un curso que lo resuelva', p: 2, e: 'Sabes qué quieren antes de crearlo y la preventa confirma con dinero. Si nadie compra, solo has perdido unas horas.' },
          { l: 'Grabar un curso de 20 horas y lanzarlo cuando esté terminado', p: 1, e: 'Puede funcionar, pero inviertes semanas sin saber si es lo que quieren ni a qué precio lo comprarán.' },
        ],
      },
      {
        t: 'Abres la preventa de un curso de reparaciones de fontanería a 49 €. Visitan la página 2.000 personas y compran 60 (2.940 €).',
        ops: [
          { l: 'Hacer un curso enorme de 30 horas para que valga más', p: 1, e: 'Más horas no es más valor: retrasas la entrega y cuesta más terminarlo. Lo que compraron era resolver unos problemas concretos.' },
          { l: 'Crear el curso para estos 60, entregarlo en la fecha prometida y pedirles opiniones antes de abrirlo a más gente', p: 2, e: 'Un 3 % de compra es una buena señal. Cumplir y mejorar con quienes ya pagaron te da testimonios y un curso mejor para la siguiente vez.' },
          { l: 'Venderlo ya a todo el canal al doble de precio, sin terminarlo', p: 0, e: 'Cobras por algo que no existe a un precio que no has comprobado. Si fallas la entrega, el daño a tu canal será mucho mayor que lo ganado.' },
        ],
      },
      {
        t: 'Un vídeo de humor sobre un desastre de bricolaje se hace viral y te trae 15.000 suscriptores que vienen por la risa.',
        ops: [
          { l: 'Dedicar el canal al humor: es lo que funciona ahora', p: 0, e: 'Dejas a la audiencia que te compra cursos por una que viene por un vídeo. Y es difícil repetir un viral.' },
          { l: 'Seguir con el bricolaje y llevar ese tono más ligero a tus vídeos', p: 2, e: 'Conservas a quien te compra y aprovechas lo que gustó. Algunos de los nuevos se quedarán; otros no, y no pasa nada.' },
          { l: 'Alternar una semana de humor y otra de bricolaje', p: 1, e: 'Intentas contentar a los dos públicos, pero ninguno sabe qué esperar del canal.' },
        ],
      },
    ],
    cierre: 'Una audiencia vale por la confianza que te tiene: no la cambies por una mención. Pregunta antes de crear y usa la preventa para confirmar con dinero. Y un viral es una visita, no un cambio de rumbo: lo que te paga es el público que vuelve.',
  },
];
