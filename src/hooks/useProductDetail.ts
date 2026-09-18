import { useQuery } from '@tanstack/react-query';
import { getProductDetail } from '@/services/product.service';

export function useProductDetail(id: string | undefined) {
  return useQuery({
    queryKey: ['product-detail', id],
    queryFn: () => getProductDetail(id as string),
    enabled: Boolean(id),
    staleTime: 60_000,
  });
}
