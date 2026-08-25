import { render, screen } from '@testing-library/react';
import { Price } from './price';

describe('Price', () => {
  it('renders the expected USD currency value', () => {
    render(<Price value={99.99} />);
    expect(screen.getByText('$99.99')).toBeTruthy();
  });

  it('formats whole-dollar amounts with two decimals', () => {
    render(<Price value={40} />);
    expect(screen.getByText('$40.00')).toBeTruthy();
  });
});
