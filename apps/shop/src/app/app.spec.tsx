import { render, screen } from '@testing-library/react';
import App from './app';

describe('App', () => {
  it('should render the shop remote application', () => {
    render(<App />);
    expect(screen.getByText('Shop Micro Frontend')).toBeTruthy();
    expect(screen.getByText('Wireless Headphones')).toBeTruthy();
  });
});
