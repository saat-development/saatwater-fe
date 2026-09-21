import { useQuery } from '@tanstack/react-query';

import { fetchPublicMedia } from '@/api/publicMedia';
import { resolveMediaUrl } from '@/api/publicAxios';

export function useMediaUrl(
  mediaId: string | null | undefined
): string | undefined {
  const { data } = useQuery({
    queryKey: ['public-media', mediaId],
    queryFn: () => fetchPublicMedia(mediaId as string),
    enabled: Boolean(mediaId),
    staleTime: 60_000,
  });

  return resolveMediaUrl(data?.url);
}
