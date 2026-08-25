/**
 * Shared Product type used by Micro Frontends in this workspace.
 * Keep domain types here so Host and Remote apps stay consistent.
 */
export interface Product {
  id: number;
  name: string;
  price: number;
}
