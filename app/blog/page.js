import BlogIndex from '@/components/BlogIndex';
import { getPosts } from '@/lib/posts';

export const revalidate = 60; // new posts in Supabase show up within a minute, no redeploy

export const metadata = {
  title: 'Journal',
  description: 'Print tips from the press floor: packaging, signage, labels and promo print that actually sells.',
  alternates: { canonical: '/blog' },
};

export default async function BlogPage() {
  const posts = await getPosts();
  return <BlogIndex posts={posts} />;
}
