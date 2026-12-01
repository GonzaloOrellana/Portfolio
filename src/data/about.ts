export interface StatItem {
  target: number;
  prefix: string;
  suffix: string;
  initial: string;
  label: string;
  delayClass: string;
}

export interface CertificateLink {
  href: string;
  title: string;
  ariaLabel: string;
}

export interface CourseItem {
  name: string;
  meta: string;
  certificates?: CertificateLink[];
}

export interface ExperienceItem {
  title: string;
  date: string;
  company: string;
  desc: string;
  icon: 'monitor' | 'code' | 'video';
}

export interface TestimonialItem {
  avatar: string;
  name: string;
  role: string;
  text: string;
}

export const stats: StatItem[] = [
  { target: 9, prefix: '+', suffix: '', initial: '+0', label: 'Proyectos Completados', delayClass: 'delay-100' },
  { target: 4, prefix: '+', suffix: '', initial: '+0', label: 'Testimonios de Clientes', delayClass: 'delay-200' },
  { target: 100, prefix: '', suffix: '%', initial: '0%', label: 'Clientes Satisfechos', delayClass: 'delay-300' },
];

export const courses: CourseItem[] = [
  {
    name: 'Análisis de Datos con Python',
    meta: 'Talento Tech — 2026',
    certificates: [
      {
        href: '/certificados/data-analytics-python.pdf',
        title: 'Ver certificado',
        ariaLabel: 'Ver certificado de Análisis de Datos con Python',
      },
    ],
  },
  {
    name: 'Business Intelligence',
    meta: 'Talento Tech — 2025',
    certificates: [
      {
        href: '/certificados/business-intelligence.pdf',
        title: 'Ver certificado',
        ariaLabel: 'Ver certificado de Business Intelligence',
      },
    ],
  },
  {
    name: 'Python Avanzado',
    meta: 'LinkedIn Learning — 2025',
    certificates: [
      {
        href: 'https://www.linkedin.com/learning/certificates/08371e333f656d505ca1b75e719efde6743c5e2eca83cd5578d2d779f4a3e44b',
        title: 'Ver certificado',
        ariaLabel: 'Ver certificado de Python Avanzado',
      },
    ],
  },
  {
    name: 'Iniciación con Python',
    meta: 'Talento Tech — 2025',
  },
  {
    name: 'Procesos de Negocio y ERP',
    meta: 'Exed Academy (UADE) — 2025',
    certificates: [
      {
        href: '/certificados/[Exed Academy] Certificado Procesos de Negocio y ERP_ La Clave de la Eficiencia Empresarial_Gonzalo Orellana.pdf',
        title: 'Procesos de Negocio y ERP',
        ariaLabel: 'Ver certificado de Procesos de Negocio y ERP',
      },
      {
        href: '/certificados/[Exed Academy] Certificado Introducción a SAP_Gonzalo Orellana.pdf',
        title: 'Introducción a SAP',
        ariaLabel: 'Ver certificado de Introducción a SAP',
      },
      {
        href: '/certificados/[Exed Academy] Certificado Introducción a SAP Activate_ Estructuración de proyectos SAP_Gonzalo Orellana.pdf',
        title: 'SAP Activate',
        ariaLabel: 'Ver certificado de Introducción a SAP Activate',
      },
      {
        href: '/certificados/[Exed Academy] Certificado Gestión de Proyectos para Principiantes_Gonzalo Orellana.pdf',
        title: 'Gestión de Proyectos',
        ariaLabel: 'Ver certificado de Gestión de Proyectos para Principiantes',
      },
      {
        href: '/certificados/[Exed Academy] Certificado Habilidades Interpersonales en el Mundo SAP_ Impulsa tu Carrera_Gonzalo Orellana (1).pdf',
        title: 'Habilidades Interpersonales SAP',
        ariaLabel: 'Ver certificado de Habilidades Interpersonales en el Mundo SAP',
      },
    ],
  },
  {
    name: 'Python Esencial',
    meta: 'LinkedIn Learning — 2024',
    certificates: [
      {
        href: 'https://www.linkedin.com/learning/certificates/531331b16ed8492b45f6ec934eb692b7e40a6b8bb28d492a4298dd44870da4dc?trk=share_certificate',
        title: 'Ver certificado',
        ariaLabel: 'Ver certificado de Python Esencial',
      },
    ],
  },
  {
    name: 'Introducción al Desarrollo Web',
    meta: 'Domestika — 2024',
  },
  {
    name: 'Introducción a JavaScript',
    meta: 'Domestika — 2024',
  },
];

export const experiences: ExperienceItem[] = [
  {
    title: 'Implementador',
    date: 'Presente',
    company: 'Dirección General de Sistemas de Información Sanitaria (DGSISAN)',
    desc: 'Participación en el proyecto de transformación digital de la salud pública, mediante la implementación de sistemas de información sanitaria (SIGEHOS) y acompañamiento a usuarios en la digitalización de procesos hospitalarios.',
    icon: 'monitor',
  },
  {
    title: 'Desarrollador de Software & Soluciones Tecnológicas Freelance',
    date: 'Presente',
    company: 'Trabajo Independiente',
    desc: 'Diseño y desarrollo de software a medida y soluciones tecnológicas para negocios y profesionales, desde el relevamiento de necesidades hasta la implementación.',
    icon: 'code',
  },
  {
    title: 'Editor de Video Freelance',
    date: 'Finalizado',
    company: 'Personal Trainer - España',
    desc: 'Edición de contenido dinámico de alto impacto para redes sociales, con foco principal en retención de audiencia, ritmo visual y fortalecimiento de marcas personales.',
    icon: 'video',
  },
];

export const testimonials: TestimonialItem[] = [
  {
    avatar: '/images/clientes/sebastian.webp',
    name: 'Sebastian',
    role: 'Fundador de Churn',
    text: '"Un genio Gonza, le expliqué lo que quería y entendió a la perfección. Me fue pasando bocetos para ver cómo iba quedando todo, si me gustaba o necesitaba alguna corrección. La landing page me sirvió mucho para mi negocio."',
  },
  {
    avatar: '/images/clientes/pablo.webp',
    name: 'Pablo Gago',
    role: 'Kinesiologo',
    text: '"La verdad que quedé muy conforme con la web. Se ve profesional, es clara y fácil de usar, que es fundamental para que los pacientes encuentren rápido la información. Me gustó mucho cómo transmite confianza y cercanía, algo clave en mi profesión. Siento que suma mucho a mi imagen profesional."',
  },
  {
    avatar: '/images/clientes/aisha.webp',
    name: 'Aisha',
    role: 'Modelo y Diseñadora',
    text: '"La verdad que me encantó el resultado de mi portfolio. Siento que la web refleja muy bien quién soy y mi estilo como modelo. Es súper clara y visual, lo que hace que mis trabajos se luzcan mucho más. Ahora siento que tengo un espacio propio donde puedo mostrar mi trabajo de forma profesional y atractiva."',
  },
];
