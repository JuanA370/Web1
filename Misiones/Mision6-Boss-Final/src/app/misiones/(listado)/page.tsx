import type { Metadata } from 'next';
import BuscadorMisiones from '@/components/BuscadorMisiones';
import { obtenerMisiones } from '@/lib/misiones';

export const metadata: Metadata = {
  title: 'Misiones · Diario de misiones PWIC',
};

// Lista de misiones (Server Component): lee los datos en el servidor y se los pasa al buscador como props
export default function ListaMisiones() {
  const misiones = obtenerMisiones();

  return (
    <main>
      <h1 className="font-titulo text-3xl font-bold md:text-4xl">Misiones</h1>
      <BuscadorMisiones inicial={misiones} />
    </main>
  );
}
