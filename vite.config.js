import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        tides: fileURLToPath(new URL('./tides.html', import.meta.url)),
        packages: fileURLToPath(new URL('./packages.html', import.meta.url)),
      },
    },
  },
});
