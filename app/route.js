// Homepage. Serves home/index.html (the dotwrap design, kept as plain HTML/CSS/JS so its scroll
// animations stay exactly as designed). The texts, lists and images in it are {{tokens}} filled from
// the content edited in /admin → "Home page" (Supabase table site_content), and the News carousel
// shows the latest blog posts.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getPosts } from '@/lib/posts';
import { supabase } from '@/lib/supabase';
import { SITE, categoryLabel } from '@/lib/site';
import { mergeHome } from '@/lib/home-content';
import { renderHome } from '@/lib/home-render';

export const dynamic = 'force-static';
export const revalidate = 60; // changes reach the homepage within a minute (or right away after an admin save)

const HEX = { papaye: '#FC622A', citron: '#CCEA2C', vert: '#A6E091', lavande: '#BCA8D1', rose: '#FAD2CF', noir: '#121414' };
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function getHomeContent() {
  if (!supabase) return mergeHome(null);
  const { data, error } = await supabase.from('site_content').select('data').eq('key', 'home').maybeSingle();
  if (error) console.error('[home] site_content', error.message); // e.g. supabase/home.sql not run yet: use the defaults
  return mergeHome(data?.data);
}

export async function GET() {
  const [template, content, allPosts] = await Promise.all([
    readFile(path.join(process.cwd(), 'home', 'index.html'), 'utf8'),
    getHomeContent(),
    getPosts(),
  ]);
  let html = renderHome(template, content);

  const count = Math.min(12, Math.max(1, parseInt(content.news.count, 10) || 6));
  const posts = allPosts.slice(0, count);
  if (posts.length) {
    // Same row shape the carousel script uses: [label, minutes, date, title, bg, fg, shape, href, image]
    const rows = posts.map((p) => {
      const bg = HEX[p.cover_bg] || HEX.papaye;
      const img = /^https?:\/\//i.test(p.cover_image || '') ? esc(p.cover_image) : '';
      return [
        esc(categoryLabel(p.category)),
        p.readTime,
        new Date(p.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        esc(p.title),
        bg,
        p.cover_bg === 'noir' ? HEX.papaye : HEX.noir,
        `sh-${p.cover_shape || 'star'}`,
        `/blog/${encodeURIComponent(p.slug)}`,
        img,
      ];
    });
    const json = JSON.stringify(rows).replace(/</g, '\\u003c');
    html = html.replace(/\/\*POSTS\*\/\[[\s\S]*?\]\/\*\/POSTS\*\//, () => json);
  }

  html = html.replaceAll('%SITE_URL%', SITE.url);
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
