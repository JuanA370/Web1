// @vitest-environment node
// Los Route Handlers son funciones: se llaman con un Request y se mira el Response (sin servidor ni navegador)
import { beforeEach, describe, expect, it } from 'vitest';
import { reiniciarApuntes } from '@/lib/apuntes';
import { GET as getMisiones } from './route';
import { GET as getMision } from './[slug]/route';
import { GET as getApuntes, POST as postApunte } from './[slug]/apuntes/route';

// ---------- Ayudantes ----------
const BASE = 'http://localhost:3000/api/misiones';

// Segundo argumento de un handler dinámico: params es una Promise, igual que en Next
function contexto(slug: string) {
  return { params: Promise.resolve({ slug }) };
}

// Petición POST con el cuerpo tal cual (así se puede mandar JSON roto)
function peticionPost(slug: string, cuerpo: string) {
  return new Request(`${BASE}/${slug}/apuntes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: cuerpo,
  });
}

beforeEach(() => {
  reiniciarApuntes();
});

describe('GET /api/misiones', () => {
  it('sin filtros responde 200 con las 7 misiones', async () => {
    const respuesta = await getMisiones(new Request(BASE));
    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toHaveLength(7);
  });

  it('lee q y unidad de la URL', async () => {
    const respuesta = await getMisiones(new Request(`${BASE}?q=react&unidad=U4`));
    const misiones = await respuesta.json();
    expect(misiones.map((mision: { numero: number }) => mision.numero)).toEqual([4]);
  });

  it('si nada coincide responde 200 con lista vacía (no es un error)', async () => {
    const respuesta = await getMisiones(new Request(`${BASE}?q=zzz`));
    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toEqual([]);
  });
});

describe('GET /api/misiones/[slug]', () => {
  it('responde 200 con la misión', async () => {
    const respuesta = await getMision(new Request(`${BASE}/m6-boss-final`), contexto('m6-boss-final'));
    expect(respuesta.status).toBe(200);
    expect((await respuesta.json()).nombre).toBe('Boss Final: Next.js');
  });

  it('responde 404 con un mensaje si el slug no existe', async () => {
    const respuesta = await getMision(new Request(`${BASE}/xxx`), contexto('xxx'));
    expect(respuesta.status).toBe(404);
    expect(await respuesta.json()).toEqual({ error: 'Misión no encontrada' });
  });
});

describe('/api/misiones/[slug]/apuntes', () => {
  it('POST válido responde 201 con el apunte ya recortado', async () => {
    const respuesta = await postApunte(peticionPost('m6-boss-final', '{"texto":"  Hola  "}'), contexto('m6-boss-final'));
    expect(respuesta.status).toBe(201);
    expect(await respuesta.json()).toEqual({ id: 1, misionSlug: 'm6-boss-final', texto: 'Hola' });
  });

  it('lo creado por POST aparece después en el GET', async () => {
    await postApunte(peticionPost('m6-boss-final', '{"texto":"guardado"}'), contexto('m6-boss-final'));
    const respuesta = await getApuntes(new Request(`${BASE}/m6-boss-final/apuntes`), contexto('m6-boss-final'));
    expect(respuesta.status).toBe(200);
    expect((await respuesta.json())[0].texto).toBe('guardado');
  });

  it('POST con texto vacío responde 400 con el mensaje del esquema', async () => {
    const respuesta = await postApunte(peticionPost('m6-boss-final', '{"texto":""}'), contexto('m6-boss-final'));
    expect(respuesta.status).toBe(400);
    expect(await respuesta.json()).toEqual({ error: 'Escribe algo antes de guardar' });
  });

  it('POST con JSON roto responde 400 y no 500', async () => {
    const respuesta = await postApunte(peticionPost('m6-boss-final', '{"texto":'), contexto('m6-boss-final'));
    expect(respuesta.status).toBe(400);
    expect(await respuesta.json()).toEqual({ error: 'El cuerpo no es un JSON válido' });
  });

  it('con una misión que no existe responde 404 antes de mirar el cuerpo', async () => {
    const respuesta = await postApunte(peticionPost('xxx', '{"texto":'), contexto('xxx'));
    expect(respuesta.status).toBe(404);
  });

  it('un POST rechazado no guarda nada', async () => {
    await postApunte(peticionPost('m6-boss-final', '{"texto":""}'), contexto('m6-boss-final'));
    const respuesta = await getApuntes(new Request(`${BASE}/m6-boss-final/apuntes`), contexto('m6-boss-final'));
    expect(await respuesta.json()).toEqual([]);
  });

  it('GET de una misión que no existe responde 404', async () => {
    const respuesta = await getApuntes(new Request(`${BASE}/xxx/apuntes`), contexto('xxx'));
    expect(respuesta.status).toBe(404);
  });
});
