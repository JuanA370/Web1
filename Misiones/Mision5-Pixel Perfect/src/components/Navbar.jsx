import { useState } from 'react';
import BotonTema from './BotonTema.jsx';
import { MARCA, ENLACES } from '../data/textos.js';

// ---------- Constantes ----------
const CLASE_ENLACE =
  'inline-flex min-h-11 items-center rounded-md px-2 font-medium text-tinta-suave hover:text-negro focus-visible:ring-3 focus-visible:ring-negro focus-visible:outline-hidden dark:text-niebla dark:hover:text-lima dark:focus-visible:ring-lima';

// Barra de navegación fija arriba: hasta lg los enlaces van en un menú plegable; desde lg (1024 px) en fila, porque a 768 no caben
export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  // Al elegir un enlace en móvil se cierra el menú para ver la sección
  function cerrarMenu() {
    setAbierto(false);
  }

  return (
    <header className="sticky top-0 z-10 border-b border-negro/10 bg-blanco/90 backdrop-blur dark:border-blanco/10 dark:bg-negro/90">
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-gutter py-3">
        <a href="#inicio" className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md font-display text-xl font-extrabold focus-visible:ring-3 focus-visible:ring-negro focus-visible:outline-hidden dark:focus-visible:ring-lima">
          <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-lg bg-lima text-negro">♪</span>
          {MARCA}
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {ENLACES.map((enlace) => (
            <li key={enlace.destino}>
              <a href={enlace.destino} className={CLASE_ENLACE}>{enlace.texto}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <BotonTema />
          <button
            type="button"
            onClick={() => setAbierto(!abierto)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-2xl focus-visible:ring-3 focus-visible:ring-negro focus-visible:outline-hidden lg:hidden dark:focus-visible:ring-lima"
          >
            <span aria-hidden="true">{abierto ? '✕' : '☰'}</span>
            <span className="sr-only">{abierto ? 'Cerrar el menú' : 'Abrir el menú'}</span>
          </button>
        </div>
      </nav>

      {abierto && (
        <ul id="menu-movil" className="flex flex-col gap-1 border-t border-negro/10 px-gutter py-3 lg:hidden dark:border-blanco/10">
          {ENLACES.map((enlace) => (
            <li key={enlace.destino}>
              <a href={enlace.destino} onClick={cerrarMenu} className={CLASE_ENLACE}>{enlace.texto}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
