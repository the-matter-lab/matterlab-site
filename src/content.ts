/**
 * Typed access to everything in /content. Edit the files in /content, not this.
 */
import siteData from '../content/site.yaml';
import homeData from '../content/home.yaml';
import peopleData from '../content/people.yaml';
import publicationsData from '../content/publications.yaml';
import softwareData from '../content/software.yaml';
import patentsData from '../content/patents.yaml';
import areasData from '../content/research-areas.yaml';

export interface Link {
  label: string;
  url: string;
}
export interface NavItem extends Link {
  children?: Link[];
}
export interface Site {
  name: string;
  group: string;
  description: string;
  url: string;
  nav: NavItem[];
  navExtra?: Link[];
  footer: { title: string; address: string[]; button?: Link; buttons?: Link[]; social?: Link[] };
  social: { title: string; intro?: string; bluesky?: string };
}
export interface Home {
  hero: { title: string; text: string; image?: string; images?: string[] }[];
  research: { title: string; text: string; button?: Link };
  latestPublications: number;
  latestNews: number;
}
export interface Person {
  name: string;
  role?: string;
  email?: string;
  photo?: string;
  address?: string[];
  areas?: string[];
  links?: Link[];
}
export interface PeopleGroup {
  id: string;
  title: string;
  members: Person[];
}
export interface People {
  title: string;
  intro?: string;
  introHtml?: string;
  groups: PeopleGroup[];
  networks?: { id: string; title: string; text: string; url: string }[];
  alumni: { title: string; categories: { title: string; people: (string | { name: string; url: string })[] }[] };
}
export interface Publication {
  title: string;
  year: number;
  venue?: string;
  authors?: string;
  badge?: string | string[];
  area?: string;
  url?: string;
  scholar?: string;
  image?: string;
  citation?: string;
  citationHtml?: string;
  org?: string;
}
export interface ResearchArea {
  id: string;
  title: string;
  label: string;
  color: string;
  icon: string;
  badge?: string;
  page: string;
}
export interface MarkdownDoc {
  slug: string;
  title: string;
  html: string;
}
export interface Page extends MarkdownDoc {
  subtitle?: string;
  image?: string;
  buttons?: Link[];
  description?: string;
  band?: { title: string; anchor: string; image: string }[];
  papers?: string[];
}
export interface NewsItem extends MarkdownDoc {
  date?: string;
  source?: string;
  description?: string;
  image?: string;
  link?: string;
  featured?: boolean;
  /** order in the featured banner: 1 comes first */
  priority?: number;
  button?: string;
}

export const site = siteData as Site;
export const home = homeData as Home;
export const people = peopleData as People;
export const publications = publicationsData as Publication[];

// Who a paper belongs to, for the three buttons of the Publications page.
// Alán: every paper that names him (a paper with no author list is his: the list began as his).
// Varinia: every paper that names her. Matter Lab: Alán's from 2018 and Varinia's from 2025, the
// years each came to Toronto, minus anything done at another institution (see `org` below).
export const isAlan = (p: Publication) => !p.authors || /Aspuru/.test(p.authors);
export const isVarinia = (p: Publication) => !!p.authors && /Bernales/.test(p.authors);
// A paper carries `org` when the work was done somewhere other than Toronto (org: dow, org: harvard).
// It stays under its author's own button and never counts as the Matter Lab's, whatever its year.
export const isLab = (p: Publication) => !p.org && ((isAlan(p) && p.year >= 2018) || (isVarinia(p) && p.year >= 2025));
export const labPublications = publications.filter(isLab);

export interface Patent {
  title: string;
  year: number;
  number: string;
  status?: string;
  authors?: string;
  holder: 'alan' | 'varinia' | 'both';
  assignee?: string;
  org?: string;
  url?: string;
}
// Shown as a publication entry: the number and its status take the venue's place.
export const patents = (patentsData as Patent[]).map((p) => ({
  pub: { title: p.title, year: p.year, venue: [p.number, p.assignee, p.status].filter(Boolean).join(' · '), authors: p.authors, url: p.url } as Publication,
  alan: p.holder !== 'varinia',
  varinia: p.holder !== 'alan',
  elsewhere: !!p.org,
}));
export const patentIn = (scope: string, p: (typeof patents)[number]) =>
  scope === 'alan' ? p.alan : scope === 'varinia' ? p.varinia : !p.elsewhere && ((p.alan && p.pub.year >= 2018) || (p.varinia && p.pub.year >= 2025));
export const areas = areasData as ResearchArea[];
export const areaById = Object.fromEntries(areas.map((a) => [a.id, a])) as Record<string, ResearchArea>;
export const areaByPage = Object.fromEntries(areas.map((a) => [a.page, a])) as Record<string, ResearchArea>;

const pageModules = import.meta.glob<Page>('../content/pages/*.md', { eager: true, import: 'default' });
export const pages: Record<string, Page> = Object.fromEntries(Object.values(pageModules).map((p) => [p.slug, p]));

const newsModules = import.meta.glob<NewsItem>('../content/news/*.md', { eager: true, import: 'default' });
export const news: NewsItem[] = Object.values(newsModules).sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
export const newsBySlug: Record<string, NewsItem> = Object.fromEntries(news.map((n) => [n.slug, n]));

/** A news item gets its own page only when it has a body. */
export const hasNewsPage = (n: NewsItem) => n.html.trim().length > 0;

export function formatDate(iso?: string) {
  if (!iso) return '';
  const d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export interface SoftwareItem {
  name: string;
  desc: string;
  code?: string;
  site?: string;
  paper?: string;
  stars?: number;
  updated?: string;
  featured?: boolean;
}
export const software = softwareData as {
  categories: { id: string; title: string; items: SoftwareItem[] }[];
  datasets: { name: string; desc: string; url: string }[];
  spotlight: { name: string; title: string; year: number; cat: string; blurb: string; url?: string }[];
};
