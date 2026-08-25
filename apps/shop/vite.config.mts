import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { nxCopyAssetsPlugin } from '@nx/vite/plugins/nx-copy-assets.plugin';
import { federation } from '@module-federation/vite';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/apps/shop',
  base: 'http://localhost:4201/',
  server: {
    port: 4201,
    host: 'localhost',
    cors: true,
    origin: 'http://localhost:4201',
    strictPort: true,
  },
  preview: {
    port: 4201,
    host: 'localhost',
    cors: true,
    strictPort: true,
  },
  plugins: [
    react(),
    tailwindcss(),
    nxViteTsPaths(),
    nxCopyAssetsPlugin(['*.md']),
    federation({
      name: 'shop',
      filename: 'remoteEntry.js',
      exposes: {
        './ProductList': './src/app/product-list.tsx',
      },
      // Keep shared light so the Shop remote can also boot standalone.
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
      bundleAllCSS: true,
    }),
  ],
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'],
  },
  build: {
    target: 'chrome89',
    outDir: '../../dist/apps/shop',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  test: {
    name: 'shop',
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../coverage/apps/shop',
      provider: 'v8' as const,
    },
  },
}));
