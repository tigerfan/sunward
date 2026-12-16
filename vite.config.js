import { defineConfig } from 'vite';

// Main production build. `base: './'` keeps every asset URL relative so the
// same dist/ works at the domain root, under a GitHub Pages project path
// (https://tigerfan.github.io/sunward/) and behind any static file server.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1500,
  },
});
