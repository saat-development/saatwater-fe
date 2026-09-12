import type { Product } from '../data/mockProducts';

export interface PurchaseData {
  product: Product;
  quantity: number;
  name: string;
  phone: string;
  subtotal: number;
  discount: number;
  total: number;
  isPreview: boolean;
}
