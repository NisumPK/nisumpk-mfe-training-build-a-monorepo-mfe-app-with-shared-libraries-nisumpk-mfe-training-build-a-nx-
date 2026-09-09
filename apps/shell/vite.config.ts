/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

export default defineConfig(({ mode }) => ({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/apps/shell',
  plugins: [
    react(),
    nxViteTsPaths(),
    ...(mode === 'test' ? [] : [federation({
      name: 'shell',
      remotes: { shop: 'http://localhost:4201/assets/remoteEntry.js' },
      shared: ['react', 'react-dom'],
    })]),
  ],
  resolve: mode === 'test' ? {
    alias: { 'shop/ProductList': `${__dirname}/src/test/remote-product-list.tsx` },
  } : undefined,
  server: { port: 4200, host: 'localhost' },
  preview: { port: 4200, host: 'localhost' },
  build: { target: 'esnext', outDir: '../../dist/apps/shell', emptyOutDir: true },
  test: {
    name: 'shell', globals: true, environment: 'jsdom',
    setupFiles: ['../../vitest.setup.ts'], include: ['src/**/*.{spec,test}.{ts,tsx}'],
  },
}));
