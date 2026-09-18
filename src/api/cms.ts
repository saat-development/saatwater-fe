import axiosInstance from './axios';

export type CmsLanguage = 'en' | 'km';

export interface PublicCmsTranslation {
  language: CmsLanguage | string;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  contentJson: Record<string, unknown>;
  buttonText: string | null;
  buttonUrl: string | null;
}

export interface PublicCmsSection {
  id: string;
  project: 'WATER';
  pageKey: string;
  sectionKey: string;
  sectionType: string;
  displayOrder: number;
  primaryMediaId: string | null;
  publishAt: string | null;
  unpublishAt: string | null;
  translations: PublicCmsTranslation[];
}

/** Fetches only published, currently-visible Saat Water CMS sections. */
export async function getPublicContent(): Promise<PublicCmsSection[]> {
  const { data } = await axiosInstance.get<PublicCmsSection[]>(
    '/public/content',
    {
      params: { project: 'WATER' },
    }
  );

  return data;
}

export async function getPublicSiteSettings() {
  const { data } = await axiosInstance.get('/public/site-settings', {
    params: { project: 'WATER' },
  });

  return data;
}
