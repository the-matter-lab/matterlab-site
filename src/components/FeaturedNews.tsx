import { useEffect, useState } from 'react';
import { news, type NewsItem } from '../content';
import SmartLink from './SmartLink';

/** The banner of the most important news: every news item with `featured: true`, one slide at a time. */
export const featuredNews: NewsItem[] = news.filter((n) => n.featured).sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99));

export default function FeaturedNews() {
  const [i, setI] = useState(0);
  const n = featuredNews.length;
  useEffect(() => {
    if (n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((k) => (k + 1) % n), 5000);
    return () => window.clearInterval(t);
  }, [n]);
  if (!n) return null;
  const item = featuredNews[i];
  return (
    <section className="featured-news" aria-label="Featured news">
      <div className="featured-slide" key={item.slug}>
        {item.image && <img className="featured-image" src={item.image} alt="" />}
        <div className="featured-body">
          <p className="featured-kicker">Featured</p>
          <h2 className="featured-title">{item.title}</h2>
          {item.description && <p className="featured-desc">{item.description}</p>}
          {item.link && (
            <SmartLink to={item.link} className="btn btn-accent">
              {item.button || 'Read more'}
            </SmartLink>
          )}
        </div>
      </div>
      {n > 1 && (
        <div className="featured-dots" role="tablist" aria-label="Featured news">
          {featuredNews.map((f, k) => (
            <button key={f.slug} role="tab" aria-selected={k === i} aria-label={f.title} className={k === i ? 'on' : ''} onClick={() => setI(k)} />
          ))}
        </div>
      )}
    </section>
  );
}
