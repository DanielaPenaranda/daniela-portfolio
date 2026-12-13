import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` once the final domain is known: canonical URLs, Open Graph and the sitemap use it.
export default defineConfig({
  site: 'https://danielapenaranda.vercel.app',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
