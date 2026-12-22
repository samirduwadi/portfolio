import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://samirduwadi.com.np', integrations: [sitemap()] });
