import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-60 items-center justify-center overflow-hidden bg-slate-50 p-5">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {product.category}
        </span>
        <h2 className="mt-2 text-xl font-semibold text-slate-900">
          {product.name}
        </h2>
        <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">
          {product.description}
        </p>

        <div className="mt-5">
          <Link
            to={`/marketplace/${product.id}`}
            className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
