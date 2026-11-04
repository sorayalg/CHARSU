import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'static/landing',
    emptyOutDir: true,
    lib: {
      entry: 'frontend/src/main.jsx',
      formats: ['es'],
      fileName: () => 'app.js',
      cssFileName: 'style',
    },
  },
});
