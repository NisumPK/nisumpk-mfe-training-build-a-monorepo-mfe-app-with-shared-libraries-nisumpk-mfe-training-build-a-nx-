import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ProductList } from './app/product-list';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="standalone-shell">
      <header className="standalone-header">
        <a className="brand" href="/" aria-label="Northstar Shop home">
          <span className="brand-mark" aria-hidden="true">✦</span>
          Northstar Shop
        </a>
        <span className="remote-badge">Remote · :4201</span>
      </header>
      <ProductList />
    </main>
  </StrictMode>,
);
