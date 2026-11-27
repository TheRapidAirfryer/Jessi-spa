import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Cada página del sitio se declara aquí para que entre en la versión final (npm run build)
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        inicio: resolve(import.meta.dirname, 'index.html'),
        servicios: resolve(import.meta.dirname, 'servicios.html'),
        productos: resolve(import.meta.dirname, 'productos.html'),
        galeria: resolve(import.meta.dirname, 'galeria.html'),
        contacto: resolve(import.meta.dirname, 'contacto.html'),
      },
    },
  },
});
