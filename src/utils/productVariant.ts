import type { ProductVariant } from '@/types/product';

/**
 * Default variant: the active one marked isDefault, else any other active
 * variant, else the isDefault one even if inactive, else the first.
 *
 * Active variants are preferred over an inactive isDefault so that
 * direct-buy entry points without a variant picker (product cards,
 * featured products) still land on an orderable variant when the
 * default one has been deactivated.
 */
export function pickDefaultVariant(
  variants: ProductVariant[] | undefined
): ProductVariant | undefined {
  if (!variants || variants.length === 0) {
    return undefined;
  }

  return (
    variants.find((variant) => variant.isDefault && variant.isActive) ??
    variants.find((variant) => variant.isActive) ??
    variants.find((variant) => variant.isDefault) ??
    variants[0]
  );
}
