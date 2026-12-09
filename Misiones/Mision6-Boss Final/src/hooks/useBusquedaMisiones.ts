import { useState } from 'react';
import type { Mision } from '@/lib/misiones';

// Hook de la búsqueda: guarda resultados, carga y error, y pide las misiones filtradas a la API propia
export function useBusquedaMisiones(inicial: Mision[]) {
  const [resultados, setResultados] = useState<Mision[]>(inicial);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  // GET /api/misiones?q=…&unidad=… y actualiza el estado según la respuesta
  async function buscar(texto: string, unidad: string) {
    setCargando(true);
    setError('');
    try {
      const parametros = new URLSearchParams({ q: texto, unidad });
      const respuesta = await fetch(`/api/misiones?${parametros}`);
      if (!respuesta.ok) {
        setError('No se pudo hacer la búsqueda');
        return;
      }
      setResultados(await respuesta.json());
    } catch {
      setError('No hay conexión con el servidor');
    } finally {
      setCargando(false);
    }
  }

  return { resultados, cargando, error, buscar };
}
