import { z } from 'zod';

// ---------- Constantes ----------
export const MAX_CARACTERES = 280;

// Esquema de un apunte nuevo: lo usan el Route Handler (servidor) y el formulario (cliente)
export const esquemaApunte = z.object({
  texto: z
    .string('El texto tiene que ser una cadena')
    .trim()
    .min(1, 'Escribe algo antes de guardar')
    .max(MAX_CARACTERES, `Máximo ${MAX_CARACTERES} caracteres`),
});

export type DatosApunte = z.infer<typeof esquemaApunte>;
