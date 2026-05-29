# coming-soon

Página estática "Coming Soon" construida con [Astro](https://astro.build) y desplegada en Cloudflare Pages bajo el dominio [delinearte.work](https://delinearte.work).

## Requisitos

- Node.js 24 (ver `.nvmrc`)

## Desarrollo

```bash
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:4321`.

## Build

```bash
npm run build
```

Genera el sitio estático en `dist/`. Previsualiza el build con:

```bash
npm run preview
```

## Cuenta regresiva

La fecha de lanzamiento está definida como constante en `src/pages/index.astro`:

```js
const deadline = new Date('2026-06-13T00:00:00');
```

Edita ese valor para cambiar la fecha objetivo del contador.

## Despliegue en Cloudflare Pages

Sitio 100% estático (sin SSR ni adaptador). Configuración en el dashboard de Cloudflare Pages:

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Variable de entorno: `NODE_VERSION = 24`

Tras el primer deploy, en **Custom domains** agregar `delinearte.work`.
