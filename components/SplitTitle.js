// Title that rises word by word. *Starred words* use the handwritten font.
// Spaces sit between the word boxes: a space inside an inline-block box would be dropped.
export default function SplitTitle({ text }) {
  const parts = String(text || '').split(/(\*[^*]+\*)/).filter(Boolean);
  const words = parts.flatMap((p) =>
    p.startsWith('*') && p.endsWith('*') && p.length > 2
      ? [{ t: p.slice(1, -1), em: true }]
      : p.split(/\s+/).filter(Boolean).map((t) => ({ t }))
  );
  return words.flatMap((w, i) => [
    i ? ' ' : null,
    <span className="sw" key={i}>
      <span className={`sw__in${w.em ? ' baila' : ''}`} style={{ '--i': i }}>
        {w.t}
      </span>
    </span>,
  ]);
}
