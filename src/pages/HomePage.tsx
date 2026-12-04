import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import {
  BRAND,
  IMAGES,
  PageId,
  SERVICE_CATEGORIES,
  ServiceCategoryId,
  buildWhatsAppUrl,
} from '../data/brand';
import { ResilientImage } from '../components/ResilientImage';
import { BrandLogo } from '../components/BrandLogo';
import { LotusDivider } from '../components/LotusDivider';

interface HomePageProps {
  onNavigate: (page: PageId, category?: ServiceCategoryId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const cardTones = [
    'bg-[#FFFBF7] border-[#B99A69]/55',
    'bg-[#EBCBCB]/55 border-[#D9A5A5]/80',
    'bg-[#E7D5BC]/55 border-[#B99A69]/65',
  ];

  return (
    <div>
      {/* Asymmetric Luxury Cover — Champagne & Dusty Rose Backdrop + Chocolate Signature Plaque */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#E7D5BC]/60 via-[#EBCBCB]/45 to-[#F7EFE7] pt-5 pb-14 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24 border-b border-[#B99A69]/35">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {/* Top Panoramic Protagonist Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative p-2 sm:p-3 rounded-xl bg-[#FFFBF7]/75 border border-[#B99A69]/60 shadow-sm"
          >
            <div className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/10] w-full rounded-lg overflow-hidden bg-[#E7D5BC]">
              <ResilientImage
                src={IMAGES.heroSanctuary}
                alt="Espacio de bienestar Shania Correa Wellness Skin Body en tonos crema, champagne y rosa suave"
                fallbackTitle="Shania Correa · Wellness Skin Body"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          {/* Overlapping Asymmetric Grid: Chocolate Hero Plaque (Left 7 cols) + Shania Intro Card (Right 5 cols) */}
          <div className="relative z-10 -mt-8 sm:-mt-14 lg:-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            {/* Chocolate Signature Plaque with Official Logo */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 mx-2 sm:mx-4 lg:mx-0 bg-[#49352E] text-[#F7EFE7] border border-[#B99A69]/65 rounded-xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-[#382822]/20"
            >
              <div className="flex flex-col items-start gap-5">
                <BrandLogo variant="hero" />

                <div className="w-20 h-px bg-[#B99A69]/75" aria-hidden="true" />

                <h1 className="font-serif font-medium text-[#F7EFE7] text-[2rem] sm:text-4xl lg:text-[3.1rem] leading-[1.08] tracking-tight text-balance">
                  {BRAND.heroTitle}
                </h1>

                <p className="text-sm sm:text-base leading-[1.7] text-[#E7D5BC] max-w-xl">
                  {BRAND.heroSubtitle}
                </p>

                <div className="pt-2 w-full flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#49352E] bg-[#EBCBCB] hover:bg-[#E7D5BC] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Agenda tu experiencia</span>
                  </a>

                  <a
                    href="/servicios"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('servicios');
                    }}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F7EFE7] bg-[#382822] hover:bg-[#5A433B] border border-[#B99A69]/65 rounded-sm transition-colors whitespace-nowrap"
                  >
                    <span>Conoce nuestros servicios</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-[#B99A69]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Brief Shania Correa Presentation Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 mx-2 sm:mx-4 lg:mx-0 bg-[#FFFBF7] border border-[#D9A5A5]/70 rounded-xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#B99A69]/35 pb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B99A69]">
                  Bienestar y cuidado personal
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#6E564D]">
                  <MapPin className="w-3.5 h-3.5 text-[#D9A5A5]" aria-hidden="true" />
                  Barranquilla
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#49352E] leading-snug">
                {BRAND.professional}
              </h2>

              <p className="text-sm leading-[1.75] text-[#6E564D]">
                Especialista en cosmetología facial, cosmetología corporal y masoterapia
                profesional. Cada cita se diseña como un ritual sereno, cercano y
                personalizado para reconectar con tu equilibrio.
              </p>

              <div className="pt-1 flex items-center justify-between gap-3">
                <a
                  href="/experiencia"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('experiencia');
                  }}
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#49352E] hover:text-[#B99A69] transition-colors"
                >
                  <span>Conoce nuestra experiencia</span>
                  <ArrowRight className="w-4 h-4 text-[#D9A5A5]" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Editorial Signature Categories — Alternating Cream, Dusty Rose, Champagne */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-24">
        <LotusDivider className="max-w-xs mx-auto mb-10 sm:mb-12" />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69]">
              Áreas de atención
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49352E] leading-[1.15] text-balance">
              Rituales de cuidado para tu rostro y cuerpo
            </h2>
          </div>

          <a
            href="/servicios"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('servicios');
            }}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#49352E] hover:text-[#B99A69] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Explorar todos los servicios</span>
            <ArrowRight className="w-4 h-4 text-[#D9A5A5]" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICE_CATEGORIES.map((service, idx) => (
            <article
              key={service.id}
              className={`group flex flex-col border rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${cardTones[idx % cardTones.length]}`}
            >
              <div className="p-3 pb-0">
                <div className="aspect-[4/4] sm:aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#E7D5BC]/50 border border-[#B99A69]/35">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6E564D] mb-2">
                    <span className="font-serif text-base font-semibold text-[#B99A69]">
                      {service.index}.
                    </span>
                    <span aria-hidden="true" className="text-[#D9A5A5]">·</span>
                    <span>{service.subtitle}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#49352E] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6E564D]">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#B99A69]/35 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('servicios', service.id)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#49352E] hover:text-[#B99A69] transition-colors cursor-pointer"
                  >
                    <span>Ver detalles</span>
                    <ArrowRight className="w-4 h-4 text-[#B99A69]" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center px-3.5 py-1.5 text-xs font-medium text-[#49352E] bg-[#FFFBF7]/85 hover:bg-[#49352E] hover:text-[#F7EFE7] border border-[#B99A69]/55 rounded-sm transition-colors"
                  >
                    Consultar
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Luxury Rose & Champagne Closing Invitation */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 lg:pb-24">
        <div className="rounded-xl bg-gradient-to-br from-[#EBCBCB]/75 via-[#F7EFE7] to-[#E7D5BC]/70 border border-[#B99A69]/60 px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69]">
              Reservas y asesoría directa
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49352E] leading-[1.15] text-balance">
              ¿Lista para regalarte un momento de bienestar?
            </h2>
            <p className="text-sm sm:text-base text-[#6E564D] leading-relaxed">
              Escríbenos directamente por WhatsApp para consultar disponibilidad y conversar
              sobre la experiencia que mejor se adapte a ti en {BRAND.location}.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#F7EFE7] bg-[#49352E] hover:bg-[#382822] border border-[#B99A69]/70 rounded-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#EBCBCB] shrink-0" aria-hidden="true" />
              <span>Reservar por WhatsApp</span>
            </a>

            <a
              href="/reservas"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('reservas');
              }}
              className="min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#49352E] bg-[#FFFBF7] hover:bg-[#E7D5BC]/60 border border-[#B99A69]/60 rounded-sm transition-colors whitespace-nowrap"
            >
              Formulario de consulta
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
