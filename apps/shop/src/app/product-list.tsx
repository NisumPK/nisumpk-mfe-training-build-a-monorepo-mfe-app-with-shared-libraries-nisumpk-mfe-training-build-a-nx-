import { CSSProperties, useEffect, useState } from 'react';
import { Button, Card, Price } from '@nx-mfe-workspace/ui';
import { products } from './products';

const sectionStyle: CSSProperties = {
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '1.5rem',
};

const headerStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
};

const titleStyle: CSSProperties = {
  margin: 0,
  color: '#0f172a',
  fontSize: '1.5rem',
  fontWeight: 600,
};

const subtitleStyle: CSSProperties = {
  margin: 0,
  color: '#64748b',
  fontSize: '0.875rem',
};

const gridStyle: CSSProperties = {
  display: 'grid',
  width: '100%',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '1.5rem',
  alignItems: 'stretch',
};

const productNameStyle: CSSProperties = {
  margin: 0,
  color: '#1e293b',
  fontSize: '1.125rem',
  fontWeight: 600,
  lineHeight: 1.35,
};

const actionsStyle: CSSProperties = {
  marginTop: 'auto',
  paddingTop: '0.5rem',
};

function Toast({ message }: { message: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="toast"
      style={{
        position: 'fixed',
        right: '1.5rem',
        bottom: '1.5rem',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        maxWidth: '22rem',
        pointerEvents: 'none',
        borderRadius: '0.75rem',
        border: '1px solid #99f6e4',
        background: '#ffffff',
        padding: '0.85rem 1.1rem',
        fontSize: '0.875rem',
        fontWeight: 600,
        lineHeight: 1.4,
        color: '#115e59',
        boxShadow: '0 12px 30px rgba(15, 23, 42, 0.2)',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          height: '0.55rem',
          width: '0.55rem',
          flexShrink: 0,
          borderRadius: '999px',
          background: '#0f766e',
        }}
      />
      {message}
    </div>
  );
}

export function ProductList() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!message) {
      return;
    }

    const timer = window.setTimeout(() => setMessage(null), 2500);
    return () => window.clearTimeout(timer);
  }, [message]);

  const handleAddToCart = (productName: string) => {
    setMessage(`Added "${productName}" to cart`);
  };

  return (
    <section style={sectionStyle} aria-label="Product list">
      <header style={headerStyle}>
        <h2 style={titleStyle}>Shop Products</h2>
        <p style={subtitleStyle}>
          Products rendered by the Shop remote Micro Frontend.
        </p>
      </header>

      <div style={gridStyle}>
        {products.map((product) => (
          <Card key={product.id}>
            <h3 style={productNameStyle}>{product.name}</h3>
            <Price value={product.price} />
            <div style={actionsStyle}>
              <Button
                label="Add to Cart"
                onClick={() => handleAddToCart(product.name)}
              />
            </div>
          </Card>
        ))}
      </div>

      {message ? <Toast message={message} /> : null}
    </section>
  );
}

export default ProductList;
