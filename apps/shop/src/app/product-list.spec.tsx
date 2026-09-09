import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductList } from './product-list';

describe('ProductList', () => {
  it('renders product names, prices, shared cards and buttons', () => {
    const { container } = render(<ProductList />);
    expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
    expect(screen.getByText('Laptop Stand')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Add to cart' })).toHaveLength(4);
    expect(container.querySelectorAll('.ns-card')).toHaveLength(4);
  });

  it('updates cart state when a shared button is clicked', async () => {
    render(<ProductList />);
    await userEvent.click(screen.getAllByRole('button', { name: 'Add to cart' })[0]);
    expect(screen.getByText('1 item in cart')).toBeInTheDocument();
  });
});
