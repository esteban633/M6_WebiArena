# Hangar FPV 🛸

Boss Final de la U6 (Next.js). Una web para guardar la información de mis drones FPV y apuntar los vuelos que hago.

**Autor:** Esteban Grillon · Web Development I · U-tad 2026-27

**Producción (Vercel):** _pendiente de añadir la URL_

## Tecnología

- Next.js 16 con App Router (sin Cache Components, como en el tema 6)
- React 19 y TypeScript
- Tailwind CSS v4
- Vitest para los tests

## Cómo arrancarlo

```bash
npm install
npm run dev        # servidor de desarrollo en http://localhost:3000
npm run test:run   # ejecuta los tests una vez
npm run build      # build de producción
```

## Estructura

```
src/
├── app/
│   ├── layout.tsx              ← layout raíz (barra de navegación)
│   ├── page.tsx                ← inicio  /
│   ├── not-found.tsx           ← 404 general en español
│   ├── drones/
│   │   ├── layout.tsx          ← layout anidado de la sección
│   │   ├── page.tsx            ← listado  /drones
│   │   ├── error.tsx           ← error de la sección (Client Component)
│   │   └── [slug]/
│   │       ├── page.tsx        ← ficha  /drones/[slug]  (ruta dinámica)
│   │       └── not-found.tsx   ← dron que no existe
│   ├── vuelos/
│   │   └── page.tsx            ← registro de vuelos  /vuelos
│   └── api/
│       └── vuelos/route.ts     ← Route Handler (GET y POST)
├── components/
│   └── RegistroVuelos.tsx      ← único Client Component con lógica
└── lib/
    ├── drones.ts               ← datos de los drones
    ├── vuelos.ts               ← vuelos en memoria + validación
    └── vuelos.test.ts          ← tests con Vitest
```

## Cómo cumple la rúbrica

**App Router.** El layout raíz tiene la navegación y `drones/layout.tsx` es un layout anidado. La ruta dinámica es `/drones/[slug]`, que lee `params` con `await` (en Next.js 16 es una Promise) y genera el título de la pestaña con `generateMetadata`.

**Server vs Client.** Todo son Server Components salvo dos ficheros:
- `RegistroVuelos.tsx` lleva `'use client'` porque usa `useState`, `useEffect` y eventos (`onSubmit`, `onChange`), que no existen en el servidor.
- `drones/error.tsx` lleva `'use client'` porque Next.js lo exige (tiene un botón con `onClick` para reintentar).

La página `/vuelos` es un Server Component que obtiene los drones en el servidor y solo le pasa al cliente lo que necesita (slug y nombre).

**Route Handler.** `/api/vuelos` es mi propia API. El componente `RegistroVuelos` la usa desde la propia app.

| Método | Respuesta |
|---|---|
| `GET /api/vuelos` | 200 con la lista de vuelos |
| `POST /api/vuelos` (datos correctos) | 201 con el vuelo creado |
| `POST /api/vuelos` (datos mal o JSON roto) | 400 con `{ error: "..." }` |
| Otro método (por ejemplo DELETE) | 405 (lo pone Next.js solo) |

**Data fetching.** Las páginas de drones son Server Components `async` que obtienen los datos con `await`. Si el slug no existe, se llama a `notFound()` y se responde con un 404 de verdad. No hay `loading.tsx` en `/drones` a propósito: según el tema 6, convertiría el 404 en un 200. Si falla la carga, lo recoge `error.tsx`. En el cliente, el `fetch` mira `res.ok` y enseña un mensaje si la API devuelve error o si falla la red.

**Tests.** `src/lib/vuelos.test.ts` prueba la validación de los vuelos (8 tests). Hay un caso correcto y luego casos límite:
- que no lleguen datos (`null`) o que el dron no exista;
- un lugar vacío o solo con espacios;
- los extremos de los minutos: 1 y 30 se aceptan, 0 y 31 no;
- minutos que no son un número (`"10"` y `NaN`).

## Uso de IA

He hecho la práctica **en modo agente con Claude** (Anthropic). Yo le daba las instrucciones y revisaba lo que hacía.

**Instrucciones que le di:**
- que el proyecto fuera simple, como el resto de entregas;
- que usara solo lo visto en los temas de la asignatura (U1–U7) y nada de fuera;
- que explicara el código con comentarios simples;
- que me propusiera varias ideas de proyecto para elegir yo (elegí el de drones FPV porque es una afición mía).

**Dónde se equivocó y cómo lo detectamos:**
1. **Cache Components activados.** Al crear el proyecto con `create-next-app` usó la opción `--yes`, que dejó `cacheComponents: true` en `next.config.ts`. El tema 6 dice que en la asignatura trabajamos sin ellos, porque con ellos el código de los apuntes falla en `npm run build`. Se vio al revisar `next.config.ts` y se quitaron `cacheComponents` y `partialPrefetching`.
2. **NaN pasaba la validación.** La primera versión de `validarVuelo` comprobaba `minutos < 1 || minutos > 30`. Con `NaN` las dos comparaciones dan `false`, así que el vuelo se daba por bueno. Se cambió a `!(minutos >= 1 && minutos <= 30)` y se añadió un test con `NaN`.
3. **`any` en TypeScript.** Escribió el parámetro de la validación como `any`, que ESLint marca como error. Se cambió a campos `unknown`, que obliga a comprobar el tipo antes de usarlo.
4. **Conflicto de versiones al instalar Vitest.** `npm install -D vitest` falló porque `@types/node` estaba en la versión 20 y Vitest pide la 22 o superior. Se resolvió subiendo `@types/node` a la 22, no forzando con `--force`.

**Cómo lo he comprobado yo:**
- He ejecutado `npm run lint`, `npm run test:run` y `npm run build` y no dan errores.
- He probado a mano las rutas: `/drones/no-existe` devuelve 404, y una URL que no existe enseña la página 404 en español.
- He probado la API: el POST devuelve 201 con datos buenos y 400 con datos malos, y el formulario enseña el error (por ejemplo, con 40 minutos).
- _(Completa aquí con lo que hayas revisado tú: qué ficheros has leído línea a línea, qué has cambiado…)_
