import { beforeEach, describe, expect, it } from 'vitest';
import { crearDominio, obtenerDominios, quitarDominio, reiniciarDominios } from './dominios';

beforeEach(() => {
  reiniciarDominios();
});

describe('obtenerDominios', () => {
  it('sin filtros devuelve los 7 registros de db.json, también el roto', () => {
    expect(obtenerDominios()).toHaveLength(7);
  });

  it('filtra por un campo como json-server', () => {
    const malware = obtenerDominios({ categoria: 'malware' });
    expect(malware.length).toBeGreaterThan(0);
    expect(malware.every((dominio) => dominio.categoria === 'malware')).toBe(true);
  });

  it('compara como texto, así que ?id=1 encuentra el id numérico 1', () => {
    expect(obtenerDominios({ id: '1' })).toHaveLength(1);
  });

  it('con un valor que no tiene nadie devuelve una lista vacía', () => {
    expect(obtenerDominios({ dominio: 'no-existe.example' })).toEqual([]);
  });
});

describe('crearDominio', () => {
  it('le da el siguiente id e ignora el id que traiga', () => {
    const nuevo = crearDominio({ id: 99, dominio: 'ads.example' });
    expect(nuevo).toEqual({ id: 8, dominio: 'ads.example' });
    expect(obtenerDominios()).toHaveLength(8);
  });

  it('no repite un id aunque se haya borrado el último', () => {
    quitarDominio(7);
    expect(crearDominio({ dominio: 'otro.example' }).id).toBe(8);
  });
});

describe('quitarDominio', () => {
  it('quita el dominio y devuelve true', () => {
    expect(quitarDominio(1)).toBe(true);
    expect(obtenerDominios({ id: '1' })).toEqual([]);
  });

  it('devuelve false si el id no existe', () => {
    expect(quitarDominio(999)).toBe(false);
    expect(obtenerDominios()).toHaveLength(7);
  });
});
