// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://nmt-website.web.services.andrewgx.com',
  output: 'static',
  adapter: undefined,
  vite: {
    plugins: [tailwindcss()],
  },
});