import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, Search, ShoppingCart } from 'lucide-react';

import { mockProducts } from '../../data/mockProducts';
import logo from '../../assets/images/Logo.png';
import { useLanguage } from '../../contexts/LanguageContext';

import Navbar from './Navbar';
import Sidebar from './Sidebar';
import ProductSearch from './ProductSearch';

export default function Header() {
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const [openLanguage, setOpenLanguage] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isCartActive = location.pathname.startsWith('/cart');

  const handleLanguageChange = (lang: 'EN' | 'KM') => {
    setLanguage(lang);
    setOpenLanguage(false);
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

    const categoryMatch = categoryAliases[searchTerm];

    if (categoryMatch) {
      return mockProducts
        .filter((product) => product.category === categoryMatch)
        .slice(0, 5);
    }

    return mockProducts
      .map((product) => {
        const content = t.products[product.translationKey];

        const name = content.name.toLowerCase();

        const category = product.category.toLowerCase().replace(/-/g, ' ');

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
      .slice(0, 5)
      .map((item) => item.product);
  }, [searchQuery, t]);

  return (
    <>
      <header
        className="
          sticky
          top-0
          z-40
          w-full
          border-b
          border-slate-200/80
          bg-white/90
          backdrop-blur
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[72px]
            max-w-screen-2xl
            items-center
            px-3
            sm:px-5
            md:px-6
            lg:px-8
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
              text-slate-700
              transition-colors
              duration-200
              hover:text-[#003178]
              focus:outline-none
              md:hidden
            "
          >
            <Menu size={22} strokeWidth={2} />
          </button>

          <Link
            to="/"
            onClick={() => {
              setIsSidebarOpen(false);
              resetSearch();
            }}
            className="
              flex
              min-w-0
              shrink
              items-center
              gap-2
              sm:gap-2.5
              md:hidden
            "
          >
            <img
              src={logo}
              alt="SAAT Water Logo"
              className="
                h-9
                w-9
                shrink-0
                object-contain
                sm:h-10
                sm:w-10
              "
            />

            <span
              className="
                truncate
                text-2xl
                font-bold
                tracking-tight
                text-[#003178]
                sm:text-2xl
              "
            >
              SAAT Water
            </span>
          </Link>

          <Link
            to="/"
            onClick={resetSearch}
            className="
              hidden
              shrink-0
              items-center
              gap-2
              md:flex
              lg:gap-3
            "
          >
            <img
              src={logo}
              alt="SAAT Water Logo"
              className="
                h-10
                w-10
                object-contain
                lg:h-11
                lg:w-11
              "
            />

            <span
              className="
                text-2xl
                font-bold
                tracking-tight
                text-[#003178]
              "
            >
              SAAT Water
            </span>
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
                  border-slate-200
                  bg-white
                  transition-all
                  duration-200
                  focus-within:border-[#003178]/40
                  focus-within:ring-2
                  focus-within:ring-[#003178]/10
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
                    text-slate-400
                    transition-colors
                    duration-200
                    group-focus-within:text-[#003178]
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
                    text-slate-700
                    placeholder:text-slate-400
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
                      text-slate-400
                      transition-colors
                      hover:bg-slate-100
                      hover:text-slate-700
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
                    w-[300px]
                    overflow-hidden
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    shadow-xl
                    lg:w-[360px]
                    xl:w-[400px]
                  "
                >
                  {desktopSearchResults.length > 0 ? (
                    <>
                      <div
                        className="
                          border-b
                          border-slate-100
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
                            text-slate-400
                          "
                        >
                          {t.search.products}
                        </p>
                      </div>

                      <div
                        className="
                          max-h-[360px]
                          overflow-y-auto
                          p-2
                        "
                      >
                        {desktopSearchResults.map((product) => {
                          const content = t.products[product.translationKey];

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
                                hover:bg-slate-50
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
                                  bg-[#F7F9FC]
                                "
                              >
                                <img
                                  src={product.image}
                                  alt={content.name}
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
                                    text-slate-800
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
                                    text-slate-500
                                  "
                                >
                                  {product.category.replace(/-/g, ' ')}
                                </p>

                                <p
                                  className="
                                    mt-1
                                    text-xs
                                    font-semibold
                                    text-[#003178]
                                  "
                                >
                                  {product.price}
                                </p>
                              </div>

                              <span
                                className="
                                  shrink-0
                                  text-lg
                                  text-slate-300
                                  transition-colors
                                  group-hover:text-[#003178]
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
                          border-slate-100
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
                            text-[#003178]
                            transition-colors
                            hover:bg-[#EFF0FF]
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
                          text-slate-400
                        "
                      />

                      <p
                        className="
                          mt-3
                          text-sm
                          font-semibold
                          text-slate-700
                        "
                      >
                        {t.search.noResults}
                      </p>

                      <p
                        className="
                          mt-1
                          text-xs
                          text-slate-500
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
                    ? 'text-[#003178]'
                    : 'text-slate-700 hover:text-[#003178]'
                }
              `}
            >
              <Search size={20} strokeWidth={2} />
            </button>

            <Link
              to="/cart"
              onClick={resetSearch}
              aria-label={t.accessibility.openCart}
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
                ${
                  isCartActive
                    ? 'text-[#003178]'
                    : 'text-slate-700 hover:text-[#003178]'
                }
              `}
            >
              <ShoppingCart size={20} strokeWidth={2} />
            </Link>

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
                  focus:ring-[#003178]/20
                  ${
                    openLanguage
                      ? 'border-[#003178] bg-[#EFF0FF] text-[#003178]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#003178] hover:text-[#003178]'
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
                    border-slate-200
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
                      ${
                        language === 'EN'
                          ? 'bg-[#EFF0FF] font-semibold text-[#003178]'
                          : 'bg-white text-slate-700'
                      }
                    `}
                  >
                    <span>{t.common.english}</span>

                    {language === 'EN' && (
                      <span
                        className="
                          font-semibold
                          text-[#003178]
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
                      ${
                        language === 'KM'
                          ? 'bg-[#EFF0FF] font-semibold text-[#003178]'
                          : 'bg-white text-slate-700'
                      }
                    `}
                  >
                    <span>{t.common.khmer}</span>

                    {language === 'KM' && (
                      <span
                        className="
                          font-semibold
                          text-[#003178]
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
