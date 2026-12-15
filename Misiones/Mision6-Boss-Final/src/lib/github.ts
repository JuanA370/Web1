// ---------- Tipos ----------
export type UltimoCommit = {
  fecha: string; // AAAA-MM-DD
  mensaje: string; // solo la primera línea
  url: string;
};

// ---------- Constantes ----------
// API pública de GitHub: lista los commits del repo que tocan una ruta (sin token: 60 peticiones por hora)
const API_COMMITS = 'https://api.github.com/repos/JuanA370/Web1/commits';
const UNA_HORA = 3600;

// Último commit de la carpeta de una misión, pedido en el servidor (U6 §8).
// revalidate guarda la respuesta una hora (ISR): GitHub recibe como mucho una petición por hora y misión.
// Devuelve null si GitHub falla (sin red, límite de peticiones, respuesta rara): la página no se rompe por esto.
export async function obtenerUltimoCommit(carpeta: string): Promise<UltimoCommit | null> {
  const ruta = encodeURIComponent(`Misiones/${carpeta}`);
  let respuesta: Response;
  try {
    respuesta = await fetch(`${API_COMMITS}?path=${ruta}&per_page=1`, {
      next: { revalidate: UNA_HORA },
    });
  } catch {
    return null; // sin conexión con GitHub
  }
  if (!respuesta.ok) return null; // p. ej. 403 cuando se acaba el límite de peticiones

  const commits: unknown = await respuesta.json();
  if (!Array.isArray(commits) || commits.length === 0) return null;

  // Solo se usan tres campos; si GitHub cambiara el formato, mejor no pintar nada que pintar basura
  const { html_url: url, commit } = commits[0] ?? {};
  const fecha = commit?.author?.date;
  const mensaje = commit?.message;
  if (typeof url !== 'string' || typeof fecha !== 'string' || typeof mensaje !== 'string') return null;

  return { fecha: fecha.slice(0, 10), mensaje: mensaje.split('\n')[0], url };
}
