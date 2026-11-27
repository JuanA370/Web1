import { useState } from 'react';

// Botón que alterna entre tema claro y oscuro poniendo o quitando la clase 'dark' en <html>
export default function BotonTema() {
  // Estado inicial: lo que dejó main.jsx al arrancar (tema del sistema)
  const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'));

  // toggle devuelve true si la clase queda puesta: así el estado y el <html> no se desincronizan
  function alternar() {
    const ahoraOscuro = document.documentElement.classList.toggle('dark');
    setOscuro(ahoraOscuro);
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={oscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-negro/20 text-xl transition hover:bg-crema focus-visible:ring-3 focus-visible:ring-negro focus-visible:outline-hidden dark:border-blanco/20 dark:hover:bg-musgo dark:focus-visible:ring-lima"
    >
      {/* ︎ pide el símbolo en texto (no el emoji de color), para que siga el color del tema */}
      <span aria-hidden="true">{oscuro ? '☀︎' : '☾'}</span>
    </button>
  );
}
