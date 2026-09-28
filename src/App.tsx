import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { APIProvider } from '@vis.gl/react-google-maps';

import AppRoutes from './routes/AppRoutes';
import { useLanguage } from './contexts/LanguageContext';
import { useSiteSettings } from './hooks/useSiteSettings';
import { useAnalytics } from './hooks/useAnalytics';
import { useLiveCmsUpdates } from './hooks/useLiveCmsUpdates';
import { resolveMediaUrl } from './api/publicAxios';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

// Matches the static defaults in index.html — used to restore browser
// metadata if a CMS favicon/brand name that was previously applied gets
// cleared in Site Settings (the settings query then returns null/empty).
const DEFAULT_FAVICON_URL = '/logo.png';
const DEFAULT_BRAND_NAME = 'SAAT Water';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));

      if (element) {
        requestAnimationFrame(() => {
          element.scrollIntoView({
            behavior: 'auto',
            block: 'start',
          });
        });

        return;
      }
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [pathname, hash]);

  return null;
}

function AnalyticsTracker() {
  useAnalytics({ trackPageView: true });

  return null;
}

function App() {
  const { language } = useLanguage();
  const { data: siteSettings } = useSiteSettings();
  useLiveCmsUpdates();

  useEffect(() => {
    const faviconUrl =
      resolveMediaUrl(siteSettings?.faviconMedia?.url) ?? DEFAULT_FAVICON_URL;

    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');

    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }

    link.href = faviconUrl;
  }, [siteSettings?.faviconMedia?.url]);

  useEffect(() => {
    document.title = siteSettings?.brandName || DEFAULT_BRAND_NAME;
  }, [siteSettings?.brandName]);

  return (
    <div className={language === 'KM' ? 'font-khmer' : ''}>
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
        <BrowserRouter>
          <ScrollHandler />
          <AnalyticsTracker />
          <AppRoutes />
        </BrowserRouter>
      </APIProvider>
    </div>
  );
}

export default App;
