import Seccion from './Seccion.jsx';
import Tarjeta from './Tarjeta.jsx';
import { VENTAJAS } from '../data/textos.js';

// Las seis ventajas en una rejilla: 1 columna en el móvil, 2 desde sm y 3 desde lg
export default function Ventajas() {
  return (
    <Seccion
      id="ventajas"
      titulo="Lo que cambia con Akkorde-on"
      intro="Pensado para quien compra entradas, no para quien hace negocio con ellas."
      destacada
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {VENTAJAS.map((ventaja) => (
          <Tarjeta key={ventaja.titulo} icono={ventaja.icono} titulo={ventaja.titulo} texto={ventaja.texto} />
        ))}
      </div>
    </Seccion>
  );
}
