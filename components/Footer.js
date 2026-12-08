import Link from 'next/link';
import { CATEGORIES } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="pied" id="contact">
      <div className="pied__wrap">
        <div className="pied__sep" aria-hidden="true">
          <span className="pied__fil" />
          <span className="etoile pied__s" />
          <span className="pied__fil" />
        </div>
        <p className="pied__cap">
          <b>dotwrap</b> prints everything, on time, from a low minimum order.
        </p>
        <nav className="pied__cols" aria-label="Footer">
          <div className="pied__col">
            <p className="label">Journal</p>
            {Object.entries(CATEGORIES).map(([slug, c]) => (
              <Link key={slug} href={`/blog/category/${slug}`}>
                <i className="dot" style={{ background: c.color }} />
                {c.label}
              </Link>
            ))}
          </div>
          <div className="pied__col">
            <p className="label">About</p>
            <a href="/#team">About us</a>
            <a href="/#realisations">Work</a>
            <Link href="/blog">Journal</Link>
            <Link href="/blog/print-ready-file-checklist">File setup guide</Link>
          </div>
          <div className="pied__col">
            <p className="label">Locations</p>
            <span>London</span>
            <span>New York</span>
            <span>Dubai</span>
            <span>Singapore</span>
          </div>
          <div className="pied__col">
            <p className="label">Get in touch</p>
            <a href="#quote">Get a quote</a>
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
          </div>
        </nav>
        <div className="pied__logo" aria-hidden="true">
          dotwrap<i />
        </div>
        <div className="pied__bas">
          <p>© {new Date().getFullYear()} dotwrap.</p>
          <p className="pied__legal">
            <a href="#">Legal notice</a>
            <a href="#">Privacy policy</a>
            <a href="#">Terms of sale</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
