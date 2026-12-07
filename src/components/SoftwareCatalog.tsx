import { useEffect, useState } from 'react';
import { software } from '../content';
import Markdown from './Markdown';

const COLORS: Record<string, string> = {
  agents: '#9FD3B8',
  generative: '#F2E0A0',
  sdl: '#B9C6EE',
  quantum: '#9ED8DC',
  electronic: '#F4B6CC',
  teaching: '#F3C9A8',
};

type Item = (typeof software.categories)[number]['items'][number];

function Links({ it }: { it: Item }) {
  return (
    <div className="sw-links">
      {it.code && (
        <a className="link-btn" href={it.code} target="_blank" rel="noopener noreferrer">
          Code ↗
        </a>
      )}
      {it.site && (
        <a className="link-btn" href={it.site} target="_blank" rel="noopener noreferrer">
          Website ↗
        </a>
      )}
      {it.paper && (
        <a className="link-btn" href={it.paper} target="_blank" rel="noopener noreferrer">
          Paper ↗
        </a>
      )}
    </div>
  );
}

const stars = (n?: number) => (n ? <span className="sw-stars" title="GitHub stars">★ {n.toLocaleString('en-US')}</span> : null);

const BADGES: Record<string, string> = {
  agents: '/images/badges/agents.svg',
  generative: '/images/badges/ai.svg',
  sdl: '/images/badges/self-driving-labs.svg',
  quantum: '/images/badges/quantum.webp',
  electronic: '/images/badges/electronic.svg',
  data: '/images/badges/energy.svg',
};
const CAT_TITLE: Record<string, string> = { data: 'Open data' };

/** The banner: one tool or dataset at a time, every 3 seconds; stops while the pointer or focus is on it. */
function Spotlight() {
  const slides = software.spotlight;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((k) => (k + 1) % slides.length), 3000);
    return () => clearInterval(t);
  }, [paused, slides.length]);
  const s = slides[i];
  const item = all.find((it) => it.name === s.name);
  const color = COLORS[s.cat] ?? '#CDB4E8';
  const catTitle = CAT_TITLE[s.cat] ?? software.categories.find((c) => c.id === s.cat)?.title;
  return (
    <section className="sw-spot" style={{ ['--c' as string]: color }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} aria-roledescription="carousel" aria-label="Spotlight">
      <div className="sw-spot-side">
        <img src={BADGES[s.cat]} alt="" />
        <span className="sw-spot-year">{s.year}</span>
      </div>
      <div className="sw-spot-body" key={s.name} aria-live={paused ? 'polite' : 'off'}>
        <span className="sw-cat">{catTitle}</span>
        <h2 className="display">{s.title}</h2>
        <p>{s.blurb}</p>
        <div className="sw-foot">
          {item ? stars(item.stars) : null}
          {item ? <Links it={item} /> : s.url ? <a className="link-btn" href={s.url}>Download →</a> : null}
        </div>
        <div className="sw-dots" role="tablist">
          {slides.map((x, k) => (
            <button key={x.name} role="tab" aria-selected={k === i} aria-label={x.title} className={k === i ? 'on' : ''} onClick={() => setI(k)} />
          ))}
        </div>
      </div>
    </section>
  );
}

const all = software.categories.flatMap((c) => c.items.map((it) => ({ ...it, cat: c.id, catTitle: c.title })));
const totalStars = all.reduce((s, it) => s + (it.stars ?? 0), 0);

function Stats() {
  return (
    <div className="sw-stats">
      <div><b>{all.length}</b><span>public code repositories</span></div>
      <div><b>{software.datasets.length}</b><span>public datasets</span></div>
      <div><b>{totalStars.toLocaleString('en-US')}</b><span>GitHub stars</span></div>
      <div><b>{software.categories.length}</b><span>research areas</span></div>
    </div>
  );
}

function Datasets() {
  return (
    <section className="sw-section">
      <h2 className="display sw-heading">Data</h2>
      <div className="sw-grid">
        {software.datasets.map((d) => (
          <a key={d.name} className="sw-card sw-data" href={d.url} target={d.url.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer">
            <h3>{d.name}</h3>
            <p>{d.desc}</p>
            <span className="link-btn">{d.url.includes('doi.org') ? 'DOI ↗' : 'Download →'}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** Featured tools, then one card grid per area. */
function Catalogue({ introHtml }: { introHtml?: string }) {
  const featured = all.filter((it) => it.featured);
  return (
    <>
      <Spotlight />
      {introHtml?.trim() && <Markdown html={introHtml} className="sw-intro" />}
      <Stats />
      <section className="sw-section">
        <h2 className="display sw-heading">Featured</h2>
        <div className="sw-featured">
          {featured.map((it) => (
            <div key={it.name} className="sw-card sw-feat" style={{ ['--c' as string]: COLORS[it.cat] }}>
              <span className="sw-cat">{it.catTitle}</span>
              <h3>{it.name}</h3>
              <p>{it.desc}</p>
              <div className="sw-foot">
                {stars(it.stars)}
                <Links it={it} />
              </div>
            </div>
          ))}
        </div>
      </section>
      {software.categories.map((c) => (
        <section key={c.id} className="sw-section" id={c.id}>
          <h2 className="display sw-heading">
            <span className="sw-dot" style={{ background: COLORS[c.id] }} />
            {c.title}
          </h2>
          <div className="sw-grid">
            {c.items.map((it) => (
              <div key={it.name} className="sw-card" style={{ ['--c' as string]: COLORS[c.id] }}>
                <h3>{it.name}</h3>
                <p>{it.desc}</p>
                <div className="sw-foot">
                  {stars(it.stars)}
                  <Links it={it} />
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <Datasets />
    </>
  );
}

export default function SoftwareCatalog({ introHtml }: { introHtml?: string }) {
  return (
    <div className="sw">
      <Catalogue introHtml={introHtml} />
    </div>
  );
}
