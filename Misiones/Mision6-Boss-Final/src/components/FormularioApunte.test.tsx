import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormularioApunte from './FormularioApunte';

// ---------- Dobles ----------
// useRouter solo funciona dentro de una app de Next: en el test lo sustituimos por un objeto con refresh espía
const refrescar = vi.hoisted(() => vi.fn());
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: refrescar }) }));

// Respuesta falsa de fetch con lo mínimo que usa el componente: ok, status y json()
function respuesta(ok: boolean, status: number, cuerpo: unknown) {
  return { ok, status, json: async () => cuerpo };
}

// Escribe en el campo y pulsa «Guardar apunte»
async function escribirYGuardar(usuario: ReturnType<typeof userEvent.setup>, texto: string) {
  await usuario.type(screen.getByLabelText('Nuevo apunte'), texto);
  await usuario.click(screen.getByRole('button', { name: 'Guardar apunte' }));
}

beforeEach(() => {
  refrescar.mockClear();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals(); // quita el fetch falso para no contaminar otros tests
  vi.useRealTimers();
});

describe('FormularioApunte', () => {
  it('con el campo vacío avisa, marca el campo como no válido y no llama a la API', async () => {
    const usuario = userEvent.setup();
    const fetchFalso = vi.fn();
    vi.stubGlobal('fetch', fetchFalso);
    render(<FormularioApunte slug="m3-reactor-core" />);

    await usuario.click(screen.getByRole('button', { name: 'Guardar apunte' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Escribe algo antes de guardar');
    expect(screen.getByLabelText('Nuevo apunte')).toHaveAttribute('aria-invalid', 'true');
    expect(fetchFalso).not.toHaveBeenCalled();
  });

  it('mientras espera enseña «Guardando…» y, al acabar, vacía el campo, avisa y refresca', async () => {
    const usuario = userEvent.setup();
    let responder: (valor: unknown) => void = () => {};
    const fetchFalso = vi.fn(() => new Promise((resolver) => (responder = resolver)));
    vi.stubGlobal('fetch', fetchFalso);
    render(<FormularioApunte slug="m3-reactor-core" />);

    await escribirYGuardar(usuario, '  Hooks arriba  ');

    // 1. Estado intermedio: la petición sigue en el aire
    expect(screen.getByRole('button', { name: 'Guardando…' })).toBeDisabled();
    // 2. Se envió el texto ya recortado por Zod, por POST y a la URL de esta misión
    expect(fetchFalso).toHaveBeenCalledWith('/api/misiones/m3-reactor-core/apuntes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto: 'Hooks arriba' }),
    });

    // 3. Responde el servidor con 201
    await act(async () => responder(respuesta(true, 201, { id: 1, misionSlug: 'm3-reactor-core', texto: 'Hooks arriba' })));

    expect(await screen.findByText('Apunte guardado')).toBeInTheDocument();
    expect(screen.getByLabelText('Nuevo apunte')).toHaveValue('');
    expect(refrescar).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('si el servidor responde 400 enseña su mensaje y no refresca', async () => {
    const usuario = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(false, 400, { error: 'Máximo 280 caracteres' })));
    render(<FormularioApunte slug="m3-reactor-core" />);

    await escribirYGuardar(usuario, 'algo');

    expect(await screen.findByRole('alert')).toHaveTextContent('Máximo 280 caracteres');
    expect(refrescar).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Nuevo apunte')).toHaveValue('algo');
  });

  it('si el servidor falla sin JSON (500) enseña un mensaje genérico', async () => {
    const usuario = userEvent.setup();
    const sinJson = { ok: false, status: 500, json: async () => Promise.reject(new SyntaxError('no es JSON')) };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(sinJson));
    render(<FormularioApunte slug="m3-reactor-core" />);

    await escribirYGuardar(usuario, 'algo');

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo guardar el apunte');
  });

  it('si no hay red avisa de que no hay conexión', async () => {
    const usuario = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    render(<FormularioApunte slug="m3-reactor-core" />);

    await escribirYGuardar(usuario, 'algo');

    expect(await screen.findByRole('alert')).toHaveTextContent('No hay conexión con el servidor');
    expect(refrescar).not.toHaveBeenCalled();
  });

  it('el aviso «Apunte guardado» se quita solo a los 3 segundos (temporizadores falsos)', async () => {
    const usuario = userEvent.setup();
    let responder: (valor: unknown) => void = () => {};
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolver) => (responder = resolver))));
    render(<FormularioApunte slug="m3-reactor-core" />);
    await escribirYGuardar(usuario, 'algo'); // se escribe con el reloj real

    // A partir de aquí el reloj es falso: el setTimeout del aviso no corre hasta que lo mandemos
    vi.useFakeTimers();
    await act(async () => responder(respuesta(true, 201, {})));
    expect(screen.getByText('Apunte guardado')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(2999));
    expect(screen.getByText('Apunte guardado')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText('Apunte guardado')).not.toBeInTheDocument();
  });

  // Regresión del bug real encontrado al revisar el commit 8 (contado en el README):
  // con dos guardados seguidos, el aviso del segundo se quitaba a los 3 s del PRIMERO.
  it('regresión: con dos guardados seguidos, el aviso dura 3 s contados desde el segundo', async () => {
    // Reloj falso para el setTimeout del aviso; shouldAdvanceTime deja que avance también solo (unos ms),
    // porque RTL espera un setTimeout(0) después de cada acción de user-event
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'], shouldAdvanceTime: true });
    const usuario = userEvent.setup();
    const responder: Array<(valor: unknown) => void> = [];
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolver) => responder.push(resolver))));
    render(<FormularioApunte slug="m3-reactor-core" />);

    // Primer guardado en t = 0
    await escribirYGuardar(usuario, 'primero');
    await act(async () => responder[0](respuesta(true, 201, {})));
    expect(screen.getByText('Apunte guardado')).toBeInTheDocument();

    // Segundo guardado en t = 2 s
    act(() => vi.advanceTimersByTime(2000));
    await escribirYGuardar(usuario, 'segundo');
    await act(async () => responder[1](respuesta(true, 201, {})));

    // t = 3,5 s: han pasado 3,5 s desde el primero, pero solo 1,5 s desde el segundo → el aviso sigue
    act(() => vi.advanceTimersByTime(1500));
    expect(screen.getByText('Apunte guardado')).toBeInTheDocument();

    // t = 5 s: 3 s desde el segundo → ahora sí se quita
    act(() => vi.advanceTimersByTime(1500));
    expect(screen.queryByText('Apunte guardado')).not.toBeInTheDocument();
  });
});
