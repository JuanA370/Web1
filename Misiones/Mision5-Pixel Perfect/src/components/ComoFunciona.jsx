import Seccion from './Seccion.jsx';
import { PASOS } from '../data/textos.js';

// Los tres pasos para comprar una entrada, en columna en el móvil y en fila desde md
export default function ComoFunciona() {
  return (
    <Seccion
      id="como-funciona"
      titulo="Cómo funciona"
      intro="Tres pasos, del concierto que buscas a la puerta de la sala."
    >
      <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PASOS.map((paso, indice) => (
          <li key={paso.titulo} className="flex flex-col gap-3">
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-full bg-lima font-display text-xl font-extrabold text-negro"
            >
              {indice + 1}
            </span>
            <h3 className="text-xl font-bold">{paso.titulo}</h3>
            <p className="text-tinta-suave dark:text-niebla">{paso.texto}</p>
          </li>
        ))}
      </ol>
    </Seccion>
  );
}
