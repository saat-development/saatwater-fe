import { Link, useLocation } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';

interface NavbarProps {
  isMobile?: boolean;
  onItemClick?: () => void;
}

export default function Navbar({ isMobile = false, onItemClick }: NavbarProps) {
  const location = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { label: t.common.home, path: '/' },
    { label: t.common.products, path: '/products' },
    { label: t.common.about, path: '/about' },
    { label: t.common.contact, path: '/contact' },
  ];

  const getActivePath = () => {
    const pathname = location.pathname;

    if (pathname === '/') {
      return '/';
    }

    if (pathname.startsWith('/products')) {
      return '/products';
    }

    if (pathname.startsWith('/about')) {
      return '/about';
    }

    if (pathname.startsWith('/contact')) {
      return '/contact';
    }

    return '';
  };

  const activePath = getActivePath();

  if (isMobile) {
    return (
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activePath === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onItemClick}
              className={`
                rounded-lg
                px-3
                py-2.5
                text-base
                font-medium
                transition-colors
                duration-200
                ${
                  isActive
                    ? 'bg-[#EFF0FF] text-[#003178]'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#003178]'
                }
              `}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      className="
        hidden
        flex-1
        items-center
        justify-center
        gap-3
        text-sm
        font-semibold
        md:flex
        min-[800px]:gap-4
        min-[900px]:gap-5
        lg:gap-7
        xl:gap-9
        xl:text-base
      "
    >
      {navItems.map((item) => {
        const isActive = activePath === item.path;

        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={onItemClick}
            className={`
              whitespace-nowrap
              border-b-2
              py-1
              transition-colors
              duration-200
              ${
                isActive
                  ? 'border-[#003178] text-[#003178]'
                  : 'border-transparent text-[#434652] hover:border-transparent hover:text-[#003178]'
              }
            `}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
