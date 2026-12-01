export interface ServiceStep {
  num: string;
  title: string;
  desc: string;
}

export interface ShortVideo {
  ariaLabel: string;
  videoSrc: string;
  thumbnail: string;
  thumbnailAlt: string;
}

export interface ServiceTool {
  name: string;
  alt: string;
  src: string;
}

export interface ServiceItem {
  slug: 'diseno-ui-ux' | 'desarrollo-web' | 'edicion-de-video';
  id: string;
  name: string;
  cardDesc: string;
  subtitle: string;
  icon: 'design' | 'web' | 'video';
  delayClass: string;
  includes: string[];
  steps: ServiceStep[];
  ctaDesc: string;
  tiktokUrl?: string;
  tools?: ServiceTool[];
  shorts?: ShortVideo[];
}

export const services: ServiceItem[] = [
  {
    slug: 'diseno-ui-ux',
    id: 'servicio-diseno',
    name: 'Diseño UI/UX',
    cardDesc:
      'Diseño de interfaces intuitivas y estéticas enfocadas en mejorar la experiencia del usuario y aumentar la retención de tu producto.',
    subtitle:
      'Diseño de interfaces intuitivas y estéticas enfocadas en mejorar la experiencia del usuario y aumentar la retención de tu producto.',
    icon: 'design',
    delayClass: 'delay-100',
    includes: [
      'Relevamiento de objetivos y público del negocio',
      'Diseño de interfaz responsiva adaptada a la identidad de tu marca',
      'Iteración en base a tu feedback hasta llegar al resultado ideal',
      'Entrega de sitio funcional, optimizado y listo para publicar',
    ],
    steps: [
      {
        num: '01',
        title: 'Entendimiento',
        desc: 'Conversamos sobre tu negocio, tus usuarios y lo que querés transmitir para definir la dirección visual.',
      },
      {
        num: '02',
        title: 'Diseño & Desarrollo',
        desc: 'Construyo la interfaz directamente en código, tomando decisiones de diseño en tiempo real para un resultado fluido y estético.',
      },
      {
        num: '03',
        title: 'Revisión',
        desc: 'Te muestro avances, recibo tu feedback y ajusto hasta que el resultado te represente al 100%.',
      },
    ],
    ctaDesc: 'Si necesitás dar presencia digital a tu marca o negocio, hablemos.',
  },
  {
    slug: 'desarrollo-web',
    id: 'servicio-web',
    name: 'Desarrollo Web',
    cardDesc:
      'Construcción de sitios web ultrarrápidos y 100% responsivos, utilizando tecnologías modernas para garantizar tu presencia digital.',
    subtitle:
      'Construcción de sitios web ultrarrápidos y 100% responsivos, utilizando tecnologías modernas para garantizar tu presencia digital.',
    icon: 'web',
    delayClass: 'delay-200',
    includes: [
      'Desarrollo Frontend',
      'Sitios 100% responsivos y adaptados a móviles',
      'Landing pages orientadas a captar clientes',
      'Integración de formularios de contacto, WhatsApp y redes sociales',
      'Buenas prácticas de SEO básico y estructura semántica',
      'Publicación del sitio y soporte post-entrega',
    ],
    steps: [
      {
        num: '01',
        title: 'Planificación',
        desc: 'Definimos los objetivos y la estructura del sitio. Te indico qué material necesito y organizamos todo antes de arrancar.',
      },
      {
        num: '02',
        title: 'Desarrollo',
        desc: 'Construyo el sitio con código limpio y responsivo, integrando formularios, WhatsApp y redes sociales según lo que tu negocio necesite.',
      },
      {
        num: '03',
        title: 'Entrega',
        desc: 'Publicamos juntos, revisamos que todo funcione correctamente y quedo disponible para soporte y ajustes post-lanzamiento.',
      },
    ],
    ctaDesc: 'Si necesitás dar presencia digital a tu marca o negocio, hablemos.',
  },
  {
    slug: 'edicion-de-video',
    id: 'servicio-video',
    name: 'Edición de Video',
    cardDesc:
      'Creación de contenido visual de ritmo alto y dinámico, estratégicamente diseñado para potenciar tu marca personal y redes sociales.',
    subtitle:
      'Creación de contenido visual de ritmo alto y dinámico, diseñado para potenciar tu marca personal y redes sociales.',
    icon: 'video',
    delayClass: 'delay-300',
    tiktokUrl: 'https://www.tiktok.com/@zaloedits',
    includes: [
      'Edición profesional para Reels, TikToks y YouTube Shorts',
      'Motion graphics y animaciones con After Effects',
      'Color grading cinematográfico',
      'Subtitulado dinámico y tipografía animada',
      'Diseño de sonido y sincronización musical',
      'Adaptación de formatos para cada plataforma',
    ],
    steps: [
      {
        num: '01',
        title: 'Briefing',
        desc: 'Entiendo tu marca, tu audiencia y el objetivo de cada pieza de contenido.',
      },
      {
        num: '02',
        title: 'Edición',
        desc: 'Corte dinámico, ritmo visual, efectos y corrección de color para máximo impacto.',
      },
      {
        num: '03',
        title: 'Entrega',
        desc: 'Exportación optimizada para cada plataforma con revisiones ilimitadas incluidas.',
      },
    ],
    tools: [
      { name: 'Premiere Pro', alt: 'Adobe Premiere Pro', src: '/images/tech/adobe-premiere-pro.png' },
      { name: 'After Effects', alt: 'Adobe After Effects', src: '/images/tech/adobe-after-effects.png' },
    ],
    shorts: [
      {
        ariaLabel: 'Reproducir edit de Daredevil',
        videoSrc: 'https://www.youtube.com/embed/gow5bxCCgts?autoplay=1&mute=0',
        thumbnail: '/images/miniaturas/daredevil-tiktok.webp',
        thumbnailAlt: 'Miniatura de edit de Daredevil',
      },
      {
        ariaLabel: 'Reproducir edit de Prep Meal',
        videoSrc: 'https://www.youtube.com/embed/JQf5VdtpiNk?autoplay=1&mute=0',
        thumbnail: '/images/miniaturas/prep-meal.webp',
        thumbnailAlt: 'Miniatura de edit de Prep Meal',
      },
      {
        ariaLabel: 'Reproducir edit de Entrenar con poco tiempo',
        videoSrc: 'https://www.youtube.com/embed/vqTOGQvUPN8?autoplay=1&mute=0',
        thumbnail: '/images/miniaturas/entrenar-poco-tiempo.webp',
        thumbnailAlt: 'Miniatura de edit de Entrenar con poco tiempo',
      },
      {
        ariaLabel: 'Reproducir edit de Batman',
        videoSrc: 'https://www.youtube.com/embed/gdTNRitK7ZQ?autoplay=1&mute=0',
        thumbnail: '/images/miniaturas/batman-tiktok.webp',
        thumbnailAlt: 'Miniatura de edit de Batman',
      },
    ],
    ctaDesc: 'Si necesitás un editor de video, hablemos.',
  },
];
