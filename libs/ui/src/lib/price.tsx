export interface PriceProps {
  value: number;
}

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function Price({ value }: PriceProps) {
  return <span className="ns-price">{usd.format(value)}</span>;
}
