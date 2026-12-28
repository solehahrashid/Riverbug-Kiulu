import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/siteConfig';

interface HeaderProps {
  onBookNow: () => void;
}

export function Header({ onBookNow }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleBookClick = () => {
    setMenuOpen(false);
    onBookNow();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#222A27]/10 bg-[#F7F3E9]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#1F4D36] transition-colors hover:text-[#2A8C82]"
        >
          {SITE_CONFIG.brandName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 xl:flex 2xl:gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 text-[13px] font-medium text-[#222A27] transition-colors hover:border-[#2A8C82] hover:text-[#1F4D36]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleBookClick}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#E8772E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#CF631E] sm:inline-flex"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#222A27]/15 text-[#1F4D36] transition-colors hover:bg-[#ECE5D5] xl:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet drawer menu */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-[#222A27]/10 bg-[#F7F3E9] xl:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-lg flex-col px-6 py-6"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[48px] items-center border-b border-[#222A27]/10 text-base font-medium text-[#222A27] transition-colors hover:text-[#1F4D36]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleBookClick}
              className="mt-6 flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#E8772E] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#CF631E]"
            >
              Book Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
