// ---------- Tipos ----------
export type EstadoMision = 'entregada' | 'en curso' | 'pendiente';

export type Mision = {
  slug: string;
  numero: number;
  nombre: string;
  unidad: string;
  lema: string;
  reto: string;
  proyecto: string;
  tecnologias: string[];
  entrega: string;
  defensa: string;
  estado: EstadoMision;
  nota: number | null;
  carpeta: string | null;
  demo: string | null; // ruta de la web compilada en public/demos (null si no tiene)
};

// ---------- Constantes ----------
const URL_MISIONES = 'https://github.com/JuanA370/Web1/tree/master/Misiones/';

// Las siete misiones del curso; nota = mejor nota en la Arena (null si aún no la hay)
const MISIONES: Mision[] = [
  {
    slug: 'm1-el-despertar-del-dom',
    numero: 1,
    nombre: 'El Despertar del DOM',
    unidad: 'U1',
    lema: 'Sin frameworks. Sin librerías. Tú contra el navegador.',
    reto: 'Una página interactiva con HTML, CSS y JavaScript puro, manipulando el DOM a mano.',
    proyecto: 'Simon Says en HTML, CSS y JavaScript puro, sin frameworks.',
    tecnologias: ['HTML', 'CSS', 'JavaScript'],
    entrega: '2026-10-04',
    defensa: '2026-10-07',
    estado: 'entregada',
    nota: 91,
    carpeta: 'Mision1-El despertar del DOM',
    demo: '/demos/m1/index.html',
  },
  {
    slug: 'm2-async-odyssey',
    numero: 2,
    nombre: 'Async Odyssey',
    unidad: 'U2',
    lema: 'El event loop no espera a nadie.',
    reto: 'Una app con Vite que consuma una API pública real con fetch, async/await y módulos ES.',
    proyecto: 'Buscador de personajes de Rick and Morty con Vite, fetch y async/await.',
    tecnologias: ['JavaScript', 'Vite', 'fetch'],
    entrega: '2026-10-18',
    defensa: '2026-10-21',
    estado: 'entregada',
    nota: 89,
    carpeta: 'Mision2-Async Odyssey',
    demo: '/demos/m2/index.html',
  },
  {
    slug: 'm3-reactor-core',
    numero: 3,
    nombre: 'Reactor Core',
    unidad: 'U3',
    lema: 'Todo es un componente.',
    reto: 'Rehacer la app anterior en React 19 con componentes, props, estado y efectos.',
    proyecto: 'Buscador de personajes de Rick and Morty con React 19, hooks y favoritos.',
    tecnologias: ['React', 'Vite'],
    entrega: '2026-11-01',
    defensa: '2026-11-04',
    estado: 'entregada',
    nota: 92,
    carpeta: 'Mision3-Reactor Core',
    demo: '/demos/m3/index.html',
  },
  {
    slug: 'm4-full-contact-forms',
    numero: 4,
    nombre: 'Full Contact Forms',
    unidad: 'U4',
    lema: 'Valida o muere.',
    reto: 'Una app React con un formulario serio, validación y peticiones HTTP.',
    proyecto: 'Lista de bloqueo de dominios de publicidad y rastreo con React Hook Form, Zod y TanStack Query.',
    tecnologias: ['React', 'React Hook Form', 'Zod', 'TanStack Query'],
    entrega: '2026-11-15',
    defensa: '2026-11-18',
    estado: 'entregada',
    nota: 94,
    carpeta: 'Mision4-Full Contact Forms',
    demo: '/demos/m4/index.html',
  },
  {
    slug: 'm5-pixel-perfect',
    numero: 5,
    nombre: 'Pixel Perfect',
    unidad: 'U5',
    lema: 'Utility-first o nada.',
    reto: 'Una landing page con Tailwind CSS v4: responsive, modo oscuro y sistema de diseño con @theme.',
    proyecto: 'Landing page de Akkorde-on con Tailwind CSS v4: responsive, modo oscuro y @theme.',
    tecnologias: ['React', 'Vite', 'Tailwind CSS'],
    entrega: '2026-11-29',
    defensa: '2026-12-02',
    estado: 'entregada',
    nota: null,
    carpeta: 'Mision5-Pixel Perfect',
    demo: '/demos/m5/index.html',
  },
  {
    slug: 'm6-boss-final',
    numero: 6,
    nombre: 'Boss Final: Next.js',
    unidad: 'U6',
    lema: 'Servidor y cliente, unidos por fin.',
    reto: 'Una app Next.js 16 con App Router, Server Components, una ruta dinámica y un Route Handler propio.',
    proyecto: 'Este diario: las misiones del curso con su detalle, un buscador y apuntes por misión.',
    tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    entrega: '2026-12-13',
    defensa: '2026-12-16',
    estado: 'en curso',
    nota: null,
    carpeta: 'Mision6-Boss-Final',
    demo: null,
  },
  {
    slug: 'm7-new-game-plus',
    numero: 7,
    nombre: 'New Game+',
    unidad: 'U7',
    lema: 'Si no está probado, está roto.',
    reto: 'Tests del Boss Final.',
    proyecto: '',
    tecnologias: [],
    entrega: '2026-12-13',
    defensa: '2026-12-16',
    estado: 'pendiente',
    nota: null,
    carpeta: null,
    demo: null,
  },
];

// Devuelve todas las misiones en orden
export function obtenerMisiones(): Mision[] {
  return MISIONES;
}

// Devuelve la misión con ese slug, o undefined si no existe
export function obtenerMision(slug: string): Mision | undefined {
  return MISIONES.find((mision) => mision.slug === slug);
}

// Filtra por texto (nombre, lema, proyecto o tecnologías) y por unidad; vacío = sin filtro
export function filtrarMisiones(texto: string, unidad: string): Mision[] {
  const buscado = texto.trim().toLowerCase();
  return MISIONES.filter((mision) => {
    if (unidad && mision.unidad !== unidad) return false;
    if (!buscado) return true;
    const donde = [mision.nombre, mision.lema, mision.proyecto, ...mision.tecnologias];
    return donde.some((campo) => campo.toLowerCase().includes(buscado));
  });
}

// Cifras para la portada: cuántas misiones hay, cuántas entregadas y la nota media de las que tienen nota
export function resumenCurso(misiones: Mision[]) {
  const notas = misiones
    .map((mision) => mision.nota)
    .filter((nota): nota is number => nota !== null);
  const media = notas.length === 0 ? null : notas.reduce((suma, nota) => suma + nota, 0) / notas.length;
  return {
    total: misiones.length,
    entregadas: misiones.filter((mision) => mision.estado === 'entregada').length,
    notaMedia: media === null ? null : Math.round(media),
  };
}

// Pasa una fecha AAAA-MM-DD a DD/MM/AAAA sin crear un Date (así no depende de la zona horaria)
export function formatearFecha(fecha: string): string {
  const [anio, mes, dia] = fecha.split('-');
  return `${dia}/${mes}/${anio}`;
}

// Enlace a la carpeta de la misión en GitHub (null si aún no tiene carpeta)
export function urlRepo(mision: Mision): string | null {
  if (!mision.carpeta) return null;
  return URL_MISIONES + encodeURI(mision.carpeta);
}
