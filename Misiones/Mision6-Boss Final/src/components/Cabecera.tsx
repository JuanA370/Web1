import Link from 'next/link';

// Barra superior con el nombre del diario y la navegación principal
export default function Cabecera() {
  return (
    <header className="border-b border-borde dark:border-borde-noche">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-gutter py-4"
      >
        <Link href="/" className="font-titulo text-xl font-bold">
          Diario de misiones
        </Link>
        <ul className="flex gap-6">
          <li>
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
          </li>
          <li>
            <Link href="/misiones" className="hover:underline">
              Misiones
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
