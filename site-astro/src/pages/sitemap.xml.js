import articles from '../content/articles.json';
import { site } from '../data/site';

export function GET() {
  const paths = ['/', '/work/', '/work/roamtrail/', '/work/roamtrail/case-study/', '/work/roamtrail/playbook/', '/work/roamtrail/product-management/', '/work/roamtrail/working-with-ai/', '/about/', '/writing/', '/contact/', ...articles.map((a) => `/writing/${a.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
