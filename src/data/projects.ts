export interface ProjectCardItem {
  slug: string;
  name: string;
  desc: string;
  category: 'real' | 'academic';
  image: string;
  imageAlt: string;
  externalUrl?: string;
  wip?: boolean;
  wipTape?: string;
}

export const projects: ProjectCardItem[] = [
  {
    slug: 'axia',
    name: 'Axia',
    desc: 'Progressive Web Application',
    category: 'real',
    image: '/images/axia/axia-icono-app-claro.webp',
    imageAlt: 'Axia',
    wip: true,
    wipTape: '/images/axia/axia-cinta-construccion.webp',
  },
  {
    slug: 'pablo',
    name: 'Pablo Gago - Kinesiologo',
    desc: 'Landing page',
    category: 'real',
    image: '/images/webpablo/laptop.webp',
    imageAlt: 'Inicio del sitio de Pablo Gago en un navegador',
    externalUrl: 'https://pablo-gago.vercel.app/',
  },
  {
    slug: 'ucm-tracker',
    name: 'UCM Tracker',
    desc: 'Sitio Web',
    category: 'real',
    image: '/images/miniaturas/portada-ucm-tracker.webp',
    imageAlt: 'UCM Tracker',
    externalUrl: 'https://ucmtracker.vercel.app/',
  },
  {
    slug: 'focus',
    name: 'Focus',
    desc: 'Progressive Web Application',
    category: 'real',
    image: '/images/miniaturas/focus-app-portada.webp',
    imageAlt: 'Focus',
    externalUrl: 'https://focus-app-gamma-flax.vercel.app/',
  },
  {
    slug: 'churn',
    name: 'Churn',
    desc: 'Landing page',
    category: 'real',
    image: '/images/miniaturas/churn-mockup.webp',
    imageAlt: 'Churn',
    externalUrl: 'https://churnwebsite.vercel.app/',
  },
  {
    slug: 'aisha',
    name: 'Aisha Gago',
    desc: 'Portfolio',
    category: 'real',
    image: '/images/mockups/aisha-mockup.webp',
    imageAlt: 'Aisha',
    externalUrl: 'https://aishagagoportfolio.netlify.app/',
  },
  {
    slug: 'zalostore',
    name: 'ZaloStore',
    desc: 'E-commerce',
    category: 'real',
    image: '/images/mockups/zalostore-mockup.webp',
    imageAlt: 'ZaloStore',
    externalUrl: 'https://zalostore.vercel.app/',
  },
  {
    slug: 'techlab',
    name: 'TechLab Store',
    desc: 'E-commerce',
    category: 'academic',
    image: '/images/miniaturas/techlab-portada.webp',
    imageAlt: 'Inicio de la tienda online TechLab Store',
    externalUrl: 'https://gonzaloorellana.github.io/proyecto-final-ecommerce-Gonzalo-Orellana/',
  },
  {
    slug: 'generador',
    name: 'Generador de Contraseñas',
    desc: 'Programa para generar contraseñas',
    category: 'academic',
    image: '/images/mockups/logo-generador-contrasenas.webp',
    imageAlt: 'Generador de Contraseñas',
    externalUrl: 'https://github.com/GonzaloOrellana/GeneradorDeContrase-asPython',
  },
  {
    slug: 'inventario',
    name: 'Inventario Personal',
    desc: 'App de escritorio',
    category: 'academic',
    image: '/images/mockups/inventario-personal-1.webp',
    imageAlt: 'Inventario Personal',
    externalUrl: 'https://github.com/GonzaloOrellana/Inventario-personal-phyton-pyside6',
  },
];
