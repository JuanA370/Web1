import type { Metadata } from 'next';
import TarjetaMision from '@/components/TarjetaMision';
import { obtenerMisiones } from '@/lib/misiones';

export const metadata: Metadata = {
  title: 'Misiones · Diario de misiones PWIC',
};

// Lista de misiones (Server Component): lee los datos en el servidor y pinta una tarjeta por misión
export default function ListaMisiones() {
  const misiones = obtenerMisiones();

  return (
    <main>
      <h1 className="font-titulo text-3xl font-bold md:text-4xl">Misiones</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {misiones.map((mision) => (
          <li key={mision.slug}>
            <TarjetaMision mision={mision} />
          </li>
        ))}
      </ul>
    </main>
  );
}
