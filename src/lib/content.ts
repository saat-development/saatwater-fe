import { z } from 'zod';

import type { CmsSection, CmsTranslation } from '@/types/content';

import type { Language } from '@/contexts/LanguageContext';

const emailSchema = z.email();

/**
 * Pick the translation for the current language.
 *
 * Falls back to the first available translation.
 */
export function pickTranslation(
  section: CmsSection | undefined,
  language: Language
): CmsTranslation | undefined {
  if (!section || !Array.isArray(section.translations)) {
    return undefined;
  }

  return (
    section.translations.find(
      (translation) => translation && translation.language === language
    ) ?? section.translations.find((translation) => Boolean(translation))
  );
}

/**
 * Pick only the translation matching the current language.
 *
 * No language fallback.
 */
export function pickTranslationStrict(
  section: CmsSection | undefined,
  language: Language
): CmsTranslation | undefined {
  if (!section || !Array.isArray(section.translations)) {
    return undefined;
  }

  return section.translations.find(
    (translation) => translation && translation.language === language
  );
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

/**
 * Validate a CMS scalar field expected to be a non-empty string
 * (e.g. translation.title, contentJson.secondaryButtonText).
 */
export function pickString(value: unknown, fallback: string): string {
  return isNonEmptyString(value) ? value : fallback;
}

/**
 * Validate a CMS field meant to be rendered as an external link href
 * (e.g. socialLinks.facebook). Rejects anything but http(s) URLs so a CMS
 * value like `javascript:alert(1)` can never end up in an href attribute.
 */
export function pickSafeExternalUrl(value: unknown): string {
  if (!isNonEmptyString(value)) {
    return '';
  }

  const trimmed = value.trim();

  try {
    const url = new URL(trimmed);

    return url.protocol === 'https:' || url.protocol === 'http:' ? trimmed : '';
  } catch {
    return '';
  }
}

/**
 * Validate a CMS field meant to be used as a React Router `<Link to>`
 * destination (e.g. translation.buttonUrl, contentJson.secondaryButtonUrl).
 * Only accepts a same-origin path starting with a single `/` — this rejects
 * scheme values like `javascript:alert(1)` (no leading slash), as well as
 * protocol-relative (`//evil.com`) and backslash (`/\evil.com`) bypasses.
 * Tab/newline/carriage-return characters are stripped first (anywhere in
 * the string, not just the edges) because browsers do the same before
 * parsing a URL, so e.g. `/\t/evil.com` would otherwise slip past the
 * leading-slash check and resolve off-site once the browser normalizes it.
 */
export function pickSafeInternalPath(value: unknown, fallback: string): string {
  if (!isNonEmptyString(value)) {
    return fallback;
  }

  const normalized = value.trim().replace(/[\t\r\n]/g, '');

  const isSafe =
    normalized[0] === '/' && normalized[1] !== '/' && normalized[1] !== '\\';

  return isSafe ? normalized : fallback;
}

/**
 * Validate a CMS field meant to be used as a `mailto:` link address
 * (e.g. siteSettings.contactEmail). Only accepts a single, plain email
 * address — anything else (extra mailto: query params like "?bcc=...",
 * control characters, multiple addresses) falls back, since those can
 * inject hidden headers like a BCC recipient into the composed message.
 */
export function pickSafeEmail(value: unknown, fallback: string): string {
  if (!isNonEmptyString(value)) {
    return fallback;
  }

  const trimmed = value.trim();

  return emailSchema.safeParse(trimmed).success ? trimmed : fallback;
}

/**
 * Validate a CMS array containing objects
 * with required string fields.
 */
function pickValidatedArray<T extends Record<string, unknown>>(
  value: unknown,
  fields: (keyof T)[],
  fallback: T[]
): T[] {
  if (!Array.isArray(value) || value.length === 0) {
    return fallback;
  }

  const isValid = value.every(
    (item): item is T =>
      typeof item === 'object' &&
      item !== null &&
      fields.every((field) =>
        isNonEmptyString((item as Record<string, unknown>)[field as string])
      )
  );

  return isValid ? value : fallback;
}

/**
 * Validate an array of strings.
 */
export function pickStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value) || value.length === 0) {
    return fallback;
  }

  return value.every(isNonEmptyString) ? value : fallback;
}

export interface GalleryImageItem {
  image: string;
  alt: string;
  title: string;
  description: string;
}

/**
 * Validate gallery images.
 *
 * Each entry is either a plain image URL string (the legacy shape) or an
 * object with per-image alt/title/description, matching the admin's
 * GalleryEditor / normalizeGalleryImages (saat-content-admin-bo/src/features/cms/water/gallery-images.ts).
 * Entries without a non-empty `image` become `undefined` in the result
 * rather than being dropped, so each entry's original index — which
 * AboutGallery relies on to assign images to fixed visual slots — is
 * preserved instead of shifting later entries into earlier slots.
 */
export function pickGalleryImages(
  value: unknown
): (GalleryImageItem | undefined)[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item): GalleryImageItem | undefined => {
    if (isNonEmptyString(item)) {
      return { image: item, alt: '', title: '', description: '' };
    }

    if (typeof item !== 'object' || item === null) {
      return undefined;
    }

    const record = item as Record<string, unknown>;

    if (!isNonEmptyString(record.image)) {
      return undefined;
    }

    return {
      image: record.image,
      alt: isNonEmptyString(record.alt) ? record.alt : '',
      title: isNonEmptyString(record.title) ? record.title : '',
      description: isNonEmptyString(record.description)
        ? record.description
        : '',
    };
  });
}

/**
 * Validate card items.
 */
export function pickCardItems<
  T extends {
    title: string;
    description: string;
  },
>(items: unknown, fallback: T[]): T[] {
  return pickValidatedArray(items, ['title', 'description'], fallback);
}

/**
 * Validate contact items.
 */
export function pickContactInfoItems<
  T extends {
    title: string;
    value: string;
    description: string;
  },
>(items: unknown, fallback: T[]): T[] {
  return pickValidatedArray(items, ['title', 'value', 'description'], fallback);
}

/**
 * Validate office details.
 */
export function pickOfficeDetails<
  T extends {
    title: string;
    lines: string[];
  },
>(details: unknown, fallback: T[]): T[] {
  if (!Array.isArray(details) || details.length === 0) {
    return fallback;
  }

  const isValid = details.every((item): item is T => {
    if (typeof item !== 'object' || item === null) {
      return false;
    }

    const candidate = item as Record<string, unknown>;

    return (
      isNonEmptyString(candidate.title) &&
      Array.isArray(candidate.lines) &&
      candidate.lines.length > 0 &&
      candidate.lines.every(isNonEmptyString)
    );
  });

  return isValid ? details : fallback;
}

/**
 * Validate FAQ items.
 */
export function pickFaqItems<
  T extends {
    question: string;
    answer: string;
  },
>(faqs: unknown, fallback: T[]): T[] {
  return pickValidatedArray(faqs, ['question', 'answer'], fallback);
}

/**
 * Validate impact stat items.
 */
export function pickImpactStats<
  T extends {
    value: string;
    label: string;
    description: string;
  },
>(items: unknown, fallback: T[]): T[] {
  return pickValidatedArray(items, ['value', 'label', 'description'], fallback);
}

/**
 * Validate testimonial items.
 */
export function pickTestimonialItems<
  T extends {
    name: string;
    role: string;
    message: string;
  },
>(items: unknown, fallback: T[]): T[] {
  return pickValidatedArray(items, ['name', 'role', 'message'], fallback);
}

/**
 * Validate partner items.
 */
export function pickPartnerItems<
  T extends {
    name: string;
    description: string;
  },
>(items: unknown, fallback: T[]): T[] {
  return pickValidatedArray(items, ['name', 'description'], fallback);
}

/**
 * Index CMS sections by sectionKey for a page.
 */
export function indexSectionsByPage(
  sections: CmsSection[] | undefined,
  pageKey: string
): Map<string, CmsSection> {
  const byKey = new Map<string, CmsSection>();

  if (!Array.isArray(sections)) {
    return byKey;
  }

  for (const section of sections) {
    if (
      section &&
      typeof section === 'object' &&
      typeof (section as CmsSection).sectionKey === 'string' &&
      (section as CmsSection).pageKey === pageKey
    ) {
      byKey.set((section as CmsSection).sectionKey, section as CmsSection);
    }
  }

  return byKey;
}

/**
 * Index Home page CMS sections.
 */
export function indexHomeSections(
  sections: CmsSection[] | undefined
): Map<string, CmsSection> {
  return indexSectionsByPage(sections, 'Home');
}

/**
 * Index About page CMS sections.
 */
export function indexAboutSections(
  sections: CmsSection[] | undefined
): Map<string, CmsSection> {
  return indexSectionsByPage(sections, 'About');
}

/**
 * Index Contact page CMS sections.
 */
export function indexContactSections(
  sections: CmsSection[] | undefined
): Map<string, CmsSection> {
  return indexSectionsByPage(sections, 'Contact');
}

const ALLOWED_HREF_PROTOCOLS = new Set(['http:', 'https:', 'tel:', 'mailto:']);

/**
 * Validate a CMS field meant to be used as an `<a href>` that may be a
 * `tel:`, `mailto:`, or http(s) link (e.g. a contact-info item's href).
 * Rejects any other scheme, so a CMS value like `javascript:alert(1)` can
 * never end up in an href attribute. A `mailto:` value is additionally
 * restricted to a single plain email address with no query string, so a
 * CMS value like `mailto:a@b.com?bcc=attacker@evil.com` can't smuggle a
 * hidden recipient into a visitor's composed message.
 */
export function pickSafeContactHref(value: unknown, fallback: string): string {
  if (!isNonEmptyString(value)) {
    return fallback;
  }

  const trimmed = value.trim();

  try {
    const url = new URL(trimmed);

    if (!ALLOWED_HREF_PROTOCOLS.has(url.protocol)) {
      return fallback;
    }

    if (url.protocol === 'mailto:') {
      if (url.search !== '') {
        return fallback;
      }

      const address = decodeURIComponent(url.pathname);

      return emailSchema.safeParse(address).success
        ? `mailto:${address}`
        : fallback;
    }

    return trimmed;
  } catch {
    return fallback;
  }
}
