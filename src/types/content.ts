/**
 * CMS language values used by the WATER frontend.
 */
export type ContentLanguage = 'EN' | 'KM';

export interface CmsTranslation {
  language: ContentLanguage;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  contentJson: Record<string, unknown>;
  buttonText: string | null;
  buttonUrl: string | null;
}

export interface CmsSection {
  id: string;
  project: string;
  pageKey: string;
  sectionKey: string;
  sectionType: string;
  displayOrder: number;
  primaryMediaId: string | null;
  publishAt: string | null;
  unpublishAt: string | null;
  translations: CmsTranslation[];
}

export interface PublicMedia {
  id: string;
  url: string;
  mediaType: string;
  mimeType: string;
  width: number | null;
  height: number | null;
  altText: string | null;
  caption: string | null;
}

/**
 * Hero section contentJson.
 */
export interface HeroContentJson {
  images?: string[];
  trustItems?: string[];
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
}

/**
 * Cards section contentJson.
 */
export interface CardsContentJson {
  items?: {
    title: string;
    description: string;
  }[];
}

/**
 * About section contentJson.
 */
export interface AboutContentJson {
  brand?: string;
  solutionTitle?: string;
  highlights?: string[];
}

/**
 * FAQ section contentJson.
 */
export interface FaqContentJson {
  faqs?: {
    question: string;
    answer: string;
  }[];
}

/**
 * CTA section contentJson.
 */
export interface CtaContentJson {
  titleHighlight?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
}

/**
 * Impact section contentJson.
 */
export interface ImpactContentJson {
  title2?: string;
  coverage?: string;
  kiosks?: string;
  provinces?: string;
  country?: string;
  closing?: string;
  stats?: {
    value: string;
    label: string;
    description: string;
  }[];
}

/**
 * Testimonials section contentJson.
 */
export interface TestimonialsContentJson {
  title2?: string;
  fiveStars?: string;
  testimonials?: {
    name: string;
    role: string;
    message: string;
  }[];
}

/**
 * Partners section contentJson.
 */
export interface PartnersContentJson {
  title2?: string;
  supportedByLabel?: string;
  strategicPartnersLabel?: string;
  closing?: string;
  supportedBy?: {
    name: string;
    description: string;
  }[];
  strategicPartners?: {
    name: string;
    description: string;
  }[];
}

/**
 * About Mission & Vision section contentJson.
 */
export interface AboutMissionVisionContentJson {
  mission?: string;
  vision?: string;
}

/**
 * About Gallery section contentJson.
 */
export interface AboutGalleryContentJson {
  images?: string[];
}

/**
 * Public site settings social links.
 */
export interface SiteSocialLinks {
  facebook?: string | null;
  telegram?: string | null;
  tiktok?: string | null;
  youtube?: string | null;
}

/**
 * Public site settings.
 */
export interface PublicSiteSettings {
  project: string;
  brandName: string;
  maintenanceMode: boolean;
  logoMedia: PublicMedia | null;
  faviconMedia: PublicMedia | null;
  contactEmail: string | null;
  contactPhone: string | null;
  addressText: string | null;
  socialLinks: Record<string, unknown>;
  defaultLanguage: string;
  footerText: string | null;
}
