import LeadForm from './LeadForm';
import { OFFERS } from '@/lib/site';

/** Inline offer box used inside and at the end of articles. */
export function OfferBox({ offer = 'quote', source, id, compact = false }) {
  const o = OFFERS[offer] || OFFERS.quote;
  return (
    <aside className={`offer${compact ? ' offer--compact' : ''}`} id={id} aria-label={o.kicker}>
      <div className="offer__art" aria-hidden="true">
        <i className="sh-star" />
        <i className="sh-circle" />
      </div>
      <p className="tag">{o.kicker}</p>
      <p className="offer__t">{o.title}</p>
      <p className="offer__x">{o.text}</p>
      <LeadForm
        kind={o.kind}
        source={source}
        button={o.button}
        withMessage={o.kind === 'quote' && !compact}
        withName={o.kind !== 'checklist' && !compact}
        done={o.kind === 'quote' ? 'Thanks! We’ll reply with a price within 24 hours.' : 'Done! Check your inbox.'}
      />
      <p className="offer__trust">No spam. Reply within 24 h. 4.9★ from 1,200+ print jobs.</p>
    </aside>
  );
}

/** Full-width quote section that sits above the footer on every page (#quote target for the nav button). */
export function QuoteSection() {
  return (
    <section className="qsec" id="quote" aria-labelledby="t-quote">
      <div className="wrap qsec__in">
        <div>
          <p className="head__k">
            <span className="head__n">★</span> Free quote · reply in 24 h
          </p>
          <h2 className="qsec__t" id="t-quote">
            Ready to <em>print it?</em>
          </h2>
          <ul className="qsec__pts">
            <li>Low minimum orders, from 50 pieces</li>
            <li>Free proof before anything goes to press</li>
            <li>Worldwide shipping, on time or we reprint</li>
          </ul>
        </div>
        <LeadForm
          kind="quote"
          source="footer-quote"
          button="Get my quote"
          withName
          withMessage
          done="Thanks! We’ll reply with a price within 24 hours."
          className="lead--light"
        />
      </div>
    </section>
  );
}
