import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, SERVICE_CATEGORIES, buildWhatsAppUrl } from '../data/brand';
import { BrandLogo } from '../components/BrandLogo';
import { LotusDivider } from '../components/LotusDivider';

interface FormState {
  name: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  service?: string;
  message?: string;
}

export const BookingContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    service: 'Masoterapia profesional',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Por favor escribe tu nombre.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Selecciona un servicio de interés.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Cuéntanos brevemente tu consulta o disponibilidad preferida.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const customWhatsAppMessage = `Hola, Shania. Mi nombre es ${form.name.trim()}. Vi tu página web y me interesa consultar sobre ${form.service}. ${form.message.trim()}`;

  return (
    <div>
      {/* Champagne & Dusty Rose Header Strip */}
      <section className="bg-gradient-to-b from-[#EBCBCB]/70 via-[#E7D5BC]/45 to-[#F7EFE7] border-b border-[#B99A69]/40">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A69] mb-3">
              Reservas y contacto
            </p>
            <h1 className="font-serif text-[2.2rem] sm:text-5xl font-medium text-[#49352E] leading-[1.1] text-balance">
              Agenda tu experiencia personalizada
            </h1>
            <p className="mt-4 text-[0.975rem] sm:text-base leading-[1.7] text-[#6E564D]">
              Para confirmar disponibilidad real y recibir orientación según lo que
              necesitas, escríbenos directamente por WhatsApp o envíanos tu consulta a
              través del formulario.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Chocolate Luxury Concierge Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#49352E] text-[#F7EFE7] border border-[#B99A69]/65 rounded-xl p-6 sm:p-8 space-y-6 shadow-lg shadow-[#382822]/15">
              <div className="flex flex-col items-start gap-4">
                <BrandLogo variant="header" />
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B99A69]">
                    Reserva directa
                  </p>
                  <h2 className="font-serif text-3xl font-medium text-[#F7EFE7]">
                    Conversa con {BRAND.professional}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#E7D5BC]/90">
                    Al pulsar el botón se abrirá una conversación de WhatsApp con un
                    mensaje preparado para consultar disponibilidad.
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-[#382822] border border-[#B99A69]/40 p-4 text-xs sm:text-sm italic text-[#E7D5BC] leading-relaxed">
                “{BRAND.defaultWhatsAppMessage}”
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#49352E] bg-[#EBCBCB] hover:bg-[#E7D5BC] rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Agenda tu experiencia por WhatsApp</span>
              </a>

              <LotusDivider tone="dark" />

              <div className="space-y-3.5 text-sm text-[#F7EFE7]">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#B99A69] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                </div>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#EBCBCB] transition-colors break-all"
                >
                  <Instagram className="w-4 h-4 text-[#D9A5A5] shrink-0" aria-hidden="true" />
                  <span>{BRAND.instagramHandle}</span>
                </a>

                <div className="flex items-center gap-3 text-[#E7D5BC]">
                  <MapPin className="w-4 h-4 text-[#B99A69] shrink-0" aria-hidden="true" />
                  <span>{BRAND.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Champagne-Framed Consultation Form */}
          <div className="lg:col-span-7 bg-[#FFFBF7] border border-[#B99A69]/60 rounded-xl p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="py-2 space-y-6">
                <div className="flex items-start gap-3 text-[#49352E]">
                  <CheckCircle2 className="w-6 h-6 text-[#B99A69] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <h2 className="font-serif text-3xl font-medium text-[#49352E]">
                      Consulta lista para enviar
                    </h2>
                    <p className="text-sm text-[#6E564D]">
                      Preparamos tu mensaje personalizado con tus datos para que lo envíes
                      directamente al WhatsApp de {BRAND.professional}.
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-[#EBCBCB]/45 border border-[#D9A5A5]/70 p-5 space-y-2 text-sm text-[#49352E]">
                  <p>
                    <span className="font-medium">Nombre:</span> {form.name}
                  </p>
                  <p>
                    <span className="font-medium">Servicio de interés:</span> {form.service}
                  </p>
                  <p>
                    <span className="font-medium">Mensaje:</span> {form.message}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(customWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F7EFE7] bg-[#49352E] hover:bg-[#382822] border border-[#B99A69]/65 rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#EBCBCB] shrink-0" aria-hidden="true" />
                    <span>Enviar consulta por WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="min-h-[48px] inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#49352E] bg-[#F7EFE7] hover:bg-[#E7D5BC]/60 border border-[#B99A69]/60 rounded-sm transition-colors cursor-pointer"
                  >
                    Editar mensaje
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1.5 border-b border-[#B99A69]/35 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B99A69]">
                    Atención personalizada
                  </p>
                  <h2 className="font-serif text-3xl font-medium text-[#49352E]">
                    Formulario de consulta
                  </h2>
                  <p className="text-sm text-[#6E564D]">
                    Cuéntanos qué servicio te interesa y recibe orientación directa.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-medium text-[#49352E]"
                  >
                    Nombre
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Tu nombre completo"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm bg-[#F7EFE7] text-[#49352E] placeholder:text-[#6E564D]/70 border border-[#B99A69]/55 rounded-sm focus:border-[#49352E] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-[#9E4B3E] font-medium">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-medium text-[#49352E]"
                  >
                    Servicio de interés
                  </label>
                  <select
                    id="booking-service"
                    value={form.service}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, service: e.target.value }));
                      if (errors.service)
                        setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm bg-[#F7EFE7] text-[#49352E] border border-[#B99A69]/55 rounded-sm focus:border-[#49352E] focus:outline-none"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.title}>
                        {cat.title}
                      </option>
                    ))}
                    <option value="Experiencia de bienestar personalizada">
                      Experiencia de bienestar personalizada
                    </option>
                  </select>
                  {errors.service && (
                    <p role="alert" className="text-xs text-[#9E4B3E] font-medium">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-message"
                    className="block text-sm font-medium text-[#49352E]"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="booking-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Cuéntanos qué tipo de experiencia buscas, dudas o si prefieres consultar disponibilidad en un rango de días."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 text-base sm:text-sm bg-[#F7EFE7] text-[#49352E] placeholder:text-[#6E564D]/70 border border-[#B99A69]/55 rounded-sm focus:border-[#49352E] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-[#9E4B3E] font-medium">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium text-[#F7EFE7] bg-[#49352E] hover:bg-[#382822] border border-[#B99A69]/65 rounded-sm transition-colors cursor-pointer"
                >
                  Preparar consulta para WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
