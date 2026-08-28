/// <reference types="vite/client" />

declare module 'shop/ProductList' {
  import { ComponentType } from 'react';
  import { ProductListProps } from '../../apps/shop/src/app/product-list';
  const ProductList: ComponentType<ProductListProps>;
  export default ProductList;
}
