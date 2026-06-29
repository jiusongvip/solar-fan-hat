import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://solarfanhat.com',
  server: { port: 4324 },
  integrations: [react(), sitemap()],
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
