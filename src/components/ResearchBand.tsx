import type { Page } from '../content';

const V = (import.meta.env.VITE_BAND as string) || 'A';

/** The row of research areas under a page title; each item jumps to its section on the same page. */
export default function ResearchBand({ items }: { items: NonNullable<Page['band']> }) {
  return (
    <nav className={`rband rband-${V.toLowerCase()}`} aria-label="Research areas">
      <div className="container rband-row">
        {items.map((it) => (
          <a key={it.anchor} href={`#${it.anchor}`} className="rband-item" style={{ ['--tint' as string]: it.tint ?? '#fff' }}>
            <img src={it.image} alt="" loading="lazy" />
            <span>{it.title}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
