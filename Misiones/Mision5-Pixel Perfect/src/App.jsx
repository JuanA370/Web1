import BotonTema from './components/BotonTema.jsx';
import { MARCA, ESLOGAN, DESCRIPCION } from './data/textos.js';

// Componente raíz de la landing: fondo y color de texto para los dos temas (las secciones llegan en el paso 3)
export default function App() {
  return (
    <div className="min-h-screen bg-blanco text-negro dark:bg-negro dark:text-blanco">
      <main className="mx-auto flex max-w-2xl flex-col items-start gap-6 px-gutter py-16">
        <BotonTema />
        <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{MARCA}</h1>
        <p className="rounded-tarjeta bg-lima px-4 py-2 font-display text-xl font-semibold text-negro">{ESLOGAN}</p>
        <p className="text-tinta-suave dark:text-niebla">{DESCRIPCION}</p>
      </main>
    </div>
  );
}
