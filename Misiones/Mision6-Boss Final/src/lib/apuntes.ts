import { z } from 'zod';

// ---------- Tipos ----------
export type Apunte = {
  id: number;
  misionSlug: string;
  texto: string;
};

type Almacen = {
  apuntes: Apunte[];
  siguienteId: number;
};

// ---------- Constantes ----------
export const MAX_CARACTERES = 280;

// Esquema del cuerpo del POST: lo usan a la vez el Route Handler (servidor) y el formulario (cliente)
export const esquemaApunte = z.object({
  texto: z
    .string('El texto tiene que ser una cadena')
    .trim()
    .min(1, 'Escribe algo antes de guardar')
    .max(MAX_CARACTERES, `Máximo ${MAX_CARACTERES} caracteres`),
});

export type DatosApunte = z.infer<typeof esquemaApunte>;

// Almacén en memoria del servidor, en globalThis para que páginas y API compartan el mismo array (U6 §9)
const almacenGlobal = globalThis as typeof globalThis & { __apuntes?: Almacen };

// Devuelve el almacén, creándolo vacío la primera vez
function almacen(): Almacen {
  return (almacenGlobal.__apuntes ??= { apuntes: [], siguienteId: 1 });
}

// Apuntes de una misión, en el orden en que se crearon
export function obtenerApuntes(slug: string): Apunte[] {
  return almacen().apuntes.filter((apunte) => apunte.misionSlug === slug);
}

// Guarda un apunte nuevo (el texto ya viene validado) y lo devuelve con su id
export function crearApunte(slug: string, texto: string): Apunte {
  const datos = almacen();
  const apunte = { id: datos.siguienteId, misionSlug: slug, texto };
  datos.siguienteId += 1;
  datos.apuntes.push(apunte);
  return apunte;
}

// Vacía el almacén (lo usan los tests para empezar cada caso desde cero)
export function reiniciarApuntes(): void {
  almacenGlobal.__apuntes = { apuntes: [], siguienteId: 1 };
}
