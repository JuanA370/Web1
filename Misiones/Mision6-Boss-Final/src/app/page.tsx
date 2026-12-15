import Link from 'next/link';
import { obtenerMisiones, resumenCurso } from '@/lib/misiones';

// Portada (Server Component): presenta el diario y resume el curso con datos de lib/
export default function Portada() {
  const { total, entregadas, notaMedia } = resumenCurso(obtenerMisiones());

  return (
    <main className="mx-auto max-w-5xl px-gutter py-12 md:py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-acento dark:text-acento-claro">
        Programación Web I · U-tad 2026-27
      </p>
      <h1 className="mt-3 font-titulo text-4xl font-bold md:text-6xl">Diario de misiones</h1>
      <p className="mt-4 max-w-2xl text-lg text-tinta-suave dark:text-hueso-suave">
        Las siete misiones del curso, de manipular el DOM a mano a una aplicación con Next.js: qué pedía cada
        una, qué construí y con qué tecnologías.
      </p>

      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-tarjeta border border-borde p-5 dark:border-borde-noche dark:bg-noche-alta">
          <dt className="text-sm text-tinta-suave dark:text-hueso-suave">Misiones</dt>
          <dd className="mt-1 font-titulo text-3xl font-bold">{total}</dd>
        </div>
        <div className="rounded-tarjeta border border-borde p-5 dark:border-borde-noche dark:bg-noche-alta">
          <dt className="text-sm text-tinta-suave dark:text-hueso-suave">Entregadas</dt>
          <dd className="mt-1 font-titulo text-3xl font-bold">{entregadas}</dd>
        </div>
        <div className="rounded-tarjeta border border-borde p-5 dark:border-borde-noche dark:bg-noche-alta">
          <dt className="text-sm text-tinta-suave dark:text-hueso-suave">Nota media en la Arena</dt>
          <dd className="mt-1 font-titulo text-3xl font-bold">{notaMedia ?? '—'}</dd>
        </div>
      </dl>

      <Link
        href="/misiones"
        className="mt-10 inline-flex min-h-11 items-center rounded-tarjeta bg-acento px-5 font-semibold text-papel hover:opacity-90 dark:bg-acento-claro dark:text-noche"
      >
        Ver las misiones
      </Link>
    </main>
  );
}
