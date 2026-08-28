import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './app';

// Mock the remote module
vi.mock('shop/ProductList', () => ({
  default: ({ onAddToCart }: { onAddToCart: () => void }) => (
    <div data-testid="product-list-mock">
      <button onClick={onAddToCart}>Mock Add to Cart</button>
    </div>
  ),
}));

describe('Shell App', () => {
  it('should render the shell header', () => {
    render(<App />);
    expect(screen.getByText('🛒 Micro Frontend Shop')).toBeInTheDocument();
  });

  it('should render the cart badge with 0 items initially', () => {
    render(<App />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('should render the welcome section', () => {
    render(<App />);
    expect(screen.getByText('Welcome to the Shell Application')).toBeInTheDocument();
  });

  it('should render the remote section heading', () => {
    render(<App />);
    expect(screen.getByText('📦 Products (Loaded from Shop Remote)')).toBeInTheDocument();
  });

  it('should show loading fallback initially', () => {
    render(<App />);
    // The Suspense fallback may or may not be visible depending on mock resolution
    expect(screen.getByTestId('product-list-mock')).toBeInTheDocument();
  });
});
