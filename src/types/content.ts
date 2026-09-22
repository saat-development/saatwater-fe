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
 *
 * Field names must match the admin's WaterHeroEditor
 * (images, stats, secondaryButtonText, secondaryButtonUrl) — see
 * saat-content-admin-bo/src/features/cms/water/components/water-hero-editor.tsx.
 */
export interface HeroContentJson {
  images?: string[];
  stats?: {
    title: string;
    description: string;
  }[];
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
  /**
   * Second, differently colored part of the heading, written by editors
   * that expose a "Title Highlight" field (e.g. HowItWorksEditor).
   */
  titleHighlight?: string;
}

/**
 * About section (HOME_ABOUT_PREVIEW) contentJson.
 *
 * Field name must match the admin's AboutPreviewEditor (checklistItems) —
 * see saat-content-admin-bo/src/features/cms/water/components/about-preview-editor.tsx.
 * brand/solutionTitle have no admin field yet, so they always fall back to
 * static locale copy.
 */
export interface AboutContentJson {
  brand?: string;
  solutionTitle?: string;
  checklistItems?: string[];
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
 *
 * Field names must match the admin's ImpactStatsEditor
 * (titleHighlight, coverageText, closingText, stats) — see
 * saat-content-admin-bo/src/features/cms/water/components/impact-stats-editor.tsx.
 * kiosks/provinces/country have no admin field, so they always fall back to
 * static locale copy.
 */
export interface ImpactContentJson {
  titleHighlight?: string;
  coverageText?: string;
  kiosks?: string;
  provinces?: string;
  country?: string;
  closingText?: string;
  stats?: {
    value: string;
    label: string;
    description: string;
  }[];
}

/**
 * Testimonials section contentJson.
 *
 * Field names must match the admin's TestimonialsEditor
 * (titleHighlight, testimonials) — see
 * saat-content-admin-bo/src/features/cms/water/components/testimonials-editor.tsx.
 * fiveStars has no admin field, so it always falls back to static locale copy.
 */
export interface TestimonialsContentJson {
  titleHighlight?: string;
  fiveStars?: string;
  testimonials?: {
    name: string;
    role: string;
    message: string;
  }[];
}

/**
 * Vending Locator section contentJson.
 *
 * Field name must match the admin's VendingLocatorEditor (titleHighlight) —
 * see saat-content-admin-bo/src/features/cms/water/components/vending-locator-editor.tsx.
 */
export interface VendingLocatorContentJson {
  titleHighlight?: string;
}

/**
 * Featured Products section contentJson.
 *
 * Field name must match the admin's FeaturedProductsEditor (productIds) —
 * see saat-content-admin-bo/src/features/cms/water/components/featured-products-editor.tsx.
 *
 * Not consumed by FeaturedSection.tsx yet: product selection there always
 * comes from the live SaatMenu catalog (falling back to mock products), by
 * design — only the section's text (badge/title/description) is CMS-driven.
 */
export interface FeaturedProductsContentJson {
  productIds?: string[];
}

/**
 * Partners section contentJson.
 *
 * Field names must match what the admin's PartnersEditor writes
 * (titleHighlight, closingText, logoUrl per partner) — see
 * saat-content-admin-bo/src/features/cms/water/components/partners-editor.tsx.
 */
export interface PartnersContentJson {
  titleHighlight?: string;
  supportedByLabel?: string;
  strategicPartnersLabel?: string;
  closingText?: string;
  supportedBy?: {
    name: string;
    description: string;
    logoUrl?: string;
  }[];
  strategicPartners?: {
    name: string;
    description: string;
    logoUrl?: string;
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
