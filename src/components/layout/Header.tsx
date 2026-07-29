import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Globe, Menu, Search, ShoppingCart } from 'lucide-react';
import logo from '../../assets/images/Logo.png';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Header() {
  const [language, setLanguage] = useState('EN');
  const [openLanguage, setOpenLanguage] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-screen-2xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img
              src={logo}
              alt="SAAT Water Logo"
              className="h-12 w-12 object-cover"
            />
            <span className="flex flex-col leading-none">
              <span className="text-2xl font-bold tracking-tight text-[#003178] sm:text-3xl">
                SAAT Water
              </span>
            </span>
          </Link>

          <div className="hidden lg:block flex-1">
            <Navbar />
          </div>

          <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">

            <div className="relative hidden md:block w-44 lg:w-60">
              <input
                type="text"
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-5 pr-11 text-sm text-slate-700 outline-none transition focus:border-[#003178] focus:bg-white focus:ring-4 focus:ring-[#003178]/10"
              />
              <Search
                size={18}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <Link
              to="/cart"
              aria-label="Open cart"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#003178] bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition sm:px-4 hover:border-[#003178]/30 hover:text-[#003178]"
            >
              <ShoppingCart size={18} />
              <span className="hidden sm:inline">Cart</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#003178] bg-white text-slate-700 shadow-sm transition hover:border-[#003178]/30 hover:text-[#003178] lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => setOpenLanguage(!openLanguage)}
                className="flex items-center gap-2 rounded-full border border-[#003178] bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-[#003178] hover:text-[#003178]"
              >
                <Globe size={16} />
                <span>{language}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    openLanguage ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openLanguage && (
                <div className="absolute right-0 mt-2 w-32 overflow-hidden rounded-xl border border-black bg-white shadow-xl">
                  <button
                    onClick={() => {
                      setLanguage('EN');
                      setOpenLanguage(false);
                    }}
                    className={`block w-full px-4 py-3 text-left text-sm transition hover:bg-[#003178] hover:text-white ${
                      language === 'EN' ? 'bg-slate-100 font-semibold' : ''
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('KH');
                      setOpenLanguage(false);
                    }}
                    className={`block w-full px-4 py-3 text-left text-sm transition hover:bg-[#003178] hover:text-white ${
                      language === 'KH' ? 'bg-slate-100 font-semibold' : ''
                    }`}
                  >
                    Khmer
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}