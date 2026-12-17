import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://isauraribeiroadvocacia.com.br',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/pre-atendimento/') })],
});
