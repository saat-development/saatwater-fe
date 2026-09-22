import { useQuery } from '@tanstack/react-query';

import { fetchPublicSiteSettings } from '@/api/publicSiteSettings';

export function useSiteSettings() {
  return useQuery({
    queryKey: ['public-site-settings'],
    queryFn: fetchPublicSiteSettings,
    staleTime: 60_000,
  });
}
