import { URL_PROTOTIPO } from '../data/textos.js';

// ---------- Constantes ----------
// Botón negro propio (no el de Boton.jsx): la caja es lima en los dos temas, así que el anillo de foco va negro sobre lima siempre
const CLASE_BOTON =
  'inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-negro px-6 font-semibold text-blanco transition hover:bg-musgo focus-visible:ring-3 focus-visible:ring-negro focus-visible:ring-offset-2 focus-visible:ring-offset-lima focus-visible:outline-hidden';

// Cierre de la página: caja lima con la invitación a probar el prototipo; en fila desde md
export default function LlamadaFinal() {
  return (
    <section aria-labelledby="llamada-titulo" className="mx-auto max-w-6xl px-gutter py-16 md:py-24">
      <div className="flex flex-col items-start gap-6 rounded-tarjeta bg-lima p-8 text-negro md:flex-row md:items-center md:justify-between md:p-12">
        <div className="flex max-w-prose flex-col gap-2">
          <h2 id="llamada-titulo" className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            ¿El próximo concierto, sin sorpresas?
          </h2>
          <p className="text-lg">Prueba el prototipo: busca conciertos, compra con el precio final y mira tu entrada con QR.</p>
        </div>
        <a href={URL_PROTOTIPO} target="_blank" rel="noopener noreferrer" className={CLASE_BOTON}>
          Probar el prototipo
          <span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </div>
    </section>
  );
}
