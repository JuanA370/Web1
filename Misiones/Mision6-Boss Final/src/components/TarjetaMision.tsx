import Link from 'next/link';
import type { Mision } from '@/lib/misiones';

// Tarjeta de una misión para la lista; sin estado ni efectos, así que sirve en servidor y en cliente
export default function TarjetaMision({ mision }: { mision: Mision }) {
  return (
    <article className="flex h-full flex-col rounded-tarjeta border border-borde p-5 dark:border-borde-noche dark:bg-noche-alta">
      <p className="text-sm font-semibold text-acento dark:text-acento-claro">
        M{mision.numero} · {mision.unidad}
      </p>
      <h2 className="mt-1 font-titulo text-xl font-bold">
        <Link href={`/misiones/${mision.slug}`} className="hover:underline">
          {mision.nombre}
        </Link>
      </h2>
      <p className="mt-2 grow italic text-tinta-suave dark:text-hueso-suave">«{mision.lema}»</p>
      <p className="mt-4 flex items-center justify-between text-sm">
        <span>{mision.estado}</span>
        <span className="font-semibold">{mision.nota === null ? 'sin nota' : `${mision.nota} / 100`}</span>
      </p>
    </article>
  );
}
