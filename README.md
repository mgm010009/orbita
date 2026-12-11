# Órbita

## 👉 [ABRIR LA APP](https://mgm010009.github.io/orbita/)

Centro de control personal para emprender, pensado para el iPhone: negocios (marketing, cifras, mejoras, ideas, dinero y tiempo), oportunidades (87 modelos de negocio, investigaciones, laboratorio de simulaciones, banco de ideas), aprendizaje (más de 160 artículos visuales, tests, casos prácticos y 16 minicursos) y mentalidad (textos, historias de emprendedores, 10 experiencias narradas y diario privado).

React + Vite, sin servidor. Los datos viven solo en el dispositivo (IndexedDB, base `orbita`). La IA es opcional: se conecta con una clave propia en Ajustes, o se copian las peticiones a cualquier asistente.

```
npm install
npm run dev     # http://localhost:5310
npm test        # cálculos y validación de toda la biblioteca
npm run build   # versión final en dist/
```

- `src/content`: biblioteca. Formato en `FORMATO.md`; índice en `plan.js`.
- `src/data`: base de datos, catálogos (métricas, canales…), cálculos y simuladores.
- `src/features`: una carpeta por zona. `src/ia`: única puerta a la IA.

Publicada en https://mgm010009.github.io/orbita/ . Para subir una versión nueva: `npm run publicar` (prueba, compila y sube dist/ a la rama gh-pages).
