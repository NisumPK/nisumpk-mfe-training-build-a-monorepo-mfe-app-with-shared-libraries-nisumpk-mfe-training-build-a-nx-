export interface PriceProps {
  /** Numeric amount displayed as USD currency (e.g. 99.99 -> $99.99). */
  value: number;
}

/**
 * Formats a numeric value as USD currency using en-US locale.
 * Example: <Price value={99.99} /> renders "$99.99"
 */
export function Price({ value }: PriceProps) {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);

  return (
    <span className="inline-block text-lg font-bold tracking-wide text-slate-900">
      {formatted}
    </span>
  );
}

export default Price;
