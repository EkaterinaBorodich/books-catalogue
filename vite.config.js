import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    // Set to 0 to disable inlining altogether.
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
    rolldownOptions: {
      output: {
        entryFileNames: 'bundle.js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
})