import { CATEGORY_ART } from '@/lib/home-assets';
import { CATEGORY_ARTS } from '@/lib/home-content';

export const hex = (v, fb) => (/^#[0-9a-f]{3,8}$/i.test(String(v || '').trim()) ? String(v).trim() : fb);
export const media = (v) => (/^(https?:\/\/|\/(?!\/))/i.test(String(v || '').trim()) ? String(v).trim() : '');
export const safeLink = (v) => (/^(https?:\/\/|\/(?!\/)|#|mailto:|tel:)/i.test(String(v || '').trim()) ? String(v).trim() : '');

/** One category card, same look as the homepage. Links to its detail page unless it has its own link. */
export default function CategoryCard({ it, i }) {
  const img = media(it.image);
  const art = !img && CATEGORY_ARTS.includes(it.art) ? CATEGORY_ART[it.art] : '';
  const href = safeLink(it.href) || `/categories/${it.slug}`;
  const pos = /^[\d.]+%\s+[\d.]+%$/.test(String(it.position || '').trim()) ? it.position.trim() : undefined;
  return (
    <li className="ccat" data-reveal style={{ '--i': i % 3 }}>
      <div className={`ccat__a${img ? ' ccat__a--img' : ''}`} style={{ '--bg': hex(it.bg, '#BCA8D1'), '--fg': hex(it.fg, '#121414') }}>
        <div className="ccat__top">
          <span>{String(i + 1).padStart(2, '0')}</span>
          <span>{it.label}</span>
        </div>
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="ccat__img" src={img} alt={it.alt || ''} loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
        )}
        {art && <div className="ccat__ill" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />}
        <div className="ccat__bot">
          <h2 className="ccat__n">
            <a className="ccat__link" href={href}>
              {it.name}
            </a>
            {it.count && <span className="ccat__m">{it.count}</span>}
          </h2>
          <span className="ccat__go" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </span>
        </div>
      </div>
    </li>
  );
}
