import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Configuración de Vitest para Next.js (guía oficial de Next + bloque test de la U7 §6)
export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true }, // entiende el alias @/ de tsconfig.json
  test: {
    environment: 'jsdom', // los tests de componentes necesitan document y window
    setupFiles: './src/setupTests.ts', // se ejecuta antes de cada archivo de tests
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'], // mide todo el código, también lo que ningún test toca
      exclude: ['src/**/*.test.{ts,tsx}', 'src/setupTests.ts'],
    },
  },
});
