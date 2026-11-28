import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Problema from './components/Problema.jsx';
import ComoFunciona from './components/ComoFunciona.jsx';
import Ventajas from './components/Ventajas.jsx';
import Comparativa from './components/Comparativa.jsx';
import Faq from './components/Faq.jsx';
import LlamadaFinal from './components/LlamadaFinal.jsx';
import Pie from './components/Pie.jsx';

// Componente raíz de la landing: fondo y color de texto para los dos temas y las secciones en orden
export default function App() {
  return (
    <div className="min-h-screen bg-blanco text-negro dark:bg-negro dark:text-blanco">
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <ComoFunciona />
        <Ventajas />
        <Comparativa />
        <Faq />
        <LlamadaFinal />
      </main>
      <Pie />
    </div>
  );
}
