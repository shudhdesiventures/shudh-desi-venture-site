import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://shudhdesiventures.github.io',
  base: process.env.GITHUB_PAGES === 'true' ? '/shudh-desi-venture-site' : '/',
  integrations: [react()],
  output: 'static',
});
