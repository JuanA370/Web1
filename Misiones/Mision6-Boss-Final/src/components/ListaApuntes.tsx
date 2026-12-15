import type { Apunte } from '@/lib/apuntes';

// Lista de apuntes de una misión (Server Component: los datos llegan ya leídos por props)
export default function ListaApuntes({ apuntes }: { apuntes: Apunte[] }) {
  if (apuntes.length === 0) {
    return <p className="mt-3 text-tinta-suave dark:text-hueso-suave">Aún no hay apuntes.</p>;
  }

  return (
    <ul className="mt-3 space-y-2">
      {apuntes.map((apunte) => (
        <li
          key={apunte.id}
          className="rounded-tarjeta border border-borde px-4 py-3 break-words dark:border-borde-noche dark:bg-noche-alta"
        >
          {apunte.texto}
        </li>
      ))}
    </ul>
  );
}
