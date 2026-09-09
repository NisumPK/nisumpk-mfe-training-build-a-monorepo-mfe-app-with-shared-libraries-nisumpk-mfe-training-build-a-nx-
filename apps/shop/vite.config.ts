/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/apps/shop',
  plugins: [
    react(),
    nxViteTsPaths(),
    federation({
      name: 'shop',
      filename: 'remoteEntry.js',
      exposes: { './ProductList': `${__dirname}/src/app/product-list.tsx` },
      shared: ['react', 'react-dom'],
    }),
  ],
  server: { port: 4201, host: 'localhost', cors: true },
  preview: { port: 4201, host: 'localhost', cors: true },
  build: { target: 'esnext', outDir: '../../dist/apps/shop', emptyOutDir: true },
  test: {
    name: 'shop', globals: true, environment: 'jsdom',
    setupFiles: ['../../vitest.setup.ts'], include: ['src/**/*.{spec,test}.{ts,tsx}'],
  },
});
