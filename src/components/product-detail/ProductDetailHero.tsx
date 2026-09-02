import { useState } from 'react';

import { ArrowLeft, ArrowRight } from 'lucide-react';

import { useLocation, useNavigate } from 'react-router-dom';

import type { Product } from '../../data/mockProducts';

interface ProductDetailHeroProps {
  product: Product;
}

type MarketplaceCategory = 'all' | Product['category'];

interface ProductDetailLocationState {
  category?: MarketplaceCategory;
  page?: number;
}

const categoryLabels: Record<Product['category'], string> = {
  'water-vending': 'Water Vending',
  'home-filter': 'Home Filter',
  'replacement-filter': 'Replacement Filter',
};

export default function ProductDetailHero({ product }: ProductDetailHeroProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const productImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const [selectedImage, setSelectedImage] = useState(0);

  const locationState = location.state as ProductDetailLocationState | null;

  const previousCategory = locationState?.category ?? 'all';
  const previousPage = locationState?.page ?? 1;

  const handleBack = () => {
    const params = new URLSearchParams();

    if (previousCategory !== 'all') {
      params.set('category', previousCategory);
    }

    if (previousPage > 1) {
      params.set('page', String(previousPage));
    }

    const search = params.toString();

    navigate(`/marketplace${search ? `?${search}` : ''}#products`);
  };

  return (
    <section className="overflow-hidden bg-gradient-to-b from-[#f4f9ff] to-white">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#003178] transition hover:text-[#1769e8]"
        >
          <ArrowLeft size={16} />
          Back to Products
        </button>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-3xl bg-slate-50 p-6 sm:h-96 sm:p-8 md:h-[420px] lg:h-[480px] lg:p-10">
              {product.isNew && (
                <span className="absolute left-5 top-5 z-10 rounded-full bg-[#1769e8] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  New
                </span>
              )}

              <img
                src={productImages[selectedImage]}
                alt={`${product.name} - Image ${selectedImage + 1}`}
                className="h-full w-full object-contain transition duration-500 hover:scale-105"
              />
            </div>

            {productImages.length > 1 && (
              <div className="mt-4">
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {productImages.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      aria-label={`View product image ${index + 1}`}
                      className={`flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-2 transition sm:h-24 sm:w-24 ${
                        selectedImage === index
                          ? 'border-2 border-[#1769e8] ring-2 ring-blue-100'
                          : 'border border-slate-200 hover:border-[#1769e8]'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} thumbnail ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>

                <p className="mt-2 text-center text-xs text-slate-400">
                  {selectedImage + 1} / {productImages.length}
                </p>
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#003178]">
              {categoryLabels[product.category]}
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0f2f6d] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base lg:text-lg">
              {product.description}
            </p>

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-bold text-[#0f2f6d] sm:text-4xl">
                  {product.price}
                </span>

                {product.originalPrice && (
                  <>
                    <span className="text-lg text-slate-400 line-through">
                      {product.originalPrice}
                    </span>

                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                      Special Offer
                    </span>
                  </>
                )}
              </div>

              {product.originalPrice && (
                <p className="mt-2 text-sm text-slate-500">
                  Special promotional price
                </p>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {product.shopUrl ? (
                <a
                  href={product.shopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f2f6d] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#123f82] sm:w-auto"
                >
                  Shop on SaatMenu
                  <ArrowRight size={18} />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-300 px-6 py-3.5 text-sm font-semibold text-white sm:w-auto"
                >
                  Shop on SaatMenu
                  <ArrowRight size={18} />
                </button>
              )}
            </div>

            {!product.shopUrl && (
              <p className="mt-2 text-xs text-slate-500">
                Online shopping will be available soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
