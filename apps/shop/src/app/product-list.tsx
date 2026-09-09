import { useState } from 'react';
import { Button, Card, Price } from '@northstar/ui';
import type { Product } from '@northstar/types';
import { products } from './products';
import '../styles.css';

function ProductArtwork({ product }: { product: Product }) {
  return (
    <div className={`product-art product-art--${product.color}`} aria-hidden="true">
      <span className="art-orbit" />
      <span className="art-object">{product.id % 2 === 0 ? '◆' : '●'}</span>
    </div>
  );
}

export function ProductList() {
  const [cart, setCart] = useState<number[]>([]);

  const addToCart = (id: number) => setCart((current) => [...current, id]);

  return (
    <section className="catalogue" aria-labelledby="catalogue-title">
      <div className="catalogue-heading">
        <div>
          <p className="section-label">Curated essentials</p>
          <h2 id="catalogue-title">Shop the collection</h2>
        </div>
        <p className="cart-status" role="status" aria-live="polite">
          {cart.length} {cart.length === 1 ? 'item' : 'items'} in cart
        </p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <Card key={product.id}>
            <ProductArtwork product={product} />
            <div className="product-copy">
              <div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
              <div className="product-action">
                <Price value={product.price} />
                <Button label="Add to cart" onClick={() => addToCart(product.id)} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default ProductList;
