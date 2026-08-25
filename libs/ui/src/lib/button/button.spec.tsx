import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './button';

describe('Button', () => {
  it('renders the provided label', () => {
    render(<Button label="Add to Cart" onClick={() => undefined} />);
    expect(screen.getByRole('button', { name: 'Add to Cart' })).toBeTruthy();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button label="Add to Cart" onClick={handleClick} />);
    await user.click(screen.getByRole('button', { name: 'Add to Cart' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
