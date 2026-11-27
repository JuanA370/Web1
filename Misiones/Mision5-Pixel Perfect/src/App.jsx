// Componente raíz de la landing: de momento solo comprueba que Tailwind funciona
export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold md:text-6xl">Akkorde-on</h1>
      <p className="text-lg text-gray-600">Los acordes de hoy no se repiten.</p>
    </main>
  );
}
