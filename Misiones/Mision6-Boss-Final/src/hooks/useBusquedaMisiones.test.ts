import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useBusquedaMisiones } from './useBusquedaMisiones';
import { obtenerMisiones } from '@/lib/misiones';

// ---------- Ayudantes ----------
const TODAS = obtenerMisiones();

// Respuesta falsa de fetch con ok y json()
function respuesta(ok: boolean, cuerpo: unknown) {
  return { ok, json: async () => cuerpo };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useBusquedaMisiones', () => {
  it('empieza con la lista que le dan, sin cargar y sin error (no pide nada a la red)', () => {
    const fetchFalso = vi.fn();
    vi.stubGlobal('fetch', fetchFalso);

    const { result } = renderHook(() => useBusquedaMisiones(TODAS));

    expect(result.current.resultados).toBe(TODAS);
    expect(result.current.cargando).toBe(false);
    expect(result.current.error).toBe('');
    expect(fetchFalso).not.toHaveBeenCalled();
  });

  it('mientras espera marca cargando y al responder cambia los resultados', async () => {
    let responder: (valor: unknown) => void = () => {};
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolver) => (responder = resolver))));
    const { result } = renderHook(() => useBusquedaMisiones(TODAS));

    let busqueda: Promise<void> = Promise.resolve();
    act(() => {
      busqueda = result.current.buscar('react', 'U4');
    });
    expect(result.current.cargando).toBe(true);

    await act(async () => {
      responder(respuesta(true, [TODAS[3]]));
      await busqueda;
    });

    expect(result.current.cargando).toBe(false);
    expect(result.current.resultados).toEqual([TODAS[3]]);
  });

  it('manda texto y unidad en la URL, codificando los espacios', async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta(true, []));
    vi.stubGlobal('fetch', fetchFalso);
    const { result } = renderHook(() => useBusquedaMisiones(TODAS));

    await act(() => result.current.buscar('event loop', ''));

    expect(fetchFalso).toHaveBeenCalledWith('/api/misiones?q=event+loop&unidad=');
  });

  it('si el servidor responde mal avisa y conserva los resultados anteriores', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(false, null)));
    const { result } = renderHook(() => useBusquedaMisiones(TODAS));

    await act(() => result.current.buscar('react', ''));

    expect(result.current.error).toBe('No se pudo hacer la búsqueda');
    expect(result.current.resultados).toBe(TODAS);
    expect(result.current.cargando).toBe(false);
  });

  it('si no hay red avisa y deja de cargar (finally)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    const { result } = renderHook(() => useBusquedaMisiones(TODAS));

    await act(() => result.current.buscar('react', ''));

    expect(result.current.error).toBe('No hay conexión con el servidor');
    expect(result.current.cargando).toBe(false);
  });

  it('una búsqueda correcta después de un error borra el error', async () => {
    const fetchFalso = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(respuesta(true, [TODAS[0]]));
    vi.stubGlobal('fetch', fetchFalso);
    const { result } = renderHook(() => useBusquedaMisiones(TODAS));

    await act(() => result.current.buscar('dom', ''));
    await act(() => result.current.buscar('dom', ''));

    expect(result.current.error).toBe('');
    expect(result.current.resultados).toEqual([TODAS[0]]);
  });
});
