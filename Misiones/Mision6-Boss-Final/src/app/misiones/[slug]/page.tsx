import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FormularioApunte from '@/components/FormularioApunte';
import ListaApuntes from '@/components/ListaApuntes';
import { apuntesDisponibles, obtenerApuntes } from '@/lib/apuntes';
import { obtenerUltimoCommit } from '@/lib/github';
import { formatearFecha, obtenerMision, urlRepo } from '@/lib/misiones';

// Etiquetas de los datos: mismo estilo que el título «Índice» del lateral
const ETIQUETA = 'text-sm font-semibold uppercase tracking-widest text-tinta-suave dark:text-hueso-suave';

// Botones: el principal relleno y el secundario con borde, los dos de 44 px de alto (min-h-11)
const BOTON =
  'inline-flex min-h-11 items-center rounded-tarjeta px-5 font-semibold motion-safe:transition-colors';
const BOTON_PRINCIPAL = `${BOTON} bg-acento text-papel hover:bg-tinta dark:bg-acento-claro dark:text-noche dark:hover:bg-hueso`;
const BOTON_SECUNDARIO = `${BOTON} border border-borde hover:border-acento hover:text-acento dark:border-borde-noche dark:hover:border-acento-claro dark:hover:text-acento-claro`;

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
          <dt className={ETIQUETA}>Qué pedía</dt>
          <dd className="mt-1">{mision.reto}</dd>
        </div>
        <div>
          <dt className={ETIQUETA}>Qué hice</dt>
          <dd className="mt-1">{mision.proyecto || 'Pendiente.'}</dd>
        </div>
        <div>
          <dt className={ETIQUETA}>Fechas</dt>
          <dd className="mt-1">
            Entrega {formatearFecha(mision.entrega)} · defensa {formatearFecha(mision.defensa)}
          </dd>
        </div>
        <div>
          <dt className={ETIQUETA}>Estado y nota</dt>
          <dd className="mt-1">
            {mision.estado} · {mision.nota === null ? 'sin nota' : `${mision.nota} / 100`}
          </dd>
        </div>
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
        // flex-wrap: en móvil, si no caben los dos botones en una línea, el segundo baja
        <div className="mt-8 flex flex-wrap gap-3">
          {mision.demo && (
            // <a> normal y no <Link>: la demo es un archivo de public/, no una ruta de la app
            <a href={mision.demo} target="_blank" rel="noopener noreferrer" className={BOTON_PRINCIPAL}>
              Ver la web
            </a>
          )}
          {enlace && (
            <a href={enlace} target="_blank" rel="noopener noreferrer" className={BOTON_SECUNDARIO}>
              Ver el código en GitHub
            </a>
          )}
        </div>
      )}

      {/* Último commit de la carpeta (fetch en el servidor): tarjeta discreta bajo los botones */}
      {mision.carpeta && (
        <div className="mt-6 rounded-tarjeta border border-borde p-4 text-sm dark:border-borde-noche dark:bg-noche-alta">
          <p className="text-tinta-suave dark:text-hueso-suave">
            Último cambio en GitHub
            {commit && (
              <>
                {' · '}
                <time dateTime={commit.fecha}>{formatearFecha(commit.fecha)}</time>
              </>
            )}
          </p>
          {commit ? (
            <a
              href={commit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 line-clamp-2 font-medium break-words hover:text-acento hover:underline dark:hover:text-acento-claro"
            >
              {commit.mensaje}
            </a>
          ) : (
            <p className="mt-1">No se pudo consultar GitHub ahora mismo.</p>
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
