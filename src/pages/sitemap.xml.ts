import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL('http://localhost:4321')).origin;
  const work = (await getCollection('work')).filter((w) => !w.data.placeholder);
  const paths = ['/', '/services/', '/services/seo-content-marketing/', '/services/copywriting/', '/services/website-design-development/', '/services/conversion-rate-optimisation/', '/work/', '/contact/', ...work.map((w) => `/work/${w.id}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
