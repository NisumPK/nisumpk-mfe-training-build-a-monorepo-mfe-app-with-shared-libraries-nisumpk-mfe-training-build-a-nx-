import { ProductList } from './product-list';

export function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-slate-100 p-8 font-sans">
      <header className="mb-8 max-w-xl">
        <p className="mb-3 inline-block rounded-full bg-teal-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-teal-700">
          Shop Remote
        </p>
        <h1 className="mb-2 text-3xl font-bold text-slate-900">
          Shop Micro Frontend
        </h1>
        <p className="m-0 leading-relaxed text-slate-600">
          This app runs independently and also exposes ProductList via Module
          Federation for the Shell host.
        </p>
      </header>
      <ProductList />
    </main>
  );
}

export default App;
