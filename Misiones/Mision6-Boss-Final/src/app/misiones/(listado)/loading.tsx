// Esqueleto que Next enseña mientras carga la lista (vive en el grupo (listado) para no tapar el 404 del detalle)
export default function Cargando() {
  return (
    <div role="status" aria-live="polite">
      <p className="sr-only">Cargando misiones…</p>
      <div className="h-9 w-40 animate-pulse rounded-tarjeta bg-borde dark:bg-borde-noche" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="h-36 animate-pulse rounded-tarjeta bg-borde dark:bg-borde-noche" />
        <div className="h-36 animate-pulse rounded-tarjeta bg-borde dark:bg-borde-noche" />
      </div>
    </div>
  );
}
