import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import logo from '../../assets/images/Logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0f2f6d] text-white">
      <div className="mx-auto max-w-screen-2xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img
                src={logo}
                alt="SAAT Water Logo"
                className="h-10 w-10 rounded-full border-2 border-white object-cover"
              />
              <span className="text-2xl font-bold">SAAT Water</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Pure Water, Better Life. We provide clean and safe drinking water
              solutions for everyone.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://saat.center/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 transition-colors hover:text-white"
                aria-label="Website"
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
                className="text-slate-300 transition-colors hover:text-white"
                aria-label="Facebook"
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
                className="text-slate-300 transition-colors hover:text-white"
                aria-label="LinkedIn"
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
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Marketplace
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Marketplace</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/marketplace"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace?category=water-vending"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Water Vending
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace?category=home-filter"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Home Filter
                </Link>
              </li>
              <li>
                <Link
                  to="/marketplace?category=replacement-filter"
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  Replacement Filter
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span>Phnom Penh, Cambodia</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <Phone size={18} className="flex-shrink-0" />
                <a
                  href="tel:+85512345678"
                  className="transition-colors hover:text-white"
                >
                  +855 12 345 678
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <Mail size={18} className="flex-shrink-0" />
                <a
                  href="mailto:info@saatwater.com"
                  className="transition-colors hover:text-white"
                >
                  info@saatwater.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between border-t border-slate-700 pt-6 text-sm text-slate-400 sm:pt-8 lg:flex-row">
          <p>© {currentYear} SAAT Water. All Rights Reserved.</p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2 sm:mt-4 lg:mt-0">
            <Link to="/" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
            <Link to="/" className="transition-colors hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
