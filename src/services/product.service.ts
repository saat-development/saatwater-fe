import axios from 'axios';

import {
  fetchAllProducts,
  fetchProductCategories,
  fetchProductDetail,
} from '@/api/product';

import type {
  Product,
  ProductCategory,
  ProductDetail,
  ProductSpecification,
  ProductSummary,
} from '@/types/product';

import { mockProducts } from '@/data/mockProducts';
import { getNumericPrice } from '@/utils/getNumericPrice';

const FALLBACK_IMAGE = '/images/hero-machine.png';

/**
 * Fixed category list for local mock fallback data — mockProducts.ts sets
 * each product's `category` to one of these slugs directly. Real SaatMenu
 * categories (fetched via fetchProductCategories) replace this when the
 * backend is reachable; see Catalog.isFromSaatMenu.
 */
const MOCK_CATEGORIES: ProductCategory[] = [
  { id: 'water-vending', name: 'Water Vending' },
  { id: 'home-filter', name: 'Home Filter' },
  { id: 'replacement-filter', name: 'Replacement Filter' },
];

/**
 * Catalog data used by the frontend.
 *
 * Backend succeeds:
 * -> Use SaatMenu products.
 *
 * Backend fails:
 * -> Fall back to local mock products.
 */
export interface Catalog {
  products: Product[];
  categories: ProductCategory[];
  /**
   * true: categories/products came from SaatMenu via the backend, so
   * `categories` are real SaatMenu categories (match products by categoryId).
   * false: backend was unreachable; `categories` are the fixed local slugs
   * (match products by categoryName) — see mockProducts.ts.
   */
  isFromSaatMenu: boolean;
}

/** Backend `specifications` is a `{ label: value }` map; the UI renders an ordered list. */
function mapSpecifications(
  specifications: Record<string, string> | undefined
): ProductSpecification[] | undefined {
  if (!specifications) {
    return undefined;
  }

  const entries = Object.entries(specifications);

  return entries.length > 0
    ? entries.map(([label, value]) => ({ label, value }))
    : undefined;
}

/**
 * Normalize a backend product into the frontend Product model.
 *
 * Backend is the source of truth for:
 * - product name
 * - description
 * - price
 * - currency
 * - category
 * - images
 * - variants
 * - isAvailable / productType / brand
 * - specifications
 *
 * The current backend product API does not provide
 * discount information, so discount fields are not added here.
 */
function normalizeProduct(
  product: ProductSummary | ProductDetail,
  categories: ProductCategory[] = []
): Product {
  const description =
    'description' in product ? (product.description ?? '') : '';

  const category = categories.find(
    (candidate) => candidate.id === product.categoryId
  );

  const images =
    'images' in product && product.images && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  return {
    id: product.id,
    name: product.name,
    description,
    categoryId: product.categoryId ?? null,
    categoryName: product.categoryName ?? category?.name ?? 'Uncategorized',
    price: product.price,
    currency: product.currency,
    image: product.image ?? FALLBACK_IMAGE,
    images,
    variants: product.variants,
    isAvailable: product.isAvailable,
    productType: product.productType,
    brand: product.brand,
    specifications: mapSpecifications(product.specifications),
  };
}

/**
 * Normalize a local mock product into the frontend Product model.
 *
 * Mock products may contain additional frontend-only pricing data,
 * such as originalPrice, discount, and discountPercentage.
 */
function normalizeMockProduct(product: (typeof mockProducts)[number]): Product {
  const mockProduct = product as typeof product & {
    name?: string;
    description?: string;
    discount?: number;
    discountPercentage?: number;
  };

  return {
    id: product.id,
    name: mockProduct.name?.trim() || product.id,
    description: mockProduct.description?.trim() || '',
    categoryId: null,
    categoryName: product.category,
    price: getNumericPrice(product.price),
    currency: product.currency,
    originalPrice:
      product.originalPrice !== undefined
        ? getNumericPrice(product.originalPrice)
        : undefined,
    discount:
      mockProduct.discount !== undefined
        ? getNumericPrice(mockProduct.discount)
        : undefined,
    discountPercentage: mockProduct.discountPercentage,
    isNew: product.isNew,
    image: product.image ?? FALLBACK_IMAGE,
    images:
      product.images && product.images.length > 0
        ? product.images
        : [product.image],

    specificationImage: product.specificationImage,
    filterImage: product.filterImage,
    specifications: product.specifications,
    isMockFallback: true,
  };
}

/**
 * Normalize a category name into a stable, URL-safe slug, used as a
 * fallback category key below when a product has no categoryId.
 * Mirrors ProductCatalog's normalizeCategorySlug so the derived key
 * here matches what the catalog filter compares against.
 */
function slugifyCategoryName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Build a category list from products' own categoryId/categoryName, for
 * when fetchProductCategories() fails — keeps category filter tabs and
 * categoryId-based product filtering working even without the categories
 * endpoint.
 *
 * A product's categoryId is optional; when it's absent but categoryName
 * is present, fall back to a slug of the name so the category isn't
 * silently dropped from the filter tabs.
 */
function deriveCategoriesFromProducts(products: Product[]): ProductCategory[] {
  const categoriesById = new Map<string, string>();

  for (const product of products) {
    const id = product.categoryId || slugifyCategoryName(product.categoryName);

    if (id && !categoriesById.has(id)) {
      categoriesById.set(id, product.categoryName);
    }
  }

  return Array.from(categoriesById, ([id, name]) => ({ id, name }));
}

/**
 * Get product catalog.
 *
 * Backend succeeds:
 * -> Use backend products.
 *
 * Backend returns 4xx:
 * -> Re-throw the error. Do not mask an auth/client error as a
 *    successful mock catalog that users could try to order from.
 *
 * Backend has a 5xx, network error, or timeout:
 * -> Fall back to all local mock products.
 */
export async function getCatalog(): Promise<Catalog> {
  try {
    const [summaries, categoriesResult] = await Promise.all([
      fetchAllProducts(),

      // Category failure does not prevent backend products from being
      // displayed, but is tracked so we can derive categories from the
      // products themselves instead of silently returning an empty list.
      fetchProductCategories()
        .then((categories) => ({ categories, failed: false }))
        .catch((error) => {
          console.error('Failed to fetch WATER product categories.', error);
          return { categories: [] as ProductCategory[], failed: true };
        }),
    ]);

    const products = summaries.map((product) =>
      normalizeProduct(product, categoriesResult.categories)
    );

    const categories = categoriesResult.failed
      ? deriveCategoriesFromProducts(products)
      : categoriesResult.categories;

    return {
      products,
      categories,
      isFromSaatMenu: true,
    };
  } catch (error) {
    console.error('Failed to fetch WATER catalog.', error);

    // Do not replace real 4xx responses with a mock catalog.
    // e.g. an expired session or incompatible API should surface
    // as an error, not a browsable catalog users could try to order from.
    if (
      axios.isAxiosError(error) &&
      error.response &&
      error.response.status >= 400 &&
      error.response.status < 500
    ) {
      throw error;
    }

    console.error('Using mock products.');

    return {
      products: mockProducts.map(normalizeMockProduct),
      categories: MOCK_CATEGORIES,
      isFromSaatMenu: false,
    };
  }
}

/**
 * Get a single product.
 *
 * Backend succeeds:
 * -> Use the backend product.
 *
 * Backend returns 4xx:
 * -> Re-throw the error.
 * -> Do not use mock data for unavailable/deleted products.
 *
 * Backend has a 5xx, network error, or timeout:
 * -> Fall back to the matching local mock product.
 */
export async function getProductDetail(id: string): Promise<Product> {
  try {
    const [detail, categories] = await Promise.all([
      fetchProductDetail(id),

      // Category failure does not prevent
      // the backend product from being displayed.
      fetchProductCategories().catch(() => [] as ProductCategory[]),
    ]);

    // Pass categories so categoryId can be resolved
    // when the detail API does not provide categoryName.
    return normalizeProduct(detail, categories);
  } catch (error) {
    console.error(`Failed to fetch WATER product ${id}.`, error);

    // Do not replace real 4xx responses with mock products.
    // A 404 means the product is unavailable or deleted.
    if (
      axios.isAxiosError(error) &&
      error.response &&
      error.response.status >= 400 &&
      error.response.status < 500
    ) {
      throw error;
    }

    // Backend availability failure (5xx, network, or timeout):
    // use the matching local mock product if available.
    const mockProduct = mockProducts.find((product) => product.id === id);

    if (mockProduct) {
      return normalizeMockProduct(mockProduct);
    }

    throw error;
  }
}
