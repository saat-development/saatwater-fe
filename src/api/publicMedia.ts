import publicApi from './publicAxios';

import type { PublicMedia } from '@/types/content';

/**
 * Fetch one public media item by ID.
 */
export async function fetchPublicMedia(id: string): Promise<PublicMedia> {
  const { data } = await publicApi.get<PublicMedia>(`/public/media/${id}`);

  return data;
}
