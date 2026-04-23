// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
    // Prisma Client é CJS; não empacotar no SSR do Vite (evita "exports is not defined").
    ssr: {
      external: ['@prisma/client'],
    },
    optimizeDeps: {
      exclude: ['@prisma/client'],
    },
  },

  adapter: node({ mode: 'standalone' })
});