import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  // Relative paths, so the app runs at the root of a subdomain or in a folder.
  base: './',
  plugins: [react()],
  build: { outDir: mode === 'preview' ? 'dist-preview' : 'dist', chunkSizeWarningLimit: 1000 },
}));
