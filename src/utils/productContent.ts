import type { ProductTranslationKey } from '../types/productTranslation';
import type { Product } from '../types/product';

const productContentMap: Record<string, ProductTranslationKey> = {
  'product-001': 'product001',
  'product-002': 'product002',
  'product-003': 'product003',
  'product-004': 'product004',
  'product-005': 'product005',
  'product-006': 'product006',
  'product-007': 'product007',
  'product-008': 'product008',
  'product-009': 'product009',
  'product-010': 'product010',
  'product-011': 'product011',
  'product-012': 'product012',
};

export function getProductContentKey(
  productId: string
): ProductTranslationKey | undefined {
  return productContentMap[productId];
}

/**
 * Same lookup as getProductContentKey, but only for local mock fallback
 * products (see product.service.ts's isMockFallback). A real backend
 * product whose id happens to match a legacy mock id (product-001..012)
 * must never resolve to this local translation content — the backend is
 * the source of truth for its name/description, even if that means an
 * empty value.
 */
export function getProductContentKeyForProduct(
  product: Pick<Product, 'id' | 'isMockFallback'>
): ProductTranslationKey | undefined {
  return product.isMockFallback ? getProductContentKey(product.id) : undefined;
}
