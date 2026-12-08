'use client';

import { useEffect, useState } from 'react';
import { OFFERS } from '@/lib/site';
import { Arrow } from './Icons';

/**
 * Article-only helpers:
 *  - orange reading-progress bar at the top
 *  - slide-in offer card once the reader is ~55% through (dismissible, remembered)
 *  - sticky CTA bar on mobile
 */
export default function ReadingProgress({ offer = 'quote' }) {
  const [p, setP] = useState(0);
  const [toast, setToast] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const o = OFFERS[offer] || OFFERS.quote;

  useEffect(() => {
    setDismissed(localStorage.getItem('dw-toast-off') === '1');
    const body = document.querySelector('.post__body');
    const on = () => {
      if (!body) return;
      const r = body.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const v = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)));
      setP(v);
      if (v > 0.55) setToast(true);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);

  const close = () => {
    setDismissed(true);
    localStorage.setItem('dw-toast-off', '1');
  };

  return (
    <>
      <div className="progress" aria-hidden="true">
        <i style={{ transform: `scaleX(${p})` }} />
      </div>

      {toast && !dismissed && (
        <aside className="toast" aria-label={o.kicker}>
          <button className="toast__x" type="button" onClick={close} aria-label="Close">
            ×
          </button>
          <p className="tag">{o.kicker}</p>
          <p className="toast__t">{o.title}</p>
          <a className="lnk" href="#offer" onClick={close} data-cta="toast">
            {o.button} <Arrow />
          </a>
        </aside>
      )}

      <div className={`mbar${p > 0.08 ? ' is-on' : ''}`}>
        <span>{o.title}</span>
        <a className="btn-contact" href="#offer" data-cta="mobile-bar">
          {o.kicker}
          <span className="ar">
            <Arrow />
          </span>
        </a>
      </div>
    </>
  );
}
