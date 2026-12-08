import { supabase } from './supabase';
import { mergeHome } from './home-content';

/** Homepage content saved in /admin (Supabase site_content, key 'home') on top of the defaults. */
export async function getHomeContent() {
  if (!supabase) return mergeHome(null);
  const { data, error } = await supabase.from('site_content').select('data').eq('key', 'home').maybeSingle();
  if (error) console.error('[home] site_content', error.message); // e.g. supabase/home.sql not run yet: use the defaults
  return mergeHome(data?.data);
}
