import { useQuery } from '@tanstack/react-query';

import { fetchPublicContent } from '@/api/publicContent';

export function usePublicContent() {
  return useQuery({
    queryKey: ['public-content'],
    queryFn: fetchPublicContent,
    staleTime: 60_000,
  });
}
