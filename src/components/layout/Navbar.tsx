import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Our Product', path: '/products' },
  { label: 'Who we are', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

interface NavbarProps {
  isMobile?: boolean;
  onItemClick?: () => void;
}

export default function Navbar({ isMobile = false, onItemClick }: NavbarProps) {
  const location = useLocation();

  const getActiveLabel = () => {
    const pathname = location.pathname;

    if (pathname === '/') {
      return 'Home';
    }

    if (pathname.startsWith('/products')) {
      return 'Our Product';
    }

    if (pathname.startsWith('/about')) {
      return 'Who we are';
    }

    if (pathname.startsWith('/contact')) {
      return 'Contact';
    }

    return '';
  };

  const activeNav = getActiveLabel();

  if (isMobile) {
    return (
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activeNav === item.label;

          return (
            <Link
              key={item.label}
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
        const isActive = activeNav === item.label;

        return (
          <Link
            key={item.label}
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
