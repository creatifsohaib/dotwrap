// Homepage. Serves home/index.html (the dotwrap design, kept as plain HTML/CSS/JS so its scroll
// animations stay exactly as designed) and fills the News carousel with the latest blog posts.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getPosts } from '@/lib/posts';
import { SITE, categoryLabel } from '@/lib/site';

export const dynamic = 'force-static';
export const revalidate = 60; // new posts reach the homepage within a minute

const HEX = { papaye: '#FC622A', citron: '#CCEA2C', vert: '#A6E091', lavande: '#BCA8D1', rose: '#FAD2CF', noir: '#121414' };
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export async function GET() {
  let html = await readFile(path.join(process.cwd(), 'home', 'index.html'), 'utf8');

  const posts = (await getPosts()).slice(0, 6);
  if (posts.length) {
    // Same row shape the carousel script already uses: [label, minutes, date, title, bg, fg, shape, href]
    const rows = posts.map((p) => {
      const bg = HEX[p.cover_bg] || HEX.papaye;
      return [
        esc(categoryLabel(p.category)),
        p.readTime,
        new Date(p.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        esc(p.title),
        bg,
        p.cover_bg === 'noir' ? HEX.papaye : HEX.noir,
        `sh-${p.cover_shape || 'star'}`,
        `/blog/${encodeURIComponent(p.slug)}`,
      ];
    });
    const json = JSON.stringify(rows).replace(/</g, '\\u003c');
    html = html.replace(/\/\*POSTS\*\/\[[\s\S]*?\]\/\*\/POSTS\*\//, () => json);
  }

  html = html.replaceAll('%SITE_URL%', SITE.url);
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
