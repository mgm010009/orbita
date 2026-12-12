export default [
  {
    id: 'cap-pausa-de-diez-minutos', titulo: 'Ante un impulso, diez minutos de margen', materia: 'decisiones', nivel: 1, min: 2,
    entrada: 'Comprar ese curso, contestar en caliente a un cliente, dejarlo todo un mal día. Casi nada de eso pierde por esperar diez minutos.',
    bloques: [
      ['clave', 'Un impulso es fuerte, pero suele ser **corto**: sube, llega a un pico y baja. Si no tienes que decidir en el pico, decides mejor.'],
      ['flujo', [
        ['Notas el impulso', '«Quiero responderle ahora mismo y decirle cuatro cosas».'],
        ['Le pones nombre', '«Esto es enfado». Nombrarlo ya crea algo de distancia.'],
        ['10 minutos', 'Te levantas, caminas o haces otra tarea. Sin decidir nada.'],
        ['Decides', 'Si sigue pareciendo buena idea, adelante. Muchas veces ya no lo parece.'],
      ]],
      ['ejemplo', 'Imagina un correo injusto de un cliente', 'Primer borrador mental: una respuesta dura. Diez minutos después, escribes: «Entiendo tu queja; te propongo revisarlo mañana por teléfono». Mismo fondo, sin quemar al cliente.'],
      ['p', 'Una nota honesta: que los impulsos bajen solos con el tiempo es una observación habitual en psicología, pero la cifra de diez minutos es una regla práctica, no un dato medido. Úsala como margen mínimo.'],
      ['aplica', ['Elige tu impulso más caro (comprar, contestar, abandonar).', 'Escribe: «Si siento que quiero [impulso], entonces espero 10 minutos antes de hacer nada».']],
    ],
  },
  {
    id: 'cap-decidir-en-frio', titulo: 'Decide en frío lo que harás en caliente', materia: 'decisiones', nivel: 2, min: 2,
    entrada: 'Tranquilo, crees que no aceptarás un descuento abusivo. Delante del cliente y con el mes flojo, lo aceptas. Las dos versiones de ti deciden distinto.',
    bloques: [
      ['clave', 'En calma solemos subestimar lo mucho que nos cambiará el enfado, el hambre, el miedo o la prisa. Por eso conviene **fijar en frío las reglas** para los momentos calientes.'],
      ['comparar', {
        a: { t: 'Decidir en caliente', items: ['Presión del momento: cliente delante, mes flojo', 'Pesa lo inmediato: cerrar ya', 'Aceptas un 40 % de descuento'] },
        b: { t: 'Decidir en frío', items: ['Un domingo tranquilo, con tus números', 'Pesa el año entero', 'Fijas: «Máximo 10 % y solo por pago adelantado»'] },
      }],
      ['ejemplo', 'Imagina una fotógrafa de bodas', 'Se apunta en frío su precio mínimo y qué puede ofrecer a cambio de un descuento (menos horas, sin álbum). Cuando una pareja aprieta, no improvisa: consulta su nota y propone quitar algo en vez de regalar trabajo.'],
      ['aplica', ['Piensa en una situación que te pilla en caliente (negociar, gastar, contestar).', 'Escribe ahora, en frío, tu regla para ese momento con una cifra o un límite claro.', 'Guárdala donde puedas verla en el momento: notas del móvil o junto al teléfono.']],
    ],
  },
  {
    id: 'cap-10-10-10', titulo: '10-10-10: ¿cómo lo verás dentro de 10 minutos, 10 meses y 10 años?', materia: 'decisiones', nivel: 1, min: 2,
    entrada: 'Una decisión parece enorme o trivial según desde dónde la mires. Mirarla desde tres distancias pone cada cosa en su sitio.',
    bloques: [
      ['clave', 'Antes de decidir, pregúntate cómo te sentirás con cada opción **dentro de 10 minutos, 10 meses y 10 años**. Lo que pesa mucho hoy a veces no pesa nada después, y al revés.'],
      ['barras', {
        titulo: 'Cuánto pesa el «no» a un cliente que no te encaja (0-10)',
        unidad: 'pts',
        datos: [['Dentro de 10 minutos', 8], ['Dentro de 10 meses', 3], ['Dentro de 10 años', 1]],
      }],
      ['ejemplo', 'Imagina que un cliente grande pide condiciones abusivas', 'Decir que no da vértigo en los próximos 10 minutos. En 10 meses, probablemente no lo echarás de menos si tu cartera ha crecido. En 10 años, ni lo recordarás. Aceptarlo, en cambio, condiciona los próximos 10 meses.'],
      ['p', 'Es una herramienta popularizada por la periodista Suzy Welch. No hay estudios que midan su efecto: tómala como una forma ordenada de cambiar de perspectiva, no como un método probado.'],
      ['pregunta', 'Piensa en una decisión que tienes pendiente: ¿qué opción elegirías mirándola desde dentro de 10 años?'],
    ],
  },
  {
    id: 'cap-reversible-o-no', titulo: 'Si se puede deshacer, decide rápido', materia: 'decisiones', nivel: 2, min: 2,
    entrada: 'Pasar tres semanas dudando sobre el color del logo y diez minutos firmando un alquiler de cinco años es invertir la atención al revés.',
    bloques: [
      ['clave', 'Clasifica cada decisión: **¿se puede deshacer fácilmente?** Las reversibles se toman rápido y se corrigen sobre la marcha. Las irreversibles (contratos largos, socios, deudas) merecen tiempo, números y una segunda opinión.'],
      ['matriz', {
        x: ['Se deshace fácil', 'Difícil de deshacer'], y: ['Poco en juego', 'Mucho en juego'],
        puntos: [
          { t: 'Precio de lanzamiento', x: 20, y: 75, d: 'Importa, pero puedes cambiarlo en un mes: prueba y ajusta.' },
          { t: 'Firmar alquiler de 5 años', x: 85, y: 85, d: 'Mucho en juego y difícil de deshacer: tómate tiempo.' },
          { t: 'Color del logo', x: 15, y: 20, d: 'Se cambia fácil y pesa poco: decide hoy.' },
          { t: 'Pedir un préstamo', x: 80, y: 50, d: 'Cuesta deshacerlo: haz números y pide opinión.' },
        ],
      }],
      ['ejemplo', 'Imagina que dudas entre dos nombres para un producto', 'Si aún no has impreso nada, cambiar de nombre cuesta poco: elige uno hoy y mira cómo reaccionan los clientes. Si vas a registrar la marca y fabricar mil etiquetas, entonces sí, dedícale una semana.'],
      ['quiz', '¿Cuál merece más tiempo de reflexión?', ['Probar un nuevo horario de atención', 'Entrar como socio en el negocio de un amigo', 'Cambiar la foto de perfil de la tienda'], 1, 'Entrar como socio es difícil de deshacer y tiene mucho en juego. Las otras dos se prueban y se cambian en días.'],
    ],
  },
  {
    id: 'cap-merece-la-pena-probar', titulo: '¿Merece la pena probar? Haz la cuenta en un minuto', materia: 'decisiones', nivel: 2, min: 3,
    entrada: 'Muchas decisiones no se pueden adivinar, pero sí estimar: cuánto cuesta probar, cuánto ganarías y qué probabilidad le das.',
    bloques: [
      ['clave', 'El **valor esperado** es lo que ganarías de media si repitieras la decisión muchas veces: probabilidad de que salga bien × ganancia, menos lo que cuesta probar. No predice el futuro; te obliga a poner números a la intuición.'],
      ['calc', {
        titulo: 'Valor esperado de una prueba',
        vars: [
          { id: 'coste', nombre: 'Lo que cuesta probar', min: 0, max: 5000, paso: 50, valor: 300, unidad: '€' },
          { id: 'ganancia', nombre: 'Beneficio si sale bien', min: 0, max: 20000, paso: 100, valor: 2000, unidad: '€' },
          { id: 'prob', nombre: 'Probabilidad de que salga bien', min: 1, max: 99, paso: 1, valor: 20, unidad: '%' },
        ],
        salidas: [
          { nombre: 'Valor esperado', formula: 'round(prob / 100 * ganancia - coste)', unidad: '€', destacado: true },
          { nombre: 'Lo máximo que puedes perder', formula: 'coste', unidad: '€' },
        ],
        nota: 'Si no puedes permitirte perder lo que cuesta probar, no lo pruebes aunque el valor esperado salga positivo.',
      }],
      ['ejemplo', 'Imagina 300 € en una feria local', 'Si crees que hay un 20 % de probabilidad de conseguir un cliente que te deje 2.000 € de beneficio, el valor esperado es 400 − 300 = 100 €. Positivo, pero justo: si dudas de ese 20 %, busca una prueba más barata.'],
      ['p', 'El fallo típico es inflar la probabilidad porque la idea te ilusiona. Pregúntate: de cada 10 veces que alguien hace esto, ¿cuántas sale bien?'],
      ['quiz', 'Una prueba tiene valor esperado positivo, pero si sale mal pierdes el dinero del alquiler. ¿Qué haces?', ['Adelante: la cuenta sale positiva', 'No la haces o buscas una versión más pequeña', 'La haces dos veces para asegurar'], 1, 'El valor esperado solo sirve si puedes aguantar el peor caso. Si perder te deja sin poder pagar lo básico, el riesgo no compensa.'],
    ],
  },
];
