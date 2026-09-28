import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';

import { fetchPublicSeo, type PublicSeo } from '@/api/publicSeo';
import { useLanguage } from '@/contexts/LanguageContext';

const SEO_SITE_NAME = 'SAAT Water';
const SEO_DEFAULT_DESCRIPTION =
  'SAAT Water delivers clean water filtration, dispensers, and vending solutions.';

/** Maps a storefront route to the pageKey configured in the CMS SEO admin. */
function resolvePageKey(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, '') || '/';

  switch (path) {
    case '/':
    case '/home':
      return 'Home';
    case '/about':
      return 'About';
    case '/contact':
      return 'Contact';
    case '/products':
      return 'Solutions';
    default:
      return null;
  }
}

function setMetaByName(name: string, content: string | null) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);

  if (!content) {
    tag?.remove();
    return;
  }

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }

  tag.setAttribute('content', content);
}

function setMetaByProperty(property: string, content: string | null) {
  let tag = document.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`
  );

  if (!content) {
    tag?.remove();
    return;
  }

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }

  tag.setAttribute('content', content);
}

function setCanonicalLink(href: string | null) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!href) {
    link?.remove();
    return;
  }

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }

  link.href = href;
}

/**
 * Writes SEO metadata into the document head. Exported so routes with no
 * fixed CMS page entry (Product Detail) can build their own PublicSeo-shaped
 * object from live data and reuse the same writer, instead of this hook's
 * route-based fetch — see ProductDetail.tsx.
 */
export function applySeoToDocument(seo: PublicSeo | null) {
  const title = seo?.metaTitle || SEO_SITE_NAME;
  document.title = title;

  setMetaByName('description', seo?.metaDescription || SEO_DEFAULT_DESCRIPTION);
  setMetaByProperty('og:title', seo?.openGraphTitle || title);
  setMetaByProperty(
    'og:description',
    seo?.openGraphDescription || seo?.metaDescription || SEO_DEFAULT_DESCRIPTION
  );
  setMetaByProperty('og:image', seo?.openGraphImageUrl ?? null);
  setCanonicalLink(seo?.canonicalUrl ?? null);

  const robotsIndex = seo?.robotsIndex ?? true;
  const robotsFollow = seo?.robotsFollow ?? true;
  setMetaByName(
    'robots',
    `${robotsIndex ? 'index' : 'noindex'}, ${robotsFollow ? 'follow' : 'nofollow'}`
  );
}

// Product Detail (/products/:id) has no fixed CMS page entry — it builds its
// own PublicSeo-shaped object from the loaded product and applies it via the
// exported applySeoToDocument (see ProductDetail.tsx), so this hook must not
// also touch the head there, or the two would race and clobber each other.
const PRODUCT_DETAIL_ROUTE_PATTERN = /^\/products\/.+/;

/**
 * Fetches CMS-managed SEO metadata for the current route/language and
 * applies it to the document head (title, description, Open Graph,
 * canonical, robots). Falls back silently to the site defaults when no CMS
 * record exists for the current route.
 */
export function useSeo() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const pageKey = resolvePageKey(pathname);
  const isSelfManagedRoute = PRODUCT_DETAIL_ROUTE_PATTERN.test(pathname);

  const query = useQuery({
    queryKey: ['public-seo', pageKey, language],
    queryFn: () => fetchPublicSeo(pageKey as string, language),
    enabled: pageKey !== null,
    staleTime: 60_000,
    retry: false,
  });

  useEffect(() => {
    if (isSelfManagedRoute) return;
    applySeoToDocument(query.isSuccess ? query.data : null);
  }, [query.isSuccess, query.data, isSelfManagedRoute]);

  return query;
}
