import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcwd from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcwd()],
  },
});
