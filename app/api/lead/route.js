import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

const KINDS = new Set(['newsletter', 'quote', 'checklist', 'samples']);
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clip = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : null) || null;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "company" field.
  if (body.company) return NextResponse.json({ ok: true });

  const email = clip(body.email, 254)?.toLowerCase();
  if (!email || !EMAIL.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const lead = {
    email,
    name: clip(body.name, 120),
    message: clip(body.message, 4000),
    kind: KINDS.has(body.kind) ? body.kind : 'newsletter',
    source: clip(body.source, 120),
    page_path: clip(body.page_path, 300),
  };

  if (!supabase) {
    console.log('[lead] Supabase not configured, lead not stored:', lead);
    return NextResponse.json({ ok: true });
  }

  const { error } = await supabase.from('leads').insert(lead);
  if (error) {
    console.error('[lead]', error.message);
    return NextResponse.json({ error: 'Something went wrong, please try again.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
