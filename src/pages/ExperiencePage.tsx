import React from 'react';
import { motion } from 'motion/react';
import { Camera, MapPin, MessageCircle } from 'lucide-react';
import {
  BRAND,
  EXPERIENCE_PILLARS,
  IMAGES,
  PageId,
  buildWhatsAppUrl,
} from '../data/brand';
import { ResilientImage } from '../components/ResilientImage';
import { LotusDivider } from '../components/LotusDivider';

interface ExperiencePageProps {
  onNavigate: (page: PageId) => void;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ onNavigate }) => {
  const darkPillars = EXPERIENCE_PILLARS.slice(0, 2);
  const rosePillars = EXPERIENCE_PILLARS.slice(2, 4);

  return (
    <div className="pb-16 sm:pb-20">
      {/* Editorial Intro Split on Warm Cream */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-20 pb-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center space-y-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69] mb-3">
                Nuestra experiencia
              </p>
              <h1 className="font-serif text-[2.2rem] sm:text-5xl font-medium text-[#49352E] leading-[1.1] text-balance">
                Cuidado cercano, calma genuina y atención sin prisas
              </h1>
            </div>

            <p className="text-[0.975rem] sm:text-base leading-[1.75] text-[#6E564D]">
              En <strong className="font-medium text-[#49352E]">{BRAND.name}</strong> cada
              cita está pensada como una pausa real. Desde el recibimiento hasta el cierre de
              tu sesión, cuidamos la atmósfera, la escucha y los detalles para que te sientas
              acompañada con confianza y tranquilidad.
            </p>

            <div className="rounded-xl bg-[#E7D5BC]/55 border border-[#B99A69]/60 p-5 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-[#49352E]">
                <MapPin className="w-4 h-4 text-[#B99A69] shrink-0" aria-hidden="true" />
                <span>Modalidad de atención en {BRAND.location}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#6E564D]">
                Las sesiones se agendan bajo cita previa. Si deseas consultar disponibilidad
                para atención presencial o confirmar si la modalidad a domicilio aplica para
                tu zona y servicio, escríbenos directamente antes de reservar.
              </p>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F7EFE7] bg-[#49352E] hover:bg-[#382822] border border-[#B99A69]/65 rounded-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#EBCBCB] shrink-0" aria-hidden="true" />
                <span>Consultar disponibilidad</span>
              </a>

              <a
                href="/servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('servicios');
                }}
                className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#49352E] bg-[#FFFBF7] hover:bg-[#EBCBCB]/55 border border-[#B99A69]/60 rounded-sm transition-colors whitespace-nowrap"
              >
                Ver áreas de servicio
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="h-full p-2.5 sm:p-4 rounded-xl bg-[#E7D5BC]/60 border border-[#B99A69]/60">
              <div className="aspect-[3/4] lg:aspect-auto lg:h-full min-h-[340px] lg:min-h-[540px] rounded-lg overflow-hidden bg-[#EBCBCB]/35">
                <ResilientImage
                  src={IMAGES.atmosphere}
                  alt="Cabina íntima de bienestar con lino claro, cerámica y ramas de olivo"
                  fallbackTitle="Ambiente Shania Correa Wellness Skin Body"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chocolate Luxury Pillars Band (01 & 02) */}
      <section className="bg-[#49352E] text-[#F7EFE7] border-y border-[#B99A69]/50 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-10">
          <LotusDivider tone="dark" className="max-w-xs mx-auto" />

          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69]">
              Pilares de atención
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#F7EFE7] leading-[1.15] text-balance">
              Lo que define cada encuentro
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {darkPillars.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[#382822] border border-[#B99A69]/45 rounded-xl p-6 sm:p-8 space-y-3"
              >
                <span className="font-serif text-3xl text-[#B99A69] block">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#F7EFE7]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base leading-[1.7] text-[#E7D5BC]/90">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dusty Rose Pillars Band (03 & 04) */}
      <section className="bg-[#EBCBCB]/60 border-b border-[#D9A5A5]/65 py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {rosePillars.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[#FFFBF7] border border-[#B99A69]/55 rounded-xl p-6 sm:p-8 space-y-3"
              >
                <span className="font-serif text-3xl text-[#D9A5A5] block">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#49352E]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base leading-[1.7] text-[#6E564D]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shania Correa Presentation on Champagne & Cream */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20">
        <div className="bg-gradient-to-br from-[#E7D5BC]/60 via-[#F7EFE7] to-[#EBCBCB]/50 border border-[#B99A69]/65 rounded-xl p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              {/* Editorial portrait frame reserved strictly for Shania's real photograph */}
              <div className="aspect-[4/5] sm:aspect-[3/4] rounded-xl border border-[#B99A69]/70 bg-gradient-to-br from-[#FFFBF7] via-[#F7EFE7] to-[#EBCBCB]/45 flex flex-col items-center justify-center p-6 sm:p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-[#49352E] border border-[#B99A69] flex items-center justify-center text-[#E7D5BC] mb-4">
                  <Camera className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="font-serif text-2xl font-medium text-[#49352E] mb-2">
                  {BRAND.professional}
                </p>
                <p className="text-xs sm:text-sm text-[#6E564D] max-w-xs leading-relaxed">
                  Espacio reservado para la fotografía real de Shania Correa, respetando la
                  autenticidad e identidad original de la marca.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69]">
                Detrás de la marca
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49352E] leading-[1.15]">
                {BRAND.professional}
              </h2>
              <p className="text-[0.975rem] sm:text-base leading-[1.75] text-[#6E564D]">
                Especializada en cosmetología facial, cosmetología corporal y masoterapia
                profesional en {BRAND.location}, Shania Correa lidera cada experiencia de{' '}
                <strong className="font-medium text-[#49352E]">{BRAND.name}</strong> con un
                enfoque cálido, respetuoso y personalizado.
              </p>
              <p className="text-[0.975rem] sm:text-base leading-[1.75] text-[#6E564D]">
                Su propósito es brindar un acompañamiento cercano donde el cuidado de la piel
                y del cuerpo se integren en un espacio sereno, pensado exclusivamente para tu
                bienestar.
              </p>
              <div className="pt-2">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#F7EFE7] bg-[#49352E] hover:bg-[#382822] border border-[#B99A69]/65 rounded-sm transition-colors"
                >
                  Conocer más en {BRAND.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
