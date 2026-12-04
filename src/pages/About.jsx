import { Link } from 'react-router-dom';
import GenImage from '../components/GenImage';
import HashLink from '../components/HashLink';
import Icon from '../components/Icon';
import Portrait from '../components/Portrait';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { aboutSeo } from '../data/pages';
import { siteConfig } from '../data/site';
import { aboutHelpGroups } from '../data/navigation';
import { approach, careerFacts, communityImages, educationAdmissions } from '../data/about';

export default function About() {
  return (
    <main className="about">
      <Seo {...aboutSeo} />

      {/* 1. Hero */}
      <section className="about-hero">
        <GenImage
          name="about-hero-bay"
          alt="Mobile Bay seen from the Fairhope Pier at golden hour"
          className="about-hero__bg"
          eager
        />
        <div className="about-hero__overlay" aria-hidden="true" />
        <div className="container-6xl about-hero__content">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">About</li>
            </ol>
          </nav>
          <p className="about-hero__label">About</p>
          <h1 className="about-hero__title">James M. Burns</h1>
          <p className="about-hero__sub">Attorney at Law, committed to the families and communities of Baldwin County, Alabama.</p>
        </div>
      </section>

      {/* 2. Meet James M. Burns */}
      <section className="section section--bg" aria-labelledby="meet-heading">
        <div className="container-6xl why-grid about-meet">
          <Reveal className="why-grid__portrait about-meet__portrait">
            <Portrait eager />
          </Reveal>
          <Reveal delay={0.08} className="why-grid__copy">
            <p className="eyebrow">Meet James M. Burns</p>
            <h2 id="meet-heading" className="display-h2">Committed to the Community</h2>
            <div className="why-copy">
              <p>
                James Burns is a lifelong resident of the Gulf Coast region. Born in Mobile and raised in Pensacola, he began his career working for the State of Florida in criminal litigation from 1996 to 1999.
              </p>
              <p>
                Now, more than 20 years later, he is committed to helping people facing difficult legal issues here in Baldwin County, Alabama. Mr. Burns knows the judges, prosecutors and lawyers in these communities, and that knowledge of the local courts is a real advantage for clients facing especially challenging legal situations.
              </p>
              <p>
                He represents individuals and families in family law and criminal defense matters, from divorce and child custody to DUI defense, drug charges and preliminary hearings. Whether the right path is negotiation or trial, he is straightforward with every client about where they stand and what comes next.
              </p>
            </div>
            <div className="about-actions">
              <a href={siteConfig.phoneHref} className="btn btn--navy btn--track16">
                <Icon name="phone" size={16} strokeWidth={1.8} />
                Call for a Free Consultation
              </a>
              <HashLink hash="contact" className="btn btn--outline btn--track16">
                Contact Us
                <Icon name="arrowRight" size={16} />
              </HashLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Career at a glance */}
      <section className="section section--sand-45 section--bordered-y" aria-labelledby="career-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">Background</p>
              <h2 id="career-heading" className="section-heading__title">Career at a Glance</h2>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <ol className="timeline">
              {careerFacts.map((f) => (
                <li key={f.text} className="timeline__item">
                  <span className="timeline__dot" aria-hidden="true" />
                  <span className="timeline__label">{f.label}</span>
                  <span className="timeline__text">{f.text}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 4. His approach */}
      <section className="section section--bg" aria-labelledby="approach-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">How He Works</p>
              <h2 id="approach-heading" className="section-heading__title">His Approach</h2>
            </div>
          </Reveal>
          <ul className="approach-grid">
            {approach.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="approach-card">
                    <span className="approach-card__icon">
                      <Icon name={a.icon} size={20} strokeWidth={1.6} />
                    </span>
                    <h3 className="approach-card__title">{a.title}</h3>
                    <p className="approach-card__text">{a.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Education and admissions */}
      <section className="section section--tight section--sand-45 section--bordered-y" aria-labelledby="education-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="edu-card">
              <h2 id="education-heading" className="edu-card__title">Education &amp; Admissions</h2>
              <dl className="edu-card__list">
                {educationAdmissions.map((e) => (
                  <div key={e.label} className="edu-card__row">
                    <dt>{e.label}</dt>
                    <dd>
                      {e.value.map((line) => (
                        <span key={line} className="edu-card__line">{line}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Community and local roots */}
      <section className="section section--bg" aria-labelledby="community-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">Local Roots</p>
              <h2 id="community-heading" className="section-heading__title">Community and Local Roots</h2>
              <p className="section-heading__intro">
                Baldwin County is more than where James practices law. It is the community he is committed to serving, from the bay in Fairhope to the beaches of Gulf Shores and Orange Beach.
              </p>
            </div>
          </Reveal>
          <ul className="community-row">
            {communityImages.map((img, i) => (
              <li key={img.name}>
                <Reveal delay={i * 0.05}>
                  <figure className="community-tile">
                    <GenImage name={img.name} alt={img.alt} className="community-tile__img" />
                    <figcaption className="community-tile__caption">{img.caption}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. How can we help */}
      <section className="section section--sand-45 section--bordered-y" aria-labelledby="help-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">Practice Areas</p>
              <h2 id="help-heading" className="section-heading__title">How Can We Help?</h2>
            </div>
          </Reveal>
          <div className="help-grid">
            {aboutHelpGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.06} className="h-full">
                <div className="help-card">
                  <h3 className="help-card__title">{g.title}</h3>
                  <ul className="help-card__list">
                    {g.links.map((l) => (
                      <li key={l.to}>
                        <Link to={l.to} className="help-card__link">
                          {l.label}
                          <Icon name="arrowRight" size={14} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Call to action */}
      <section className="cta-band" aria-labelledby="cta-heading">
        <div className="glow glow--top-right" aria-hidden="true" />
        <div className="container-6xl cta-band__inner">
          <Reveal>
            <h2 id="cta-heading" className="display-h2 display-h2--dark cta-band__title">Facing a Legal Issue? Let&rsquo;s Talk.</h2>
            <p className="cta-band__text">Tell us what is going on and we will help you understand your options.</p>
            <div className="cta-band__actions">
              <a href={siteConfig.phoneHref} className="btn btn--brass btn--hero">
                <Icon name="phone" size={16} strokeWidth={2} />
                Call {siteConfig.phone}
              </a>
              <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn--ghost-light">
                Request a Free Consultation
                <Icon name="arrowRight" size={16} strokeWidth={1.8} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
