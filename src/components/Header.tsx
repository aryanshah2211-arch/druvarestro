import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { DruvaStar } from './BrandMark';

const NAV_LINKS = [
  { href: '#story', label: 'Our story' },
  { href: '#menu', label: 'Menu' },
  { href: '#reserve', label: 'Reserve' },
  { href: '#visit', label: 'Visit' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#3A0E1C]/95 backdrop-blur-md border-b border-[#EFEAE0]/12'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[1.45rem] tracking-[-0.01em] text-[#EFEAE0] transition-opacity duration-200 hover:opacity-90"
          aria-label="Druva Resto — Home"
        >
          <DruvaStar size={18} className="text-[#E8A838]" />
          <span>Druva</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-underline shrink-0 whitespace-nowrap py-1 text-[0.9375rem] font-normal tracking-[0.01em] text-[#EFEAE0]/90 transition-colors duration-200 hover:text-[#EFEAE0]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#reserve"
            className="hidden min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#E8A838] px-5 py-2.5 text-[0.875rem] font-medium text-[#1C1416] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 md:inline-flex"
          >
            Book a table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] text-[#EFEAE0] transition-colors hover:bg-[#511629] md:hidden"
          >
            {mobileOpen ? <X size={22} strokeWidth={1.75} /> : <MenuIcon size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down navigation panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#EFEAE0]/12 bg-[#3A0E1C] px-5 pb-6 pt-2 md:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#EFEAE0]/10">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center text-[1.0625rem] text-[#EFEAE0]/90 transition-colors hover:text-[#E8A838]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#E8A838] px-6 py-3 text-[0.9375rem] font-medium text-[#1C1416]"
              >
                Book a table
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
