import { defineConfig } from 'vite';

// Self-contained single-file build: bundles the app as one classic (IIFE)
// script with inlined CSS and fonts, so `sunward.html` can be opened directly
// from disk (file://) without a web server or CORS issues.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist-standalone',
    emptyOutDir: true,
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    modulePreload: false,
    target: 'es2020',
    rolldownOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'app.js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
