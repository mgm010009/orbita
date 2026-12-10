# Formato editorial de Órbita

La biblioteca es contenido estructurado en JavaScript. `src/content/plan.js` dice qué ids hay y en qué orden; `src/content/formato.js` valida (ahí están los límites de longitud exactos).

## Artículo

```js
{ id, titulo, materia, nivel: 1|2|3, min, entrada, bloques: [...], refs: [{ t, url, fecha: 'AAAA-MM-DD' }] }  // refs opcional
```

Un archivo por materia en `src/content/articulos/<materia>.js`, con `export default [ ... ]` en el orden del plan. El texto admite `**negrita**` y nada más.

## Bloques (cada uno es una lista: tipo y argumentos)

Texto: `['p', texto]` · `['h', título]` · `['clave', texto]` · `['ejemplo', título, texto]` · `['lista', [textos]]` · `['mito', mito, realidad]` · `['pasos', [[título, detalle]]]`

Interacción: `['quiz', pregunta, [opciones], índiceCorrecto, explicación]` · `['pregunta', texto]` (se responde en el diario; solo materias de Mentalidad) · `['aplica', [acciones]]` (cierre: qué hacer en un negocio propio)

Visuales (cada artículo lleva al menos uno, mejor dos, **elegidos por lo que hay que entender**):

- `['flujo', [[nodo, detalle]]]` proceso con un pulso que recorre los nodos; se tocan
- `['ciclo', [[nodo, detalle]]]` 3-5 nodos en círculo que se realimentan (nombres de nodo cortos, 18 letras)
- `['capas', [[capa, detalle]]]` pirámide o capas, de arriba a abajo
- `['comparar', { a: { t, items }, b: { t, items } }]`
- `['embudo', [[etapa, cantidad, detalle]]]` calcula solo el % que pasa
- `['barras', { titulo, unidad, datos: [[nombre, valor]], fuente? }]`
- `['linea', { titulo, unidad, x: [etiquetas], series: [{ nombre, puntos }], fuente? }]` de 1 a 3 series
- `['reparto', { titulo, unidad, partes: [[nombre, valor]], fuente? }]` de qué se compone un total
- `['matriz', { x: [izquierda, derecha], y: [abajo, arriba], puntos: [{ t, x: 0-100, y: 0-100, d }] }]` mapa de 2 ejes; separa bien los puntos (más de 18 en y, o más de 35 en x)
- `['calc', { titulo, vars: [{ id, nombre, min, max, paso, valor, unidad }], salidas: [{ nombre, formula, unidad, destacado? }], nota? }]` calculadora con deslizadores. Fórmulas: `+ - * / ^ ( )`, `< > <= >=`, `min max round ceil floor sqrt if(cond,a,b)`
- `['sim', id]` simulación a medida: `oferta-demanda`, `equilibrio` (costes fijos, variables y punto de equilibrio), `cac` (gasto y clientes), `retencion` (clientes que quedan mes a mes), `constancia` (avance pequeño diario frente a arreones), `escala` (coste por unidad al crecer)

Unidades: `€ % n h x meses días pts`.

Las cifras de `barras`, `linea` y `reparto` se rotulan solas como «Valores de ejemplo». Si son datos reales, pon `fuente: <índice en refs>` y se rotulará la fuente.

## Cómo se escribe

- Español de España, de tú, sencillo. Quien lee quiere emprender, no es técnico y lee en un iPhone. Explica cada término la primera vez. Evita marcar el género de quien lee.
- Breve: 2-5 minutos. Unos 7-11 bloques, párrafos de 2-3 frases. Nunca dos `p` largos seguidos. Empieza por la idea, sin introducción.
- Concreto: números, situaciones, decisiones. Si una frase valdría para cualquier artículo, bórrala.
- Título que diga algo, no «Guía de X». Varía la estructura: no todos los artículos deben tener los mismos bloques en el mismo orden.
- Honesto: nada de promesas ni cifras «del sector» sin fuente. Los ejemplos inventados se notan como tales («Imagina una tienda…»). Los datos reales llevan `refs` con una página que se haya abierto y la fecha de consulta. Distingue hechos, estimaciones y opinión.
- Evita afirmar detalles que caducan (precios de herramientas, requisitos de plataformas, leyes) salvo con fuente y fecha.
- Comprueba cada cuenta y que las fórmulas den resultados sensatos en los extremos de los deslizadores.

Comprobar: `SOLO=marketing,ventas node --test tests/contenido.test.js`
