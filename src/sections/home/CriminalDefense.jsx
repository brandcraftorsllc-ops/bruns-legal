import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import Img from '../../components/Img';
import Reveal from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import ButtonGrid from '../../components/ButtonGrid';
import { criminalDefenseButtons } from '../../data/navigation';

export default function CriminalDefense() {
  return (
    <section id="criminal-defense" className="section section--navy">
      <div className="glow glow--top-right" aria-hidden="true" />
      <div className="container-6xl relative">
        <div className="criminal-grid">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Criminal Defense"
              title="Criminal defense that starts the day you call"
            />
            <p className="body-copy body-copy--dark mt-5">
              A charge is not a conviction, and the first decisions in a case often decide the rest. James Burns defends clients throughout Baldwin County from the first court date.
            </p>
            <ButtonGrid items={criminalDefenseButtons} tone="dark" label="Criminal defense services" />
          </Reveal>
          <Reveal delay={0.08}>
            <Img
              name="courtroom"
              alt="A warm Southern courtroom with an oak bench, law books and a brass desk lamp"
              className="courtroom-img"
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="hearing-card">
            <div>
              <div className="hearing-card__label">
                <span className="hearing-card__icon">
                  <Icon name="gavel" size={16} strokeWidth={1.8} />
                </span>
                <p className="hearing-card__eyebrow">Preliminary Hearings</p>
              </div>
              <h3 className="hearing-card__title">The first court date matters more than most people realize.</h3>
              <p className="hearing-card__text">
                A preliminary hearing is often the first real look at the State's case. It is where probable cause is tested, where weaknesses surface, and where a defense can set the tone for everything that follows. If you have a first appearance scheduled, do not wait until the week before.
              </p>
            </div>
            <div className="hearing-card__action">
              <Link to="/practice-areas/criminal-defense/preliminary-hearings" className="btn btn--navy btn--block-mobile">
                Ask About Your First Court Date
                <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
