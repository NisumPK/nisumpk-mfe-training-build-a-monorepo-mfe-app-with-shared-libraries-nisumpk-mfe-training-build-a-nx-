import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Price } from './price';

describe('Price', () => {
  it('should render the price with USD currency symbol', () => {
    render(<Price value={99.99} />);
    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });

  it('should render the price with EUR currency symbol', () => {
    render(<Price value={99.99} currency="EUR" />);
    expect(screen.getByText('€99.99')).toBeInTheDocument();
  });

  it('should format whole numbers with decimals', () => {
    render(<Price value={100} />);
    expect(screen.getByText('$100.00')).toBeInTheDocument();
  });

  it('should handle zero value', () => {
    render(<Price value={0} />);
    expect(screen.getByText('$0.00')).toBeInTheDocument();
  });
});
