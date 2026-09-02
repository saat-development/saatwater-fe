import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import type { Product } from '../../data/mockProducts';
import type { MarketplaceCategory } from './ProductFilter';

interface ProductCardProps {
  product: Product;
  categoryLabel: string;
  category: MarketplaceCategory;
  page: number;
}

export default function ProductCard({
  product,
  categoryLabel,
  category,
  page,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        to={`/products/${product.id}`}
        state={{
          category,
          page,
        }}
        className="flex flex-1 flex-col"
        aria-label={`View ${product.name} details`}
      >
        <div className="relative flex h-72 w-full items-center justify-center overflow-hidden bg-slate-50 p-4 sm:h-80">
          {product.isNew && (
            <span className="absolute left-4 top-4 z-10 rounded-full bg-[#1769e8] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              New
            </span>
          )}

          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#003178]">
            {categoryLabel}
          </p>

          <h2 className="mt-3 text-xl font-semibold text-slate-900 transition-colors group-hover:text-[#1769e8]">
            {product.name}
          </h2>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
            {product.description}
          </p>
        </div>
      </Link>

      <div className="flex items-center justify-between gap-4 p-5 pt-0 md:p-6 md:pt-0">
        <span className="text-lg font-bold text-[#003178]">
          {product.price}
        </span>

        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-[#003178]/50 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Shop Now
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}
