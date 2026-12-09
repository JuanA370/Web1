# Web Development I, the Client — Repositorio de la asignatura

Repositorio de trabajo de la asignatura **Web Development I, the Client** (U-tad, curso 2026–2027).
Este archivo explica cómo está organizado para que la corrección localice cada entrega.

## Estructura

```
Web1/
├── .github/workflows/tests-m6.yml         ← CI: ejecuta los tests de la M6 en cada push
├── Misiones/                              ← ENTREGAS EVALUABLES (misiones)
│   ├── Mision1-El despertar del DOM/      ← M1 · El Despertar del DOM
│   │   ├── README.md                  ← README de la M1
│   │   ├── index.html
│   │   ├── styles.css
│   │   └── app.js
│   ├── Mision2-Async Odyssey/             ← M2 · Async Odyssey (proyecto Vite)
│   │   ├── README.md                  ← README de la M2
│   │   ├── index.html
│   │   ├── package.json
│   │   └── src/ (main.js, api.js, logic.js, render.js, styles.css)
│   ├── Mision3-Reactor Core/              ← M3 · Reactor Core (proyecto Vite + React)
│   │   ├── README.md                  ← README de la M3
│   │   ├── index.html
│   │   ├── package.json
│   │   └── src/ (main.jsx, App.jsx, api.js, logic.js, hooks/, components/)
│   ├── Mision4-Full Contact Forms/        ← M4 · Full Contact Forms (proyecto Vite + React)
│   │   ├── README.md                  ← README de la M4
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── db.json                    ← datos del API local (json-server)
│   │   └── src/ (main.jsx, App.jsx, constantes.js, schemas/, services/, hooks/, components/)
│   ├── Mision5-Pixel Perfect/             ← M5 · Pixel Perfect (proyecto Vite + React + Tailwind CSS v4)
│   │   ├── README.md                  ← README de la M5
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── public/ (favicon.png)
│   │   └── src/ (main.jsx, App.jsx, index.css con @theme, data/, assets/, components/)
│   └── Mision6-Boss Final/                ← M6 · Boss Final (proyecto Next.js 16 + TypeScript + Tailwind CSS v4 + Vitest)
│       ├── README.md                  ← README de la M6
│       ├── package.json
│       ├── next.config.ts
│       ├── vitest.config.mts
│       └── src/ (app/ con páginas, layouts y api/, components/, hooks/, lib/; tests *.test.ts(x) junto al código)
└── Pruebas/                               ← PRÁCTICAS DE CLASE
    └── Tema1/
        └── Prueba1/                       ← Ejercicio del oráculo (adivina el número)
            ├── index.html
            ├── style.css
            └── app.js
```

## `Misiones/` — entregas evaluables

Contiene las **misiones** que se entregan y se puntúan.

- Cada misión está en su propia subcarpeta, **numerada y nombrada según el enunciado del profesor**:
  `MisionN-<Nombre de la misión>`.
- Cada subcarpeta es un proyecto independiente con su HTML, CSS y JavaScript separados.
- **Cada misión tiene su propio `README.md` dentro de su carpeta**, con cómo probarla, sus
  decisiones técnicas y la declaración de uso de IA. Este README general solo explica la
  organización del repositorio.

| Carpeta | Misión | Contenido | README |
|---|---|---|---|
| `Mision1-El despertar del DOM` | M1 · El Despertar del DOM | Simon Says en HTML, CSS y JavaScript puro, sin frameworks | [README de la M1](Misiones/Mision1-El%20despertar%20del%20DOM/README.md) |
| `Mision2-Async Odyssey` | M2 · Async Odyssey | Buscador de personajes de Rick and Morty con Vite, fetch y async/await | [README de la M2](Misiones/Mision2-Async%20Odyssey/README.md) |
| `Mision3-Reactor Core` | M3 · Reactor Core | Buscador de personajes de Rick and Morty con React 19, hooks y favoritos | [README de la M3](Misiones/Mision3-Reactor%20Core/README.md) |
| `Mision4-Full Contact Forms` | M4 · Full Contact Forms | Lista de bloqueo de dominios de publicidad y rastreo con React Hook Form, Zod y TanStack Query | [README de la M4](Misiones/Mision4-Full%20Contact%20Forms/README.md) |
| `Mision5-Pixel Perfect` | M5 · Pixel Perfect | Landing page de Akkorde-on con Tailwind CSS v4: responsive, modo oscuro y sistema de diseño con @theme | [README de la M5](Misiones/Mision5-Pixel%20Perfect/README.md) |
| `Mision6-Boss Final` | M6 · Boss Final: Next.js | Diario de las misiones del curso con Next.js 16 y App Router: Server Components, ruta dinámica, API propio y tests con Vitest | [README de la M6](Misiones/Mision6-Boss%20Final/README.md) |

## `Pruebas/` — prácticas de clase

Contiene los **ejercicios hechos en clase**, que se califican como **trabajo de clase** y **no** forman parte de las entregas de las misiones.

- Organizados por tema (`TemaN/`) y, dentro, por práctica (`PruebaN/`).
- `Tema1/Prueba1` es el ejercicio base del oráculo que se hizo en clase. **No es la entrega de la M1**: la entrega de la M1 está en `Misiones/Mision1-El despertar del DOM`.
