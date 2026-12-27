// @ts-check
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project sites are served from a subpath (for example
// https://<user>.github.io/CodexSchoolWeb/). Override these via environment
// variables when deploying to a custom domain or a user/organization site.
const site = process.env.SITE_URL ?? 'https://folombas.github.io';
const base = process.env.BASE_PATH ?? '/CodexSchoolWeb';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [vue()],
  vite: {
    plugins: [tailwindcss()],
  },
});
