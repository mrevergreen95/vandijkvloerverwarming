import type { APIRoute } from 'astro';
import { company, services, blogPosts } from '@/lib/data';

export const GET: APIRoute = async () => {
  const lastmod = new Date().toISOString().split('T')[0];

  const staticPages = ['/', '/over-ons', '/contact', '/privacy', '/algemene-voorwaarden', '/review'];
  const servicePages = services.map((s) => `/diensten/${s.slug}`);
  const blogPages = blogPosts.map((p) => `/blog/${p.slug}`);

  const all = [...staticPages, ...servicePages, ...blogPages];

  const urls = all
    .map((path) => {
      const priority = path === '/' ? '1.0' : '0.8';
      return `  <url>
    <loc>${company.domain}${path === '/' ? '/' : path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
