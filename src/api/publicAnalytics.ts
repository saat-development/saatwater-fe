import publicApi from './publicAxios';
import { getAnalyticsSessionId } from '../lib/analyticsSession';

export type AnalyticsEventType =
  | 'PAGE_VIEW'
  | 'CTA_CLICK'
  | 'PRODUCT_VIEW'
  | 'CONTACT_CLICK'
  | 'LANGUAGE_SWITCH';

export interface TrackEventPayload {
  eventType: AnalyticsEventType;
  pagePath?: string;
  language?: 'EN' | 'KM';
  metadata?: Record<string, unknown>;
}

// A hung analytics endpoint must never pile up indefinitely pending
// requests as the visitor keeps navigating and clicking — cap each one.
const ANALYTICS_REQUEST_TIMEOUT_MS = 5000;

/**
 * Ingest a single analytics event for the WATER storefront.
 * Fails silently — tracking must never break the user experience.
 */
export async function sendAnalyticsEvent(
  payload: TrackEventPayload
): Promise<void> {
  try {
    await publicApi.post(
      '/public/analytics/events',
      {
        project: 'WATER',
        ...payload,
        sessionHash: getAnalyticsSessionId(),
      },
      { timeout: ANALYTICS_REQUEST_TIMEOUT_MS }
    );
  } catch {
    // Swallow errors: analytics ingestion is best-effort.
  }
}
