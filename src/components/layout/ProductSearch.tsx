import { useEffect, useMemo, useRef, useState } from 'react';

import { Link } from 'react-router-dom';

import { ArrowRight, Search, X } from 'lucide-react';

import { mockProducts } from '../../data/mockProducts';
import { useLanguage } from '../../contexts/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';
import { getNumericPrice } from '../../utils/getNumericPrice';

interface ProductSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductSearch({ isOpen, onClose }: ProductSearchProps) {
  const { t } = useLanguage();

  const [query, setQuery] = useState('');

  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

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
    if (!isOpen) return;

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

    const categoryMatch = categoryAliases[searchTerm];

    if (categoryMatch) {
      return mockProducts
        .filter((product) => product.category === categoryMatch)
        .slice(0, 6);
    }

    return mockProducts
      .map((product) => {
        const content = t.products[product.translationKey];
        const name = content.name.toLowerCase();

        const category = product.category.toLowerCase();

        const secondaryText = [
          content.description,
          ...content.features,
          ...content.filters.flatMap((filter) => [
            filter.name,
            filter.type,
            filter.purpose,
          ]),
        ]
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
  }, [query, t]);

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
          md:hidden
        "
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={searchRef}
        className="
          fixed
          left-4
          right-4
          top-[84px]
          z-50
          sm:left-auto
          sm:right-6
          sm:w-[420px]
          lg:hidden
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
              px-4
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
                py-4
                text-sm
                text-[#183331]
                outline-none
                placeholder:text-[#607572]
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
            <div className="px-5 py-6">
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

              <div className="mt-5 flex flex-wrap gap-2">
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
              <div className="px-5 pb-2 pt-4">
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
                  max-h-[390px]
                  overflow-y-auto
                  px-2
                  pb-2
                "
              >
                {filteredProducts.map((product) => {
                  const content = t.products[product.translationKey];

                  const currentPrice = getNumericPrice(product.price);

                  const originalPrice = product.originalPrice
                    ? getNumericPrice(product.originalPrice)
                    : currentPrice;

                  const hasDiscount =
                    Boolean(product.originalPrice) &&
                    originalPrice > currentPrice;

                  const discountAmount = hasDiscount
                    ? originalPrice - currentPrice
                    : 0;

                  return (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      onClick={handleProductClick}
                      className="
                        group
                        flex
                        items-center
                        gap-3
                        rounded-xl
                        px-3
                        py-3
                        transition-colors
                        hover:bg-[#F4FBF9]
                      "
                    >
                      <div
                        className="
                          flex
                          h-14
                          w-14
                          shrink-0
                          items-center
                          justify-center
                          overflow-hidden
                          rounded-lg
                          bg-[#F4FBF9]
                        "
                      >
                        <img
                          src={product.image}
                          alt={content.name}
                          className="
                            h-full
                            w-full
                            object-contain
                            p-1.5
                          "
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p
                          className="
                            truncate
                            text-sm
                            font-semibold
                            text-[#183331]
                          "
                        >
                          {content.name}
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
                          {product.category.replace(/-/g, ' ')}
                        </p>

                        <div
                          className="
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
                              text-sm
                              font-bold
                              text-[#247D72]
                            "
                          >
                            {formatPrice(currentPrice)}
                          </span>

                          {hasDiscount && (
                            <>
                              <span
                                className="
                                  text-xs
                                  font-medium
                                  text-[#8A9A97]
                                  line-through
                                "
                              >
                                {formatPrice(originalPrice)}
                              </span>

                              <span
                                className="
                                  rounded-md
                                  bg-red-50
                                  px-1.5
                                  py-0.5
                                  text-[9px]
                                  font-bold
                                  uppercase
                                  tracking-wide
                                  text-red-600
                                "
                              >
                                {formatPrice(discountAmount)} {t.buyProduct.off}
                              </span>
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
