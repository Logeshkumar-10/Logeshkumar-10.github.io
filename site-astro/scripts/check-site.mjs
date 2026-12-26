// Fails the build on broken internal links or pages nothing links to.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1').replace(/%20/g, ' ');

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : join(dir, e.name)));
const pages = walk(dist).filter((f) => f.endsWith('.html'));
const route = (f) => '/' + relative(dist, f).replaceAll('\\', '/').replace(/index\.html$/, '');
const linked = new Set(['/', '/404.html']);
const errors = [];

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  // Redirect stubs for old addresses and the 404 page are reached from outside, not from links.
  if (html.includes('http-equiv="refresh"')) { linked.add(route(page)); continue; }
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const [path, hash] = url.split('#');
    let file = join(dist, decodeURIComponent(path));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) errors.push(`${route(page)}: broken link ${url}`);
    else if (hash && file.endsWith('.html') && !readFileSync(file, 'utf8').includes(`id="${hash}"`)) errors.push(`${route(page)}: missing anchor ${url}`);
    if (path !== route(page)) linked.add(path);
  }
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${route(page)}: ${h1} h1 elements`);
  if (/[–—]/.test(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ''))) errors.push(`${route(page)}: has an em or en dash`);
}
for (const page of pages) if (!linked.has(route(page))) errors.push(`${route(page)}: nothing links to this page`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`check-site: ${pages.length} page(s) passed.`);
