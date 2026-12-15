import { describe, expect, it } from 'vitest';
import {
  filtrarMisiones,
  formatearFecha,
  obtenerMision,
  obtenerMisiones,
  resumenCurso,
  urlRepo,
  type Mision,
} from './misiones';

// ---------- Ayudantes ----------
// Números de las misiones de una lista: más fácil de leer en las aserciones que los objetos enteros
function numeros(misiones: Mision[]): number[] {
  return misiones.map((mision) => mision.numero);
}

// Misión de prueba a partir de la M1, cambiando solo los campos que le pasemos
function misionCon(cambios: Partial<Mision>): Mision {
  return { ...obtenerMisiones()[0], ...cambios };
}

describe('obtenerMisiones', () => {
  it('devuelve las 7 misiones en orden', () => {
    expect(numeros(obtenerMisiones())).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('no repite ningún slug (la ruta /misiones/[slug] depende de ello)', () => {
    const slugs = obtenerMisiones().map((mision) => mision.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe('obtenerMision', () => {
  it('encuentra una misión por su slug', () => {
    expect(obtenerMision('m5-pixel-perfect')?.nombre).toBe('Pixel Perfect');
  });

  it('devuelve el MISMO objeto de la lista (toBe compara referencia)', () => {
    expect(obtenerMision('m3-reactor-core')).toBe(obtenerMisiones()[2]);
  });

  it('una copia con los mismos datos es igual en valor pero no la misma referencia', () => {
    const copia = { ...obtenerMisiones()[2] };
    expect(obtenerMision('m3-reactor-core')).toEqual(copia);
    expect(obtenerMision('m3-reactor-core')).not.toBe(copia);
  });

  it('devuelve undefined si el slug no existe, está vacío o cambia las mayúsculas', () => {
    expect(obtenerMision('xxx')).toBeUndefined();
    expect(obtenerMision('')).toBeUndefined();
    expect(obtenerMision('M3-REACTOR-CORE')).toBeUndefined();
  });
});

describe('filtrarMisiones', () => {
  it('sin texto ni unidad devuelve todas', () => {
    expect(filtrarMisiones('', '')).toHaveLength(7);
  });

  it('un texto de solo espacios cuenta como vacío', () => {
    expect(filtrarMisiones('   ', '')).toHaveLength(7);
  });

  it('busca en las tecnologías', () => {
    expect(numeros(filtrarMisiones('react', ''))).toEqual([3, 4, 5]);
    expect(numeros(filtrarMisiones('zod', ''))).toEqual([4]);
  });

  it('busca en el lema y en el nombre', () => {
    expect(numeros(filtrarMisiones('event loop', ''))).toEqual([2]);
    expect(numeros(filtrarMisiones('reactor', ''))).toEqual([3]);
  });

  it('no distingue mayúsculas e ignora los espacios de los extremos', () => {
    expect(numeros(filtrarMisiones('  TAILWIND ', ''))).toEqual([5, 6]);
  });

  it('filtra por unidad', () => {
    expect(numeros(filtrarMisiones('', 'U5'))).toEqual([5]);
  });

  it('combina texto y unidad (tienen que cumplirse los dos)', () => {
    expect(numeros(filtrarMisiones('react', 'U4'))).toEqual([4]);
    expect(filtrarMisiones('tailwind', 'U4')).toEqual([]);
  });

  it('devuelve lista vacía si nada coincide o la unidad no existe', () => {
    expect(filtrarMisiones('zzz', '')).toEqual([]);
    expect(filtrarMisiones('', 'U9')).toEqual([]);
  });
});

describe('resumenCurso', () => {
  it('con los datos reales: 7 misiones, 5 entregadas y media 92 (91,5 redondeado)', () => {
    expect(resumenCurso(obtenerMisiones())).toEqual({ total: 7, entregadas: 5, notaMedia: 92 });
  });

  it('sin misiones no divide entre cero: la media es null', () => {
    expect(resumenCurso([])).toEqual({ total: 0, entregadas: 0, notaMedia: null });
  });

  it('si ninguna tiene nota, la media es null aunque haya entregadas', () => {
    const misiones = [misionCon({ nota: null, estado: 'entregada' }), misionCon({ nota: null })];
    expect(resumenCurso(misiones)).toEqual({ total: 2, entregadas: 2, notaMedia: null });
  });

  it('ignora las misiones sin nota al hacer la media y redondea', () => {
    const misiones = [misionCon({ nota: 90 }), misionCon({ nota: 91 }), misionCon({ nota: null })];
    expect(resumenCurso(misiones).notaMedia).toBe(91);
  });

  it('una nota de 0 cuenta (no es lo mismo que no tener nota)', () => {
    const misiones = [misionCon({ nota: 0 }), misionCon({ nota: 100 })];
    expect(resumenCurso(misiones).notaMedia).toBe(50);
  });
});

describe('formatearFecha', () => {
  it('pasa AAAA-MM-DD a DD/MM/AAAA', () => {
    expect(formatearFecha('2026-12-15')).toBe('15/12/2026');
  });

  it('conserva los ceros de día y mes', () => {
    expect(formatearFecha('2027-01-05')).toBe('05/01/2027');
  });
});

describe('demo', () => {
  it('las misiones M1 a M5 tienen su web en /demos/mN/', () => {
    const conDemo = obtenerMisiones().filter((mision) => mision.demo !== null);
    expect(conDemo.map((mision) => mision.demo)).toEqual(
      [1, 2, 3, 4, 5].map((numero) => `/demos/m${numero}/index.html`),
    );
  });
});

describe('urlRepo', () => {
  it('codifica los espacios de la carpeta', () => {
    expect(urlRepo(obtenerMisiones()[0])).toBe(
      'https://github.com/JuanA370/Web1/tree/master/Misiones/Mision1-El%20despertar%20del%20DOM'
    );
  });

  it('devuelve null si la misión aún no tiene carpeta', () => {
    expect(urlRepo(misionCon({ carpeta: null }))).toBeNull();
  });
});
