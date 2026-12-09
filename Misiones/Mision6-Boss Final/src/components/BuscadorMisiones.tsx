'use client'; // guarda lo que escribes y responde al envío del formulario: necesita estado y eventos

import { useState } from 'react';
import TarjetaMision from '@/components/TarjetaMision';
import { useBusquedaMisiones } from '@/hooks/useBusquedaMisiones';
import type { Mision } from '@/lib/misiones';

// Buscador de misiones: arranca con la lista que pinta el servidor y filtra pidiendo datos a la API propia
export default function BuscadorMisiones({ inicial }: { inicial: Mision[] }) {
  const [texto, setTexto] = useState('');
  const [unidad, setUnidad] = useState('');
  const { resultados, cargando, error, buscar } = useBusquedaMisiones(inicial);
  const unidades = [...new Set(inicial.map((mision) => mision.unidad))];

  // Al enviar, evita la recarga de la página y lanza la búsqueda
  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    buscar(texto, unidad);
  }

  return (
    <div className="mt-6">
      <form role="search" onSubmit={enviar} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="grow">
          <label htmlFor="texto-busqueda" className="block text-sm font-semibold">
            Buscar
          </label>
          <input
            id="texto-busqueda"
            type="search"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            placeholder="Nombre, lema o tecnología"
            className="mt-1 min-h-11 w-full rounded-tarjeta border border-borde bg-transparent px-3 dark:border-borde-noche"
          />
        </div>
        <div>
          <label htmlFor="unidad-busqueda" className="block text-sm font-semibold">
            Unidad
          </label>
          <select
            id="unidad-busqueda"
            value={unidad}
            onChange={(evento) => setUnidad(evento.target.value)}
            className="mt-1 min-h-11 rounded-tarjeta border border-borde bg-transparent px-3 dark:border-borde-noche dark:bg-noche"
          >
            <option value="">Todas</option>
            {unidades.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={cargando}
          className="min-h-11 rounded-tarjeta bg-acento px-5 font-semibold text-papel disabled:opacity-60 dark:bg-acento-claro dark:text-noche"
        >
          Buscar
        </button>
      </form>

      <p role="status" className="mt-3 text-sm text-tinta-suave dark:text-hueso-suave">
        {cargando ? 'Buscando…' : `${resultados.length} de ${inicial.length} misiones`}
      </p>
      {error && (
        <p role="alert" className="mt-2 text-red-700 dark:text-red-300">
          {error}
        </p>
      )}

      {resultados.length === 0 ? (
        <p className="mt-6">Ninguna misión coincide con la búsqueda.</p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {resultados.map((mision) => (
            <li key={mision.slug}>
              <TarjetaMision mision={mision} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
