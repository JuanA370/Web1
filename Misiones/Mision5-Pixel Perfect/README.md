# Akkorde-on · Landing

Misión M5 · Pixel Perfect — Web Development I.

## Cómo probarlo
Ejecuta npm install y después npm run dev, y abre la dirección que
muestra Vite (normalmente http://localhost:5173).

Es la landing page de Akkorde-on, el proyecto de Proyectos III: una web
de entradas para conciertos de música en directo en Madrid con 1 € de
gastos por entrada, el precio final desde el principio y reventa como
mucho al precio original. Está hecha con React 19 y Tailwind CSS v4
(configuración CSS-first: @import "tailwindcss" y @theme en
src/index.css, sin tailwind.config.js).

Qué probar:
- Abre las herramientas de desarrollo y mira la página a 360, 768 y
  1280 px: en el móvil todo va en una columna y el menú se pliega; las
  rejillas pasan a 2 y 3 columnas al ensanchar; desde 1024 px el menú
  sale en fila y la portada en dos columnas.
- Pulsa el botón de la luna o el sol: cambia entre tema claro y oscuro.
  Al cargar, la página arranca con el tema de tu sistema.
- Recorre la página solo con el teclado (Tab, Enter): todos los enlaces
  y botones enseñan un anillo de foco y las preguntas frecuentes se
  abren con Enter.
- Pasa el ratón por las tarjetas de ventajas: suben un poco y el icono
  se pone lima.
- Bonus: al cargar, el texto de la portada y luego el logo suben y
  aparecen. La animación es un @keyframes registrado como utilidad en
  @theme (--animate-aparecer). Con «reducir movimiento» activado en el
  sistema no se anima.

npm run lint pasa el linter y npm run build genera dist.

Sistema de diseño (src/index.css): los cuatro colores del logo (lima,
crema, negro y blanco) y tres de apoyo, la fuente de los titulares, el
margen lateral, el redondeo de las tarjetas y la animación. El contraste
de todos los textos está medido en los dos temas: el más bajo es 8,17:1
(el mínimo es 4,5:1). El lima no se usa nunca como texto en el tema
claro porque sobre blanco da 1,16:1.

Fuera del material de la U5: la animación del bonus (@keyframes y
--animate-*), leer el tema del sistema al arrancar con matchMedia, la
fuente Bricolage Grotesque de Google Fonts, mix-blend-multiply para que
el fondo blanco del logo tome el color del panel y las preguntas con
<details> de HTML. Las cifras de la sección del problema llevan su
fuente; no hay opiniones inventadas.

## Uso de IA
Usé Claude Code para el código. En cada paso escribía el código, lo
probaba en el navegador y me lo explicaba línea a línea antes de seguir.
Las decisiones fueron mías: hacer la landing de mi proyecto de PRO3,
hacerla nueva en vez de reutilizar la web del equipo, trabajar paso a
paso con un commit por paso y poner el logo real de Akkorde-on en la
portada.

Prompts reales:
- "Okey vamos a hacer la practica 5 de web I, pero antes chequea que
  tenemos en el temario (si tenemos lo de tailwind, tema 5 y tema 6) y
  dime que hay que hacer para la practica".
- "toma logos" (con las dos imágenes del logo del proyecto). Con eso,
  el acordeón que la IA había dibujado con franjas de Tailwind en la
  portada se cambió por el logo real.

Cómo se verificó: npm run lint, npm run build y pruebas en el navegador
en cada paso a 360, 768, 900 y 1280 px en claro y en oscuro. El
contraste se midió con la fórmula WCAG sobre todos los textos de la
página. Después de entregar repasé el código commit a commit y concepto
a concepto, probando cada cosa en Chrome con las DevTools.

No escribí código a mano.

## Autopsia
Las dos decisiones las propuso la IA durante el trabajo; las acepté
después de entenderlas y comprobarlas en el navegador.

1. El modo oscuro usa colores fijos de marca con su pareja dark: en
   cada clase (bg-blanco dark:bg-negro) en vez de tokens que cambian de
   valor según el tema (un --color-fondo distinto en :root y en .dark).
   Descarté los tokens que cambian solos porque el tema 5 no los usa y
   con dark: se ve en cada clase qué color lleva cada tema; el precio es
   escribir cada color dos veces.
2. El menú y la portada cambian en lg: (1024 px) y no en md: (768 px).
   Lo hice primero con md: y a 768 px los cinco enlaces y el nombre se
   partían en dos líneas. Descarté md: aunque sea el corte «de tablet»
   porque el corte tiene que ir donde se rompe el contenido.
