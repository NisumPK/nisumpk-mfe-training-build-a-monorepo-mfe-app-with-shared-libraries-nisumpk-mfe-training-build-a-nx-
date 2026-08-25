import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductList } from './product-list';

describe('ProductList', () => {
  it('renders the product list successfully', () => {
    render(<ProductList />);
    expect(screen.getByLabelText('Product list')).toBeTruthy();
    expect(screen.getByText('Shop Products')).toBeTruthy();
  });

  it('displays product names', () => {
    render(<ProductList />);

    expect(screen.getByText('Wireless Headphones')).toBeTruthy();
    expect(screen.getByText('Laptop Stand')).toBeTruthy();
    expect(screen.getByText('Mechanical Keyboard')).toBeTruthy();
    expect(screen.getByText('Wireless Mouse')).toBeTruthy();
  });

  it('displays product prices using the shared Price component', () => {
    render(<ProductList />);

    expect(screen.getByText('$99.99')).toBeTruthy();
    expect(screen.getByText('$49.99')).toBeTruthy();
    expect(screen.getByText('$89.99')).toBeTruthy();
    expect(screen.getByText('$39.99')).toBeTruthy();
  });

  it('uses shared Card and Button components', () => {
    render(<ProductList />);

    expect(screen.getAllByTestId('card')).toHaveLength(4);

    const buttons = screen.getAllByRole('button', { name: 'Add to Cart' });
    expect(buttons).toHaveLength(4);
  });

  it('shows toast feedback when Add to Cart is clicked', async () => {
    const user = userEvent.setup();
    render(<ProductList />);

    await user.click(screen.getAllByRole('button', { name: 'Add to Cart' })[0]);

    expect(await screen.findByTestId('toast')).toBeTruthy();
    expect(
      screen.getByText('Added "Wireless Headphones" to cart')
    ).toBeTruthy();
  });
});
