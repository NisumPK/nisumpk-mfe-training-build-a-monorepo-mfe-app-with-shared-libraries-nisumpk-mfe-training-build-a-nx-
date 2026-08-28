import './price.css';

export interface PriceProps {
  /** The numeric price value to display */
  value: number;
  /** ISO 4217 currency code (default: USD) */
  currency?: string;
  /** Number of decimal places (default: 2) */
  decimals?: number;
}

/**
 * Price component - Displays a numeric value as formatted currency.
 *
 * Currency format: $XX.XX (USD by default)
 *
 * @example
 * <Price value={99.99} />
 * // Renders: $99.99
 *
 * @example
 * <Price value={99.99} currency="EUR" />
 * // Renders: €99.99
 */
export function Price({ value, currency = 'USD', decimals = 2 }: PriceProps) {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return <span className="price">{formatter.format(value)}</span>;
}
