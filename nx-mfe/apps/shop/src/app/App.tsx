import { ProductList } from './ProductList';
import './styles.css';

export function App() {
  return (
    <main className="shop-app">
      <header className="shop-header">
        <div>
          <p className="shop-header__eyebrow">Independent application</p>
          <h1>Shop</h1>
          <p>
            This is the Shop application running independently as the Module Federation Remote.
          </p>
        </div>
        <span className="shop-header__badge">Remote :3001</span>
      </header>
      <ProductList />
    </main>
  );
}
