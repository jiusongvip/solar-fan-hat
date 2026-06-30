import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.solar-fan-hat.com',
  server: { port: 4324 },
  integrations: [sitemap()],
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
