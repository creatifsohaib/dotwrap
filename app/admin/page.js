import PostEditor from '@/components/PostEditor';

export const metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <PostEditor />;
}
