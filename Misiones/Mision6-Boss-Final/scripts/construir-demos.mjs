// Compila las misiones M1 a M5 y deja cada una en public/demos/mN, para que la M6 las sirva como archivos estáticos.
// No toca las carpetas de las misiones: solo lee de ellas y escribe en public/demos (que no se sube a git).
// Se ejecuta antes de next build (npm run build) o a mano con npm run demos.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

// ---------- Rutas ----------
const RAIZ_M6 = path.resolve(import.meta.dirname, '..');
const CARPETA_MISIONES = path.resolve(RAIZ_M6, '..');
const DESTINO = path.join(RAIZ_M6, 'public', 'demos');

// ---------- Misiones ----------
// vite: true si hay que compilarla con Vite; env: variables extra para el build
const MISIONES = [
  { id: 'm1', carpeta: 'Mision1-El despertar del DOM', vite: false },
  { id: 'm2', carpeta: 'Mision2-Async Odyssey', vite: true },
  { id: 'm3', carpeta: 'Mision3-Reactor Core', vite: true },
  // La M4 usaba json-server en localhost:3001: aquí apunta al API /api/dominios de la propia M6
  { id: 'm4', carpeta: 'Mision4-Full Contact Forms', vite: true, env: { VITE_API_URL: '/api' } },
  { id: 'm5', carpeta: 'Mision5-Pixel Perfect', vite: true },
];

// Ejecuta un comando en una carpeta y corta el script si falla.
// Las rutas van entre comillas dobles porque las carpetas de las misiones tienen espacios.
function ejecutar(comando, carpeta, env = {}) {
  execSync(comando, { cwd: carpeta, stdio: 'inherit', env: { ...process.env, ...env } });
}

rmSync(DESTINO, { recursive: true, force: true });
mkdirSync(DESTINO, { recursive: true });

for (const mision of MISIONES) {
  const origen = path.join(CARPETA_MISIONES, mision.carpeta);
  const salida = path.join(DESTINO, mision.id);
  console.log(`\n▶ ${mision.id} · ${mision.carpeta}`);

  if (!mision.vite) {
    // La M1 es HTML, CSS y JS sin compilar: se copia tal cual (menos el README)
    cpSync(origen, salida, {
      recursive: true,
      filter: (archivo) => path.basename(archivo) !== 'README.md',
    });
    continue;
  }

  // En Vercel la carpeta llega sin node_modules; en local se reutiliza si ya está.
  // --include=dev porque Vercel pone NODE_ENV=production y entonces npm ci se salta las
  // devDependencies, que es justo donde están Vite y sus plugins
  if (!existsSync(path.join(origen, 'node_modules'))) {
    ejecutar('npm ci --include=dev --no-audit --no-fund', origen);
  }

  // --base hace que las rutas del HTML (/src/main.jsx, /favicon.png…) apunten a /demos/mN/
  ejecutar(
    `npx vite build --base=/demos/${mision.id}/ --outDir "${salida}" --emptyOutDir`,
    origen,
    mision.env,
  );
}

console.log(`\n✓ Demos listas en ${path.relative(RAIZ_M6, DESTINO)}`);
