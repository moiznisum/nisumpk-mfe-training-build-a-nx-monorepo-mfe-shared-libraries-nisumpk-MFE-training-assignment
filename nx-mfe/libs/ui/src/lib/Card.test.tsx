import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './Card';

describe('Card', () => {
  it('renders its children', () => {
    render(<Card><h2>Wireless Headphones</h2></Card>);
    expect(screen.getByRole('heading', { name: 'Wireless Headphones' })).toBeInTheDocument();
  });
});
