import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders the provided label', () => {
    render(<Button label="Add to Cart" onClick={() => undefined} />);
    expect(screen.getByRole('button', { name: 'Add to Cart' })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button label="Add to Cart" onClick={onClick} />);
    await user.click(screen.getByRole('button', { name: 'Add to Cart' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
