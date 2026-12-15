import Link from 'next/link';
import { obtenerMisiones } from '@/lib/misiones';

// Layout anidado de /misiones: índice lateral que se mantiene al navegar entre la lista y cada misión
export default function LayoutMisiones({
  children,
}: {
  children: React.ReactNode;
}) {
  const misiones = obtenerMisiones();

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-gutter py-10 md:grid-cols-4">
      <aside aria-label="Índice de misiones" className="hidden md:block">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-tinta-suave dark:text-hueso-suave">
          Índice
        </h2>
        <ol className="mt-3 space-y-2">
          {misiones.map((mision) => (
            <li key={mision.slug}>
              <Link href={`/misiones/${mision.slug}`} className="hover:underline">
                M{mision.numero} · {mision.nombre}
              </Link>
            </li>
          ))}
        </ol>
      </aside>
      <div className="min-w-0 md:col-span-3">{children}</div>
    </div>
  );
}
