import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defaultClientConditions } from 'vite';
import { defineConfig } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the demo under /<repo>/ (set by .github/workflows/pages.yml); dev, preview and e2e use /.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  // Resolve workspace packages to their TypeScript sources: no prebuild, HMR across packages.
  resolve: {
    conditions: ['@yoo-digital/source', ...defaultClientConditions],
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
});
