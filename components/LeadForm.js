'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Arrow } from './Icons';

/**
 * One form for every conversion point. `kind` says what the visitor asked for,
 * `source` says which CTA converted them (shows up in the lead_stats view in Supabase).
 */
export default function LeadForm({
  kind = 'newsletter',
  source,
  button = 'Subscribe',
  withName = false,
  withMessage = false,
  placeholder = 'Your email',
  done = "You're in. Check your inbox.",
  className = '',
  defaultMessage = '',
}) {
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const path = usePathname();

  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState('loading');
    setError('');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(form), kind, source, page_path: path }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong, please try again.');
      setState('done');
    } catch (err) {
      setError(err.message);
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <p className={`lead lead--done ${className}`} role="status">
        <span className="lead__ok" aria-hidden="true">✓</span>
        {done}
      </p>
    );
  }

  return (
    <form className={`lead ${withMessage ? 'lead--stack' : ''} ${className}`} onSubmit={submit} noValidate>
      {withName && (
        <label className="lead__f">
          <span className="sr-only">Your name</span>
          <input name="name" type="text" placeholder="Your name" autoComplete="name" />
        </label>
      )}
      <label className="lead__f">
        <span className="sr-only">Email</span>
        <input name="email" type="email" required placeholder={placeholder} autoComplete="email" />
      </label>
      {withMessage && (
        <label className="lead__f">
          <span className="sr-only">What do you need printed?</span>
          <textarea
            name="message"
            rows={3}
            defaultValue={defaultMessage}
            placeholder="What do you need printed? Quantity, size, deadline…"
          />
        </label>
      )}
      <input className="lead__hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="lead__btn" type="submit" disabled={state === 'loading'}>
        {state === 'loading' ? 'Sending…' : button}
        <span className="ar">
          <Arrow />
        </span>
      </button>
      {error && (
        <p className="lead__err" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
