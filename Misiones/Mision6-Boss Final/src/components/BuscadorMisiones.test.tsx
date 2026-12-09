import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BuscadorMisiones from './BuscadorMisiones';
import { obtenerMisiones } from '@/lib/misiones';

// ---------- Ayudantes ----------
const TODAS = obtenerMisiones();

// Respuesta falsa de fetch con ok y json()
function respuesta(ok: boolean, cuerpo: unknown) {
  return { ok, json: async () => cuerpo };
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('BuscadorMisiones', () => {
  it('pinta la lista que llega del servidor sin pedir nada a la red', () => {
    const fetchFalso = vi.fn();
    vi.stubGlobal('fetch', fetchFalso);

    render(<BuscadorMisiones inicial={TODAS} />);

    expect(screen.getAllByRole('article')).toHaveLength(7);
    expect(screen.getByRole('status')).toHaveTextContent('7 de 7 misiones');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(fetchFalso).not.toHaveBeenCalled();
  });

  it('busca por texto y unidad como lo haría una persona y pinta lo que responde la API', async () => {
    const usuario = userEvent.setup();
    const fetchFalso = vi.fn().mockResolvedValue(respuesta(true, [TODAS[3]]));
    vi.stubGlobal('fetch', fetchFalso);
    render(<BuscadorMisiones inicial={TODAS} />);

    await usuario.type(screen.getByLabelText('Buscar'), 'react');
    await usuario.selectOptions(screen.getByLabelText('Unidad'), 'U4');
    await usuario.click(screen.getByRole('button', { name: 'Buscar' }));

    expect(await screen.findByText('1 de 7 misiones')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Full Contact Forms' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(fetchFalso).toHaveBeenCalledWith('/api/misiones?q=react&unidad=U4');
  });

  it('también busca al pulsar Enter en el campo de texto', async () => {
    const usuario = userEvent.setup();
    const fetchFalso = vi.fn().mockResolvedValue(respuesta(true, [TODAS[3]]));
    vi.stubGlobal('fetch', fetchFalso);
    render(<BuscadorMisiones inicial={TODAS} />);

    await usuario.type(screen.getByLabelText('Buscar'), 'zod{Enter}');

    expect(await screen.findByText('1 de 7 misiones')).toBeInTheDocument();
    expect(fetchFalso).toHaveBeenCalledTimes(1);
  });

  it('si no hay resultados lo dice y no pinta ninguna tarjeta', async () => {
    const usuario = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(true, [])));
    render(<BuscadorMisiones inicial={TODAS} />);

    await usuario.type(screen.getByLabelText('Buscar'), 'zzz{Enter}');

    expect(await screen.findByText('Ninguna misión coincide con la búsqueda.')).toBeInTheDocument();
    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });

  it('si la API falla enseña el error y deja las tarjetas que había', async () => {
    const usuario = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(false, null)));
    render(<BuscadorMisiones inicial={TODAS} />);

    await usuario.type(screen.getByLabelText('Buscar'), 'react{Enter}');

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo hacer la búsqueda');
    expect(screen.getAllByRole('article')).toHaveLength(7);
  });
});
