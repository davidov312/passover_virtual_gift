// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://davidov312.github.io',
  base: '/passover_virtual_gift',
  vite: {
    plugins: [tailwindcss()]
  }
});