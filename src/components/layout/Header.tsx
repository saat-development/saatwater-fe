import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Globe, Menu, Search } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { useCatalog } from '../../hooks/useCatalog';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { useAnalytics } from '../../hooks/useAnalytics';
import { resolveMediaUrl } from '../../api/publicAxios';
import { formatPrice } from '../../utils/formatPrice';
import { getProductPricing } from '../../utils/getNumericPrice';
import { getProductContentKeyForProduct } from '../../utils/productContent';

import logo from '../../assets/images/saatLogo.png';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import ProductSearch from './ProductSearch';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const { data: catalog } = useCatalog();
  const { data: siteSettings } = useSiteSettings();
  const { trackEvent } = useAnalytics();

  const logoUrl = resolveMediaUrl(siteSettings?.logoMedia?.url) ?? logo;
  const brandName = siteSettings?.brandName || 'SAAT Water';

  const [openLanguage, setOpenLanguage] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLanguageChange = (lang: 'EN' | 'KM') => {
    setLanguage(lang);
    setOpenLanguage(false);
    trackEvent('LANGUAGE_SWITCH', { language: lang }, lang);
  };

  const handleMenuOpen = () => {
    setIsSidebarOpen(true);
    setIsSearchOpen(false);
    setOpenLanguage(false);
  };

  const handleMenuClose = () => {
    setIsSidebarOpen(false);
  };

  const handleSearchOpen = () => {
    setIsSearchOpen(true);
    setIsSidebarOpen(false);
    setOpenLanguage(false);
  };

  const handleSearchClose = () => {
    setIsSearchOpen(false);
  };

  const handleDesktopSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearchQuery(event.target.value);
  };

  const handleClearDesktopSearch = () => {
    setSearchQuery('');
  };

  const handleDesktopProductClick = () => {
    setSearchQuery('');
  };

  const resetSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const desktopSearchResults = useMemo(() => {
    const products = catalog?.products ?? [];
    const searchTerm = searchQuery.trim().toLowerCase();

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
        .slice(0, 5);
    }

    return products
      .map((product) => {
        const contentKey = getProductContentKeyForProduct(product);
        const productName = contentKey
          ? t.products[contentKey].name
          : product.name;
        const name = productName.toLowerCase();

        const category = product.categoryName.toLowerCase().replace(/-/g, ' ');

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
      .slice(0, 5)
      .map((item) => item.product);
  }, [searchQuery, catalog, t]);

  return (
    <>
      <header
        className="
          sticky
          top-0
          z-40
          w-full
          border-b
          border-[#D9E8E5]
          bg-white/95
          backdrop-blur
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[64px]
            w-full
            max-w-7xl
            items-center
            px-5
            sm:px-6
            md:px-8
            lg:px-10
          "
        >
          <button
            type="button"
            onClick={handleMenuOpen}
            aria-label={t.accessibility.openMenu}
            aria-expanded={isSidebarOpen}
            className="
              mr-2
              inline-flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              text-[#183331]
              transition-colors
              duration-200
              hover:text-[#33A897]
              focus:outline-none
              md:hidden
            "
          >
            <Menu size={22} strokeWidth={2} />
          </button>

          <Link
            to="/home"
            onClick={() => {
              setIsSidebarOpen(false);
              resetSearch();
            }}
            className="
              flex
              min-w-0
              shrink
              items-center
              md:hidden
            "
          >
            <img
              src={logoUrl}
              alt={brandName}
              className="
                h-auto
                w-20
                shrink-0
                object-contain
              "
            />
          </Link>

          <Link
            to="/home"
            onClick={resetSearch}
            className="
              hidden
              shrink-0
              items-center
              md:flex
            "
          >
            <img
              src={logoUrl}
              alt={brandName}
              className="
                h-auto
                w-24
                shrink-0
                object-contain
                lg:w-28
              "
            />
          </Link>

          <div
            className="
              ml-3
              hidden
              min-w-0
              flex-1
              md:block
              lg:ml-7
            "
          >
            <Navbar onItemClick={resetSearch} />
          </div>

          <div
            className="
              ml-auto
              flex
              shrink-0
              items-center
              gap-1
              sm:gap-2
              lg:gap-3
            "
          >
            <div
              className="
                relative
                hidden
                md:block
              "
            >
              <div
                className="
                  group
                  flex
                  h-10
                  w-[130px]
                  items-center
                  rounded-full
                  border
                  border-[#D9E8E5]
                  bg-white
                  transition-all
                  duration-200
                  focus-within:border-[#33A897]
                  focus-within:ring-2
                  focus-within:ring-[#33A897]/15
                  min-[900px]:w-[160px]
                  lg:w-[190px]
                  xl:w-[210px]
                  2xl:w-[230px]
                "
              >
                <Search
                  size={17}
                  strokeWidth={2}
                  className="
                    ml-2.5
                    shrink-0
                    text-[#607572]
                    transition-colors
                    duration-200
                    group-focus-within:text-[#33A897]
                    lg:ml-3
                    lg:size-[18px]
                  "
                />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={handleDesktopSearchChange}
                  placeholder={t.search.placeholder}
                  aria-label={t.search.ariaLabel}
                  className="
                    h-full
                    min-w-0
                    flex-1
                    bg-transparent
                    px-1.5
                    text-xs
                    text-[#183331]
                    placeholder:text-[#607572]
                    focus:outline-none
                    lg:px-2.5
                    lg:text-sm
                    [&::-webkit-search-cancel-button]:appearance-none
                    [&::-webkit-search-decoration]:appearance-none
                  "
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={handleClearDesktopSearch}
                    aria-label={t.accessibility.clearSearch}
                    className="
                      mr-1
                      inline-flex
                      h-7
                      w-7
                      shrink-0
                      items-center
                      justify-center
                      rounded-md
                      text-lg
                      leading-none
                      text-[#607572]
                      transition-colors
                      hover:bg-[#F4FBF9]
                      hover:text-[#247D72]
                      focus:outline-none
                    "
                  >
                    ×
                  </button>
                )}
              </div>

              {searchQuery.trim() && (
                <div
                  className="
                    absolute
                    right-0
                    top-12
                    z-50
                    w-[320px]
                    overflow-hidden
                    rounded-2xl
                    border
                    border-[#D9E8E5]
                    bg-white
                    shadow-xl
                    lg:w-[380px]
                    xl:w-[420px]
                  "
                >
                  {desktopSearchResults.length > 0 ? (
                    <>
                      <div
                        className="
                          border-b
                          border-[#D9E8E5]
                          px-4
                          py-3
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
                          max-h-[380px]
                          overflow-y-auto
                          p-2
                        "
                      >
                        {desktopSearchResults.map((product) => {
                          const {
                            currentPrice,
                            originalPrice,
                            discountLabel,
                            hasDiscount,
                          } = getProductPricing(product);
                          const contentKey =
                            getProductContentKeyForProduct(product);
                          const productName = contentKey
                            ? t.products[contentKey].name
                            : product.name;

                          return (
                            <Link
                              key={product.id}
                              to={`/products/${product.id}`}
                              onClick={handleDesktopProductClick}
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
                                  h-12
                                  w-12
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
                                  alt={productName}
                                  className="
                                    h-full
                                    w-full
                                    object-contain
                                    p-1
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

                                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                                  <span
                                    className="
                                      shrink-0
                                      whitespace-nowrap
                                      text-sm
                                      font-bold
                                      text-[#247D72]
                                    "
                                  >
                                    {formatPrice(
                                      currentPrice,
                                      product.currency
                                    )}
                                  </span>

                                  {hasDiscount &&
                                    originalPrice !== undefined && (
                                      <span
                                        className="
                                        shrink-0
                                        whitespace-nowrap
                                        text-xs
                                        text-[#8A9A97]
                                        line-through
                                      "
                                      >
                                        {formatPrice(
                                          originalPrice,
                                          product.currency
                                        )}
                                      </span>
                                    )}

                                  {hasDiscount && discountLabel && (
                                    <span
                                      className="
                                        inline-flex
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
                                </div>
                              </div>

                              <span
                                className="
                                  shrink-0
                                  text-lg
                                  text-[#B5C9C5]
                                  transition-colors
                                  group-hover:text-[#33A897]
                                "
                              >
                                →
                              </span>
                            </Link>
                          );
                        })}
                      </div>

                      <div
                        className="
                          border-t
                          border-[#D9E8E5]
                          p-2
                        "
                      >
                        <Link
                          to="/products"
                          onClick={handleDesktopProductClick}
                          className="
                            flex
                            items-center
                            justify-center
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
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div
                      className="
                        px-5
                        py-8
                        text-center
                      "
                    >
                      <Search
                        size={22}
                        strokeWidth={1.8}
                        className="
                          mx-auto
                          text-[#607572]
                        "
                      />

                      <p
                        className="
                          mt-3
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
                          text-[#607572]
                        "
                      >
                        {t.search.noResultsDescription}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSearchOpen}
              aria-label={t.accessibility.searchProducts}
              aria-expanded={isSearchOpen}
              className={`
                inline-flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                transition-colors
                duration-200
                focus:outline-none
                md:hidden
                ${
                  isSearchOpen
                    ? 'text-[#33A897]'
                    : 'text-[#183331] hover:text-[#33A897]'
                }
              `}
            >
              <Search size={20} strokeWidth={2} />
            </button>

            <div
              className="
                relative
                hidden
                md:block
              "
            >
              <button
                type="button"
                onClick={() => {
                  setOpenLanguage((prev) => !prev);
                  setIsSearchOpen(false);
                  setIsSidebarOpen(false);
                }}
                aria-expanded={openLanguage}
                aria-haspopup="listbox"
                aria-label={t.accessibility.selectLanguage}
                className={`
                  flex
                  h-10
                  items-center
                  justify-between
                  gap-2
                  rounded-full
                  border
                  px-3
                  text-sm
                  font-medium
                  transition-all
                  duration-200
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#33A897]/20
                  ${
                    openLanguage
                      ? 'border-[#33A897] bg-[#DDF3EF] text-[#247D72]'
                      : 'border-[#D9E8E5] bg-white text-[#183331] hover:border-[#33A897] hover:text-[#247D72]'
                  }
                `}
              >
                <span className="flex items-center gap-2">
                  <Globe size={16} strokeWidth={2} />

                  <span>{language === 'KM' ? 'ខ្មែរ' : 'EN'}</span>
                </span>

                <ChevronDown
                  size={16}
                  strokeWidth={2}
                  className={`
                    transition-transform
                    duration-200
                    ${openLanguage ? 'rotate-180' : ''}
                  `}
                />
              </button>

              {openLanguage && (
                <div
                  className="
                    absolute
                    right-0
                    mt-2
                    w-32
                    overflow-hidden
                    rounded-2xl
                    border
                    border-[#D9E8E5]
                    bg-white
                    shadow-xl
                  "
                  role="listbox"
                  aria-label={t.accessibility.selectLanguage}
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={language === 'EN'}
                    onClick={() => handleLanguageChange('EN')}
                    className={`
                      flex
                      w-full
                      items-center
                      justify-between
                      px-4
                      py-2.5
                      text-left
                      text-sm
                      transition-colors
                      ${
                        language === 'EN'
                          ? 'bg-[#DDF3EF] font-semibold text-[#247D72]'
                          : 'bg-white text-[#183331] hover:bg-[#F4FBF9]'
                      }
                    `}
                  >
                    <span>{t.common.english}</span>

                    {language === 'EN' && (
                      <span
                        className="
                          font-semibold
                          text-[#33A897]
                        "
                      >
                        ✓
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    role="option"
                    aria-selected={language === 'KM'}
                    onClick={() => handleLanguageChange('KM')}
                    className={`
                      flex
                      w-full
                      items-center
                      justify-between
                      px-4
                      py-2.5
                      text-left
                      text-sm
                      transition-colors
                      ${
                        language === 'KM'
                          ? 'bg-[#DDF3EF] font-semibold text-[#247D72]'
                          : 'bg-white text-[#183331] hover:bg-[#F4FBF9]'
                      }
                    `}
                  >
                    <span>{t.common.khmer}</span>

                    {language === 'KM' && (
                      <span
                        className="
                          font-semibold
                          text-[#33A897]
                        "
                      >
                        ✓
                      </span>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <ProductSearch isOpen={isSearchOpen} onClose={handleSearchClose} />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => {
          handleMenuClose();
          resetSearch();
        }}
      />
    </>
  );
}
