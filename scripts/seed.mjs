// Pushes lib/seed-posts.mjs into Supabase. Run once after creating the tables: `npm run seed`
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
import { createClient } from '@supabase/supabase-js';
import { SEED_POSTS } from '../lib/seed-posts.mjs';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false } });
const { error, data } = await db.from('posts').upsert(SEED_POSTS, { onConflict: 'slug' }).select('slug');
if (error) {
  console.error('Seed failed:', error.message);
  process.exit(1);
}
console.log(`Seeded ${data.length} posts:`, data.map((p) => p.slug).join(', '));
