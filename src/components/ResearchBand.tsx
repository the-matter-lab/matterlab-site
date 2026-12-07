import type { Page } from '../content';

/** The row of research areas under a page title; each item jumps to its section on the same page. */
export default function ResearchBand({ items }: { items: NonNullable<Page['band']> }) {
  return (
    <nav className="rband" aria-label="Research areas">
      <div className="container rband-row" style={{ ['--n' as string]: items.length }}>
        {items.map((it) => (
          <a key={it.anchor} href={`#${it.anchor}`} className="rband-item">
            <img src={it.image} alt="" loading="lazy" />
            <span>{it.title}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
