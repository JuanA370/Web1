import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Problema from './components/Problema.jsx';
import ComoFunciona from './components/ComoFunciona.jsx';

// Componente raíz de la landing: fondo y color de texto para los dos temas y las secciones en orden
export default function App() {
  return (
    <div className="min-h-screen bg-blanco text-negro dark:bg-negro dark:text-blanco">
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <ComoFunciona />
      </main>
    </div>
  );
}
