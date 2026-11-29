// Envoltorio común de cada sección: mismo ancho, márgenes y titular en toda la página.
// Con destacada, la sección ocupa todo el ancho con fondo crema (claro) o musgo (oscuro).
export default function Seccion({ id, titulo, intro, destacada = false, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`scroll-mt-20 ${destacada ? 'bg-crema dark:bg-musgo' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-gutter py-16 md:py-24">
        <div className="mb-10 flex max-w-prose flex-col gap-3">
          <h2 id={`${id}-titulo`} className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            {titulo}
          </h2>
          {intro && <p className="text-lg text-tinta-suave dark:text-niebla">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
