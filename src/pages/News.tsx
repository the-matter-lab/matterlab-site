import { news } from '../content';
import PageHero from '../components/PageHero';
import NewsCard from '../components/NewsCard';
import FeaturedNews from '../components/FeaturedNews';

export default function News() {
  return (
    <>
      <PageHero title="News" />
      <section className="section dots-bg news-section">
        <div className="container">
          <FeaturedNews />
          <div className="news-grid">
            {news.filter((n) => !n.featured).map((n, i) => (
              <NewsCard key={n.slug} item={n} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
