import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'dist');
const CONTENT = path.join(ROOT, 'content', 'articles');

await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
await fs.cp(path.join(ROOT, 'index.html'), path.join(OUT, 'index.html'));
await fs.cp(path.join(ROOT, 'styles.css'), path.join(OUT, 'styles.css'));
await fs.cp(path.join(ROOT, 'app.js'), path.join(OUT, 'app.js'));
await fs.cp(path.join(ROOT, 'public'), path.join(OUT), { recursive: true });

const files = (await fs.readdir(CONTENT)).filter(f => f.endsWith('.md'));
const articles = [];

for (const file of files) {
  const raw = await fs.readFile(path.join(CONTENT, file), 'utf8');
  const parsed = matter(raw);
  const data = parsed.data;
  const slug = file.replace(/\.md$/, '');
  articles.push({
    slug,
    title: data.title || slug,
    date: data.date
      ? (data.date instanceof Date
         ? data.date.toISOString().slice(0, 10)
         : String(data.date))
      : '',
    category: data.category || 'Travel',
    location: data.location || 'Bali',
    author: data.author || 'BaliPress Desk',
    excerpt: data.excerpt || '',
    image: data.image || '',
    image_alt: data.image_alt || '',
    featured: Boolean(data.featured),
    editors_pick: Boolean(data.editors_pick),
    status: data.status || 'Published',
    source_name: data.source_name || '',
    source_url: data.source_url || '',
    body: marked.parse(parsed.content)
  });
}

articles.sort((a,b) => new Date(b.date) - new Date(a.date));
await fs.writeFile(path.join(OUT, 'articles.json'), JSON.stringify(articles, null, 2));

const bannerPath = path.join(ROOT, 'content', 'settings', 'promo-banner.json');
let promoBanner = { enabled: false, image: '', alt_text: '', destination_url: '', open_new_tab: true };
try {
  promoBanner = { ...promoBanner, ...JSON.parse(await fs.readFile(bannerPath, 'utf8')) };
} catch (error) {
  console.warn('Promotion banner settings not found; banner remains disabled.');
}
await fs.writeFile(path.join(OUT, 'promo-banner.json'), JSON.stringify(promoBanner, null, 2));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://balipress.net/</loc></url>
</urlset>`;
await fs.writeFile(path.join(OUT, 'sitemap.xml'), sitemap);
console.log(`Built BaliPress with ${articles.length} articles.`);
