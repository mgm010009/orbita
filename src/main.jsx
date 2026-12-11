import { createRoot } from 'react-dom/client';
import '@fontsource-variable/funnel-display';
import '@fontsource-variable/funnel-sans';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import './styles/base.css';
import './styles/zonas.css';
import './styles/articulos.css';
import './styles/identidad.css';
import { App } from './App.jsx';
import { abrir } from './data/store.js';
import { Avisos } from './ui/base.jsx';

abrir();
// Pide al navegador que no borre los datos si al móvil le falta espacio.
navigator.storage?.persist?.().catch(() => {});
createRoot(document.getElementById('root')).render(<Avisos><App /></Avisos>);
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
