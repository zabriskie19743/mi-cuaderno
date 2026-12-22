// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://zabriskie19743.github.io',
  base: '/mi-cuaderno',
  integrations: [mdx(), sitemap()],
});
