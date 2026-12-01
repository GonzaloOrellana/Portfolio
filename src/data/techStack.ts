export interface TechItem {
  name: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  className?: string;
}

export const techStack: TechItem[] = [
  { name: 'HTML', alt: 'HTML5', src: '/images/tech/html-5.png', width: 48, height: 48 },
  { name: 'CSS', alt: 'CSS3', src: '/images/tech/css3.png', width: 48, height: 48 },
  { name: 'JavaScript', alt: 'JavaScript', src: '/images/tech/javascript.png', width: 48, height: 48 },
  { name: 'React', alt: 'React', src: '/images/tech/react-native.png', width: 48, height: 48 },
  { name: 'Python', alt: 'Python', src: '/images/tech/python.png', width: 48, height: 48 },
  { name: 'Google Sheets', alt: 'Google Sheets', src: '/images/tech/google-sheets.png', width: 48, height: 48 },
  { name: 'Looker Studio', alt: 'Looker Studio', src: '/images/tech/google-looker.png', width: 48, height: 48 },
  { name: 'SQL', alt: 'SQL', src: '/images/tech/sql.png', width: 48, height: 48 },
  { name: 'WordPress', alt: 'WordPress', src: '/images/tech/wordpress.png', width: 48, height: 48 },
  {
    name: 'Elementor',
    alt: 'Elementor',
    src: '/images/tech/elementor.png',
    width: 24,
    height: 24,
    className: 'tech-logo',
  },
  { name: 'Premiere Pro', alt: 'Adobe Premiere Pro', src: '/images/tech/adobe-premiere-pro.png', width: 48, height: 48 },
  { name: 'After Effects', alt: 'Adobe After Effects', src: '/images/tech/adobe-after-effects.png', width: 48, height: 48 },
];
