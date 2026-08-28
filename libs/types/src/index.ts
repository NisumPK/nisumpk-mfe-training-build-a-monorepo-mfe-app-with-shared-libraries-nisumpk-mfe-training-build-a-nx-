/**
 * Shared Types Library
 *
 * This library contains TypeScript interfaces and types that are shared
 * across multiple applications in the Nx monorepo.
 */

/**
 * Product interface representing an item in the shop catalog.
 *
 * @property id - Unique identifier for the product
 * @property name - Display name of the product
 * @property price - Price of the product in USD
 */
export interface Product {
  id: number;
  name: string;
  price: number;
}
