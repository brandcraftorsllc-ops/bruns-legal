import ButtonGrid from '../../components/ButtonGrid';
import GenImage from '../../components/GenImage';
import Reveal from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import { familyLawButtons } from '../../data/navigation';

export default function FamilyLaw() {
  return (
    <section id="family-law" className="section section--sand-45 section--bordered-y">
      <div className="container-6xl split-grid">
        <Reveal>
          <div className="family-media">
            <div className="family-media__corner" aria-hidden="true" />
            <GenImage
              name="family-law-couple"
              alt="A husband and wife standing apart near a window, both looking sad and reflective"
              className="family-media__img"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <SectionHeading eyebrow="Family Law" title="Divorce and family law, handled with discretion" />
          <p className="body-copy mt-5">
            Divorce is rarely just a legal filing. James Burns represents clients through divorce and family law matters in Fairhope, Daphne and the surrounding Baldwin County communities.
          </p>
          <ButtonGrid items={familyLawButtons} label="Family law services" />
        </Reveal>
      </div>
    </section>
  );
}
