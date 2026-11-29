import Seccion from './Seccion.jsx';
import { PREGUNTAS } from '../data/textos.js';

// Preguntas frecuentes con <details> nativo: se abren y cierran con ratón o teclado sin JavaScript
export default function Faq() {
  return (
    <Seccion id="preguntas" titulo="Preguntas frecuentes" destacada>
      <div className="flex max-w-3xl flex-col gap-3">
        {PREGUNTAS.map((item) => (
          <details
            key={item.pregunta}
            className="group rounded-tarjeta border border-negro/10 bg-blanco p-5 dark:border-blanco/10 dark:bg-negro"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-md font-semibold focus-visible:ring-3 focus-visible:ring-negro focus-visible:outline-hidden dark:focus-visible:ring-lima">
              {item.pregunta}
              {/* El + gira 45° y se convierte en × cuando la pregunta está abierta (group-open) */}
              <span aria-hidden="true" className="text-2xl transition group-open:rotate-45 motion-reduce:transition-none">+</span>
            </summary>
            <p className="mt-3 text-tinta-suave dark:text-niebla">{item.respuesta}</p>
          </details>
        ))}
      </div>
    </Seccion>
  );
}
