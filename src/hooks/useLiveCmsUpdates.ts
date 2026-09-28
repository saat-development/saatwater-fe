import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getRealtimeSocket } from '@/lib/cmsRealtime';

interface CmsUpdatedPayload {
  project: 'WASH' | 'WATER';
  sectionId?: string;
  action: string;
}

/**
 * Subscribes to the backend's `cms:WATER` realtime room for the lifetime of
 * the app, and refetches the public CMS content whenever the admin
 * publishes/edits/reorders a section — so pages built from `usePublicContent`
 * (Home, About, Contact, Footer, ...) update live without the visitor needing
 * to refresh the page.
 *
 * Known limitation: public site settings (`useSiteSettings`, query key
 * ['public-site-settings'] — logo, brand name, favicon, address, phone,
 * email, social links) are NOT covered by this. The backend's
 * SiteSettingsService never emits a realtime event when settings are saved
 * (only cms-sections/cms-translations do), so there is nothing for this
 * listener to react to. Those fields only refresh on next page load /
 * `staleTime` expiry until the backend also emits on a settings update.
 */
export function useLiveCmsUpdates(): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = getRealtimeSocket();

    const subscribe = () => socket.emit('cms:subscribe', { project: 'WATER' });

    const handleUpdated = (payload: CmsUpdatedPayload) => {
      if (payload.project !== 'WATER') return;
      void queryClient.invalidateQueries({ queryKey: ['public-content'] });
    };

    socket.on('connect', subscribe);
    socket.on('cms:updated', handleUpdated);

    if (socket.connected) {
      subscribe();
    } else {
      socket.connect();
    }

    return () => {
      socket.off('connect', subscribe);
      socket.off('cms:updated', handleUpdated);
    };
  }, [queryClient]);
}
