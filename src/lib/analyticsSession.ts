const STORAGE_KEY = 'saatwater-analytics-session';

/**
 * A per-visitor, per-browser opaque id — not derived from any personal
 * data — persisted in localStorage so repeat visits within the same
 * browser count as the same visitor for the admin's Visitors/Language
 * Usage metrics (both aggregate on `sessionHash`).
 */
export function getAnalyticsSessionId(): string | undefined {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) return existing;

    const id = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEY, id);
    return id;
  } catch {
    // Web Storage unavailable (blocked persistence, sandboxed origin, etc.) —
    // tracking still works, just without a stable Visitors count.
    return undefined;
  }
}
