import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import Pagination from './Pagination';
import ProductFilter, {
  type CategoryTab,
  type MarketplaceCategory,
} from './ProductFilter';
import ProductGrid from './ProductGrid';

import { useCatalog } from '@/hooks/useCatalog';
import { useLanguage } from '../../contexts/LanguageContext';

export default function ProductCatalog() {
  const { t } = useLanguage();

  const [searchParams, setSearchParams] = useSearchParams();
  const [announcement, setAnnouncement] = useState('');

  const catalogRef = useRef<HTMLDivElement>(null);

  const { data: catalog, isLoading, isError } = useCatalog();
  const products = catalog?.products ?? [];
  const isFromSaatMenu = catalog?.isFromSaatMenu ?? true;

  const selectedCategory: MarketplaceCategory =
    searchParams.get('category') ?? 'all';

  const pageParam = Number(searchParams.get('page'));

  const currentPage =
    Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  /**
   * Category tabs come from wherever the products themselves came from:
   * - Backend reachable: real SaatMenu categories (fetchProductCategories),
   *   matched to products by categoryId.
   * - Backend unreachable: fixed mock category slugs, matched by
   *   categoryName (see mockProducts.ts / Catalog.isFromSaatMenu). These
   *   are translated locally since the mock data itself is English-only.
   */
  const mockCategoryLabels: Record<string, string> = {
    'water-vending': t.productFilters.waterVending,
    'home-filter': t.productFilters.homeFilter,
    'replacement-filter': t.productFilters.replacementFilter,
  };

  const categoryTabs: CategoryTab[] = (catalog?.categories ?? []).map(
    (category) => ({
      key: category.id,
      label: isFromSaatMenu
        ? category.name
        : (mockCategoryLabels[category.id] ?? category.name),
    })
  );

  /**
   * Legacy links (footer, bookmarks) still use the fixed mock category
   * slugs (e.g. ?category=water-vending) even against a real API-backed
   * catalog, where category.id is an opaque backend ID that never equals
   * those slugs. Accept a product whose normalized category name matches
   * one of these slugs (and its known plural/alias forms) so those links
   * keep working instead of silently showing zero products.
   */
  const legacyCategorySlugAliases: Record<string, string[]> = {
    'water-vending': ['water-vending', 'water-vending-machine'],
    'home-filter': ['home-filter', 'home-filters'],
    'replacement-filter': ['replacement-filter', 'replacement-filters'],
  };

  const normalizeCategorySlug = (name: string): string =>
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const matchesSelectedCategory = (product: (typeof products)[number]) => {
    if (isFromSaatMenu) {
      if (product.categoryId === selectedCategory) {
        return true;
      }

      const normalizedName = normalizeCategorySlug(product.categoryName);
      const acceptedSlugs = legacyCategorySlugAliases[selectedCategory];

      return acceptedSlugs
        ? acceptedSlugs.includes(normalizedName)
        : normalizedName === selectedCategory;
    }

    return product.categoryName === selectedCategory;
  };

  const visibleProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(matchesSelectedCategory);

  const productsPerPage = 6;

  const totalPages = Math.ceil(visibleProducts.length / productsPerPage);

  const validCurrentPage =
    totalPages > 0 ? Math.min(currentPage, totalPages) : 1;

  const startIndex = (validCurrentPage - 1) * productsPerPage;

  const paginatedProducts = visibleProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const selectedCategoryLabel =
    selectedCategory === 'all'
      ? t.productFilters.all
      : (categoryTabs.find((tab) => tab.key === selectedCategory)?.label ??
        // A legacy slug (e.g. from the footer links) won't match a real
        // API category.id tab — show its translated label instead of
        // silently falling back to "All" and masking the mismatch.
        mockCategoryLabels[selectedCategory] ??
        t.productFilters.all);

  useEffect(() => {
    if (window.location.hash !== '#products') {
      return;
    }

    requestAnimationFrame(() => {
      catalogRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, []);

  useEffect(() => {
    /**
     * If the current page becomes invalid after
     * filtering, move back to the last valid page.
     */
    if (!isLoading && totalPages > 0 && currentPage > totalPages) {
      const newSearchParams = new URLSearchParams(searchParams);

      newSearchParams.set('page', String(totalPages));

      setSearchParams(newSearchParams, {
        replace: true,
      });
    }
  }, [currentPage, isLoading, searchParams, setSearchParams, totalPages]);

  const handlePageChange = (page: number) => {
    const newSearchParams = new URLSearchParams(searchParams);

    newSearchParams.set('page', String(page));

    setSearchParams(newSearchParams);

    setAnnouncement(
      t.marketplace.pagination.pageLoaded
        .replace('{page}', String(page))
        .replace('{totalPages}', String(totalPages))
    );

    requestAnimationFrame(() => {
      catalogRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

      const heading = document.getElementById('product-catalog-heading');

      heading?.focus();
    });
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-screen-xl px-4 py-6 sm:px-6 md:py-8 lg:px-8 lg:py-10">
        <div
          id="products"
          ref={catalogRef}
          className="scroll-mt-24"
          aria-hidden="true"
        />

        <div className="border-b border-[#D9E8E5] pb-4 md:pb-5">
          <ProductFilter
            categories={categoryTabs}
            selectedCategory={selectedCategory}
          />
        </div>

        <div className="mt-5 md:mt-6">
          <h2
            id="product-catalog-heading"
            tabIndex={-1}
            className="text-2xl font-semibold text-[#183331] md:text-3xl"
          >
            {selectedCategoryLabel}
          </h2>

          <p className="mt-3 text-sm text-[#607572]">
            {isLoading
              ? 'Loading products...'
              : isError
                ? 'Unable to load products. Showing available products.'
                : `${t.productFilters.showing} ${visibleProducts.length} ${
                    visibleProducts.length === 1
                      ? t.productFilters.product
                      : t.productFilters.products
                  }`}
          </p>

          <p
            className="sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {announcement}
          </p>
        </div>

        <div className="mt-6 md:mt-8">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({
                length: 6,
              }).map((_, index) => (
                <div
                  key={index}
                  className="h-[420px] animate-pulse rounded-2xl bg-[#F4FBF9]"
                />
              ))}
            </div>
          ) : (
            <ProductGrid
              products={paginatedProducts}
              category={selectedCategory}
              page={validCurrentPage}
            />
          )}
        </div>

        {!isLoading && totalPages > 1 && (
          <Pagination
            currentPage={validCurrentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </section>
  );
}
