import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('shop/ProductList', () => ({
  default: () => <div data-testid="shop-product-list">Mock Shop Product List</div>
}));

import { App } from './App';

describe('Shell App', () => {
  it('renders the host layout and consumes the Shop Product List remote', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Shell' })).toBeInTheDocument();
    expect(await screen.findByTestId('shop-product-list')).toBeInTheDocument();
  });
});
