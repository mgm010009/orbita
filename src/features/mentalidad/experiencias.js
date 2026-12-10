// Guiones de las experiencias. Cada línea: [texto, segundos en pantalla sin narración].
// Para añadir narración grabada: audio: ['voz/fuego-01.mp3', ...], un archivo por línea, en public/.
export const EXPERIENCIAS = [
  {
    id: 'antes-del-amanecer', titulo: 'Antes del amanecer', lema: 'Sobre trabajar cuando nadie mira', min: 2, escena: 'amanecer', tono: 'claro', pregunta: '¿Qué haría aunque nadie lo viera nunca?',
    lineas: [
      ['Todavía no ha salido el sol.', 5], ['Nadie espera nada de ti a esta hora.', 5.5], ['No hay aplausos. No hay plazo. No hay quien te corrija.', 7], ['Y por eso este momento dice la verdad.', 6],
      ['Casi todo lo que admiras de otros ocurrió así:', 6], ['a oscuras, sin testigos, con dudas.', 5.5], ['Tú solo ves el resultado.', 5], ['No ves los borradores. Ni los meses en que parecía no servir.', 7],
      ['La mayoría no abandona por falta de talento.', 6], ['Abandona porque tarda.', 5], ['Porque lo que haces hoy no cambia nada hoy.', 6], ['Cambia quién eres cuando llegue la oportunidad.', 6.5],
      ['No te hace falta una vida nueva.', 5], ['Te hace falta una hora honesta.', 5.5], ['Y luego otra, mañana, aunque no te apetezca.', 6.5], ['El sol va a salir igual.', 5], ['La pregunta es qué habrás empezado cuando te alumbre.', 8],
    ],
  },
  {
    id: 'la-forja', titulo: 'La forja', lema: 'Sobre la disciplina cuando no hay ganas', min: 2, escena: 'forja', tono: 'hondo', pregunta: '¿Qué golpe estoy evitando dar?',
    lineas: [
      ['El hierro frío no se deja cambiar.', 5.5], ['Puedes golpearlo con rabia. Solo harás ruido.', 6], ['Primero hay que acercarlo al fuego.', 5.5], ['El fuego es eso que aplazas.', 5.5], ['La llamada. El número que no quieres mirar.', 6], ['El trabajo que puede salir mal.', 5.5],
      ['Cada vez que lo esquivas, te enfrías un poco.', 6], ['Y cada vez cuesta más volver.', 5.5], ['La motivación es una chispa. Alumbra, y se va.', 6.5], ['La disciplina es volver a encender el fuego', 5.5], ['cuando ya no queda chispa.', 5.5],
      ['No hace falta que te guste.', 5], ['No hace falta que hoy salga bien.', 5], ['Hace falta que des el siguiente golpe en el sitio correcto.', 7], ['Y que pares cuando el metal lo pida:', 5.5], ['lo que nunca descansa, se quiebra.', 6], ['Nadie recuerda un golpe concreto.', 5], ['Pero la forma que queda es la suma de todos.', 8],
    ],
  },
  {
    id: 'mar-adentro', titulo: 'Mar adentro', lema: 'Sobre el miedo y la incertidumbre', min: 2, escena: 'mar', tono: 'sereno', pregunta: '¿Qué haría si aceptara que no hay garantías?',
    lineas: [
      ['Desde la orilla, el mar parece quieto.', 5.5], ['Desde la orilla todo se entiende.', 5], ['Se opina mucho desde la orilla.', 5.5], ['Dentro es distinto.', 4.5], ['Dentro no ves el final.', 5], ['Solo ves la próxima ola.', 5.5],
      ['Habrá noches en que pienses que te equivocaste.', 6.5], ['Puede que sea verdad.', 5], ['Emprender no es no tener miedo.', 5.5], ['Es distinguir el miedo que avisa del miedo que encierra.', 7.5],
      ['Uno te dice: revisa el casco, guarda agua, mira el cielo.', 7], ['El otro te dice: no salgas nunca.', 6], ['Escucha al primero.', 4.5], ['No esperes a que el agua se calme.', 5.5], ['Aprende a navegar un barco pequeño, cerca de la costa.', 7], ['Y cada vez, un poco más lejos.', 6], ['La calma no es lo que hay fuera.', 5.5], ['Es saber qué harás cuando llegue la ola.', 8],
    ],
  },
  {
    id: 'ventanas-encendidas', titulo: 'Ventanas encendidas', lema: 'Sobre construir algo tuyo', min: 2, escena: 'ciudad', tono: 'tenso', pregunta: '¿Qué quiero haber construido dentro de cinco años?',
    lineas: [
      ['Mira una ciudad de noche.', 5], ['Cada luz fue, una vez, la idea de alguien.', 6], ['Alguien dudó de esa puerta. De ese cartel. De ese nombre.', 7], ['Alguien hizo cuentas en una mesa de cocina', 5.5], ['y no le salían.', 4.5],
      ['El mundo lo hicieron personas que no estaban seguras.', 7], ['No eran más listas que tú en todo.', 5.5], ['Algunas tuvieron suerte. Otras, dinero. Conviene no olvidarlo.', 7.5], ['Pero todas pusieron algo delante de otros', 5.5], ['sabiendo que podían decir que no.', 6],
      ['Consumir es cómodo.', 4.5], ['Opinar es gratis.', 4.5], ['Construir te deja al descubierto.', 6], ['Por eso hay tan poca gente haciéndolo.', 6], ['No tienes que encender la ciudad.', 5.5], ['Tienes que encender una ventana.', 5.5], ['Y que a alguien, ahí abajo, le sirva la luz.', 8],
    ],
  },
  {
    id: 'el-camino-largo', titulo: 'El camino largo', lema: 'Sobre el tiempo y la paciencia', min: 2, escena: 'camino', tono: 'claro', pregunta: '¿En qué estoy teniendo prisa sin motivo?',
    lineas: [
      ['Tienes menos tiempo del que crees', 5.5], ['para lo que no importa.', 5], ['Y más del que crees para lo que sí.', 6], ['Sobreestimas lo que puedes hacer en una semana.', 6.5], ['Subestimas lo que cabe en cinco años.', 6.5],
      ['Quien va con prisa cambia de camino en cada cruce.', 6.5], ['Siempre está empezando.', 5], ['La paciencia no es esperar.', 5], ['Es seguir trabajando sin exigir una señal cada día.', 7], ['Pero la paciencia también mira el mapa.', 6], ['Si llevas meses andando y nada cambia,', 5.5], ['parar a preguntar no es rendirse.', 6],
      ['Elige una dirección que respetes.', 5.5], ['Una que no te avergüence si sale mal.', 6], ['Y camina a un paso que puedas sostener.', 6], ['Habrá quien te adelante. Déjale pasar.', 6], ['Tú no corres contra nadie.', 5], ['Estás yendo a un sitio.', 8],
    ],
  },
];
