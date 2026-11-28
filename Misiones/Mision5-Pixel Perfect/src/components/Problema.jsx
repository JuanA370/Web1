import Seccion from './Seccion.jsx';
import { CIFRAS } from '../data/textos.js';

// El problema que resuelve Akkorde-on, contado con tres cifras y su fuente
export default function Problema() {
  return (
    <Seccion
      id="problema"
      titulo="Comprar una entrada no debería doler"
      intro="Los gastos de gestión aparecen al final, la reventa dispara los precios y encontrar un concierto de tu género es un lío."
      destacada
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CIFRAS.map((cifra) => (
          <article
            key={cifra.valor}
            className="flex flex-col gap-3 rounded-tarjeta border border-negro/10 bg-blanco p-6 dark:border-blanco/10 dark:bg-negro"
          >
            <p className="font-display text-3xl font-extrabold tracking-tight">{cifra.valor}</p>
            <p>{cifra.texto}</p>
            <p className="mt-auto text-sm text-tinta-suave dark:text-niebla">Fuente: {cifra.fuente}</p>
          </article>
        ))}
      </div>
    </Seccion>
  );
}
