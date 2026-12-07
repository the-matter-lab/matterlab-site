import { Link, useParams } from 'react-router';
import { pages, areaByPage, publications } from '../content';
import PageHero from '../components/PageHero';
import Markdown from '../components/Markdown';
import PublicationItem from '../components/PublicationItem';
import ResearchBand from '../components/ResearchBand';
import NotFound from './NotFound';
import SoftwareCatalog from '../components/SoftwareCatalog';

export default function ContentPage() {
  const { slug = '' } = useParams();
  const page = pages[slug];
  if (!page) return <NotFound />;
  const area = areaByPage[slug];
  const areaPubs = area ? publications.filter((p) => p.area === area.id) : [];
  // Papers named in the page's own header (papers:), in the order given.
  const picked = (page.papers ?? []).map((t) => publications.find((p) => p.title === t)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageHero title={page.title} subtitle={page.subtitle} image={page.image} buttons={page.buttons} accent={area?.color} />
      {page.band?.length ? <ResearchBand items={page.band} /> : null}
      <section className="section light content-section">
        {slug === 'open-software-data' ? (
          <div className="container">
            <SoftwareCatalog introHtml={page.html} />
          </div>
        ) : (
          <div className="container narrow">
            <Markdown html={page.html} />
          </div>
        )}
      </section>
      {picked.length > 0 && (
        <section className="section light area-pubs">
          <div className="container narrow">
            <div className="section-head">
              <h2 className="display section-title dark">Selected papers</h2>
              <Link to="/publications" className="btn btn-dark">
                All publications
              </Link>
            </div>
            <ul className="pub-list">
              {picked.map((p) => (
                <PublicationItem key={p.title} pub={p} />
              ))}
            </ul>
          </div>
        </section>
      )}
      {area && areaPubs.length > 0 && (
        <section className="section light area-pubs">
          <div className="container narrow">
            <div className="section-head">
              <h2 className="display section-title dark">Recent papers</h2>
              <Link to={`/publications?area=${area.id}`} className="btn btn-dark">
                All {areaPubs.length} in {area.title}
              </Link>
            </div>
            <ul className="pub-list">
              {areaPubs.slice(0, 5).map((p) => (
                <PublicationItem key={p.title} pub={p} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
