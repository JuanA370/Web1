import type { Metadata } from 'next';
import './globals.css';

// Título y descripción que Next pone en el <head> de todas las páginas
export const metadata: Metadata = {
  title: 'Diario de misiones PWIC',
  description: 'Las siete misiones de Programación Web I contadas una a una: qué pedía cada una y qué aprendí.',
};

// Layout raíz: envuelve toda la aplicación con <html> y <body>
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
