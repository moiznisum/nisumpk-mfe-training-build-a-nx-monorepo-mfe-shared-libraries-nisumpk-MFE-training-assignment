import { useState } from 'react';
import type { Product } from '@nx-mfe/types';
import { Button, Card, Price } from '@nx-mfe/ui';
import './product-list.css';

export const products: Product[] = [
  { id: 1, name: 'Wireless Headphones', price: 99.99 },
  { id: 2, name: 'Laptop Stand', price: 49.99 },
  { id: 3, name: 'Mechanical Keyboard', price: 89.99 },
  { id: 4, name: 'Wireless Mouse', price: 39.99 }
];

export function ProductList() {
  const [addedProductIds, setAddedProductIds] = useState<number[]>([]);

  const handleAddToCart = (productId: number) => {
    setAddedProductIds((currentIds) =>
      currentIds.includes(productId) ? currentIds : [...currentIds, productId]
    );
  };

  return (
    <section className="product-list" aria-labelledby="shop-products-heading">
      <div className="product-list__intro">
        <div>
          <p className="product-list__eyebrow">Shop Remote / Provider</p>
          <h2 id="shop-products-heading">Product List</h2>
          <p>Products are owned and rendered by the Shop remote.</p>
        </div>
        <span className="product-list__count">{products.length} products</span>
      </div>

      <div className="product-grid">
        {products.map((product) => {
          const isAdded = addedProductIds.includes(product.id);

          return (
            <Card key={product.id}>
              <article className="product-card">
                <div className="product-card__content">
                  <h3>{product.name}</h3>
                  <Price value={product.price} />
                </div>
                <Button
                  label={isAdded ? 'Added to Cart' : 'Add to Cart'}
                  onClick={() => handleAddToCart(product.id)}
                  aria-label={`${isAdded ? 'Added' : 'Add'} ${product.name} to cart`}
                />
              </article>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
