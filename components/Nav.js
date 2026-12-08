'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Arrow } from './Icons';

// The homepage is a separate HTML document (app/route.js), so links to it are plain <a> (full page load).
const LINKS = [
  { href: '/#expertises', label: 'Services' },
  { href: '/#realisations', label: 'Work' },
  { href: '/#team', label: 'About' },
  { href: '/blog', label: 'Journal' },
];

const NavLink = ({ href, ...p }) => (href.startsWith('/#') ? <a href={href} {...p} /> : <Link href={href} {...p} />);

export default function Nav() {
  const [pill, setPill] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setPill(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`nav${pill ? ' is-pill' : ''}${open ? ' menu-open' : ''}`}>
      <div className="nav__bar">
        <a className="nav__logo" href="/" aria-label="dotwrap, back to home">
          dotwrap<i />
        </a>
        <div className="nav__right">
          <nav className="nav__links" aria-label="Main navigation">
            {LINKS.map((l) => (
              <NavLink
                key={l.href}
                href={l.href}
                className={`nav__a${path.startsWith(l.href) && l.href !== '/' ? ' is-on' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <a className="btn-contact" href="#quote" data-cta="nav-quote">
            Get a quote
            <span className="ar">
              <Arrow />
            </span>
          </a>
          <button
            className="nav__burger"
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </div>
      <nav className="nav__sheet" aria-label="Mobile navigation" hidden={!open}>
        {LINKS.map((l) => (
          <NavLink key={l.href} href={l.href}>
            {l.label}
          </NavLink>
        ))}
        <a className="btn-contact" href="#quote" onClick={() => setOpen(false)} data-cta="menu-quote">
          Get a quote
          <span className="ar">
            <Arrow />
          </span>
        </a>
      </nav>
    </header>
  );
}
