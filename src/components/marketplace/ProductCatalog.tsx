import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import Pagination from './Pagination';
import ProductFilter, { type MarketplaceCategory } from './ProductFilter';
import ProductGrid from './ProductGrid';

import { mockProducts } from '../../data/mockProducts';

const categoryLabels: Record<MarketplaceCategory, string> = {
  all: 'All Products',
  'water-vending': 'Water Vending',
  'home-filter': 'Home Filter',
  'replacement-filter': 'Replacement Filter',
};

export default function ProductCatalog() {
  const [searchParams] = useSearchParams();

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [announcement, setAnnouncement] = useState('');

  const catalogRef = useRef<HTMLDivElement>(null);

  const categoryParam = searchParams.get('category');

  const selectedCategory: MarketplaceCategory =
    categoryParam === 'water-vending' ||
    categoryParam === 'home-filter' ||
    categoryParam === 'replacement-filter'
      ? categoryParam
      : 'all';

  const visibleProducts =
    selectedCategory === 'all'
      ? mockProducts
      : mockProducts.filter((product) => product.category === selectedCategory);

  const productsPerPage = 6;

  const totalPages = Math.ceil(visibleProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const paginatedProducts = visibleProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setAnnouncement(`Page ${page} of ${totalPages} loaded.`);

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
        <div className="border-b border-slate-200 pb-4 md:pb-5">
          <ProductFilter selectedCategory={selectedCategory} />
        </div>

        <div ref={catalogRef} className="mt-5 scroll-mt-6 md:mt-6">
          <h2
            id="product-catalog-heading"
            tabIndex={-1}
            className="text-2xl font-semibold text-[#0f2f6d] md:text-3xl"
          >
            {categoryLabels[selectedCategory]}
          </h2>

          <p className="mt-3 text-sm text-slate-500">
            Showing {visibleProducts.length}{' '}
            {visibleProducts.length === 1 ? 'product' : 'products'}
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
          <ProductGrid products={paginatedProducts} />
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </section>
  );
}
