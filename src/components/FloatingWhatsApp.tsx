import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/brand';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Reservar o consultar por WhatsApp con Shania Correa Wellness Skin Body"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 h-11 sm:h-12 px-4 sm:px-5 rounded-full bg-[#49352E] hover:bg-[#382822] text-[#F7EFE7] border border-[#B99A69]/80 shadow-lg shadow-[#382822]/25 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A69]"
    >
      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#EBCBCB] shrink-0" aria-hidden="true" />
      <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
