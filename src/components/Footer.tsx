import React from 'react';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, NAV_ITEMS, PageId, buildWhatsAppUrl } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { LotusDivider } from './LotusDivider';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#49352E] border-t border-[#B99A69]/45 text-[#E7D5BC]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pb-16 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Brand Summary with Official Logo */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo
              variant="footer"
              onClick={(e) => handleLinkClick(e, 'inicio')}
            />
            <p className="text-sm leading-relaxed text-[#E7D5BC]/85 max-w-sm">
              Experiencias de bienestar personalizadas, cosmetología facial y corporal y
              masoterapia profesional por {BRAND.professional}.
            </p>
            <div className="flex items-center gap-2 text-sm text-[#EBCBCB]">
              <MapPin className="w-4 h-4 text-[#B99A69] shrink-0" aria-hidden="true" />
              <span>{BRAND.location}</span>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3 space-y-3.5">
            <h2 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#B99A69]">
              Páginas
            </h2>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="inline-block py-0.5 text-sm text-[#F7EFE7] hover:text-[#D9A5A5] transition-colors"
                  >
                    {item.pageTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Social */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#B99A69]">
              Contacto y reservas
            </h2>
            <div className="space-y-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#F7EFE7] hover:text-[#EBCBCB] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B99A69] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp: {BRAND.phoneDisplay}</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#F7EFE7] hover:text-[#EBCBCB] transition-colors break-all"
              >
                <Instagram className="w-4 h-4 text-[#D9A5A5] shrink-0" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-xs font-medium text-[#49352E] bg-[#EBCBCB] hover:bg-[#E7D5BC] rounded-sm transition-colors whitespace-nowrap"
              >
                Agenda tu experiencia
              </a>
            </div>
          </div>
        </div>

        <LotusDivider tone="dark" className="my-10" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#E7D5BC]/75">
          <p>
            © {new Date().getFullYear()} {BRAND.name}
          </p>
          <p>{BRAND.location}</p>
        </div>
      </div>
    </footer>
  );
};
