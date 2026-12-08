import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// When the env vars are missing the site still runs on the local seed posts (lib/seed-posts.js).
export const supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
