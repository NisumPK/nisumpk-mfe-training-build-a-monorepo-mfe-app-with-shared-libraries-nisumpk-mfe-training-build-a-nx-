/// <reference types='vitest' />
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { nxCopyAssetsPlugin } from '@nx/vite/plugins/nx-copy-assets.plugin';
import { federation } from '@module-federation/vite';

export default defineConfig(({ mode }) => {
  const isTest = mode === 'test' || process.env.VITEST;

  return {
    root: import.meta.dirname,
    cacheDir: '../../node_modules/.vite/apps/shell',
    server: {
      port: 4200,
      host: 'localhost',
      cors: true,
      origin: 'http://localhost:4200',
    },
    preview: {
      port: 4300,
      host: 'localhost',
    },
    plugins: [
      react(),
      tailwindcss(),
      nxViteTsPaths(),
      nxCopyAssetsPlugin(['*.md']),
      !isTest &&
        federation({
          name: 'shell',
          remotes: {
            shop: {
              type: 'module',
              name: 'shop',
              entry: 'http://localhost:4201/remoteEntry.js',
              entryGlobalName: 'shop',
              shareScope: 'default',
            },
          },
          shared: {
            react: {
              singleton: true,
              requiredVersion: '^19.0.0',
              eager: true,
            },
            'react-dom': {
              singleton: true,
              requiredVersion: '^19.0.0',
              eager: true,
            },
          },
        }),
    ].filter(Boolean),
    optimizeDeps: {
      include: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'],
    },
    resolve: isTest
      ? {
          alias: {
            'shop/ProductList': path.resolve(
              import.meta.dirname,
              'src/app/__mocks__/remote-product-list.tsx'
            ),
          },
        }
      : undefined,
    build: {
      target: 'chrome89',
      outDir: '../../dist/apps/shell',
      emptyOutDir: true,
      reportCompressedSize: true,
      commonjsOptions: {
        transformMixedEsModules: true,
      },
    },
    test: {
      name: 'shell',
      watch: false,
      globals: true,
      environment: 'jsdom',
      include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      reporters: ['default'],
      coverage: {
        reportsDirectory: '../../coverage/apps/shell',
        provider: 'v8' as const,
      },
    },
  };
});
