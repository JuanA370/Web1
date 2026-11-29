import { MARCA, ESLOGAN, ENLACES, PROYECTO } from '../data/textos.js';

// Pie de página: marca, enlaces a las secciones y de dónde sale el proyecto; 1 columna en el móvil y 3 desde md
export default function Pie() {
  return (
    <footer className="border-t border-negro/10 dark:border-blanco/10">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-gutter py-12 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <p className="font-display text-xl font-extrabold">{MARCA}</p>
          <p className="text-tinta-suave dark:text-niebla">{ESLOGAN}</p>
        </div>

        <nav aria-label="Secciones de la página">
          <p className="mb-2 font-semibold">Secciones</p>
          <ul className="flex flex-col">
            {ENLACES.map((enlace) => (
              <li key={enlace.destino}>
                <a
                  href={enlace.destino}
                  className="inline-flex min-h-11 items-center rounded-md text-tinta-suave underline-offset-4 hover:text-negro hover:underline focus-visible:ring-3 focus-visible:ring-negro focus-visible:outline-hidden dark:text-niebla dark:hover:text-lima dark:focus-visible:ring-lima"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-2">
          <p className="font-semibold">El proyecto</p>
          <p className="text-sm text-tinta-suave dark:text-niebla">{PROYECTO}</p>
        </div>
      </div>
    </footer>
  );
}
