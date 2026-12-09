'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Arrow } from './Icons';

// Same menu as the homepage (lib/menu.js, edited in /admin → Home page → Top menu).
// The homepage is a separate HTML document (app/route.js), so links to it are plain <a> (full page load).
const isHome = (href) => href === '/' || href.startsWith('/#') || !href.startsWith('/');
const NavLink = ({ href, ...p }) => (isHome(href) ? <a href={href} {...p} /> : <Link href={href} {...p} />);
const DESKTOP = '(min-width:1061px) and (hover:hover)';

function Chevron() {
  return (
    <svg viewBox="0 0 10 6" fill="none">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Nav({ menu = [], cta = 'Get a quote' }) {
  const [pill, setPill] = useState(false);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const timer = useRef(0);
  const path = usePathname();

  useEffect(() => {
    const on = () => setPill(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSub(null);
  }, [path]);

  useEffect(() => {
    const close = () => setSub(null);
    const esc = (e) => {
      if (e.key === 'Escape') {
        setSub(null);
        setOpen(false);
      }
    };
    document.addEventListener('click', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', esc);
    };
  }, []);

  const hover = (i) => () => {
    if (!matchMedia(DESKTOP).matches) return;
    clearTimeout(timer.current);
    if (i === null) timer.current = setTimeout(() => setSub(null), 120);
    else setSub(i);
  };
  const active = (m) => m.href !== '/' && !m.href.startsWith('/#') && path.startsWith(m.href.split('#')[0]);

  return (
    <header className={`nav${pill ? ' is-pill' : ''}${open ? ' menu-open' : ''}`}>
      <div className="nav__bar">
        <a className="nav__logo" href="/" aria-label="dotwrap, back to home">
          dotwrap<i />
        </a>
        <div className="nav__right">
          <nav className="nav__links" aria-label="Main navigation">
            {menu.map((m, i) => (
              <div
                key={m.label}
                className={`nav__item${sub === i ? ' is-open' : ''}`}
                onMouseEnter={hover(i)}
                onMouseLeave={hover(null)}
              >
                <NavLink href={m.href} className={active(m) ? 'is-on' : ''}>
                  {m.label}
                </NavLink>
                <button
                  className="nav__sub-btn"
                  type="button"
                  aria-expanded={sub === i}
                  aria-label={`${m.label} submenu`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSub(sub === i ? null : i);
                  }}
                >
                  <Chevron />
                </button>
                <div className="sub">
                  {m.lead && <p className="sub__lead">{m.lead}</p>}
                  <ul>
                    {m.items.map((it) => (
                      <li key={it.href + it.title}>
                        <NavLink href={it.href} onClick={() => setOpen(false)}>
                          <span>
                            <span className="sub__t">
                              <i className="dot" style={{ background: it.color }} />
                              {it.title}
                            </span>
                            {it.text && <span className="sub__s">{it.text}</span>}
                          </span>
                          <svg className="sub__go" viewBox="0 0 16 16" fill="none">
                            <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
                          </svg>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </nav>
          <a className="btn-contact" href="#quote" data-cta="nav-quote" onClick={() => setOpen(false)}>
            {cta}
            <span className="ar">
              <Arrow />
            </span>
          </a>
          <button
            className="nav__burger"
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={(e) => {
              e.stopPropagation();
              setOpen((o) => !o);
            }}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
