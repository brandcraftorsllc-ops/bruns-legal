import Icon from '../../components/Icon';
import Img from '../../components/Img';
import { siteConfig } from '../../data/site';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg">
        <Img
          name="hero-fairhope-pier"
          alt="Golden hour over Mobile Bay from the Fairhope Pier in Baldwin County, Alabama"
          className="fill"
          eager
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">Family Law &amp; Criminal Defense</p>
        <h1 className="hero__title">Protecting Families and Defending Your Rights in Baldwin County</h1>
        <p className="hero__lead">
          Family law and criminal defense representation for Fairhope, Daphne, Gulf Shores, Orange Beach, Foley and the surrounding communities.
        </p>
        <div className="hero__actions">
          <a href={siteConfig.phoneHref} className="btn btn--brass btn--hero">
            <Icon name="phone" size={16} strokeWidth={2} />
            Call for a Free Consultation
          </a>
          <a href="#practice-areas" className="btn btn--ghost-light">
            Our Practice Areas
            <Icon name="arrowRight" size={16} strokeWidth={1.8} />
          </a>
        </div>
        <div className="hero__rule" aria-hidden="true" />
        <p className="hero__serving">Serving Baldwin County, Alabama</p>
      </div>

    </section>
  );
}
