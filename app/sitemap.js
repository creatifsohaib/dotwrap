import { getPosts } from '@/lib/posts';
import { CATEGORIES, SITE } from '@/lib/site';

export const revalidate = 300;

export default async function sitemap() {
  const posts = await getPosts();
  return [
    { url: `${SITE.url}/blog`, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE.url}/categories`, changeFrequency: 'weekly', priority: 0.8 },
    ...Object.keys(CATEGORIES).map((c) => ({ url: `${SITE.url}/blog/category/${c}`, changeFrequency: 'weekly', priority: 0.6 })),
    ...posts.map((p) => ({
      url: `${SITE.url}/blog/${p.slug}`,
      lastModified: p.updated_at || p.published_at,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}
