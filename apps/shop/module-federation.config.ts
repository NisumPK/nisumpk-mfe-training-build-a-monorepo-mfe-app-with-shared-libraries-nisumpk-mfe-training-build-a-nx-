import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'shop',
  exposes: {
    './ProductList': './src/app/product-list.tsx',
  },
};

export default config;
