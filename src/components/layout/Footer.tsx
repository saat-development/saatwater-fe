import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

import logo from '../../assets/images/saatLogo.png';
import { useLanguage } from '../../contexts/LanguageContext';

const mapUrl = 'https://maps.app.goo.gl/oRcVb6fupGe1Gcd67';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-[#EAF7F4] text-[#183331]">
      <div className="mx-auto max-w-screen-2xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-4 lg:gap-12">
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center">
              <img
                src={logo}
                alt="SAAT Water"
                className="h-14 w-auto border-[#33A897] sm:h-16"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#607572]">
              {t.footer.description}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://saat.center/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SAAT Website"
                className="text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/saatsdg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/saatcenter/?originalSubdomain=kh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-[#183331] sm:text-lg">
              {t.footer.quickLinks}
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  {t.common.home}
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  {t.common.products}
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  {t.common.about}
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  {t.common.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-[#183331] sm:text-lg">
              {t.footer.ourProducts}
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/products"
                  className="text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  {t.footer.allProducts}
                </Link>
              </li>

              <li>
                <Link
                  to="/products?category=water-vending"
                  className="text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  {t.footer.waterVending}
                </Link>
              </li>

              <li>
                <Link
                  to="/products?category=home-filter"
                  className="text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  {t.footer.homeFilter}
                </Link>
              </li>

              <li>
                <Link
                  to="/products?category=replacement-filter"
                  className="text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  {t.footer.replacementFilter}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-semibold text-[#183331] sm:text-lg">
              {t.footer.contactUs}
            </h3>

            <ul className="space-y-4">
              <li>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.openMap}
                  className="flex items-start gap-3 text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-[#33A897]"
                  />

                  <span>{t.footer.address}</span>
                </a>
              </li>

              <li>
                <a
                  href="tel:+85512345678"
                  className="flex items-center gap-3 text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  <Phone size={18} className="shrink-0 text-[#33A897]" />

                  <span>+855 12 345 678</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@saatwater.com"
                  className="flex items-center gap-3 text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  <Mail size={18} className="shrink-0 text-[#33A897]" />

                  <span className="break-all">info@saatwater.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#D9E8E5] pt-6 text-center text-sm sm:mt-12 sm:pt-8">
          <p className="text-[#607572]">
            {t.footer.copyright.replace('{year}', String(currentYear))}
          </p>
        </div>
      </div>
    </footer>
  );
}
