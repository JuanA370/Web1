import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Antes de pintar, arranca con el tema del sistema: si prefiere oscuro, pone la clase 'dark' en <html>
const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.classList.toggle('dark', prefiereOscuro);

// Punto de entrada: monta la landing en el div#root de index.html
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
