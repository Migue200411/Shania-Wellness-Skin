export type PageId =
  | 'inicio'
  | 'servicios'
  | 'experiencia'
  | 'galeria'
  | 'reservas';

export interface NavItem {
  id: PageId;
  path: string;
  label: string;
  pageTitle: string;
  metaTitle: string;
}

export type ServiceCategoryId = 'masoterapia' | 'facial' | 'corporal';

export interface ServiceCategory {
  id: ServiceCategoryId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
  catalogPlaceholderTitle: string;
  catalogPlaceholderCopy: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface GalleryItem {
  id: string;
  category: 'masoterapia' | 'facial' | 'espacios';
  categoryLabel: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspectClass?: string;
}

export const BRAND = {
  name: 'Shania Correa · Wellness Skin Body',
  shortName: 'Shania Wellness Skin',
  professional: 'Shania Correa',
  tagline: 'WELLNESS SKIN BODY',
  location: 'Barranquilla, Colombia',
  phoneDisplay: '+57 301 682 7615',
  whatsappBase: 'https://wa.me/573016827615',
  instagramHandle: '@shania_correa_wellness.skin',
  instagramUrl: 'https://www.instagram.com/shania_correa_wellness.skin/',
  logoTransparent: '/assets/aistudio/logo_shania_transparent.png',
  logoOriginal: '/assets/aistudio/image_2bee42c7.png',
  defaultWhatsAppMessage:
    'Hola, Shania. Vi tu página web y me gustaría conocer más sobre tus servicios y consultar disponibilidad para agendar una experiencia.',
  heroTitle: 'Tu bienestar merece un momento para ti',
  heroSubtitle:
    'Experiencias de bienestar personalizadas que conectan el cuidado de tu cuerpo con tu tranquilidad',
} as const;

export const IMAGES = {
  heroSanctuary: '/src/assets/images/hero_wellness_sanctuary_1796403510988.jpg',
  masoterapia: '/src/assets/images/service_masoterapia_1796403511636.jpg',
  facial: '/src/assets/images/service_cosmetologia_facial_1796403511648.jpg',
  corporal: '/src/assets/images/service_cosmetologia_corporal_1796403511935.jpg',
  atmosphere: '/src/assets/images/experience_atmosphere_1796403512633.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'inicio',
    path: '/inicio',
    label: 'Inicio',
    pageTitle: 'Inicio',
    metaTitle: 'Shania Correa | Wellness Skin Body · Barranquilla',
  },
  {
    id: 'servicios',
    path: '/servicios',
    label: 'Servicios',
    pageTitle: 'Servicios',
    metaTitle: 'Servicios | Shania Correa Wellness Skin Body',
  },
  {
    id: 'experiencia',
    path: '/experiencia',
    label: 'Experiencia',
    pageTitle: 'Nuestra Experiencia',
    metaTitle: 'Nuestra Experiencia | Shania Correa Wellness Skin Body',
  },
  {
    id: 'galeria',
    path: '/galeria',
    label: 'Galería',
    pageTitle: 'Galería y Testimonios',
    metaTitle: 'Galería y Testimonios | Shania Correa Wellness Skin Body',
  },
  {
    id: 'reservas',
    path: '/reservas',
    label: 'Reservas',
    pageTitle: 'Reservas y Contacto',
    metaTitle: 'Reservas y Contacto | Shania Correa Wellness Skin Body',
  },
];

export function buildWhatsAppUrl(message: string = BRAND.defaultWhatsAppMessage): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'masoterapia',
    index: '01',
    title: 'Masoterapia profesional',
    subtitle: 'Pausa corporal y descanso consciente',
    description:
      'Sesiones dedicadas al descanso del cuerpo en un entorno tranquilo, pensadas para acompañar tu necesidad de pausa, alivio y desconexión del ritmo diario.',
    focusPoints: [
      'Atención individual adaptada a tu momento y ritmo',
      'Ambiente cálido diseñado para favorecer la calma',
      'Acompañamiento cercano antes y después de la sesión',
    ],
    catalogPlaceholderTitle: 'Catálogo de protocolos por confirmar',
    catalogPlaceholderCopy:
      'Espacio preparado para incorporar los nombres específicos de cada sesión, duraciones y detalles personalizados una vez definidos por Shania.',
    image: IMAGES.masoterapia,
    imageAlt: 'Aceite botánico, toallas de lino y piedras naturales para masoterapia profesional',
    whatsappMessage:
      'Hola, Shania. Vi tu página web y me gustaría consultar más información y disponibilidad sobre Masoterapia profesional.',
  },
  {
    id: 'facial',
    index: '02',
    title: 'Cosmetología facial',
    subtitle: 'Cuidado atento para la piel del rostro',
    description:
      'Rituales de cuidado facial orientados a respetar las necesidades particulares de tu piel, priorizando la suavidad, la higiene y una experiencia serena.',
    focusPoints: [
      'Valoración inicial personalizada según el estado de tu piel',
      'Técnicas cuidadosas y entorno confortable',
      'Orientación para el cuidado diario posterior a tu cita',
    ],
    catalogPlaceholderTitle: 'Protocolos faciales por actualizar',
    catalogPlaceholderCopy:
      'Espacio reservado para publicar los tratamientos faciales específicos, tiempos de sesión y beneficios confirmados de la marca.',
    image: IMAGES.facial,
    imageAlt: 'Cuenco cerámico, cuarzo rosa y sérum para ritual de cosmetología facial',
    whatsappMessage:
      'Hola, Shania. Vi tu página web y me gustaría consultar más información y disponibilidad sobre Cosmetología facial.',
  },
  {
    id: 'corporal',
    index: '03',
    title: 'Cosmetología corporal',
    subtitle: 'Armonía y cuidado integral del cuerpo',
    description:
      'Experiencias de cuidado corporal pensadas como un espacio propio para reconectar con tu cuerpo desde la atención profesional y el bienestar personal.',
    focusPoints: [
      'Sesiones enfocadas en tu comodidad y privacidad',
      'Atención detallada según tus objetivos personales',
      'Integración armónica entre cuidado corporal y calma',
    ],
    catalogPlaceholderTitle: 'Detalle de sesiones corporales por definir',
    catalogPlaceholderCopy:
      'Espacio listo para agregar los servicios corporales concretos, duración estimada y recomendaciones cuando la marca los incorpore.',
    image: IMAGES.corporal,
    imageAlt: 'Cepillo corporal de fibras naturales, arcilla mineral y bata de lino',
    whatsappMessage:
      'Hola, Shania. Vi tu página web y me gustaría consultar más información y disponibilidad sobre Cosmetología corporal.',
  },
];

export const EXPERIENCE_PILLARS = [
  {
    number: '01.',
    title: 'Atención personalizada',
    description:
      'Cada encuentro inicia escuchando cómo te sientes y qué buscas en tu momento de cuidado, adaptando la experiencia a tu ritmo sin prisas.',
  },
  {
    number: '02.',
    title: 'Cuidado profesional',
    description:
      'Protocolos realizados con criterio cosmetológico y dedicación en cada detalle, priorizando la seguridad, la limpieza y la comodidad en todo momento.',
  },
  {
    number: '03.',
    title: 'Espacios de relajación',
    description:
      'Texturas cálidas, luz suave y aromas serenos pensados para que desde el primer instante sientas tranquilidad y respiro.',
  },
  {
    number: '04.',
    title: 'Experiencias enfocadas en el bienestar',
    description:
      'Más allá de un procedimiento aislado, cada cita busca equilibrar el cuidado físico con una sensación genuina de calma personal.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'amb-1',
    category: 'espacios',
    categoryLabel: 'Espacios y ambientes',
    title: 'Atmósfera cálida de bienvenida',
    caption: 'Referencia visual ilustrativa del estilo luminoso, cálido y sereno de la marca.',
    image: IMAGES.heroSanctuary,
    imageAlt: 'Espacio cálido con ventanales, lino crema, piedra travertino y ramas de olivo',
  },
  {
    id: 'amb-2',
    category: 'espacios',
    categoryLabel: 'Espacios y ambientes',
    title: 'Cabina pensada para tu calma',
    caption: 'Referencia de ambiente íntimo con tonos crema, rosa empolvado y champagne.',
    image: IMAGES.atmosphere,
    imageAlt: 'Cabina de bienestar con camilla vestida en lino claro y ramas de olivo',
  },
  {
    id: 'amb-3',
    category: 'masoterapia',
    categoryLabel: 'Masoterapia',
    title: 'Elementos de descanso corporal',
    caption: 'Imagen ilustrativa: lino suave, aceites botánicos y pausa sensorial para masoterapia.',
    image: IMAGES.masoterapia,
    imageAlt: 'Aceite botánico y toallas enrolladas para sesión de masoterapia',
  },
  {
    id: 'amb-4',
    category: 'facial',
    categoryLabel: 'Cosmetología facial',
    title: 'Ritual de cuidado facial',
    caption: 'Imagen ilustrativa: cuarzo rosa, cerámica y texturas suaves inspiradas en el cuidado facial.',
    image: IMAGES.facial,
    imageAlt: 'Cuarzo rosa, sérum y cerámica artesanal para cuidado facial',
  },
  {
    id: 'amb-5',
    category: 'masoterapia',
    categoryLabel: 'Bienestar corporal',
    title: 'Texturas naturales y cuidado',
    caption: 'Inspiración estética ilustrativa para sesiones de cosmetología corporal.',
    image: IMAGES.corporal,
    imageAlt: 'Bata de lino waffle, arcilla mineral y cepillo natural',
  },
];
