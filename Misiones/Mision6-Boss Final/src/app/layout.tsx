import type { Metadata } from 'next';
import Cabecera from '@/components/Cabecera';
import './globals.css';

// Título y descripción que Next pone en el <head> de todas las páginas
export const metadata: Metadata = {
  title: 'Diario de misiones PWIC',
  description: 'Las siete misiones de Programación Web I contadas una a una: qué pedía cada una y qué hice.',
};

// Layout raíz: envuelve toda la aplicación con <html>, <body> y la cabecera
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-papel text-tinta antialiased dark:bg-noche dark:text-hueso">
        <Cabecera />
        {children}
      </body>
    </html>
  );
}
