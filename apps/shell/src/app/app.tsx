import { Suspense, lazy, Component, ReactNode } from 'react';

const RemoteProductList = lazy(() => import('shop/ProductList'));

interface ErrorBoundaryState {
  hasError: boolean;
  message?: string;
}

class RemoteErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-900"
          role="alert"
        >
          <h2 className="mb-2 mt-0 text-xl font-semibold">
            Shop remote unavailable
          </h2>
          <p className="m-0">
            The Shell host could not load the Shop Product List. Start the Shop
            remote first:
          </p>
          <code className="mt-2 inline-block rounded-md bg-red-100 px-2.5 py-1.5">
            npx nx serve shop
          </code>
          {this.state.message ? (
            <p className="mt-3 text-sm opacity-85">{this.state.message}</p>
          ) : null}
        </div>
      );
    }

    return this.props.children;
  }
}

export function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-teal-700 font-sans text-slate-50">
      <header className="px-6 pb-4 pt-8 md:px-8">
        <p className="mb-3 inline-block rounded-full bg-teal-200/20 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-teal-200">
          Shell Host
        </p>
        <h1 className="mb-2 text-3xl font-bold md:text-4xl">Nx MFE Workspace</h1>
        <p className="m-0 max-w-xl leading-relaxed text-slate-300">
          Host application that loads the Shop remote Product List at runtime
          through Module Federation.
        </p>
      </header>

      <main className="mx-4 mb-8 rounded-2xl bg-slate-50 p-5 text-slate-900 shadow-2xl md:mx-8 md:p-8">
        <RemoteErrorBoundary>
          <Suspense
            fallback={
              <div className="p-8 text-center text-slate-500">
                Loading Shop remote…
              </div>
            }
          >
            <RemoteProductList />
          </Suspense>
        </RemoteErrorBoundary>
      </main>
    </div>
  );
}

export default App;
