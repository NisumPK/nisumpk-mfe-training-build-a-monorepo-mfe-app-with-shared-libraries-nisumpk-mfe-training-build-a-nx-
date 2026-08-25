import { render, screen } from '@testing-library/react';
import { Card } from './card';

describe('Card', () => {
  it('renders its children', () => {
    render(
      <Card>
        <h2>Wireless Headphones</h2>
        <p>Product information</p>
      </Card>
    );

    expect(screen.getByText('Wireless Headphones')).toBeTruthy();
    expect(screen.getByText('Product information')).toBeTruthy();
  });
});
