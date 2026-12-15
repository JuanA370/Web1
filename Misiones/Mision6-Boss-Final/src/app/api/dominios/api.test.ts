// @vitest-environment node
// Route Handlers del API de la M4: se llaman como funciones y se mira el código de estado
import { beforeEach, describe, expect, it } from 'vitest';
import { reiniciarDominios } from '@/lib/dominios';
import { GET, POST } from './route';
import { DELETE } from './[id]/route';

// ---------- Ayudantes ----------
const BASE = 'http://localhost:3000/api/dominios';

function peticionPost(cuerpo: string) {
  return new Request(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: cuerpo,
  });
}

function borrar(id: string) {
  return DELETE(new Request(`${BASE}/${id}`, { method: 'DELETE' }), {
    params: Promise.resolve({ id }),
  });
}

beforeEach(() => {
  reiniciarDominios();
});

describe('GET /api/dominios', () => {
  it('responde 200 con la lista entera', async () => {
    const respuesta = await GET(new Request(BASE));
    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toHaveLength(7);
  });

  it('lee el filtro ?dominio= que usa la M4 para ver si ya existe', async () => {
    const respuesta = await GET(new Request(`${BASE}?dominio=doubleclick.net`));
    expect(await respuesta.json()).toHaveLength(1);
  });
});

describe('POST /api/dominios', () => {
  it('con un objeto responde 201 con el dominio y su id', async () => {
    const respuesta = await POST(peticionPost('{"dominio":"ads.example"}'));
    expect(respuesta.status).toBe(201);
    expect(await respuesta.json()).toEqual({ id: 8, dominio: 'ads.example' });
  });

  it('con JSON roto responde 400', async () => {
    expect((await POST(peticionPost('{roto'))).status).toBe(400);
  });

  it('con algo que no es un objeto (una lista, null) responde 400', async () => {
    expect((await POST(peticionPost('[]'))).status).toBe(400);
    expect((await POST(peticionPost('null'))).status).toBe(400);
  });
});

describe('DELETE /api/dominios/[id]', () => {
  it('quita el dominio y responde 200', async () => {
    const respuesta = await borrar('1');
    expect(respuesta.status).toBe(200);
    expect(await (await GET(new Request(`${BASE}?id=1`))).json()).toEqual([]);
  });

  it('con un id que no existe (o que no es un número) responde 404', async () => {
    expect((await borrar('999')).status).toBe(404);
    expect((await borrar('abc')).status).toBe(404);
  });
});
