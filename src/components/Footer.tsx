import { DruvaStar } from './BrandMark';
import { RESTAURANT_INFO } from '../data/restaurantData';

const FOOTER_LINKS = [
  { href: '#story', label: 'Our story' },
  { href: '#menu', label: 'Menu' },
  { href: '#reserve', label: 'Reserve' },
  { href: '#visit', label: 'Visit' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#EFEAE0]/12 bg-[#511629] text-[#EFEAE0]">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-[1.4rem] text-[#EFEAE0]"
            >
              <DruvaStar size={16} className="text-[#E8A838]" />
              <span>{RESTAURANT_INFO.name}</span>
            </a>
            <p className="mt-2 text-[0.875rem] text-[#EFEAE0]/70">
              {RESTAURANT_INFO.addressFull}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-1">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-underline inline-flex min-h-[44px] items-center text-[0.9375rem] text-[#EFEAE0]/82 transition-colors hover:text-[#EFEAE0]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#EFEAE0]/12 pt-6 text-[0.8125rem] text-[#EFEAE0]/62 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Druva Resto, Pune. All rights reserved.</p>
          <p>Kasba Peth recipes · Separate vegetarian &amp; non-vegetarian kitchens</p>
        </div>
      </div>
    </footer>
  );
}
