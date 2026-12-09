import Link from 'next/link';

// 404 de una misión: se pinta cuando la página del detalle llama a notFound()
export default function MisionNoEncontrada() {
  return (
    <main>
      <h1 className="font-titulo text-3xl font-bold">Esa misión no existe</h1>
      <p className="mt-2 text-tinta-suave dark:text-hueso-suave">
        El curso tiene siete misiones; elige una del índice.
      </p>
      <Link href="/misiones" className="mt-6 inline-block underline">
        Volver a las misiones
      </Link>
    </main>
  );
}
