import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const source = new URL('./src/', import.meta.url);

export default defineConfig({
  root: fileURLToPath(source),
  base: './',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rolldownOptions: {
      input: [
        fileURLToPath(new URL('index.html', source)),
        fileURLToPath(new URL('1-gallery.html', source)),
        fileURLToPath(new URL('2-form.html', source)),
      ],
    },
  },
});
