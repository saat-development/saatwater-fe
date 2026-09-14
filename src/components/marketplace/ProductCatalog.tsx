import { useEffect, useRef, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import Pagination from './Pagination';
import ProductFilter, { type MarketplaceCategory } from './ProductFilter';
import ProductGrid from './ProductGrid';

import { mockProducts } from '../../data/mockProducts';
import { useLanguage } from '../../contexts/LanguageContext';

export default function ProductCatalog() {
  const { t } = useLanguage();

  const [searchParams, setSearchParams] = useSearchParams();
  const [announcement, setAnnouncement] = useState('');

  const catalogRef = useRef<HTMLDivElement>(null);

  const categoryParam = searchParams.get('category');

  const selectedCategory: MarketplaceCategory =
    categoryParam === 'water-vending' ||
    categoryParam === 'home-filter' ||
    categoryParam === 'replacement-filter'
      ? categoryParam
      : 'all';

  const pageParam = Number(searchParams.get('page'));

  const currentPage =
    Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const visibleProducts =
    selectedCategory === 'all'
      ? mockProducts
      : mockProducts.filter((product) => product.category === selectedCategory);

  const productsPerPage = 6;

  const totalPages = Math.ceil(visibleProducts.length / productsPerPage);

  const validCurrentPage =
    totalPages > 0 ? Math.min(currentPage, totalPages) : 1;

  const startIndex = (validCurrentPage - 1) * productsPerPage;

  const paginatedProducts = visibleProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const categoryLabels: Record<MarketplaceCategory, string> = {
    all: t.productFilters.all,
    'water-vending': t.productFilters.waterVending,
    'home-filter': t.productFilters.homeFilter,
    'replacement-filter': t.productFilters.replacementFilter,
  };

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
          <ProductFilter selectedCategory={selectedCategory} />
        </div>

        <div className="mt-5 md:mt-6">
          <h2
            id="product-catalog-heading"
            tabIndex={-1}
            className="text-2xl font-semibold text-[#183331] md:text-3xl"
          >
            {categoryLabels[selectedCategory]}
          </h2>

          <p className="mt-3 text-sm text-[#607572]">
            {t.productFilters.showing} {visibleProducts.length}{' '}
            {visibleProducts.length === 1
              ? t.productFilters.product
              : t.productFilters.products}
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
          <ProductGrid
            products={paginatedProducts}
            category={selectedCategory}
            page={validCurrentPage}
          />
        </div>

        {totalPages > 1 && (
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
