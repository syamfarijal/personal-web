import type { APIRoute } from 'astro';
import { getAbsoluteUrl, ROUTES } from '../data/seo';

export const prerender = true;

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = ROUTES.flatMap((route) => {
    const enUrl = getAbsoluteUrl(route.en);
    const idUrl = getAbsoluteUrl(route.id);
    const priority =
      route.key === 'home' ? '1.0' : route.key === 'roomio' || route.key === 'moneta' ? '0.9' : '0.8';

    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${idUrl}" />`,
    ].join('\n');

    return [
      `  <url>\n    <loc>${idUrl}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n${alternates}\n  </url>`,
      `  <url>\n    <loc>${enUrl}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n${alternates}\n  </url>`,
    ];
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
