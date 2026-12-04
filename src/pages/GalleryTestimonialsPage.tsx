import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Instagram, MessageCircle, Quote, X } from 'lucide-react';
import { BRAND, GALLERY_ITEMS, GalleryItem, buildWhatsAppUrl } from '../data/brand';
import { ResilientImage } from '../components/ResilientImage';
import { LotusDivider } from '../components/LotusDivider';

type GalleryFilter = 'todos' | 'espacios' | 'masoterapia' | 'facial';

export const GalleryTestimonialsPage: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('todos');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleGallery =
    filter === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const testimonialSlots = [
    {
      index: '01',
      label: 'Espacio preparado para testimonio real',
      note: 'Reservado para compartir la experiencia auténtica de una clienta tras su sesión de masoterapia o bienestar.',
      cardStyle: 'bg-[#FFFBF7] border-[#B99A69]/60',
    },
    {
      index: '02',
      label: 'Espacio preparado para testimonio real',
      note: 'Reservado para incorporar una reseña verificada sobre atención en cosmetología facial.',
      cardStyle: 'bg-[#EBCBCB] border-[#D9A5A5]',
    },
    {
      index: '03',
      label: 'Espacio preparado para testimonio real',
      note: 'Reservado para sumar opiniones reales compartidas directamente desde Instagram o WhatsApp.',
      cardStyle: 'bg-[#E7D5BC] border-[#B99A69]/75',
    },
  ];

  const shareExperienceMessage =
    'Hola, Shania. Quiero compartir mi testimonio sobre la experiencia que viví en Shania Correa Wellness Skin Body.';

  return (
    <div>
      {/* Champagne Magazine Header */}
      <section className="bg-gradient-to-b from-[#E7D5BC]/65 to-[#F7EFE7] border-b border-[#B99A69]/40">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69] mb-3">
                Galería editorial y testimonios
              </p>
              <h1 className="font-serif text-[2.2rem] sm:text-5xl font-medium text-[#49352E] leading-[1.1] text-balance">
                Atmósfera visual y voces de nuestra comunidad
              </h1>
              <p className="mt-4 text-[0.975rem] sm:text-base leading-[1.7] text-[#6E564D]">
                Inspiración estética del entorno sereno de {BRAND.name}. Las fotografías de
                trabajos y resultados reales se incorporan únicamente a partir del archivo
                oficial de Instagram de {BRAND.professional}.
              </p>
            </div>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F7EFE7] bg-[#49352E] hover:bg-[#382822] border border-[#B99A69]/65 rounded-sm transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <Instagram className="w-4 h-4 text-[#EBCBCB]" aria-hidden="true" />
              <span>Ver galería real en Instagram</span>
            </a>
          </motion.div>

          {/* Filter Controls */}
          <div
            role="tablist"
            aria-label="Filtrar galería"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFBF7] border border-[#B99A69]/55 rounded-md max-w-full"
          >
            {(
              [
                { id: 'todos', label: 'Todos' },
                { id: 'espacios', label: 'Espacios y ambientes' },
                { id: 'masoterapia', label: 'Masoterapia' },
                { id: 'facial', label: 'Cosmetología facial' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#EBCBCB] text-[#49352E]'
                    : 'text-[#6E564D] hover:text-[#49352E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Magazine Editorial Mosaic */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {visibleGallery.map((item, idx) => {
            let colClass = 'md:col-span-4';
            let mediaAspect = 'aspect-[4/4] sm:aspect-[4/3]';
            let surface = 'bg-[#FFFBF7] border-[#B99A69]/55';

            if (filter === 'todos') {
              if (idx === 0) {
                colClass = 'md:col-span-8';
                mediaAspect = 'aspect-[4/4] sm:aspect-[16/10]';
                surface = 'bg-[#FFFBF7] border-[#B99A69]/65';
              } else if (idx === 1) {
                colClass = 'md:col-span-4';
                mediaAspect = 'aspect-[3/4] sm:aspect-[4/5]';
                surface = 'bg-[#EBCBCB]/55 border-[#D9A5A5]/80';
              } else if (idx === 3) {
                surface = 'bg-[#E7D5BC]/55 border-[#B99A69]/65';
              }
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`${colClass} group text-left border rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col ${surface}`}
              >
                <div className={`w-full bg-[#E7D5BC]/45 overflow-hidden ${mediaAspect}`}>
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#6E564D]">
                      <span className="text-[#B99A69] font-medium">Imagen ilustrativa</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#D9A5A5]">·</span>
                      <span>{item.categoryLabel}</span>
                    </p>
                    <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#49352E]">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#6E564D]">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}

          {/* Dedicated authentic slot prepared for real work photography */}
          <div className="md:col-span-12 lg:col-span-12 bg-[#EBCBCB]/45 border border-dashed border-[#B99A69] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#49352E] border border-[#B99A69] flex items-center justify-center text-[#E7D5BC] shrink-0">
                <Camera className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-medium text-[#49352E]">
                  Fotografías reales de {BRAND.professional}
                </h2>
                <p className="text-xs sm:text-sm text-[#6E564D] max-w-xl leading-relaxed">
                  Espacio editorial preparado para incorporar fotografías reales de
                  masajes, rituales faciales y ambientes propios autorizados de Instagram.
                </p>
              </div>
            </div>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium text-[#49352E] bg-[#FFFBF7] hover:bg-[#E7D5BC] border border-[#B99A69]/70 rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              {BRAND.instagramHandle}
            </a>
          </div>
        </div>
      </section>

      {/* Chocolate Luxury Testimonials Salon */}
      <section className="bg-[#49352E] text-[#F7EFE7] border-t border-[#B99A69]/50 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
          <LotusDivider tone="dark" className="max-w-xs mx-auto" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69]">
                Testimonios
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#F7EFE7] leading-[1.15] text-balance">
                Opiniones reales de nuestras clientas
              </h2>
              <p className="text-sm sm:text-base text-[#E7D5BC]/90 leading-relaxed">
                Respetamos la autenticidad de cada experiencia: esta sección está preparada
                exclusivamente para incorporar testimonios reales verificados.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(shareExperienceMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#49352E] bg-[#EBCBCB] hover:bg-[#E7D5BC] rounded-sm transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Compartir tu experiencia</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialSlots.map((slot) => (
              <div
                key={slot.index}
                className={`border rounded-xl p-6 flex flex-col justify-between gap-6 text-[#49352E] ${slot.cardStyle}`}
              >
                <div className="space-y-4">
                  <Quote className="w-5 h-5 text-[#B99A69]" aria-hidden="true" />
                  <p className="font-serif italic text-xl text-[#49352E] leading-snug">
                    “{slot.label}”
                  </p>
                  <p className="text-sm text-[#6E564D] leading-relaxed">
                    {slot.note}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#B99A69]/35 text-xs text-[#6E564D]">
                  <span>Espacio #{slot.index}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#D9A5A5]">·</span>
                  <span>Disponible para opinión real</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#382822]/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#F7EFE7] border border-[#B99A69] rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Cerrar imagen"
              className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-[#49352E]/95 hover:bg-[#382822] text-[#F7EFE7] flex items-center justify-center border border-[#B99A69] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[4/3] sm:aspect-[16/10] w-full bg-[#E7D5BC]">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                fallbackTitle={lightboxItem.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 sm:p-6 space-y-1">
              <p className="text-xs text-[#B99A69] font-medium">
                {lightboxItem.categoryLabel}
              </p>
              <h3 className="font-serif text-2xl font-medium text-[#49352E]">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[#6E564D]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
