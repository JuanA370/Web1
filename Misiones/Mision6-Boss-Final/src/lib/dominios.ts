import dominiosIniciales from '@/data/dominios.json';

// ---------- Tipos ----------
// El API imita a json-server: guarda lo que le manden sin validar los campos (la M4 valida con Zod
// al recibirlos, y por eso el registro 7 llega roto a propósito). Lo único fijo es el id numérico.
export type Dominio = { id: number } & Record<string, unknown>;

type Almacen = {
  dominios: Dominio[];
  siguienteId: number;
};

// Almacén en memoria del servidor, en globalThis como el de los apuntes (U6 §9)
const almacenGlobal = globalThis as typeof globalThis & { __dominios?: Almacen };

// Copia de los datos de db.json de la M4, para que cada reinicio empiece igual que allí
function almacenNuevo(): Almacen {
  const dominios: Dominio[] = dominiosIniciales.map((dominio) => ({ ...dominio }));
  const mayorId = Math.max(0, ...dominios.map((dominio) => dominio.id));
  return { dominios, siguienteId: mayorId + 1 };
}

function almacen(): Almacen {
  return (almacenGlobal.__dominios ??= almacenNuevo());
}

// Como json-server: cada filtro ?campo=valor deja solo los dominios cuyo campo vale eso (comparado como texto)
export function obtenerDominios(filtros: Record<string, string> = {}): Dominio[] {
  const condiciones = Object.entries(filtros);
  return almacen().dominios.filter((dominio) =>
    condiciones.every(([campo, valor]) => String(dominio[campo]) === valor),
  );
}

// Guarda un dominio nuevo con el siguiente id (si traía un id propio, se ignora) y lo devuelve
export function crearDominio(datos: Record<string, unknown>): Dominio {
  const datosAlmacen = almacen();
  const dominio: Dominio = { ...datos, id: datosAlmacen.siguienteId };
  datosAlmacen.siguienteId += 1;
  datosAlmacen.dominios.push(dominio);
  return dominio;
}

// Quita el dominio con ese id; devuelve false si no existía
export function quitarDominio(id: number): boolean {
  const datos = almacen();
  const posicion = datos.dominios.findIndex((dominio) => dominio.id === id);
  if (posicion === -1) return false;
  datos.dominios.splice(posicion, 1);
  return true;
}

// Vuelve a los datos iniciales (lo usan los tests para empezar cada caso desde cero)
export function reiniciarDominios(): void {
  almacenGlobal.__dominios = almacenNuevo();
}
