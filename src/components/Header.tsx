import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG, SHOW_CATALOG_PAGE, type PageId } from '../data/siteConfig';
import { YiskabLogo } from './YiskabLogo';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const ALL_NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'catalog', label: 'Catalog' },
  { id: 'contact', label: 'Contact' },
];

const NAV_ITEMS = SHOW_CATALOG_PAGE
  ? ALL_NAV_ITEMS
  : ALL_NAV_ITEMS.filter((item) => item.id !== 'catalog');

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-t-[3px] border-t-brand-red border-b border-steel-200/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          aria-label={SITE_CONFIG.companyName}
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="inline-flex items-center shrink-0 hover:opacity-90 transition-opacity"
        >
          <YiskabLogo variant="light" className="h-8 md:h-9 w-auto" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-steel-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-navy-900 font-semibold'
                    : 'text-steel-600 hover:text-navy-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-brand-red"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-brand-red rounded-md hover:bg-brand-red-dark active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
          >
            Email Us
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-navy-900 hover:bg-steel-50 transition-colors shrink-0"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-steel-200 bg-white animate-enter"
        >
          <nav
            aria-label="Mobile navigation"
            className="px-5 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                  className={`flex items-center min-h-[44px] px-3 rounded-md text-base transition-colors ${
                    isActive
                      ? 'bg-steel-50 text-navy-900 font-semibold'
                      : 'text-steel-600 hover:bg-steel-50 hover:text-navy-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-steel-100">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center justify-center min-h-[44px] w-full px-5 py-2.5 text-sm font-medium text-white bg-brand-red rounded-md hover:bg-brand-red-dark transition-colors"
              >
                Email Us
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
