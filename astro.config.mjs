// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages publica el sitio en https://<usuario>.github.io/<repositorio>/.
// Si el repositorio se llama distinto, cambia REPO (o define la variable BASE_PATH).
const SITE = 'https://pbjulian.github.io';
const REPO = 'portafolio';

export default defineConfig({
  site: SITE,
  base: process.env.BASE_PATH ?? `/${REPO}`,
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  build: { format: 'directory' },
});
