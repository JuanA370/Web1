// Todo el texto de la landing en un solo sitio: los componentes solo lo pintan.
// Datos del proyecto Akkorde-on (PRO3); cada cifra lleva su fuente.

// ---------- Constantes ----------
export const MARCA = 'Akkorde-on';

export const ESLOGAN = 'Los acordes de hoy no se repiten.';

export const DESCRIPCION =
  'Entradas para conciertos de música en directo en Madrid con 1 € de gastos por entrada, el precio final desde el principio y reventa como mucho al precio que pagaste.';

// Enlaces del menú: destino = id de cada sección
export const ENLACES = [
  { texto: 'El problema', destino: '#problema' },
  { texto: 'Cómo funciona', destino: '#como-funciona' },
  { texto: 'Ventajas', destino: '#ventajas' },
  { texto: 'Precios', destino: '#precios' },
  { texto: 'Preguntas', destino: '#preguntas' },
];

export const CIFRAS = [
  {
    valor: '79,50 € → 269,30 €',
    texto: 'Lo que llegó a costar una entrada de Bad Bunny tras sumar los cargos (150 € eran un cargo VIP).',
    fuente: 'OCU y Newtral',
  },
  {
    valor: '43 %',
    texto: 'de 90 personas encuestadas (39) marcó «gastos de gestión inesperados» al comprar entradas.',
    fuente: 'Encuesta del equipo de Akkorde-on',
  },
  {
    valor: '237 M€',
    texto: 'facturó la música en directo en Madrid en 2025: hay mucha gente comprando entradas.',
    fuente: 'Anuario de la APM 2026',
  },
];

export const PASOS = [
  { titulo: 'Busca por género', texto: 'Filtra los conciertos de Madrid por el género que te gusta y mira cuáles te pillan cerca.' },
  { titulo: 'Paga el precio final', texto: 'Ves lo que cuesta la entrada más 1 € de gastos desde el primer momento. Sin sorpresas al pagar.' },
  { titulo: 'Entra con tu QR', texto: 'Tu entrada es un código QR único en el móvil. Si al final no puedes ir, la revendes al mismo precio.' },
];

export const VENTAJAS = [
  { icono: '€', titulo: '1 € de gastos, siempre', texto: 'Un euro fijo por entrada que paga quien compra, cueste lo que cueste el concierto.' },
  { icono: '=', titulo: 'Precio final desde el inicio', texto: 'El precio que ves es el que pagas, como pide la Ley 10/2025.' },
  { icono: '↺', titulo: 'Reventa justa', texto: 'Puedes revender tu entrada, pero nunca por más de lo que pagaste.' },
  { icono: '♫', titulo: 'Solo música en directo', texto: 'Conciertos en Madrid buscados por género, sin mezclar con otro ocio.' },
  { icono: '▣', titulo: 'QR único', texto: 'Cada entrada tiene su propio código para entrar al concierto.' },
  { icono: '♥', titulo: 'Gratis para el promotor', texto: 'Salas y promotores publican sus conciertos sin pagar nada.' },
];

// Comparativa de una entrada de 50 € (ejemplo de reventa especulativa: 50 € → 90 €)
export const PRECIOS = {
  habitual: [
    'Gastos de gestión que aparecen al final de la compra',
    'Precio final que no ves hasta pagar',
    'Reventa a lo que pida el revendedor: de 50 € a 90 €',
  ],
  akkordeon: [
    '50 € de entrada + 1 € de gastos = 51 €',
    'Precio final visible desde el principio',
    'Reventa como mucho a 50 €, lo que pagaste',
  ],
};

export const PREGUNTAS = [
  { pregunta: '¿Quién paga el euro de gastos?', respuesta: 'Quien compra la entrada. Es 1 € fijo por entrada, y el promotor no paga nada.' },
  { pregunta: '¿Puedo revender mi entrada?', respuesta: 'Sí, pero como mucho al precio original. Así nadie hace negocio con la entrada de otro.' },
  { pregunta: '¿Qué conciertos hay?', respuesta: 'Solo música en directo en Madrid. Puedes buscarlos por género.' },
  { pregunta: '¿Cómo entro al concierto?', respuesta: 'Con el código QR único de tu entrada, desde el móvil.' },
  { pregunta: '¿Ya se puede usar?', respuesta: 'Todavía no: Akkorde-on es un prototipo del proyecto de Proyectos III de U-tad.' },
];
