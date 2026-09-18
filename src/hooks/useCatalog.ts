import { useQuery } from '@tanstack/react-query';
import { getCatalog } from '@/services/product.service';

export function useCatalog() {
  return useQuery({
    queryKey: ['catalog'],
    queryFn: getCatalog,
    staleTime: 60_000,
  });
}
