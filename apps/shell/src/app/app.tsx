import React, { Suspense, lazy, useState } from 'react';
import './app.css';

// Lazy load the remote ProductList from the Shop MFE
const ProductList = lazy(() => import('shop/ProductList'));

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="shell-container">
      <header className="shell-header">
        <h1>🛒 Micro Frontend Shop</h1>
        <div className="cart-badge">
          Cart: <span className="cart-count">{cartCount}</span> items
        </div>
      </header>

      <main className="shell-main">
        <section className="shell-intro">
          <h2>Welcome to the Shell Application</h2>
          <p>
            This is the <strong>Host</strong> application. Below, the Product List
            is loaded at runtime from the <strong>Shop Remote</strong> via Module
            Federation.
          </p>
        </section>

        <section className="remote-section">
          <h3>📦 Products (Loaded from Shop Remote)</h3>
          <Suspense
            fallback={
              <div className="loading-spinner">
                <p>Loading Shop Remote...</p>
              </div>
            }
          >
            <ProductList onAddToCart={handleAddToCart} />
          </Suspense>
        </section>
      </main>

      <footer className="shell-footer">
        <p>
          Shell Host Application | Built with Nx + React + Module Federation
        </p>
      </footer>
    </div>
  );
}

export default App;
