import { supabase } from './supabase';
import { SEED_POSTS } from './seed-posts.mjs';
import { slugify } from './site';

function readTime(md = '') {
  return Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 220));
}

function normalize(p) {
  return { ...p, readTime: readTime(p.content) };
}

function seedList() {
  const now = Date.now();
  return SEED_POSTS.filter((p) => p.published && new Date(p.published_at).getTime() <= now)
    .sort((a, b) => new Date(b.published_at) - new Date(a.published_at))
    .map(normalize);
}

export async function getPosts({ category } = {}) {
  if (!supabase) {
    const all = seedList();
    return category ? all.filter((p) => p.category === category) : all;
  }
  let q = supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false });
  if (category) q = q.eq('category', category);
  const { data, error } = await q;
  if (error) {
    console.error('[posts] getPosts', error.message);
    return [];
  }
  return data.map(normalize);
}

export async function getPost(slug) {
  if (!supabase) return seedList().find((p) => p.slug === slug) || null;
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();
  if (error) console.error('[posts] getPost', error.message);
  return data ? normalize(data) : null;
}

export async function getRelated(post, n = 3) {
  const all = await getPosts();
  const others = all.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.category === post.category);
  return [...same, ...others.filter((p) => p.category !== post.category)].slice(0, n);
}

/** "## Heading" lines → table of contents. */
export function getToc(md = '') {
  return [...md.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1].replace(/[*_`]/g, '').trim();
    return { text, id: slugify(text) };
  });
}

/** Split the article roughly in half at an H2 so a CTA can sit in the middle. */
export function splitForCta(md = '') {
  const parts = md.split(/\n(?=## )/);
  if (parts.length < 4) return [md, ''];
  const mid = Math.ceil(parts.length / 2);
  return [parts.slice(0, mid).join('\n'), parts.slice(mid).join('\n')];
}
