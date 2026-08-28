import { ReactNode } from 'react';
import './card.css';

export interface CardProps {
  /** Child elements to render inside the card */
  children: ReactNode;
  /** Additional CSS class names */
  className?: string;
}

/**
 * Card component - A container with border, shadow, and spacing.
 *
 * Provides a visible card-style container for wrapping content.
 *
 * @example
 * <Card>
 *   <h2>Wireless Headphones</h2>
 *   <p>Product information</p>
 * </Card>
 */
export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`card ${className}`.trim()}>
      {children}
    </div>
  );
}
