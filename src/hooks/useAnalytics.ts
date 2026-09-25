import { useCallback, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import {
  sendAnalyticsEvent,
  type AnalyticsEventType,
} from '@/api/publicAnalytics';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Returns trackEvent() for components to report CTA clicks, product
 * views, etc. Pass { trackPageView: true } from exactly one caller (see
 * AnalyticsTracker in App.tsx) to also fire PAGE_VIEW on route change —
 * every other caller must omit it, since useLocation()'s pathname is
 * shared app-wide and would otherwise duplicate the page view once per
 * mounted caller on every navigation.
 */
export function useAnalytics(options?: { trackPageView?: boolean }) {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const languageRef = useRef(language);
  const trackPageView = options?.trackPageView ?? false;

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    if (!trackPageView) return;

    void sendAnalyticsEvent({
      eventType: 'PAGE_VIEW',
      pagePath: pathname,
      language: languageRef.current,
    });
  }, [pathname, trackPageView]);

  const trackEvent = useCallback(
    (
      eventType: AnalyticsEventType,
      metadata?: Record<string, unknown>,
      languageOverride?: 'EN' | 'KM'
    ) => {
      void sendAnalyticsEvent({
        eventType,
        pagePath: window.location.pathname,
        language: languageOverride ?? languageRef.current,
        metadata,
      });
    },
    []
  );

  return { trackEvent };
}
