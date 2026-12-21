// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://yssnogood.github.io',
  base: '/Portefolio',
  trailingSlash: 'always',
  build: {
    // Le CSS (~12 ko) est inliné pour ne pas bloquer le premier rendu.
    inlineStylesheets: 'always',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
