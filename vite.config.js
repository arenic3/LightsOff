import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist', // Output folder for built assets
    assetsDir: 'assets', // Where to put assets
  },
  publicDir: 'assets', // Folder for static assets
});