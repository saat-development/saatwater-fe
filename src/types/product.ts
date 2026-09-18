export interface ProductCategory {
  id: string;
  name: string;
}

/**
 * A sellable Product Variant, as returned by the backend
 * (saat-content-be) on Product/ProductDetail `variants[]`.
 *
 * `id` here is the backend's field name for what the SaatMenu
 * upstream calls `productVariantId` — this is the id that must be
 * sent as `productVariantId` when placing an order, never `Product.id`.
 */
export interface ProductVariant {
  id: string;
  name: string;
  sku?: string;
  price: number;
  isDefault: boolean;
  isActive: boolean;
  attributes?: Record<string, string>;
}

/** Shape returned by the backend product list API. */
export interface ProductSummary {
  id: string;
  name: string;
  price: number;
  currency: string;
  originalPrice?: number;
  discount?: number;
  discountPercentage?: number;
  isNew?: boolean;
  categoryId?: string;
  categoryName?: string;
  image?: string;
  variants?: ProductVariant[];
  isAvailable?: boolean;
  productType?: string;
  brand?: string;
  /** Keyed by spec name, e.g. `{ "Capacity": "5L" }`. */
  specifications?: Record<string, string>;
}

/** Shape returned by the backend product detail API. */
export interface ProductDetail extends ProductSummary {
  description?: string;
  images?: string[];
}

export interface ProductBenefit {
  title: string;
  description: string;
}

export interface ProductProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProductFilter {
  name: string;
  type: string;
  purpose: string;
  stage?: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

/** Product normalized for the SAAT Water UI. */
export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string | null;
  categoryName: string;
  price: number;
  currency: string;
  originalPrice?: number;
  discount?: number;
  discountPercentage?: number;
  isNew?: boolean;
  image: string;
  images: string[];
  variants?: ProductVariant[];
  isAvailable?: boolean;
  productType?: string;
  brand?: string;
  features?: string[];
  benefits?: ProductBenefit[];
  technology?: string;
  processSteps?: ProductProcessStep[];
  filters?: ProductFilter[];
  specifications?: ProductSpecification[];
  specificationImage?: string;
  filterImage?: string;
  /**
   * true only when this product came from the local mock fallback data
   * (see product.service.ts), never from a real backend response — even
   * when the backend product's id happens to match a legacy mock id.
   * Local-only marketing content (features/benefits/technology/etc. from
   * translation files) must only be used when this is true, otherwise a
   * real backend product can end up displaying fabricated marketing copy
   * it never provided.
   */
  isMockFallback?: boolean;
}
