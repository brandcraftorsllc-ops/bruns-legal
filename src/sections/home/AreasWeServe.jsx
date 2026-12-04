import { Link } from 'react-router-dom';
import Reveal from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { locations } from '../../data/navigation';

export default function AreasWeServe() {
  return (
    <section id="areas-we-serve" className="section section--bg section--areas">
      <div className="container-6xl">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Areas We Serve"
            title="Baldwin County, from the Eastern Shore to the beaches"
            intro="Fairhope, Daphne, Gulf Shores, Orange Beach, Foley and the towns along Highway 59 — the same direct representation, wherever you are."
          />
        </Reveal>
        <Reveal delay={0.06}>
          <nav className="area-pill" aria-label="Areas we serve">
            <ul className="area-pill__list">
              {locations.map((loc) => (
                <li key={loc.to} className="area-pill__item">
                  <Link to={loc.to} className="area-pill__link">{loc.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
