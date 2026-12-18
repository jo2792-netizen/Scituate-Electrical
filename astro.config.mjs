// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import agentFiles from './integrations/agent-files.mjs';
import { services } from './src/services.ts';

export default defineConfig({
  // Swap for the real domain once it's bought, then redeploy.
  site: 'https://scituate-electrical.vercel.app',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/privacy/'), lastmod: new Date('2026-12-18') }),
    // llms.txt, llms-full.txt, and a .md twin of each page for AI answer engines
    agentFiles({ order: ['/', ...services.map((s) => `/${s.slug}/`), '/service-area/'] }),
  ],
  vite: { plugins: [tailwindcss()] },
});
