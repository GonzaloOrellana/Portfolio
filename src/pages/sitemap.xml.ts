import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { services } from '../data/services';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://gonzaorellana.com.ar');
  const routes = [
    '/',
    '/sobre-mi/',
    '/servicios/',
    ...services.map((s) => `/servicios/${s.slug}/`),
    '/proyectos/',
    ...projects.map((p) => `/proyectos/${p.slug}/`),
    '/contacto/',
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map((path) => `  <url><loc>${new URL(path, base).href}</loc></url>`),
    '</urlset>',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
