import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createClient } from '@supabase/supabase-js';

// Called by /admin after a save so the blog and homepage update right away instead of within 60s.
// Only works for a logged-in editor.
export async function POST(req) {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!token || !url || !key) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const db = createClient(url, key, {
    auth: { persistSession: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  const { data: ok } = await db.rpc('is_editor');
  if (ok !== true) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  revalidatePath('/', 'layout'); // homepage news, /blog, categories, posts, sitemap, RSS
  return NextResponse.json({ ok: true });
}
