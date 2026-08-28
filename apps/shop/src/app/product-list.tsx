import { useState } from 'react';
import { Product } from '@nx-mfe-workspace/types';
import { Button, Card, Price } from '@nx-mfe-workspace/ui';
import './product-list.css';

// Mock product data
const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
  },
  {
    id: 2,
    name: 'Laptop Stand',
    price: 49.99,
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: 89.99,
  },
  {
    id: 4,
    name: 'Wireless Mouse',
    price: 39.99,
  },
];

export interface ProductListProps {
  onAddToCart?: (productName: string) => void;
}

function ProductList({ onAddToCart }: ProductListProps) {
  const [addedProducts, setAddedProducts] = useState<Set<number>>(new Set());

  const handleAddToCart = (product: Product) => {
    setAddedProducts((prev) => new Set(prev).add(product.id));
    onAddToCart?.(product.name);
  };

  return (
    <div className="product-list">
      {products.map((product) => (
        <Card key={product.id} className="product-card">
          <div className="product-content">
            <h3 className="product-name">{product.name}</h3>
            <div className="product-price">
              <Price value={product.price} />
            </div>
          </div>
          <div className="product-actions">
            <Button
              label={addedProducts.has(product.id) ? '✓ Added' : 'Add to Cart'}
              onClick={() => handleAddToCart(product)}
              disabled={addedProducts.has(product.id)}
            />
          </div>
        </Card>
      ))}
    </div>
  );
}

export default ProductList;
