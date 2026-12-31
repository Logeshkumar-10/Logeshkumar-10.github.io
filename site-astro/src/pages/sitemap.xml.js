import articles from '../content/articles.json';
import { site } from '../data/site';
import { dashboards } from '../data/dashboards';
import { updated } from '../data/roamtrail';

export function GET() {
  const paths = ['/', '/privacy/', '/work/', '/work/skills/', '/work/ipl/', ...dashboards.map((d) => `/work/dashboards/${d.slug}/`), '/work/report-suite/', '/work/report-suite/case-study/', '/work/report-suite/product-management/', '/work/report-suite/obsidian/', '/work/report-suite/working-with-ai/', '/work/report-suite/showcase/', '/work/roamtrail/', '/work/roamtrail/case-study/', '/work/roamtrail/launch/', '/work/roamtrail/product-management/', '/work/roamtrail/obsidian/', '/work/roamtrail/working-with-ai/', '/about/', '/writing/', '/contact/', ...articles.map((a) => `/writing/${a.slug}/`)];
  // lastmod only where the real date is known: articles and the RoamTrail pages.
  const rt = new Date(`${updated} UTC`).toISOString().slice(0, 10);
  const dated = Object.fromEntries(articles.map((a) => [`/writing/${a.slug}/`, a.modified ?? a.date]));
  const lastmod = (p) => { const d = p.startsWith('/work/roamtrail/') ? rt : dated[p]; return d ? `<lastmod>${d}</lastmod>` : ''; };
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${site.url}${p}</loc>${lastmod(p)}</url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
