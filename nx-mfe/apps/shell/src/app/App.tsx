import { lazy, Suspense } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import './styles.css';

const ProductList = lazy(() => import('shop/ProductList'));

export function App() {
  return (
    <main className="shell-app">
      <header className="shell-header">
        <div>
          <p className="shell-header__eyebrow">Host / Consumer</p>
          <h1>Shell</h1>
          <p>
            The Shell owns the main application layout and composes the Shop Product List at runtime.
          </p>
        </div>
        <span className="shell-header__badge">Host :3000</span>
      </header>

      <section className="remote-container" aria-labelledby="remote-heading">
        <div className="remote-container__header">
          <div>
            <p className="remote-container__eyebrow">Runtime composition</p>
            <h2 id="remote-heading">Shop Remote</h2>
          </div>
          <span className="remote-container__status">shop/ProductList</span>
        </div>

        <ErrorBoundary>
          <Suspense fallback={<div className="remote-loading">Loading Shop remote…</div>}>
            <ProductList />
          </Suspense>
        </ErrorBoundary>
      </section>
    </main>
  );
}
