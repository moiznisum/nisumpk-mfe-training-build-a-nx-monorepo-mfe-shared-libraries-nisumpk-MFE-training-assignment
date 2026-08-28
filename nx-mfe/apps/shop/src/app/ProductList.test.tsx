import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ProductList, products } from './ProductList';

describe('ProductList', () => {
  it('renders all required products', () => {
    render(<ProductList />);

    expect(products).toHaveLength(4);
    products.forEach((product) => {
      expect(screen.getByRole('heading', { name: product.name })).toBeInTheDocument();
      expect(screen.getByText(`$${product.price.toFixed(2)}`)).toBeInTheDocument();
    });
  });

  it('uses the shared Button interaction for adding a product', async () => {
    const user = userEvent.setup();
    render(<ProductList />);

    const button = screen.getByRole('button', { name: 'Add Wireless Mouse to cart' });
    await user.click(button);

    expect(screen.getByRole('button', { name: 'Added Wireless Mouse to cart' })).toBeInTheDocument();
  });

  it('renders the shared Card structure for each product', () => {
    const { container } = render(<ProductList />);
    expect(container.querySelectorAll('.shared-card')).toHaveLength(4);
  });
});
