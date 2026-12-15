import { describe, expect, it } from 'vitest';
import { esquemaApunte, MAX_CARACTERES } from './esquemaApunte';

// Primer mensaje de error del esquema, o null si los datos son válidos
function errorDe(datos: unknown): string | null {
  const resultado = esquemaApunte.safeParse(datos);
  return resultado.success ? null : resultado.error.issues[0].message;
}

describe('esquemaApunte', () => {
  it('acepta un texto normal', () => {
    expect(errorDe({ texto: 'Server Components por defecto' })).toBeNull();
  });

  it('recorta los espacios de los extremos antes de guardar', () => {
    const resultado = esquemaApunte.safeParse({ texto: '   hola   ' });
    expect(resultado.success && resultado.data.texto).toBe('hola');
  });

  it('rechaza el texto vacío y el que solo tiene espacios', () => {
    expect(errorDe({ texto: '' })).toBe('Escribe algo antes de guardar');
    expect(errorDe({ texto: '     ' })).toBe('Escribe algo antes de guardar');
  });

  it('extremo inferior: 1 carácter vale', () => {
    expect(errorDe({ texto: 'a' })).toBeNull();
  });

  it('extremo superior: 280 caracteres valen y 281 no', () => {
    expect(errorDe({ texto: 'a'.repeat(MAX_CARACTERES) })).toBeNull();
    expect(errorDe({ texto: 'a'.repeat(MAX_CARACTERES + 1) })).toBe('Máximo 280 caracteres');
  });

  it('los espacios de los extremos no cuentan para el máximo', () => {
    expect(errorDe({ texto: `  ${'a'.repeat(MAX_CARACTERES)}  ` })).toBeNull();
  });

  it('rechaza lo que no es una cadena o no trae texto', () => {
    expect(errorDe({ texto: 5 })).toBe('El texto tiene que ser una cadena');
    expect(errorDe({ texto: null })).toBe('El texto tiene que ser una cadena');
    expect(errorDe({})).toBe('El texto tiene que ser una cadena');
  });
});
