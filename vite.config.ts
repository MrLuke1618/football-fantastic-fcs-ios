import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [
    react({
      babel: {
        compact: true,
      },
    }),
    tailwindcss(),
  ],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
