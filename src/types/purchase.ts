import type { Product, ProductVariant } from './product';

export interface PurchaseData {
  product: Product;
  /** Selected Product Variant, when the product has variants. */
  variant?: ProductVariant;
  quantity: number;
  name: string;
  phone: string;
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
  isPreview: boolean;
}
