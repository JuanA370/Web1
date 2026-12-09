import Link from 'next/link';

// 404 de toda la app: se pinta cuando la URL no corresponde a ninguna ruta
export default function NoEncontrada() {
  return (
    <main className="mx-auto max-w-5xl px-gutter py-20">
      <p className="font-titulo text-6xl font-bold text-acento dark:text-acento-claro">404</p>
      <h1 className="mt-4 text-2xl font-bold">Esta página no está en el diario</h1>
      <p className="mt-2 text-tinta-suave dark:text-hueso-suave">Puede que la dirección esté mal escrita.</p>
      <Link href="/" className="mt-6 inline-block underline">
        Volver al inicio
      </Link>
    </main>
  );
}
