'use client'; // tiene estado, eventos y useRouter: tiene que ejecutarse en el navegador

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { esquemaApunte, MAX_CARACTERES, type DatosApunte } from '@/lib/esquemaApunte';

// ---------- Constantes ----------
const DURACION_AVISO_MS = 3000;

// Formulario para añadir un apunte: valida con Zod, hace POST a la API propia y pide al servidor la lista nueva
export default function FormularioApunte({ slug }: { slug: string }) {
  const router = useRouter();
  const [errorServidor, setErrorServidor] = useState('');
  const [guardado, setGuardado] = useState(false);
  const [guardados, setGuardados] = useState(0); // cuenta los guardados: cada uno nuevo reinicia el aviso
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DatosApunte>({
    resolver: zodResolver(esquemaApunte),
    defaultValues: { texto: '' },
  });

  // El aviso «Apunte guardado» se quita a los 3 s del ÚLTIMO guardado; al cambiar guardados, la limpieza
  // cancela el temporizador anterior y se programa uno nuevo (antes mandaba el del primer guardado)
  useEffect(() => {
    if (!guardado) return;
    const temporizador = setTimeout(() => setGuardado(false), DURACION_AVISO_MS);
    return () => clearTimeout(temporizador);
  }, [guardado, guardados]);

  // Envía el apunte ya validado; si va bien, vacía el campo y refresca los datos del servidor
  async function guardar(datos: DatosApunte) {
    setErrorServidor('');
    try {
      const respuesta = await fetch(`/api/misiones/${slug}/apuntes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });
      if (!respuesta.ok) {
        const cuerpo = await respuesta.json().catch(() => ({}));
        setErrorServidor(cuerpo.error ?? 'No se pudo guardar el apunte');
        return;
      }
      reset();
      setGuardado(true);
      setGuardados((total) => total + 1);
      router.refresh();
    } catch {
      setErrorServidor('No hay conexión con el servidor');
    }
  }

  const mensajeError = errors.texto?.message ?? errorServidor;

  return (
    <form onSubmit={handleSubmit(guardar)} noValidate className="mt-6">
      <label htmlFor="texto-apunte" className="block font-semibold">
        Nuevo apunte
      </label>
      <textarea
        id="texto-apunte"
        rows={3}
        maxLength={MAX_CARACTERES}
        aria-invalid={mensajeError ? true : undefined}
        aria-describedby={mensajeError ? 'error-apunte' : undefined}
        className="mt-2 w-full rounded-tarjeta border border-borde bg-transparent p-3 dark:border-borde-noche"
        {...register('texto')}
      />
      {mensajeError && (
        <p id="error-apunte" role="alert" className="mt-2 text-red-700 dark:text-red-300">
          {mensajeError}
        </p>
      )}
      <div className="mt-3 flex items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-11 rounded-tarjeta bg-acento px-5 font-semibold text-papel disabled:opacity-60 dark:bg-acento-claro dark:text-noche"
        >
          {isSubmitting ? 'Guardando…' : 'Guardar apunte'}
        </button>
        <p role="status" className="text-acento dark:text-acento-claro">
          {guardado ? 'Apunte guardado' : ''}
        </p>
      </div>
    </form>
  );
}
