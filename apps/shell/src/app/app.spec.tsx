import { render, screen } from '@testing-library/react';
import { App } from './app';

describe('Shell App', () => {
  it('renders shell content and the federated remote', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /tools for better work/i })).toBeInTheDocument();
    expect(await screen.findByText('Federated product list')).toBeInTheDocument();
  });
});
