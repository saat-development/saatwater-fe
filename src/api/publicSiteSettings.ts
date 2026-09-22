import publicApi from './publicAxios';
import type { PublicSiteSettings } from '@/types/content';

/** Fetches the SAAT Water storefront's public branding/contact settings. */
export async function fetchPublicSiteSettings(): Promise<PublicSiteSettings> {
  const { data } = await publicApi.get<PublicSiteSettings>(
    '/public/site-settings'
  );

  return data;
}
