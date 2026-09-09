import { lazy, Suspense, type ReactNode } from 'react';
import { ErrorBoundary } from './error-boundary';

const RemoteProductList = lazy(() => import('shop/ProductList'));

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Northstar Supply home">
        <span className="brand-mark" aria-hidden="true">✦</span>
        Northstar Supply
      </a>
      <nav aria-label="Primary navigation">
        <a href="#shop">Shop</a>
        <a href="#architecture">Architecture</a>
      </nav>
      <a className="cart-link" href="#shop">Cart <span>0</span></a>
    </header>
  );
}

function RemoteFallback({ children }: { children?: ReactNode }) {
  return (
    <div className="remote-state" role="status">
      <span className="loader" aria-hidden="true" />
      {children ?? 'Loading the Shop remote…'}
    </div>
  );
}

export function App() {
  return (
    <div id="top">
      <div className="hero-wrap">
        <Header />
        <main>
          <section className="hero">
            <div>
              <h1>Tools for<br />better work.</h1>
              <p>A focused collection of everyday gear, delivered by the Shop remote.</p>
              <a className="hero-cta" href="#shop">Explore the collection <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-art" aria-hidden="true">
              <span className="hero-disc hero-disc--one" />
              <span className="hero-disc hero-disc--two" />
              <span className="hero-line" />
              <span className="hero-star">✦</span>
            </div>
          </section>
        </main>
      </div>

      <div id="shop" className="shop-slot">
        <ErrorBoundary fallback={
          <div className="remote-error" role="alert">
            <strong>Shop is taking a short break.</strong>
            <span>Start the Shop remote on port 4201, then refresh this page.</span>
          </div>
        }>
          <Suspense fallback={<RemoteFallback />}>
            <RemoteProductList />
          </Suspense>
        </ErrorBoundary>
      </div>

      <section id="architecture" className="architecture" aria-labelledby="architecture-title">
        <div>
          <p>Built to compose</p>
          <h2 id="architecture-title">Independent apps.<br />One seamless experience.</h2>
        </div>
        <ol className="flow" aria-label="Runtime composition flow">
          <li><span>01</span><strong>Shell host</strong><small>Layout &amp; orchestration</small></li>
          <li className="flow-arrow" aria-hidden="true">→</li>
          <li><span>02</span><strong>Module Federation</strong><small>Runtime composition</small></li>
          <li className="flow-arrow" aria-hidden="true">→</li>
          <li><span>03</span><strong>Shop remote</strong><small>Products &amp; cart state</small></li>
        </ol>
      </section>

      <footer><span>Northstar Supply</span><span>Nx · React · TypeScript · Module Federation</span></footer>
    </div>
  );
}
