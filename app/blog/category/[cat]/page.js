import { notFound } from 'next/navigation';
import BlogIndex from '@/components/BlogIndex';
import { getPosts } from '@/lib/posts';
import { CATEGORIES } from '@/lib/site';

export const revalidate = 60;

export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((cat) => ({ cat }));
}

export async function generateMetadata({ params }) {
  const { cat } = await params;
  const c = CATEGORIES[cat];
  if (!c) return {};
  return {
    title: c.label,
    description: `${c.label}: practical print advice from the dotwrap press floor.`,
    alternates: { canonical: `/blog/category/${cat}` },
  };
}

export default async function CategoryPage({ params }) {
  const { cat } = await params;
  if (!CATEGORIES[cat]) notFound();
  const posts = await getPosts({ category: cat });
  return <BlogIndex posts={posts} category={cat} />;
}
