import type { CmsSection, CmsTranslation } from '@/types/content';

import type { Language } from '@/contexts/LanguageContext';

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
