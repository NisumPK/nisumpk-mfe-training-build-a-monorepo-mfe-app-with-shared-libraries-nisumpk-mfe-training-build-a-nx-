import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './button';
import { Card } from './card';
import { Price } from './price';

describe('shared UI', () => {
  it('renders a button label and calls onClick', async () => {
    const onClick = vi.fn();
    render(<Button label="Add to cart" onClick={onClick} />);
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders Card children', () => {
    render(<Card><span>Card content</span></Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('formats Price as US dollars', () => {
    render(<Price value={99.99} />);
    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });
});
