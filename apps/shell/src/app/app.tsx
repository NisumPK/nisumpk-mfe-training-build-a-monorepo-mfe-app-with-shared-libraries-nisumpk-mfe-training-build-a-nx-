import { lazy, Suspense } from 'react';
import { ErrorBoundary } from './error-boundary';

const ProductList = lazy(() => import('shop/ProductList'));

export function App() {
  return (
    <div>
      <header className="border-b border-gray-200 p-4">
        <h1 className="text-xl font-bold">MFE Shop</h1>
      </header>
      <main>
        <ErrorBoundary>
          <Suspense fallback={<div className="p-4">Loading shop...</div>}>
            <ProductList />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
