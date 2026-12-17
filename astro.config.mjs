// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Swap for the real domain once it's bought, then redeploy.
  site: 'https://scituate-electrical.vercel.app',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/privacy/') })],
  vite: { plugins: [tailwindcss()] },
});
