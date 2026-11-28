// Tarjeta de una ventaja: icono, título y texto; al pasar el ratón sube un poco y el icono se vuelve lima (group-hover)
export default function Tarjeta({ icono, titulo, texto }) {
  return (
    <article className="group flex flex-col gap-3 rounded-tarjeta border border-negro/10 bg-blanco p-6 transition hover:-translate-y-1 hover:border-negro motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-blanco/10 dark:bg-negro dark:hover:border-lima">
      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-full bg-crema text-xl font-bold text-negro transition group-hover:bg-lima dark:bg-musgo dark:text-lima dark:group-hover:bg-lima dark:group-hover:text-negro"
      >
        {icono}
      </span>
      <h3 className="text-xl font-bold">{titulo}</h3>
      <p className="text-tinta-suave dark:text-niebla">{texto}</p>
    </article>
  );
}
