import { people } from '../content';

/** The lab's wider communities (content/people.yaml: networks), as a line of pills under the People intro. */
export default function Networks() {
  const nets = people.networks ?? [];
  if (!nets.length) return null;
  return (
    <p className="net">
      <span className="net-kicker">Our networks</span>
      {nets.map((n) => (
        <a key={n.id} href={n.url} target="_blank" rel="noopener noreferrer" className={`net-pill net-${n.id}`} title={n.text}>
          {n.title} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </p>
  );
}
