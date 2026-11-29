import Boton from './Boton.jsx';
import logo from '../assets/logo-akkorde-on.jpg';
import { DESCRIPCION } from '../data/textos.js';

// Primera pantalla: eslogan, qué es Akkorde-on, botones y el logo del proyecto.
// Al cargar, el texto y luego el logo suben y aparecen (solo si el sistema no pide reducir movimiento: motion-safe)
export default function Hero() {
  return (
    <section id="inicio" className="mx-auto flex max-w-6xl scroll-mt-20 flex-col gap-10 px-gutter py-16 md:py-24 lg:flex-row lg:items-center">
      <div className="flex flex-col items-start gap-6 motion-safe:animate-aparecer lg:flex-1">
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

      {/* Panel crema en los dos temas; mix-blend-multiply hace que el blanco del JPG tome el color crema del panel */}
      <div className="rounded-tarjeta bg-crema p-6 motion-safe:animate-aparecer-tarde md:p-10 lg:flex-1">
        <img
          src={logo}
          alt="Logo de Akkorde-on: un acordeón con el fuelle lima"
          width="800"
          height="477"
          className="mx-auto h-auto w-full max-w-md mix-blend-multiply"
        />
      </div>
    </section>
  );
}
