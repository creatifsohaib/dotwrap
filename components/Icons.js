export const Arrow = (props) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.7" />
  </svg>
);

export const ArrowLeft = (props) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
    <path d="M15 8H2M7 3L2 8l5 5" stroke="currentColor" strokeWidth="1.7" />
  </svg>
);

/** Coloured tile with a geometric shape, the same "art" language as the homepage cards. */
export function Cover({ post, className = '' }) {
  if (post.cover_image) {
    return (
      <div className={`cover ${className}`}>
        <img src={post.cover_image} alt="" loading="lazy" />
      </div>
    );
  }
  const bg = post.cover_bg || 'papaye';
  const ink = bg === 'noir' ? 'var(--papaye)' : 'var(--noir)';
  return (
    <div className={`cover ${className}`} style={{ background: `var(--${bg})` }} aria-hidden="true">
      <i className={`sh-${post.cover_shape || 'star'}`} style={{ background: ink }} />
    </div>
  );
}

export const Star = ({ className = '' }) => <span className={`etoile ${className}`} aria-hidden="true" />;
