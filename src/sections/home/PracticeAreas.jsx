import { Link } from 'react-router-dom';
import GenImage from '../../components/GenImage';
import Icon from '../../components/Icon';
import Reveal from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { practiceAreas } from '../../data/site';

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="section section--bg">
      <div className="container-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Practice Areas"
            title="Focused on what matters most to a family"
            intro="Family law and criminal defense, handled directly by James Burns — with straight answers and a clear plan from the first conversation."
          />
        </Reveal>
        <ul className="photo-grid">
          {practiceAreas.map((area, i) => (
            <li key={area.title} className={area.featured ? 'photo-grid__featured' : undefined}>
              <Reveal delay={i * 0.04} className="h-full">
                <Link to={area.to} className={`photo-card ${area.featured ? 'photo-card--featured' : ''}`}>
                  <GenImage name={area.image} alt={area.alt} className="photo-card__img" />
                  <span className="photo-card__shade" aria-hidden="true" />
                  {area.featured && <span className="badge photo-card__badge">Key Service</span>}
                  <span className="photo-card__body">
                    <h3 className="photo-card__title">{area.title}</h3>
                    <span className="photo-card__text">{area.description}</span>
                    <span className="photo-card__more">
                      Learn More
                      <Icon name="arrowRight" size={14} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
