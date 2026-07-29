import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Marketplace', path: '/marketplace' },
  { label: 'About Us', path: '/about' },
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

    if (pathname === '/') return 'Home';
    if (pathname.startsWith('/marketplace')) return 'Marketplace';
    if (pathname.startsWith('/about')) return 'About Us';
    if (pathname.startsWith('/contact')) return 'Contact';

    return '';
  };

  const activeNav = getActiveLabel();

  if (isMobile) {
    return (
      <nav className="flex flex-col space-y-4">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`text-xl font-medium transition-colors hover:text-[#003178] ${
              activeNav === item.label ? 'text-[#003178]' : 'text-slate-700'
            }`}
            onClick={onItemClick}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav className="hidden flex-1 items-center justify-center gap-8 text-base font-semibold xl:gap-10 lg:flex">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`whitespace-nowrap transition-colors hover:text-[#003178] ${
              activeNav === item.label
                ? 'border-b-2 border-[#003178] text-[#003178]'
                : 'text-[#434652]'
            }`}
            onClick={onItemClick}
          >
            {item.label}
          </Link>
        ))}
    </nav>
  );
}