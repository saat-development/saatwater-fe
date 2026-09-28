import publicApi from './publicAxios';

export type PublicSeo = {
  project: 'WATER' | 'WASH';
  pagePath: string;
  language: 'EN' | 'KM';
  slug: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  openGraphTitle: string | null;
  openGraphDescription: string | null;
  openGraphImageUrl: string | null;
  canonicalUrl: string | null;
  robotsIndex: boolean;
  robotsFollow: boolean;
  includeInSitemap: boolean;
};

/** Fetches CMS-managed SEO metadata for one page/language of the SAAT Water storefront. */
export async function fetchPublicSeo(
  pagePath: string,
  lang: 'EN' | 'KM'
): Promise<PublicSeo> {
  const { data } = await publicApi.get<PublicSeo>('/public/seo', {
    params: { path: pagePath, lang },
  });

  return data;
}
