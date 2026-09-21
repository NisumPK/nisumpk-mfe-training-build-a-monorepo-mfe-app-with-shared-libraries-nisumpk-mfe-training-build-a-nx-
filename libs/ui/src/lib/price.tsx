const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export interface PriceProps {
  value: number;
}

export function Price({ value }: PriceProps) {
  return <span className="font-semibold">{formatter.format(value)}</span>;
}

export default Price;
