import { Link } from 'react-router-dom';
import { Mail, MapPin, Music2, Phone, Send } from 'lucide-react';

import logo from '../../assets/images/saatLogo.png';
import { useLanguage } from '../../contexts/LanguageContext';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { resolveMediaUrl } from '../../api/publicAxios';
import {
  pickSafeEmail,
  pickSafeExternalUrl,
  pickString,
} from '../../lib/content';
import type { SiteSocialLinks } from '../../types/content';

// The site-settings backend (saat-content-be SiteSetting entity) has no
// map-URL/coordinates field, only addressText — so this stays a static
// link, deliberately not derived from the CMS-configured address, until a
// map field is added on the backend.
const mapUrl = 'https://maps.app.goo.gl/oRcVb6fupGe1Gcd67';
const defaultFacebookUrl = 'https://www.facebook.com/saatsdg';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, language } = useLanguage();

  const { data: siteSettings } = useSiteSettings();

  const logoUrl = resolveMediaUrl(siteSettings?.logoMedia?.url) ?? logo;
  const brandName = siteSettings?.brandName || 'SAAT Water';

  // footerText is the pre-language-split field: a response from a backend
  // that hasn't run the EN/KM split migration yet (or an old cached
  // response) carries only this, not footerTextEn/Km.
  const footerTextByLanguage =
    (language === 'KM'
      ? siteSettings?.footerTextKm
      : siteSettings?.footerTextEn) ?? siteSettings?.footerText;
  const description = pickString(footerTextByLanguage, t.footer.description);
  const address = pickString(siteSettings?.addressText, t.footer.address);
  const phone = pickString(siteSettings?.contactPhone, '+855 12 345 678');
  const email = pickSafeEmail(siteSettings?.contactEmail, 'info@saatwater.com');

  const socialLinks = (siteSettings?.socialLinks || {}) as SiteSocialLinks;

  const facebookUrl =
    pickSafeExternalUrl(socialLinks.facebook) ||
    (siteSettings ? '' : defaultFacebookUrl);
  const telegramUrl = pickSafeExternalUrl(socialLinks.telegram);
  const tiktokUrl = pickSafeExternalUrl(socialLinks.tiktok);
  const youtubeUrl = pickSafeExternalUrl(socialLinks.youtube);

  return (
    <footer className="w-full bg-[#EAF7F4] text-[#183331]">
      <div className="mx-auto max-w-screen-2xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-4 lg:gap-12">
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <Link to="/home" className="inline-flex items-center">
              <img
                src={logoUrl}
                alt={brandName}
                className="h-14 w-auto border-[#33A897] sm:h-16"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#607572]">
              {description}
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

              {facebookUrl && (
                <a
                  href={facebookUrl}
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
              )}

              {telegramUrl && (
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  <Send size={22} strokeWidth={2} />
                </a>
              )}

              {tiktokUrl && (
                <a
                  href={tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  <Music2 size={22} strokeWidth={2} />
                </a>
              )}

              {youtubeUrl && (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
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
                    <rect x="2" y="5" width="20" height="14" rx="4" />
                    <path
                      d="m10 9 5 3-5 3z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </a>
              )}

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
                  to="/home"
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

                  <span>{address}</span>
                </a>
              </li>

              <li>
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                  className="flex items-center gap-3 text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  <Phone size={18} className="shrink-0 text-[#33A897]" />

                  <span>{phone}</span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${encodeURIComponent(email)}`}
                  className="flex items-center gap-3 text-sm text-[#607572] transition-colors duration-200 hover:text-[#247D72]"
                >
                  <Mail size={18} className="shrink-0 text-[#33A897]" />

                  <span className="break-all">{email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-[#D9E8E5] pt-6 text-center text-sm sm:mt-12 sm:flex-row sm:justify-between sm:pt-8">
          <p className="text-[#607572]">
            {t.footer.copyright.replace('{year}', String(currentYear))}
          </p>

          <div className="flex items-center gap-4 text-[#607572]">
            <Link
              to="/privacy-policy"
              className="transition-colors duration-200 hover:text-[#247D72]"
            >
              {t.footer.privacyPolicy}
            </Link>

            <span className="text-[#D9E8E5]" aria-hidden="true">
              |
            </span>

            <Link
              to="/terms-of-service"
              className="transition-colors duration-200 hover:text-[#247D72]"
            >
              {t.footer.termsOfService}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
