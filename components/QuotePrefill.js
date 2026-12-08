'use client';

import { useEffect } from 'react';

// Clicking a link with data-product (category cards) pre-fills the quote form at the bottom of the page.
export default function QuotePrefill() {
  useEffect(() => {
    const on = (e) => {
      const a = e.target.closest('a[data-product]');
      if (!a) return;
      const msg = document.querySelector('#quote textarea[name="message"]');
      if (msg && !msg.value.trim()) msg.value = `I'd like a quote for ${a.dataset.product}: `;
      setTimeout(() => document.querySelector('#quote input[type="email"]')?.focus({ preventScroll: true }), 700);
    };
    document.addEventListener('click', on);
    return () => document.removeEventListener('click', on);
  }, []);
  return null;
}
