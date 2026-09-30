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
    /** Per-card badge letter (e.g. About Core Value's S/A/A/T badges). */
    letter?: string;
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
  /** Current field name; checklistItems is the pre-rename legacy name. */
  highlights?: string[];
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
  /** Current field name; titleHighlight is the pre-rename legacy name. */
  title2?: string;
  titleHighlight?: string;
  /** Current field name; coverageText is the pre-rename legacy name. */
  coverage?: string;
  coverageText?: string;
  kiosks?: string;
  provinces?: string;
  country?: string;
  /** Current field name; closingText is the pre-rename legacy name. */
  closing?: string;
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
  /** Current field name; titleHighlight is the pre-rename legacy name. */
  title2?: string;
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
 * Consumed by FeaturedSection.tsx: when productIds resolves to at least one
 * available product in the live SaatMenu catalog, those products are
 * featured; otherwise it falls back to the first available catalog products
 * (or mock products, via the catalog service's own fallback).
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
  /** Current field name; titleHighlight is the pre-rename legacy name. */
  title2?: string;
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
 * About Who We Are section contentJson.
 *
 * Field names must match the admin's WhoWeAreEditor (descriptions, cards) —
 * see saat-content-admin-bo/src/features/cms/water/components/who-we-are-editor.tsx.
 * description2/description3 are the pre-`descriptions[]`-rework legacy field
 * names; a row saved before that rework may still have them instead of
 * `descriptions`.
 */
export interface AboutWhoWeAreContentJson {
  descriptions?: string[];
  description2?: string;
  description3?: string;
  cards?: {
    icon?: string;
    title: string;
    description: string;
  }[];
}

/**
 * About Mission & Vision section contentJson.
 */
export interface AboutMissionVisionContentJson {
  mission?: string;
  missionTitle?: string;
  missionLabel?: string;
  vision?: string;
  visionTitle?: string;
  visionLabel?: string;
}

/**
 * About Gallery section contentJson.
 */
export interface AboutGalleryContentJson {
  /**
   * Each entry is either a plain image URL (legacy shape) or an object with
   * per-image alt/title/description, as written by the admin's Gallery
   * editor. Previously typed as `string[]` only, which made every CMS image
   * fail validation and silently fall back to the static bundled images —
   * fixed to accept both shapes.
   */
  images?: (
    | string
    | { image?: string; alt?: string; title?: string; description?: string }
  )[];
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
  footerTextEn: string | null;
  footerTextKm: string | null;
  /**
   * Deprecated pre-language-split field, still sent by the backend DTO for
   * compatibility. Fall back to it if a response predates the EN/KM split
   * (e.g. an old cached response, or a backend that hasn't run the
   * `SplitSiteSettingsFooterTextByLanguage` migration yet).
   */
  footerText?: string | null;
}
