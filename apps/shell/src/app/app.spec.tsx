import { render, screen } from '@testing-library/react';

import App from './app';

describe('App', () => {
  it('should render successfully', async () => {
    const { baseElement } = render(<App />);
    expect(baseElement).toBeTruthy();
    expect(await screen.findByText('Product list')).toBeTruthy();
  });
});
