import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Globe, X } from 'lucide-react';

import Navbar from './Navbar';
import logo from '../../assets/images/saatLogo.png';

import { useLanguage } from '../../contexts/LanguageContext';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { useAnalytics } from '../../hooks/useAnalytics';
import { resolveMediaUrl } from '../../api/publicAxios';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { language, setLanguage, t } = useLanguage();
  const { data: siteSettings } = useSiteSettings();
  const { trackEvent } = useAnalytics();

  const logoUrl = resolveMediaUrl(siteSettings?.logoMedia?.url) ?? logo;
  const brandName = siteSettings?.brandName || 'SAAT Water';

  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  const handleClose = () => {
    setIsLanguageOpen(false);
    onClose();
  };

  const handleLanguageChange = (lang: 'EN' | 'KM') => {
    setLanguage(lang);
    setIsLanguageOpen(false);
    trackEvent('LANGUAGE_SWITCH', { language: lang }, lang);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div
        className="
          fixed inset-0 z-[55]
          bg-black/50
          backdrop-blur-sm
          md:hidden
        "
        onClick={handleClose}
        aria-hidden="true"
      />

      <aside
        className="
          fixed left-0 top-0 z-[60]
          flex h-dvh flex-col
          bg-white shadow-2xl
          w-[80vw] max-w-[300px]
          md:hidden
        "
        aria-label="Mobile navigation"
      >
        <div
          className="
            flex shrink-0 items-center justify-between
            border-b border-slate-200
            px-4 py-3
            sm:px-5 sm:py-4
          "
        >
          <Link
            to="/home"
            onClick={handleClose}
            className="
              flex min-w-0 shrink
              items-center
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
                sm:w-28
              "
            />
          </Link>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close navigation menu"
            className="
              ml-3
              inline-flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              text-slate-600
              transition-colors
              duration-200
              hover:text-[#33A897]
              focus:outline-none
              focus:ring-2
              focus:ring-[#33A897]/20
              sm:h-10
              sm:w-10
            "
          >
            <X size={21} strokeWidth={2} />
          </button>
        </div>

        <div
          className="
            min-h-0
            flex-1
            overflow-y-auto
          "
        >
          <nav
            className="
              px-4 py-4
              sm:px-5 sm:py-5
            "
          >
            <Navbar isMobile onItemClick={handleClose} />
          </nav>
        </div>

        <div
          className="
            shrink-0
            border-t border-slate-200
            bg-white
            px-4 py-4
            sm:px-5 sm:py-5
          "
        >
          <button
            type="button"
            onClick={() => setIsLanguageOpen((prev) => !prev)}
            aria-expanded={isLanguageOpen}
            aria-haspopup="listbox"
            aria-label={t.common.language}
            className="
              flex w-full
              items-center justify-between
              rounded-lg
              border border-slate-200
              px-4 py-2.5
              text-sm font-medium
              text-slate-700
              transition-all
              duration-200
              hover:border-[#33A897]
              hover:text-[#33A897]
              focus:outline-none
              focus:ring-2
              focus:ring-[#33A897]/20
              sm:py-3
            "
          >
            <span className="flex items-center gap-2">
              <Globe size={16} strokeWidth={2} />
              <span>{language === 'KM' ? 'ខ្មែរ' : 'English'}</span>
            </span>

            <ChevronDown
              size={16}
              strokeWidth={2}
              className={`
                transition-transform
                duration-200
                ${isLanguageOpen ? 'rotate-180' : ''}
              `}
            />
          </button>

          {isLanguageOpen && (
            <div
              className="
                mt-2
                overflow-hidden
                rounded-lg
                border border-slate-200
                bg-white
              "
              role="listbox"
              aria-label={t.common.language}
            >
              <button
                type="button"
                role="option"
                aria-selected={language === 'EN'}
                onClick={() => handleLanguageChange('EN')}
                className={`
                  block
                  w-full
                  px-4
                  py-2.5
                  text-left
                  text-sm
                  transition-colors
                  duration-200
                  ${
                    language === 'EN'
                      ? 'bg-slate-100 font-semibold text-[#33A897]'
                      : 'text-slate-700 hover:bg-[#33A897] hover:text-white'
                  }
                `}
              >
                {t.common.english}
              </button>

              <button
                type="button"
                role="option"
                aria-selected={language === 'KM'}
                onClick={() => handleLanguageChange('KM')}
                className={`
                  block
                  w-full
                  px-4
                  py-2.5
                  text-left
                  text-sm
                  transition-colors
                  duration-200
                  ${
                    language === 'KM'
                      ? 'bg-slate-100 font-semibold text-[#33A897]'
                      : 'text-slate-700 hover:bg-[#33A897] hover:text-white'
                  }
                `}
              >
                {t.common.khmer}
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
