import { getPosts } from '@/lib/posts';
import { CATEGORIES, SITE } from '@/lib/site';
import { getHomeContent } from '@/lib/home-data';
import { categoriesWithSlugs, worksWithSlugs } from '@/lib/home-content';

export const revalidate = 300;

export default async function sitemap() {
  const [posts, home] = await Promise.all([getPosts(), getHomeContent()]);
  return [
    { url: `${SITE.url}/blog`, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE.url}/categories`, changeFrequency: 'weekly', priority: 0.8 },
    ...categoriesWithSlugs(home.categories.items)
      .filter((c) => !String(c.href || '').trim())
      .map((c) => ({ url: `${SITE.url}/categories/${c.slug}`, changeFrequency: 'weekly', priority: 0.7 })),
    { url: `${SITE.url}/work`, changeFrequency: 'weekly', priority: 0.8 },
    ...worksWithSlugs(home.selected.items).map((w) => ({ url: `${SITE.url}/work/${w.slug}`, changeFrequency: 'monthly', priority: 0.7 })),
    ...Object.keys(CATEGORIES).map((c) => ({ url: `${SITE.url}/blog/category/${c}`, changeFrequency: 'weekly', priority: 0.6 })),
    ...posts.map((p) => ({
      url: `${SITE.url}/blog/${p.slug}`,
      lastModified: p.updated_at || p.published_at,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}
