import PostEditor from '@/components/PostEditor';

export const metadata = {
  title: 'Write a post',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <PostEditor />;
}
