import { render, screen } from '@testing-library/react';
import App from './app';

describe('App', () => {
  it('should render the shell host layout and load the remote product list', async () => {
    render(<App />);
    expect(screen.getByText('Nx MFE Workspace')).toBeTruthy();
    expect(await screen.findByText('Mocked Shop Product List')).toBeTruthy();
  });
});
