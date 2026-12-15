# Diario de misiones PWIC

Misión M6 · Boss Final: Next.js — Web Development I.

![tests-m6](https://github.com/JuanA370/Web1/actions/workflows/tests-m6.yml/badge.svg)

## Cómo probarlo
En producción (Vercel): https://boss-final-hazel.vercel.app

En local: ejecuta npm install y después npm run dev, y abre http://localhost:3000.

Es un diario de las seis misiones de la asignatura: qué pedía cada una,
qué hice, fechas, estado y nota en la Arena, con un buscador y apuntes
por misión. Está hecho con Next.js 16 (App Router), React 19,
TypeScript y Tailwind CSS v4. Los datos de las misiones son reales: las
notas son las de la Arena, ya ajustadas por la defensa escrita (la M2
se quedó en 36 por la defensa), y lo que aún no tiene nota sale como
«sin nota».

Rutas:
- / es la portada (Server Component) con el resumen del curso.
- /misiones es la lista. Tiene un layout anidado con el índice lateral,
  que se queda fijo al navegar entre la lista y cada misión, y un
  loading.tsx dentro del grupo de rutas (listado).
- /misiones/[slug] es el detalle de una misión. Lee params con await,
  llama a notFound() si el slug no existe y tiene título propio con
  generateMetadata. Además pide en el servidor, con fetch, el último
  commit de la carpeta de la misión a la API de GitHub (ver «Data
  fetching» abajo). Debajo están los apuntes y el formulario para
  añadir uno.
- /api/misiones (GET, con ?q= y ?unidad=), /api/misiones/[slug] (GET)
  y /api/misiones/[slug]/apuntes (GET y POST) son el API propio.

Qué probar:
- /misiones/xxx: sale «Esa misión no existe» con estado 404 de verdad
  (míralo en la pestaña Red de las DevTools).
- En /misiones, busca «react» o elige una unidad: el buscador pide los
  datos a GET /api/misiones (se ve en la pestaña Red).
- En local, en el detalle de una misión, guarda un apunte vacío (sale el error y
  el campo queda marcado como no válido) y luego uno con texto: aparece
  en la lista sin recargar la página y el aviso «Apunte guardado» se va
  a los 3 segundos.
- El API con curl:
  curl -i localhost:3000/api/misiones?q=react da 200 con las misiones 3, 4 y 5.
  curl -i localhost:3000/api/misiones/xxx da 404.
  curl -i -X POST -H "Content-Type: application/json" -d '{"texto":"hola"}' localhost:3000/api/misiones/m6-boss-final/apuntes da 201.
  Con {"texto":""} da 400, con JSON roto da 400 y con una misión que no
  existe da 404.
- Mira la página a 360, 768 y 1280 px y con el sistema en tema claro y
  oscuro.

npm run lint pasa el linter y npm run build compila: las páginas
estáticas salen con ○ y el detalle y el API salen con ƒ (dinámicas).

Frontera servidor/cliente: todo es Server Component salvo tres
archivos, que llevan 'use client' con un comentario que explica por
qué: FormularioApunte (estado, eventos y useRouter), BuscadorMisiones
(estado y eventos) y misiones/error.tsx (los límites de error siempre
son de cliente). Las páginas leen los datos de src/lib/ en el servidor
y se los pasan a esos componentes como props.

Los apuntes se guardan en un array en memoria del servidor (en
globalThis, como en la U6), así que se pierden al reiniciar el
servidor. No hay base de datos. Por eso en producción (Vercel) la
sección de apuntes no se muestra: allí hay varias instancias del
servidor que se apagan solas y un apunte podía no salir al recargar.
apuntesDisponibles() en src/lib/apuntes.ts lo decide con la variable
VERCEL, que Vercel define. En local (npm run dev) funcionan.

## Webs de las misiones M1 a M5
El detalle de las misiones M1 a M5 tiene un enlace «Ver la web» que abre
esa misión funcionando, servida por esta misma app desde public/demos.
npm run build ejecuta antes npm run demos
(scripts/construir-demos.mjs), que:
- copia la M1 tal cual (es HTML, CSS y JS sin compilar);
- compila la M2, la M3, la M4 y la M5 con vite build
  --base=/demos/mN/, para que sus rutas (/src/main.jsx, /favicon.png…)
  funcionen dentro de /demos/mN/;
- no cambia nada en las carpetas de las misiones: solo lee de ellas.
  public/demos no se sube a git, se genera en cada build.

La M4 usaba json-server (npm run api) como API. Aquí se compila con
VITE_API_URL=/api y la M6 tiene /api/dominios (GET con filtros
?campo=valor, POST) y /api/dominios/[id] (DELETE), que responden como
json-server y empiezan con los datos de su db.json, también el registro
roto a propósito. Igual que los apuntes, se guardan en memoria: se
pierden al reiniciar el servidor.

En local, npm run dev no genera las demos: hay que ejecutar antes
npm run demos una vez.

Qué probar: en /misiones/m4-full-contact-forms, «Ver la web», añadir y
quitar un dominio. curl -i localhost:3000/api/dominios?categoria=malware
da 200 y curl -i -X DELETE localhost:3000/api/dominios/999 da 404.

## Data fetching
- Los datos de las misiones están en src/lib y las páginas los leen
  directamente en el servidor (ver la Autopsia: no hacen fetch a mi
  propio API).
- El detalle de cada misión hace un fetch real en el servidor:
  obtenerUltimoCommit (src/lib/github.ts) pide a la API de GitHub el
  último commit de la carpeta de la misión, con
  next: { revalidate: 3600 }. Es ISR (U6 §8): la respuesta se guarda
  una hora y GitHub recibe como mucho una petición por hora y misión.
- Si GitHub falla (sin red, un 403 por el límite de 60 peticiones por
  hora sin token, o un formato raro), la función devuelve null y la
  página pone «No se pudo consultar GitHub ahora mismo.». No lanzo el
  error a error.tsx a propósito: es un dato secundario y no tiene
  sentido tumbar el detalle entero porque GitHub no conteste.
- Los errores de verdad de la ruta van a misiones/error.tsx (con
  retry) y una misión que no existe, a notFound() con un 404 real.

## Tests (puntos extra U7)
npm run test:run ejecuta los 94 tests con Vitest una vez y
npm run coverage los ejecuta con cobertura. En GitHub se ejecutan solos
en cada push (.github/workflows/tests-m6.yml, el badge de arriba).

Qué se prueba y por qué esos casos:
- src/lib (misiones, apuntes, esquema Zod): casos normales y límite.
  Texto vacío y solo espacios, mayúsculas, 280 y 281 caracteres, un
  texto que no es una cadena, un slug que no existe, una unidad sin
  misiones, una media sin notas (sin dividir entre cero) y una nota de 0,
  que no es lo mismo que no tener nota.
- Route Handlers (src/app/api/misiones/api.test.ts): se llaman como
  funciones con un Request y se mira el código de estado. Uno de los
  casos comprueba que una misión que no existe da 404 antes de mirar el
  cuerpo.
- Componentes con React Testing Library y user-event, buscando por rol
  y etiqueta como lo haría una persona: el formulario (carga, 201, 400,
  500 sin JSON y sin red, con fetch simulado con vi.stubGlobal), el
  buscador, la lista de apuntes y error.tsx (retry como vi.fn y
  console.error espiado con vi.spyOn).
- El hook useBusquedaMisiones con renderHook y act.
- El aviso de 3 segundos con temporizadores falsos.

Para comprobar que los tests no son huecos, rompí a propósito varias
piezas y miré que fallaran. Por ejemplo, quitar el toLowerCase del
buscador hace fallar 4 tests y quitar el finally del hook hace fallar 2.

Cobertura: 86 % de líneas. Están al 100 % src/lib, el hook, los Route
Handlers, error.tsx y los componentes con lógica. Lo que queda sin
cubrir son las páginas y los layouts, que son Server Components (la
mayoría async, y la guía de Next dice que Vitest todavía no los
soporta), y piezas sin lógica como not-found.tsx, loading.tsx y la
cabecera. Su lógica está en src/lib, que sí está probado. Para probar
las páginas enteras haría falta un test end to end, que queda fuera.

Test de regresión: un bug real.
- El bug: si guardabas dos apuntes seguidos en menos de 3 segundos, el
  aviso «Apunte guardado» del segundo se quitaba a los 3 segundos del
  primero. El estado guardado ya valía true, así que el efecto no se
  volvía a lanzar y mandaba el temporizador del primer guardado. Lo vi
  revisando el código del formulario.
- El test en rojo (commit b11ffc3, en GitHub Actions sale en rojo):
  guarda en el segundo 0, guarda otra vez en el segundo 2 y comprueba
  que en el segundo 3,5 el aviso sigue ahí. Fallaba en esa línea.
- El arreglo (commit 8f93959): un contador de guardados en las
  dependencias del efecto. Cada guardado nuevo cancela el temporizador
  anterior y programa otro. El test pasa a verde y el CI también.

## Uso de IA
Trabajé en modo agente: Claude Code escribió el código y los tests, y
yo dirigí y supervisé. Mis decisiones fueron hacer el diario de mis
misiones, usar TypeScript como en los apuntes de la U6, trabajar con un
plan por pasos con un commit y un push por paso (explicado antes de
seguir) y, cuando la M7 pasó a ser los puntos extra de la M6, meter los
tests con todo lo de la U7.

Instrucciones que le di:
- "Haz los pasos y ve commit a commit podemos hacer muy poquitos y ya
  pq tenemos mucho tiempo".
- "idea los siguientes commits y ten en cuenta que han añadido el tema
  7, chequealo, lo unico obligatorio y que se tendra en cuenta es vite
  test, nada mas, aun asi añade todo el tema 7".
- Además, el plan con los pasos, que no usara nada fuera del material
  del profesor salvo lo mínimo y explicado, y el AGENTS.md que crea
  Next, que pide leer la documentación de node_modules/next antes de
  escribir código.

Dónde se equivocó o se torció, y cómo se vio:
- Al medir el ancho de cada página a 360 px, el detalle de una misión
  medía 2337 px. Un apunte de prueba con 280 letras seguidas no partía
  la línea. Se arregló con break-words y min-w-0.
- El bug del aviso de guardado (arriba), que se vio revisando el código
  y se arregló con un test de regresión.
- El primer test con temporizadores falsos se quedaba colgado hasta el
  límite de 5 segundos, porque Testing Library también espera con
  temporizadores. Se vio en la salida de Vitest y se cambió la forma de
  usar el reloj falso.
- Puso un título h3 directamente debajo del h1 en las tarjetas, y se
  cambió a h2 al revisar el orden de los títulos.
- Al instalar Vitest, npm dio un conflicto de versiones con @types/node
  y se resolvió subiendo @types/node a la 22 (la versión de Node que
  uso), sin forzar la instalación.

Cómo se verificó: en cada paso, npm run lint, npm run build y pruebas
en el navegador (rutas, 404, códigos del API con curl, error.tsx
forzado con un throw temporal, anchos de 360, 768 y 1280 px). El
contraste de todos los pares de colores se midió con la fórmula WCAG en
los dos temas: el más bajo es 5,12:1. Además, los tests y el CI.

No escribí código a mano.

Fuera del material de la U6/U7, y por qué:
- retry en vez de reset en error.tsx. La documentación de Next 16.4
  recomienda retry porque vuelve a pedir los datos al servidor; reset
  solo vuelve a pintar.
- vi.mock de next/navigation en el test del formulario, porque useRouter
  solo funciona dentro de una app de Next.
- La opción shouldAdvanceTime del reloj falso en el test de regresión.
- La configuración de Vitest para Next, sacada de su guía oficial.

El 15/12, después de terminar el plan y antes de entregar, con Claude Code:
- Vercel no desplegaba: las funciones del servidor no pueden tener
  espacios en el nombre y la carpeta se llamaba «Mision6-Boss Final».
  Se renombró a Mision6-Boss-Final.
- Le pedí servir las webs de las misiones M1 a M5 desde la M6 ("podemos
  hacer que se despliegue las apps en el servidor", y entre las opciones
  que me dio elegí "Todo dentro de la M6"). Escribió el script de las
  demos, el API /api/dominios para la M4, el enlace «Ver la web» y sus
  tests (16 nuevos).
- Le pedí quitar los apuntes en producción ("quita los apuntes en
  produccion"): se ocultan en Vercel con apuntesDisponibles() y sus
  2 tests con vi.stubEnv.
- Al revisar el data fetching vio que no había ningún fetch en el
  servidor (los datos están en src/lib) y propuso el del último commit
  de GitHub, con revalidate y sus 5 tests. Le dije "Añádelo y sube".
- "Mejora un poco el css de tailwind v4": en el detalle, los enlaces
  pasan a botones (relleno y con borde, 44 px de alto, con hover), las
  etiquetas de los datos usan el estilo del «Índice» y el último commit
  va en una tarjeta discreta bajo los botones. Comprobado a 360 y 1280 px
  en claro y oscuro, sin scroll horizontal.
- La M7 aparecía en el diario como una misión aparte. Ya no existe: la
  U7 son los puntos extra de esta M6, así que la quité de los datos.

## Autopsia
Las dos decisiones las propuso la IA en el plan y yo las acepté.

1. Las páginas leen los datos directamente de src/lib (en el servidor)
   en vez de hacer fetch a mi propia API, y el API lo consumen los
   componentes de cliente (el buscador y el formulario). Descarté que
   las páginas hicieran fetch a /api/misiones porque desde el servidor
   necesitaría una URL absoluta, sería una petición HTTP de más a mí
   mismo y el build fallaría si el servidor no está levantado.
2. El formulario de apuntes hace POST a un Route Handler en vez de usar
   una Server Action, que es como lo resuelve la U6. Descarté la Server
   Action porque la misión pide un API propio consumido desde la propia
   app. Así, el mismo esquema Zod valida en el API y en el formulario, y
   el API se puede probar también con curl y con tests.
