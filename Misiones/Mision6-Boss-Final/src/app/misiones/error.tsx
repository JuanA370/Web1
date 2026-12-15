'use client'; // los límites de error de Next siempre son Client Components

import { useEffect } from 'react';

// Pantalla de error de /misiones: sale si algo falla al cargar la lista o el detalle de una misión
export default function ErrorMisiones({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  // Deja el error en la consola del navegador para poder investigarlo
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert">
      <h1 className="font-titulo text-3xl font-bold">Algo ha fallado al cargar las misiones</h1>
      <p className="mt-2 text-tinta-suave dark:text-hueso-suave">Puede ser algo pasajero. Prueba otra vez.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 min-h-11 rounded-tarjeta bg-acento px-5 font-semibold text-papel dark:bg-acento-claro dark:text-noche"
      >
        Reintentar
      </button>
    </div>
  );
}
