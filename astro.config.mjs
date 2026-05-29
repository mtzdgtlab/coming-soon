// @ts-check
import { defineConfig } from 'astro/config';

// Sitio 100% estatico: Cloudflare Pages sirve dist/ directamente.
// No se usa adaptador @astrojs/cloudflare porque no hay SSR.
export default defineConfig({
  site: 'https://delinearte.work',
  output: 'static',
});
