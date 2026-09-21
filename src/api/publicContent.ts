import publicApi from './publicAxios';

import type { CmsSection } from '@/types/content';

/**
 * Fetch all published CMS sections for the WATER storefront.
 */
export async function fetchPublicContent(): Promise<CmsSection[]> {
  const { data } = await publicApi.get<CmsSection[]>('/public/content');

  return data;
}
