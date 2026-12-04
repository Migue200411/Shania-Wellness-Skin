import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_ITEMS, PageId, buildWhatsAppUrl } from '../data/brand';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [activePage]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#49352E]/98 backdrop-blur-md border-b border-[#B99A69]/45">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Official transparent logo on chocolate ground */}
        <BrandLogo
          variant="header"
          onClick={(e) => handleLinkClick(e, 'inicio')}
        />

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F7EFE7]'
                    : 'text-[#E7D5BC]/80 hover:text-[#F7EFE7]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#B99A69] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/reservas"
            onClick={(e) => handleLinkClick(e, 'reservas')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide text-[#49352E] bg-[#EBCBCB] hover:bg-[#E7D5BC] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Agenda tu cita
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-[#F7EFE7] bg-[#382822] hover:bg-[#5A433B] border border-[#B99A69]/45 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#49352E] border-b border-[#B99A69]/45 px-4 pt-2 pb-6 shadow-xl">
          <nav
            aria-label="Menú móvil"
            className="flex flex-col divide-y divide-[#B99A69]/25"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full min-h-[48px] py-3 px-3 rounded-sm text-base font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#382822] text-[#F7EFE7]'
                      : 'text-[#E7D5BC] hover:bg-[#382822]/60'
                  }`}
                >
                  <span>{item.pageTitle}</span>
                  {isActive && (
                    <span className="text-xs text-[#D9A5A5]">Actual</span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#49352E] bg-[#EBCBCB] hover:bg-[#E7D5BC] rounded-sm transition-colors"
            >
              Reservar por WhatsApp
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#E7D5BC] border border-[#B99A69]/60 bg-[#382822] rounded-sm"
            >
              {BRAND.instagramHandle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
