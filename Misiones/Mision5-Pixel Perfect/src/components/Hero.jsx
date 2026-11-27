import Boton from './Boton.jsx';
import { DESCRIPCION } from '../data/textos.js';

// ---------- Constantes ----------
// Pliegues del fuelle del acordeón dibujado con CSS (posición par = lima)
const PLIEGUES = Array.from({ length: 9 }, (_, i) => i);
const TECLAS = Array.from({ length: 5 }, (_, i) => i);

// Primera pantalla: eslogan, qué es Akkorde-on, botones y un acordeón dibujado solo con Tailwind
export default function Hero() {
  return (
    <section id="inicio" className="mx-auto flex max-w-6xl scroll-mt-20 flex-col gap-10 px-gutter py-16 md:py-24 lg:flex-row lg:items-center">
      <div className="flex flex-col items-start gap-6 lg:flex-1">
        <p className="rounded-full bg-crema px-3 py-1 text-sm font-semibold text-negro">
          Madrid · 1 € de gastos por entrada
        </p>
        <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-6xl xl:text-7xl">
          Los acordes de hoy{' '}
          <span className="box-decoration-clone bg-lima px-2 text-negro">no se repiten.</span>
        </h1>
        <p className="max-w-prose text-lg text-tinta-suave dark:text-niebla">{DESCRIPCION}</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Boton href="#como-funciona">Ver cómo funciona</Boton>
          <Boton href="#precios" variante="secundario">Comparar precios</Boton>
        </div>
      </div>

      <div aria-hidden="true" className="rounded-tarjeta bg-crema p-6 lg:flex-1 dark:bg-musgo">
        <div className="flex h-48 md:h-72">
          <div className="flex w-12 flex-col items-center justify-center gap-3 rounded-l-tarjeta bg-negro md:w-16">
            {TECLAS.map((tecla) => (
              <span key={tecla} className="size-3 rounded-full bg-blanco" />
            ))}
          </div>
          <div className="flex flex-1 py-3">
            {PLIEGUES.map((pliegue) => (
              <span key={pliegue} className={`flex-1 ${pliegue % 2 === 0 ? 'bg-lima' : 'bg-negro'}`} />
            ))}
          </div>
          <div className="w-12 rounded-r-tarjeta bg-negro md:w-16" />
        </div>
      </div>
    </section>
  );
}
