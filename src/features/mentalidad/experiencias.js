// Guiones de las experiencias. Cada línea: [texto, segundos en pantalla si no hay audio].
// audio: narración grabada en public/voz/<id>.mp3; marcas: segundo en que empieza cada línea dentro del audio.
// p: tramo de la escena que se recorre (de 0 a 1), para que dos experiencias con el mismo paisaje se vean distintas.
const E = (id, titulo, lema, escena, tono, p, pregunta, texto) => ({ id, titulo, lema, escena, tono, p, pregunta, min: 0.5, lineas: texto.split('\n').map((t) => [t.trim(), Math.max(2.6, t.trim().length / 13)]) });

export const EXPERIENCIAS = [
  E('antes-del-amanecer', 'Antes del amanecer', 'Trabajar cuando nadie mira', 'amanecer', 'claro', [0, 0.75], '¿Qué haría aunque nadie lo viera nunca?', `Todavía no ha salido el sol.
Nadie espera nada de ti a esta hora.
Por eso este momento dice la verdad.
Lo que admiras de otros se hizo así:
a oscuras, sin testigos, con dudas.
No te hace falta una vida nueva.
Te hace falta una hora honesta.
Y otra mañana, aunque no te apetezca.`),
  E('la-forja', 'La forja', 'Disciplina cuando no hay ganas', 'forja', 'hondo', [0, 1], '¿Qué golpe estoy evitando dar?', `El hierro frío no se deja cambiar.
Primero hay que acercarlo al fuego.
El fuego es eso que aplazas.
La llamada. El número que no quieres mirar.
La motivación es una chispa: alumbra, y se va.
La disciplina es volver a encender el fuego
cuando ya no queda chispa.
Nadie recuerda un golpe concreto.
La forma que queda es la suma de todos.`),
  E('el-primer-minuto', 'El primer minuto', 'Contra la procrastinación', 'camino', 'claro', [0, 0.45], '¿Cuál es el primer minuto de lo que estoy aplazando?', `No esperes a tener ganas.
Casi siempre llegan después de empezar.
Lo que pesa no es la tarea.
Es la idea que tienes de la tarea.
Así que no la hagas entera.
Haz solo el primer minuto.
Abre el archivo. Escribe una frase. Marca el número.
Lo empezado tira de ti.
Lo pendiente solo pesa.`),
  E('mar-adentro', 'Mar adentro', 'El miedo y la incertidumbre', 'mar', 'sereno', [0, 0.7], '¿Qué haría si aceptara que no hay garantías?', `Desde la orilla, todo se entiende.
Dentro, solo ves la próxima ola.
Emprender no es no tener miedo.
Es distinguir el miedo que avisa
del miedo que encierra.
Uno te dice: revisa el casco, guarda agua.
El otro te dice: no salgas nunca.
Escucha al primero.
Y sal. Cerca de la costa. Cada vez, un poco más lejos.`),
  E('hambre', 'Hambre', 'Ambición sin perderte', 'amanecer', 'tenso', [0.55, 1], '¿Mi ambición mira hacia dentro o solo hacia fuera?', `La ambición no es querer más que los demás.
Es no conformarte con menos de lo que puedes hacer.
Tiene un precio: noches, renuncias, dudas.
Pero cuidado con la ambición que solo mira fuera.
La que necesita aplausos para seguir.
Esa no se llena nunca.
Elige algo que merezca tu tiempo.
Y persíguelo con todo,
sin perderte por el camino.`),
  E('ventanas-encendidas', 'Ventanas encendidas', 'Construir algo tuyo', 'ciudad', 'tenso', [0, 0.85], '¿Qué quiero haber construido dentro de cinco años?', `Cada luz de esta ciudad
fue, una vez, la idea de alguien.
Alguien dudó de esa puerta. De ese nombre.
Hizo cuentas en la cocina, y no le salían.
Consumir es cómodo. Opinar es gratis.
Construir te deja al descubierto.
No tienes que encender la ciudad.
Enciende una ventana.
Y que a alguien, ahí abajo, le sirva la luz.`),
  E('la-caida', 'La caída', 'Cuando sale mal', 'mar', 'hondo', [0.4, 0.95], '¿Qué aprendí del último error y qué no voy a repetir?', `Algo va a salir mal.
No es una posibilidad: es parte del trabajo.
Una campaña que no vende. Un socio que se va.
Un mes en rojo.
Caer no te define.
Lo que haces la mañana siguiente, sí.
Pregúntate qué has aprendido,
qué no vas a repetir,
y cuál es el paso más pequeño que puedes dar hoy.
Luego, dalo.`),
  E('el-ruido', 'El ruido', 'Recuperar la concentración', 'ciudad', 'sereno', [0.6, 1], '¿Qué ruido me quito esta semana?', `Cada notificación es alguien
pidiéndote tu atención.
Y casi siempre se la das gratis.
El trabajo que cambia algo
necesita horas sin interrupciones.
Nadie te las va a regalar.
Apaga. Cierra. Elige una sola cosa.
Una hora de foco vale más
que un día entero de ruido.`),
  E('el-camino-largo', 'El camino largo', 'El tiempo y la paciencia', 'camino', 'sereno', [0.3, 0.8], '¿En qué estoy teniendo prisa sin motivo?', `Sobreestimas lo que puedes hacer en una semana.
Subestimas lo que cabe en cinco años.
Quien va con prisa cambia de camino en cada cruce.
Siempre está empezando.
La paciencia no es esperar.
Es seguir sin exigir una señal cada día.
Habrá quien te adelante. Déjale pasar.
No corres contra nadie.
Vas a un sitio.`),
  E('lo-que-quede', 'Lo que quede', 'Lo que de verdad importa', 'forja', 'claro', [0.55, 1], '¿Qué estoy construyendo que merezca recordarse?', `Un día mirarás atrás.
No recordarás las excusas,
ni las series, ni las discusiones en internet.
Recordarás lo que construiste.
Lo que intentaste aunque daba miedo.
A quién ayudaste por el camino.
Ese día empieza a escribirse hoy,
con algo pequeño, hecho bien.
Empieza.`),
];
