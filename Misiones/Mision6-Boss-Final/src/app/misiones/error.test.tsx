import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorMisiones from './error';

// ---------- Dobles ----------
// console.error se espía y se silencia: así el test comprueba que se llama sin ensuciar la salida
let espiaConsola: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  espiaConsola = vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks(); // devuelve console.error a su versión original para el resto de tests
});

describe('ErrorMisiones (error.tsx)', () => {
  it('avisa del fallo con un rol de alerta y un título claro', () => {
    render(<ErrorMisiones error={new Error('fallo')} retry={vi.fn()} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /algo ha fallado/i })).toBeInTheDocument();
  });

  it('deja el error en la consola para poder investigarlo', () => {
    const error = new Error('fallo del servidor');
    render(<ErrorMisiones error={error} retry={vi.fn()} />);
    expect(espiaConsola).toHaveBeenCalledWith(error);
  });

  it('al pulsar «Reintentar» llama a retry una sola vez', async () => {
    const usuario = userEvent.setup();
    const retry = vi.fn();
    render(<ErrorMisiones error={new Error('fallo')} retry={retry} />);

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(retry).toHaveBeenCalledTimes(1);
  });

  it('no llama a retry si nadie pulsa el botón', () => {
    const retry = vi.fn();
    render(<ErrorMisiones error={new Error('fallo')} retry={retry} />);
    expect(retry).not.toHaveBeenCalled();
  });
});
