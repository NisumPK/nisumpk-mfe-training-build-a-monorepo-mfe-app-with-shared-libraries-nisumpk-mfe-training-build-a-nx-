import ProductList from './product-list';
import './app.css';

function App() {
  return (
    <div className="shop-container">
      <header className="shop-header">
        <h1>🏪 Shop Remote Application</h1>
        <p className="shop-subtitle">
          Running independently as a Module Federation Remote
        </p>
      </header>

      <main className="shop-main">
        <section className="shop-info">
          <div className="info-card">
            <h2>About This Remote</h2>
            <p>
              This is the <strong>Shop</strong> application acting as a Remote
              in the Module Federation architecture. It exposes the{' '}
              <code>ProductList</code> component that is consumed by the Shell
              Host at runtime.
            </p>
            <ul className="feature-list">
              <li>✅ Uses shared <code>@nx-mfe-workspace/types</code> library</li>
              <li>✅ Uses shared <code>@nx-mfe-workspace/ui</code> components</li>
              <li>✅ Exposes <code>ProductList</code> via Module Federation</li>
              <li>✅ Can run independently on port 4201</li>
            </ul>
          </div>
        </section>

        <section className="shop-products">
          <h2>🛍️ Product Catalog</h2>
          <ProductList onAddToCart={(productName) => console.log(`Added ${productName} to cart`)} />
        </section>
      </main>

      <footer className="shop-footer">
        <p>Shop Remote Application | Port 4201 | Module Federation Ready</p>
      </footer>
    </div>
  );
}

export default App;
