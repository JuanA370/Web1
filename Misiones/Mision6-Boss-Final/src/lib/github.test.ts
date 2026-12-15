// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import { obtenerUltimoCommit } from './github';

// ---------- Ayudantes ----------
// Respuesta falsa de fetch con lo mínimo que usa el código: ok, status y json()
function respuesta(ok: boolean, status: number, cuerpo: unknown) {
  return { ok, status, json: async () => cuerpo };
}

// Un commit como los que devuelve la API de GitHub (solo los campos que se leen)
const COMMIT = {
  html_url: 'https://github.com/JuanA370/Web1/commit/abc123',
  commit: {
    author: { date: '2026-11-17T22:53:25Z' },
    message: 'Uso de IA del README de la M4\n\nDetalle en otra línea',
  },
};

afterEach(() => {
  vi.unstubAllGlobals(); // quita el fetch falso para no contaminar otros tests
});

describe('obtenerUltimoCommit', () => {
  it('devuelve fecha AAAA-MM-DD, la primera línea del mensaje y el enlace', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(true, 200, [COMMIT])));
    expect(await obtenerUltimoCommit('Mision4-Full Contact Forms')).toEqual({
      fecha: '2026-11-17',
      mensaje: 'Uso de IA del README de la M4',
      url: 'https://github.com/JuanA370/Web1/commit/abc123',
    });
  });

  it('pide la carpeta codificada (con sus espacios) y la guarda una hora', async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta(true, 200, [COMMIT]));
    vi.stubGlobal('fetch', fetchFalso);
    await obtenerUltimoCommit('Mision4-Full Contact Forms');
    const [url, opciones] = fetchFalso.mock.calls[0];
    expect(url).toContain('path=Misiones%2FMision4-Full%20Contact%20Forms');
    expect(opciones).toEqual({ next: { revalidate: 3600 } });
  });

  it('con un error HTTP (403 por el límite de GitHub) devuelve null', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(false, 403, { message: 'rate limit' })));
    expect(await obtenerUltimoCommit('Mision1-El despertar del DOM')).toBeNull();
  });

  it('sin red (fetch rechaza) devuelve null en vez de romper la página', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('fetch failed')));
    expect(await obtenerUltimoCommit('Mision1-El despertar del DOM')).toBeNull();
  });

  it('con una lista vacía o un formato inesperado devuelve null', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(true, 200, [])));
    expect(await obtenerUltimoCommit('Carpeta-sin-commits')).toBeNull();

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(true, 200, [{ commit: {} }])));
    expect(await obtenerUltimoCommit('Mision1-El despertar del DOM')).toBeNull();
  });
});
