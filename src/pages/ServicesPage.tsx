import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import {
  BRAND,
  PageId,
  SERVICE_CATEGORIES,
  ServiceCategoryId,
  buildWhatsAppUrl,
} from '../data/brand';
import { ResilientImage } from '../components/ResilientImage';
import { LotusDivider } from '../components/LotusDivider';

interface ServicesPageProps {
  initialCategory?: ServiceCategoryId | 'all';
  onNavigate: (page: PageId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialCategory = 'all',
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | 'all'>(
    initialCategory
  );

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const visibleServices =
    selectedCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((item) => item.id === selectedCategory);

  const cardSurfaceStyles = [
    'bg-[#FFFBF7] border-[#B99A69]/60',
    'bg-[#EBCBCB]/55 border-[#D9A5A5]/80',
    'bg-[#E7D5BC]/55 border-[#B99A69]/65',
  ];

  const noteSurfaceStyles = [
    'bg-[#F7EFE7] border-[#B99A69]/45',
    'bg-[#FFFBF7]/90 border-[#D9A5A5]/60',
    'bg-[#FFFBF7]/90 border-[#B99A69]/55',
  ];

  return (
    <div>
      {/* Chocolate Luxury Editorial Header */}
      <section className="bg-[#49352E] text-[#F7EFE7] border-b border-[#B99A69]/50">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69] mb-3">
              Servicios · {BRAND.location}
            </p>
            <h1 className="font-serif text-[2.2rem] sm:text-5xl font-medium text-[#F7EFE7] leading-[1.1] text-balance">
              Nuestras áreas de bienestar y cuidado personal
            </h1>
            <p className="mt-4 text-[0.975rem] sm:text-base leading-[1.7] text-[#E7D5BC]">
              Cada categoría se adapta de manera personalizada según tus necesidades.
              Consulta por WhatsApp para conocer recomendaciones, disponibilidad y
              detalles de cada sesión.
            </p>
          </motion.div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filtrar categorías de servicio"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#382822] border border-[#B99A69]/45 rounded-md max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#EBCBCB] text-[#49352E]'
                  : 'text-[#E7D5BC] hover:text-[#F7EFE7]'
              }`}
            >
              Todas las áreas
            </button>

            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#EBCBCB] text-[#49352E]'
                    : 'text-[#E7D5BC] hover:text-[#F7EFE7]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories List */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-10 sm:space-y-14">
        {visibleServices.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          const cardSurface = cardSurfaceStyles[idx % cardSurfaceStyles.length];
          const noteSurface = noteSurfaceStyles[idx % noteSurfaceStyles.length];

          return (
            <React.Fragment key={service.id}>
              <article
                className={`grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch border rounded-xl overflow-hidden p-4 sm:p-7 lg:p-9 ${cardSurface}`}
              >
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-[#FFFBF7]/80 border border-[#B99A69]/55 h-full">
                    <div className="aspect-[4/4] sm:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[250px] rounded-md overflow-hidden bg-[#E7D5BC]">
                      <ResilientImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 flex flex-col justify-between gap-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs text-[#6E564D]">
                      <span className="font-serif text-2xl font-medium text-[#B99A69]">
                        {service.index}
                      </span>
                      <span className="h-px w-8 bg-[#B99A69]/60" aria-hidden="true" />
                      <span>{service.subtitle}</span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-[2.25rem] font-medium text-[#49352E] leading-tight">
                      {service.title}
                    </h2>

                    <p className="text-[0.975rem] sm:text-base leading-[1.75] text-[#6E564D]">
                      {service.description}
                    </p>

                    <div className="pt-2">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B99A69] mb-3">
                        Enfoque de la experiencia
                      </h3>
                      <ul className="space-y-2.5">
                        {service.focusPoints.map((point) => (
                          <li
                            key={point}
                            className="text-sm text-[#49352E] flex items-start gap-2.5"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B99A69] shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Prepared structured slot for future treatment specifics */}
                  <div className="space-y-5">
                    <div className={`rounded-lg border p-4 sm:p-5 ${noteSurface}`}>
                      <p className="text-xs font-semibold text-[#49352E] mb-1">
                        {service.catalogPlaceholderTitle}
                      </p>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#6E564D]">
                        {service.catalogPlaceholderCopy}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(service.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F7EFE7] bg-[#49352E] hover:bg-[#382822] border border-[#B99A69]/65 rounded-sm transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#EBCBCB] shrink-0" aria-hidden="true" />
                        <span>Consultar por WhatsApp</span>
                      </a>

                      <a
                        href="/reservas"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('reservas');
                        }}
                        className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#49352E] bg-[#FFFBF7] hover:bg-[#E7D5BC]/60 border border-[#B99A69]/60 rounded-sm transition-colors whitespace-nowrap"
                      >
                        Enviar consulta
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              {idx < visibleServices.length - 1 && (
                <LotusDivider className="max-w-xs mx-auto" />
              )}
            </React.Fragment>
          );
        })}
      </section>
    </div>
  );
};
