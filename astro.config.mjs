import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shudhdesiventures.github.io',
  base: process.env.GITHUB_PAGES === 'true' ? '/shudh-desi-venture-site' : '/',
  integrations: [react(), sitemap()],
  output: 'static',
});
