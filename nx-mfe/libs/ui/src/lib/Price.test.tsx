import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Price } from './Price';

describe('Price', () => {
  it('renders a USD currency value', () => {
    render(<Price value={99.99} />);
    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });
});
