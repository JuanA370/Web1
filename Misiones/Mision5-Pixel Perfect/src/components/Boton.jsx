// ---------- Constantes ----------
// Clases comunes a todos los botones: tamaño táctil mínimo (min-h-11 = 44 px) y foco visible con teclado
const BASE =
  'inline-flex min-h-11 items-center whitespace-nowrap justify-center rounded-full px-6 font-semibold transition focus-visible:ring-3 focus-visible:ring-negro focus-visible:ring-offset-2 focus-visible:ring-offset-blanco focus-visible:outline-hidden dark:focus-visible:ring-lima dark:focus-visible:ring-offset-negro';

// Cada variante con su pareja claro/oscuro
const VARIANTES = {
  principal: 'bg-lima text-negro hover:bg-crema',
  secundario:
    'border border-negro text-negro hover:bg-negro hover:text-blanco dark:border-blanco dark:text-blanco dark:hover:bg-blanco dark:hover:text-negro',
};

// Enlace con aspecto de botón (lleva a una sección de la página)
export default function Boton({ href, variante = 'principal', children }) {
  return (
    <a href={href} className={`${BASE} ${VARIANTES[variante]}`}>
      {children}
    </a>
  );
}
