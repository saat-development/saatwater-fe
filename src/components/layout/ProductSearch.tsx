import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { useCatalog } from '../../hooks/useCatalog';
import { formatPrice } from '../../utils/formatPrice';
import { getProductPricing } from '../../utils/getNumericPrice';
import { getProductContentKeyForProduct } from '../../utils/productContent';

interface ProductSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductSearch({ isOpen, onClose }: ProductSearchProps) {
  const { t } = useLanguage();
  const { data: catalog } = useCatalog();

  const [query, setQuery] = useState('');

  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const filteredProducts = useMemo(() => {
    const products = catalog?.products ?? [];
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) {
      return [];
    }

    const categoryAliases: Record<string, string> = {
      home: 'home-filter',
      'home filter': 'home-filter',
      'home filters': 'home-filter',
      vending: 'water-vending',
      'water vending': 'water-vending',
      'water vending machine': 'water-vending',
      replacement: 'replacement-filter',
      'replacement filter': 'replacement-filter',
      'replacement filters': 'replacement-filter',
    };

    // These aliases only resolve to the fixed mock category slugs, so they
    // only apply when the catalog is actually the mock fallback (real
    // SaatMenu category names won't match them) — otherwise fall through to
    // the general text search below.
    const categoryMatch =
      catalog?.isFromSaatMenu === false
        ? categoryAliases[searchTerm]
        : undefined;

    if (categoryMatch) {
      return products
        .filter((product) => product.categoryName === categoryMatch)
        .slice(0, 6);
    }

    return products
      .map((product) => {
        const contentKey = getProductContentKeyForProduct(product);
        const productName = contentKey
          ? t.products[contentKey].name
          : product.name;
        const name = productName.toLowerCase();
        const category = product.categoryName.toLowerCase();

        const secondaryText = [product.description, product.categoryName]
          .join(' ')
          .toLowerCase();

        let score = 0;

        if (name === searchTerm) {
          score += 200;
        }

        if (name.includes(searchTerm)) {
          score += 100;
        }

        if (category.includes(searchTerm)) {
          score += 80;
        }

        if (secondaryText.includes(searchTerm)) {
          score += 10;
        }

        return {
          product,
          score,
        };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((item) => item.product);
  }, [catalog, query, t]);

  const handleProductClick = () => {
    setQuery('');
    onClose();
  };

  const handleViewAllClick = () => {
    setQuery('');
    onClose();
  };

  const handlePopularSearch = (value: string) => {
    setQuery(value);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div
        className="
          fixed
          inset-0
          top-[72px]
          z-40
          bg-black/20
        "
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={searchRef}
        className="
          fixed
          left-3
          right-3
          top-[84px]
          z-50
          sm:left-auto
          sm:right-6
          sm:w-[420px]
          md:right-8
          md:w-[460px]
          lg:right-10
          lg:w-[500px]
          xl:right-16
          xl:w-[540px]
        "
      >
        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-[#D9E8E5]
            bg-white
            shadow-2xl
          "
        >
          <div
            className="
              flex
              items-center
              gap-3
              border-b
              border-[#D9E8E5]
              px-3
              sm:px-4
            "
          >
            <Search
              size={19}
              strokeWidth={2}
              className="shrink-0 text-[#247D72]"
            />

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.search.placeholder}
              aria-label={t.search.ariaLabel}
              className="
                min-w-0
                flex-1
                bg-transparent
                py-3.5
                text-sm
                text-[#183331]
                outline-none
                placeholder:text-[#607572]
                sm:py-4
              "
            />

            <button
              type="button"
              onClick={onClose}
              aria-label={t.search.close}
              className="
                inline-flex
                h-8
                w-8
                shrink-0
                items-center
                justify-center
                text-[#607572]
                transition-colors
                hover:text-[#33A897]
                focus:outline-none
              "
            >
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          {!query.trim() ? (
            <div
              className="
                px-4
                py-5
                sm:px-5
                sm:py-6
              "
            >
              <p
                className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wide
                  text-[#607572]
                "
              >
                {t.search.title}
              </p>

              <p
                className="
                  mt-2
                  text-sm
                  leading-6
                  text-[#607572]
                "
              >
                {t.search.description}
              </p>

              <div
                className="
                  mt-5
                  flex
                  flex-wrap
                  gap-2
                "
              >
                <button
                  type="button"
                  onClick={() => handlePopularSearch('water vending')}
                  className="
                    rounded-full
                    border
                    border-[#D9E8E5]
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    text-[#183331]
                    transition-colors
                    hover:border-[#33A897]
                    hover:bg-[#F4FBF9]
                    hover:text-[#247D72]
                  "
                >
                  {t.search.waterVending}
                </button>

                <button
                  type="button"
                  onClick={() => handlePopularSearch('home filter')}
                  className="
                    rounded-full
                    border
                    border-[#D9E8E5]
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    text-[#183331]
                    transition-colors
                    hover:border-[#33A897]
                    hover:bg-[#F4FBF9]
                    hover:text-[#247D72]
                  "
                >
                  {t.search.homeFilter}
                </button>

                <button
                  type="button"
                  onClick={() => handlePopularSearch('replacement filter')}
                  className="
                    rounded-full
                    border
                    border-[#D9E8E5]
                    px-3
                    py-1.5
                    text-xs
                    font-medium
                    text-[#183331]
                    transition-colors
                    hover:border-[#33A897]
                    hover:bg-[#F4FBF9]
                    hover:text-[#247D72]
                  "
                >
                  {t.search.replacementFilters}
                </button>
              </div>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div>
              <div
                className="
                  px-4
                  pb-2
                  pt-4
                  sm:px-5
                "
              >
                <p
                  className="
                    text-xs
                    font-semibold
                    uppercase
                    tracking-wide
                    text-[#607572]
                  "
                >
                  {t.search.products}
                </p>
              </div>

              <div
                className="
                  max-h-[360px]
                  overflow-y-auto
                  px-1.5
                  pb-2
                  sm:max-h-[390px]
                  sm:px-2
                "
              >
                {filteredProducts.map((product) => {
                  const contentKey = getProductContentKeyForProduct(product);
                  const productName = contentKey
                    ? t.products[contentKey].name
                    : product.name;
                  const {
                    currentPrice,
                    originalPrice,
                    discountLabel,
                    hasDiscount,
                  } = getProductPricing(product);

                  return (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      onClick={handleProductClick}
                      className="
                        group
                        flex
                        items-center
                        gap-2.5
                        rounded-xl
                        px-2.5
                        py-3
                        transition-colors
                        hover:bg-[#F4FBF9]
                        sm:gap-3
                        sm:px-3
                      "
                    >
                      <div
                        className="
                          flex
                          h-12
                          w-12
                          shrink-0
                          items-center
                          justify-center
                          overflow-hidden
                          rounded-lg
                          bg-[#F4FBF9]
                          sm:h-14
                          sm:w-14
                        "
                      >
                        <img
                          src={product.image}
                          alt={productName}
                          className="
                            h-full
                            w-full
                            object-contain
                            p-1.5
                          "
                        />
                      </div>

                      <div
                        className="
                          min-w-0
                          flex-1
                        "
                      >
                        <p
                          className="
                            truncate
                            text-sm
                            font-semibold
                            text-[#183331]
                          "
                        >
                          {productName}
                        </p>

                        <p
                          className="
                            mt-1
                            truncate
                            text-xs
                            capitalize
                            text-[#607572]
                          "
                        >
                          {product.categoryName.replace(/-/g, ' ')}
                        </p>

                        <div
                          className="
                            min-w-0
                            max-w-full
                            mt-1.5
                            flex
                            flex-wrap
                            items-center
                            gap-x-2
                            gap-y-1
                          "
                        >
                          <span
                            className="
                              shrink-0
                              whitespace-nowrap
                              text-sm
                              font-bold
                              text-[#247D72]
                            "
                          >
                            {formatPrice(currentPrice, product.currency)}
                          </span>

                          {hasDiscount && originalPrice !== undefined && (
                            <>
                              <span
                                className="
                                  shrink-0
                                  whitespace-nowrap
                                  text-xs
                                  text-[#8A9A97]
                                  line-through
                                "
                              >
                                {formatPrice(originalPrice, product.currency)}
                              </span>

                              {discountLabel && (
                                <span
                                  className="
                                    inline-flex
                                    max-w-full
                                    shrink-0
                                    items-center
                                    whitespace-nowrap
                                    rounded-md
                                    bg-[#FFF1F1]
                                    px-2
                                    py-0.5
                                    text-[10px]
                                    font-semibold
                                    leading-4
                                    text-[#D92D20]
                                  "
                                >
                                  {discountLabel}
                                </span>
                              )}
                            </>
                          )}
                        </div>
                      </div>

                      <ArrowRight
                        size={17}
                        strokeWidth={2}
                        className="
                          shrink-0
                          text-[#B5C9C5]
                          transition-colors
                          group-hover:text-[#33A897]
                        "
                      />
                    </Link>
                  );
                })}
              </div>

              <div
                className="
                  border-t
                  border-[#D9E8E5]
                  p-3
                "
              >
                <Link
                  to="/products"
                  onClick={handleViewAllClick}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-lg
                    px-3
                    py-2.5
                    text-sm
                    font-semibold
                    text-[#247D72]
                    transition-colors
                    hover:bg-[#DDF3EF]
                  "
                >
                  {t.search.viewAll}

                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </div>
            </div>
          ) : (
            <div
              className="
                px-5
                py-9
                text-center
              "
            >
              <div
                className="
                  mx-auto
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  bg-[#F4FBF9]
                "
              >
                <Search
                  size={22}
                  strokeWidth={1.8}
                  className="text-[#607572]"
                />
              </div>

              <p
                className="
                  mt-4
                  text-sm
                  font-semibold
                  text-[#183331]
                "
              >
                {t.search.noResults}
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  leading-5
                  text-[#607572]
                "
              >
                {t.search.noResultsDescription}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
