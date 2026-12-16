// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO (Fase 4): sustituir por el dominio definitivo.
  site: 'https://emileharvie.example',
  integrations: [react(), mdx()],
  // Desactiva la barra de herramientas flotante de Astro en desarrollo.
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
