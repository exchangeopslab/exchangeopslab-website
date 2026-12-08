import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://exchangeopslab.com', integrations: [sitemap()] });
