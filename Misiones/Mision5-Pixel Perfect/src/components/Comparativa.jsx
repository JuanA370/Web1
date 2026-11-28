import Seccion from './Seccion.jsx';
import { PRECIOS } from '../data/textos.js';

// ---------- Constantes ----------
// Clases de cada tarjeta según sea la de Akkorde-on (destacada) o la habitual, con su pareja claro/oscuro
const TARJETA = {
  destacada: 'bg-negro text-blanco dark:bg-lima dark:text-negro',
  normal: 'border border-negro/10 bg-blanco dark:border-blanco/10 dark:bg-musgo',
};
const MARCA = {
  destacada: 'text-lima dark:text-negro',
  normal: 'text-tinta-suave dark:text-niebla',
};

// Comparativa del precio final de una entrada de 50 €: lo habitual frente a Akkorde-on, lado a lado desde md
export default function Comparativa() {
  return (
    <Seccion
      id="precios"
      titulo={'Una entrada de 50\u00A0€, dos precios'}
      intro="El mismo concierto y la misma entrada. Cambia lo que se suma por el camino."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PRECIOS.map((plan) => {
          const tipo = plan.destacado ? 'destacada' : 'normal';
          return (
            <article key={plan.nombre} className={`flex flex-col gap-4 rounded-tarjeta p-6 md:p-8 ${TARJETA[tipo]}`}>
              <h3 className="text-xl font-bold">{plan.nombre}</h3>
              <p className="font-display text-5xl font-extrabold tracking-tight">{plan.total}</p>
              <p className="font-medium">{plan.nota}</p>
              <ul className="flex flex-col gap-3">
                {plan.puntos.map((punto) => (
                  <li key={punto} className="flex items-start gap-3">
                    {/* ✓ y ✕ distintos: la diferencia no se comunica solo con color */}
                    <span aria-hidden="true" className={`font-bold ${MARCA[tipo]}`}>{plan.destacado ? '✓' : '✕'}</span>
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Seccion>
  );
}
