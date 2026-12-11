import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';

// Genera sw.js con la lista de archivos de esta versión para que la app funcione sin conexión.
const sinConexion = () => ({
  name: 'sin-conexion', apply: 'build',
  generateBundle(_, bundle) {
    const fijos = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', ...readdirSync('public/voz').map((f) => `voz/${f}`)];
    const files = Object.keys(bundle).filter((f) => !f.endsWith('.map') && !(f.endsWith('.woff2') && !/latin-(wght|opsz|standard)|latin-ext/.test(f)));
    const v = createHash('sha1').update(files.join()).update(readFileSync('index.html')).digest('hex').slice(0, 10);
    const src = readFileSync('sw.plantilla.js', 'utf8').replace('__V__', v).replace("'__FILES__'", JSON.stringify([...fijos, ...files.filter((f) => f !== 'index.html')]));
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: src });
  },
});

// Rutas relativas: funciona en cualquier carpeta sin configurar nada.
export default defineConfig({
  base: './',
  plugins: [react(), sinConexion()],
  define: { __VERSION__: JSON.stringify(JSON.parse(readFileSync('package.json', 'utf8')).version) },
  build: { chunkSizeWarningLimit: 2500 },
  server: { port: 5310, strictPort: true },
  preview: { port: 5311, strictPort: true },
});
