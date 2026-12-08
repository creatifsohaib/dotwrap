// Creates a login that can only add blog posts (see supabase/editors.sql).
//   npm run create-editor -- editor@example.com 'a-strong-password'
// If the email already has an account, it is just given editor rights (password unchanged).
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
import { createClient } from '@supabase/supabase-js';

const [email, password] = process.argv.slice(2);
if (!email) {
  console.error("Usage: npm run create-editor -- editor@example.com 'a-strong-password'");
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

async function findUser(address) {
  for (let page = 1; ; page++) {
    const { data, error } = await db.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw error;
    const hit = data.users.find((u) => u.email?.toLowerCase() === address.toLowerCase());
    if (hit || data.users.length < 1000) return hit || null;
  }
}

let user = await findUser(email);
if (user) {
  console.log(`${email} already has an account, giving it editor rights.`);
} else {
  if (!password || password.length < 10) {
    console.error('Give a password of at least 10 characters for the new account.');
    process.exit(1);
  }
  const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) {
    console.error('Could not create the user:', error.message);
    process.exit(1);
  }
  user = data.user;
  console.log(`Created ${email}.`);
}

const { error } = await db.from('editors').upsert({ user_id: user.id });
if (error) {
  console.error('Could not add to editors:', error.message, '\nDid you run supabase/editors.sql?');
  process.exit(1);
}
console.log(`Done. ${email} can now log in at /admin and add blog posts.`);
