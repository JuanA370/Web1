import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { apuntesDisponibles, crearApunte, obtenerApuntes, reiniciarApuntes } from './apuntes';

// Cada test empieza con el almacén vacío: si no, los apuntes de un test se colarían en el siguiente
beforeEach(() => {
  reiniciarApuntes();
});

describe('almacén de apuntes', () => {
  it('una misión sin apuntes devuelve una lista vacía', () => {
    expect(obtenerApuntes('m1-el-despertar-del-dom')).toEqual([]);
  });

  it('crearApunte devuelve el apunte con id, misión y texto', () => {
    expect(crearApunte('m3-reactor-core', 'Hooks arriba del todo')).toEqual({
      id: 1,
      misionSlug: 'm3-reactor-core',
      texto: 'Hooks arriba del todo',
    });
  });

  it('los ids crecen de uno en uno y los apuntes se guardan en orden', () => {
    crearApunte('m3-reactor-core', 'primero');
    crearApunte('m3-reactor-core', 'segundo');
    expect(obtenerApuntes('m3-reactor-core').map((apunte) => apunte.id)).toEqual([1, 2]);
    expect(obtenerApuntes('m3-reactor-core').map((apunte) => apunte.texto)).toEqual(['primero', 'segundo']);
  });

  it('cada misión solo ve sus propios apuntes', () => {
    crearApunte('m3-reactor-core', 'de la M3');
    crearApunte('m4-full-contact-forms', 'de la M4');
    expect(obtenerApuntes('m4-full-contact-forms')).toHaveLength(1);
    expect(obtenerApuntes('m4-full-contact-forms')[0].texto).toBe('de la M4');
  });

  it('reiniciarApuntes vacía el almacén y los ids vuelven a empezar en 1', () => {
    crearApunte('m3-reactor-core', 'se borrará');
    reiniciarApuntes();
    expect(obtenerApuntes('m3-reactor-core')).toEqual([]);
    expect(crearApunte('m3-reactor-core', 'nuevo').id).toBe(1);
  });
});

describe('apuntesDisponibles', () => {
  afterEach(() => {
    vi.unstubAllEnvs(); // devuelve process.env como estaba para el resto de tests
  });

  it('en local (sin VERCEL) los apuntes se ven', () => {
    vi.stubEnv('VERCEL', '');
    expect(apuntesDisponibles()).toBe(true);
  });

  it('en Vercel (VERCEL=1) se ocultan', () => {
    vi.stubEnv('VERCEL', '1');
    expect(apuntesDisponibles()).toBe(false);
  });
});
