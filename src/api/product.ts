import api from './axios';

import type {
  ProductCategory,
  ProductDetail,
  ProductSummary,
} from '@/types/product';

interface ProductListResponse {
  data: ProductSummary[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Bounds the number of sequential page requests one catalog load can
 * issue, independent of the API-reported `total` — matches the backend's
 * own MAX_CATALOG_PAGES cap (see saatmenu-client.service.ts), so a
 * pagination fault or an inflated `total` fails visibly here instead of
 * generating an unbounded request chain.
 */
const MAX_CATALOG_PAGES = 20;

export async function fetchAllProducts(): Promise<ProductSummary[]> {
  const limit = 100;
  const all: ProductSummary[] = [];

  for (let page = 1; page <= MAX_CATALOG_PAGES; page += 1) {
    const { data } = await api.get<ProductListResponse>('/products', {
      params: { page, limit },
    });

    all.push(...data.data);

    if (all.length >= data.total || data.data.length === 0) {
      return all;
    }
  }

  throw new Error('Product catalog exceeded the maximum supported page count.');
}

export async function fetchProductCategories(): Promise<ProductCategory[]> {
  const { data } = await api.get<ProductCategory[]>('/categories');

  return data;
}

export async function fetchProductDetail(id: string): Promise<ProductDetail> {
  const { data } = await api.get<ProductDetail>(`/products/${id}`);

  return data;
}
