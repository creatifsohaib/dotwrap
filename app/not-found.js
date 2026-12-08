import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="bhero nf">
      <div className="wrap">
        <p className="head__k">
          <span className="head__n">404</span> Page not found
        </p>
        <h1 className="head__t">
          This page went to <span className="baila">the shredder</span>
        </h1>
        <Link className="btn-all" href="/blog">
          Back to the Journal
        </Link>
      </div>
    </section>
  );
}
