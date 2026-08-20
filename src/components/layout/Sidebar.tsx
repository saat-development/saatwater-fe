import { useState } from 'react';
import { Globe, Search, X, ChevronDown } from 'lucide-react';
import Navbar from './Navbar';
import logo from '../../assets/images/Logo.png';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [language, setLanguage] = useState('EN');
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
        onClick={onClose}
      />

      <div className="fixed top-0 left-0 z-50 h-full w-80 transform bg-white shadow-xl transition-transform duration-300 ease-in-out lg:hidden translate-x-0">
        <div className="flex items-center justify-between border-b border-slate-200 p-4">
          <img src={logo} alt="SAAT Water" className="h-10 w-10 object-cover" />
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-slate-100"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-slate-200 p-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-4 pr-10 text-sm outline-none focus:border-[#003178]"
            />
            <Search
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>

        <div className="p-4">
          <Navbar isMobile onItemClick={onClose} />
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-t border-slate-200 p-4">
          <button
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium"
          >
            <span className="flex items-center gap-2">
              <Globe size={16} />
              <span>{language}</span>
            </span>
            <ChevronDown
              size={16}
              className={`transition-transform ${isLanguageOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isLanguageOpen && (
            <div className="mt-2 overflow-hidden rounded-lg border border-slate-200">
              <button
                onClick={() => {
                  setLanguage('EN');
                  setIsLanguageOpen(false);
                }}
                className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-[#003178] hover:text-white ${
                  language === 'EN' ? 'bg-slate-100 font-semibold' : ''
                }`}
              >
                English
              </button>
              <button
                onClick={() => {
                  setLanguage('KH');
                  setIsLanguageOpen(false);
                }}
                className={`block w-full px-4 py-2.5 text-left text-sm transition hover:bg-[#003178] hover:text-white ${
                  language === 'KH' ? 'bg-slate-100 font-semibold' : ''
                }`}
              >
                Khmer
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
