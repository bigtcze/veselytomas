import type { APIRoute } from 'astro';
import { home, languages } from '../content';

export const GET: APIRoute = ({ site }) => {
  const urls = languages.map((lang) => `<url><loc>${new URL(home(lang), site)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    {
      headers: { 'Content-Type': 'application/xml' },
    },
  );
};
