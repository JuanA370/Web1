import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FormularioApunte from '@/components/FormularioApunte';
import ListaApuntes from '@/components/ListaApuntes';
import { apuntesDisponibles, obtenerApuntes } from '@/lib/apuntes';
import { obtenerUltimoCommit } from '@/lib/github';
import { formatearFecha, obtenerMision, urlRepo } from '@/lib/misiones';

type Props = {
  params: Promise<{ slug: string }>;
};

// Título de la pestaña distinto para cada misión
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mision = obtenerMision(slug);
  if (!mision) return { title: 'Misión no encontrada' };
  return {
    title: `M${mision.numero} · ${mision.nombre} · Diario de misiones PWIC`,
    description: mision.reto,
  };
}

// Detalle de una misión (Server Component): el slug llega en la URL y, si no existe, 404
export default async function DetalleMision({ params }: Props) {
  const { slug } = await params;
  const mision = obtenerMision(slug);
  if (!mision) notFound();

  const enlace = urlRepo(mision);
  const apuntes = obtenerApuntes(mision.slug);
  // fetch en el servidor a GitHub (null si falla); sin carpeta no hay nada que pedir
  const commit = mision.carpeta ? await obtenerUltimoCommit(mision.carpeta) : null;

  return (
    <main>
      <p className="text-sm font-semibold text-acento dark:text-acento-claro">
        M{mision.numero} · {mision.unidad}
      </p>
      <h1 className="mt-1 font-titulo text-3xl font-bold md:text-5xl">{mision.nombre}</h1>
      <p className="mt-3 text-lg italic text-tinta-suave dark:text-hueso-suave">«{mision.lema}»</p>

      <dl className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="font-semibold">Qué pedía</dt>
          <dd className="mt-1">{mision.reto}</dd>
        </div>
        <div>
          <dt className="font-semibold">Qué hice</dt>
          <dd className="mt-1">{mision.proyecto || 'Pendiente.'}</dd>
        </div>
        <div>
          <dt className="font-semibold">Fechas</dt>
          <dd className="mt-1">
            Entrega {formatearFecha(mision.entrega)} · defensa {formatearFecha(mision.defensa)}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Estado y nota</dt>
          <dd className="mt-1">
            {mision.estado} · {mision.nota === null ? 'sin nota' : `${mision.nota} / 100`}
          </dd>
        </div>
        {mision.carpeta && (
          <div className="sm:col-span-2">
            <dt className="font-semibold">Último commit en GitHub</dt>
            <dd className="mt-1 break-words">
              {commit ? (
                <a
                  href={commit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:no-underline"
                >
                  {formatearFecha(commit.fecha)} · {commit.mensaje}
                </a>
              ) : (
                'No se pudo consultar GitHub ahora mismo.'
              )}
            </dd>
          </div>
        )}
      </dl>

      {mision.tecnologias.length > 0 && (
        <ul aria-label="Tecnologías" className="mt-8 flex flex-wrap gap-2">
          {mision.tecnologias.map((tecnologia) => (
            <li
              key={tecnologia}
              className="rounded-full border border-borde px-3 py-1 text-sm dark:border-borde-noche"
            >
              {tecnologia}
            </li>
          ))}
        </ul>
      )}

      {(mision.demo || enlace) && (
        // flex-wrap: en móvil, si no caben los dos enlaces en una línea, el segundo baja
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {mision.demo && (
            // <a> normal y no <Link>: la demo es un archivo de public/, no una ruta de la app
            <a
              href={mision.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 font-semibold text-acento underline hover:no-underline dark:text-acento-claro"
            >
              Ver la web
            </a>
          )}
          {enlace && (
            <a
              href={enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 font-semibold text-acento underline hover:no-underline dark:text-acento-claro"
            >
              Ver el código en GitHub
            </a>
          )}
        </div>
      )}

      {/* En producción (Vercel) no se pintan: los apuntes no se guardarían de forma fiable */}
      {apuntesDisponibles() && (
        <section aria-labelledby="titulo-apuntes" className="mt-12">
          <h2 id="titulo-apuntes" className="font-titulo text-2xl font-bold">
            Apuntes
          </h2>
          <ListaApuntes apuntes={apuntes} />
          <FormularioApunte slug={mision.slug} />
        </section>
      )}
    </main>
  );
}
