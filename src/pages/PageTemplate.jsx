import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Img from '../components/Img';
import PageImage from '../components/PageImage';
import PhotoCarousel from '../components/PhotoCarousel';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Seo from '../components/Seo';
import Contact from '../sections/home/Contact';
import { siteConfig } from '../data/site';
import { contentPages, getPage, linkFor } from '../content/registry';

// One data-driven template for every inner page (see src/content/schema.js).
// It reuses the Home/About design system: navy hero with breadcrumb and gold
// label, rounded cards with soft shadows, serif headings, Reveal animations
// and the About page CTA band. Header and footer come from SiteLayout.

const HELP_ICONS = ['user', 'messages', 'landmark', 'scale'];

/* ---------------------------------------------------------------- */
/* Shared sections                                                   */
/* ---------------------------------------------------------------- */

function Breadcrumb({ crumbs }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <ol>
        {crumbs.map((c, i) =>
          i === crumbs.length - 1 ? (
            <li key={c.path} aria-current="page">{c.name}</li>
          ) : (
            <li key={c.path}><Link to={c.path}>{c.name}</Link></li>
          ),
        )}
      </ol>
    </nav>
  );
}

function PageHero({ page }) {
  const consult =
    page.kind === 'contact' ? (
      <a href="#contact" className="btn btn--ghost-light">
        Free Consultation
        <Icon name="arrowRight" size={16} strokeWidth={1.8} />
      </a>
    ) : (
      <Link to="/contact" className="btn btn--ghost-light">
        Free Consultation
        <Icon name="arrowRight" size={16} strokeWidth={1.8} />
      </Link>
    );
  return (
    <section className="page-hero">
      <div className="glow glow--top-right" aria-hidden="true" />
      <div className="container-6xl page-hero__content">
        <Breadcrumb crumbs={page.crumbs} />
        <p className="page-hero__label">{page.label}</p>
        <h1 className="page-hero__title">{page.h1}</h1>
        <p className="page-hero__sub">{page.sub}</p>
        <div className="page-hero__actions">
          <a href={siteConfig.phoneHref} className="btn btn--brass btn--hero">
            <Icon name="phone" size={16} strokeWidth={2} />
            Call {siteConfig.phone}
          </a>
          {consult}
        </div>
      </div>
    </section>
  );
}

function Paragraphs({ text, className = 'page-copy' }) {
  return (
    <div className={className}>
      {text.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
}

function IntroSplit({ page, media }) {
  return (
    <section className="section section--bg" aria-labelledby="intro-heading">
      <div className={`container-6xl page-split ${page.flip ? 'page-split--flip' : ''}`}>
        <Reveal className="page-split__copy">
          <p className="eyebrow">{page.crumb}</p>
          <h2 id="intro-heading" className="display-h2">{page.introTitle}</h2>
          <Paragraphs text={page.intro} />
        </Reveal>
        <Reveal delay={0.08} className="page-split__media">
          {media || (
            <div className="page-media">
              <div className="family-media__corner" aria-hidden="true" />
              <PageImage slot={page.slug} use={page.image.use} alt={page.image.alt} icon={page.image.icon} className="page-media__img" />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Handles({ page }) {
  return (
    <section className="section section--sand-45 section--bordered-y" aria-labelledby="handles-heading">
      <div className="container-6xl">
        <Reveal>
          <div className="section-heading section-heading--center">
            <p className="eyebrow">{page.crumb}</p>
            <h2 id="handles-heading" className="section-heading__title">What We Handle</h2>
          </div>
        </Reveal>
        <ul className="handle-grid">
          {page.handles.map(([title, text], i) => (
            <li key={title}>
              <Reveal delay={(i % 4) * 0.04} className="h-full">
                <div className="handle-card">
                  <span className="handle-card__icon"><Icon name="check" size={15} strokeWidth={2.2} /></span>
                  <div>
                    <h3 className="handle-card__title">{title}</h3>
                    <p className="handle-card__text">{text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Helps({ page }) {
  return (
    <section className="section section--bg" aria-labelledby="help-heading">
      <div className="container-6xl">
        <Reveal>
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Approach</p>
            <h2 id="help-heading" className="section-heading__title">How James Can Help</h2>
          </div>
        </Reveal>
        <ul className={`approach-grid ${page.helps.length === 3 ? 'approach-grid--3' : ''}`}>
          {page.helps.map(([title, text], i) => (
            <li key={title}>
              <Reveal delay={i * 0.05} className="h-full">
                <div className="approach-card">
                  <span className="approach-card__icon">
                    <Icon name={HELP_ICONS[i % HELP_ICONS.length]} size={20} strokeWidth={1.6} />
                  </span>
                  <h3 className="approach-card__title">{title}</h3>
                  <p className="approach-card__text">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Steps({ steps, title = 'What To Expect', eyebrow = 'The Process', id = 'steps-heading' }) {
  return (
    <section className="section section--sand-45 section--bordered-y" aria-labelledby={id}>
      <div className="container-6xl">
        <Reveal>
          <div className="section-heading section-heading--center">
            <p className="eyebrow">{eyebrow}</p>
            <h2 id={id} className="section-heading__title">{title}</h2>
          </div>
        </Reveal>
        <ol className={`steps steps--${steps.length}`}>
          {steps.map(([t, text], i) => (
            <li key={t} className="steps__item">
              <Reveal delay={i * 0.05} className="h-full">
                <div className="steps__card">
                  <span className="steps__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="steps__title">{t}</h3>
                  <p className="steps__text">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function LocalBlock({ local, eyebrow = 'Baldwin County' }) {
  return (
    <section className="section section--navy local-block" aria-labelledby="local-heading">
      <div className="glow glow--bottom-left" aria-hidden="true" />
      <div className="container-6xl relative local-block__grid">
        <Reveal>
          <p className="eyebrow eyebrow--dark">{eyebrow}</p>
          <h2 id="local-heading" className="display-h2 display-h2--dark">{local.title}</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <Paragraphs text={local.text} className="page-copy page-copy--dark" />
        </Reveal>
      </div>
    </section>
  );
}

function Faq({ faq }) {
  return (
    <section className="section section--bg" aria-labelledby="faq-heading">
      <div className="container-6xl">
        <Reveal>
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-heading" className="section-heading__title">Frequently Asked Questions</h2>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="faq">
            {faq.map(([q, a]) => (
              <details key={q} className="faq__item">
                <summary className="faq__q">
                  <h3 className="faq__q-text">{q}</h3>
                  <span className="faq__icon" aria-hidden="true"><Icon name="plus" size={16} strokeWidth={1.8} /></span>
                </summary>
                <p className="faq__a">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LinkCards({ slugs, className = '' }) {
  return (
    <ul className={`link-grid ${className}`}>
      {slugs.map((slug, i) => {
        const l = linkFor(slug);
        return (
          <li key={slug}>
            <Reveal delay={(i % 4) * 0.04} className="h-full">
              <Link to={l.path} className="link-card">
                <span className="link-card__icon"><Icon name={l.icon || 'scale'} size={18} strokeWidth={1.6} /></span>
                <span className="link-card__title">{l.name}</span>
                {l.card && <span className="link-card__text">{l.card}</span>}
                <span className="link-card__more">
                  Learn More
                  <Icon name="arrowRight" size={14} />
                </span>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

function Related({ slugs, title = 'Related Services', eyebrow = 'Keep Reading' }) {
  return (
    <section className="section section--sand-45 section--bordered-y" aria-labelledby="related-heading">
      <div className="container-6xl">
        <Reveal>
          <div className="section-heading section-heading--center">
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="related-heading" className="section-heading__title">{title}</h2>
          </div>
        </Reveal>
        <LinkCards slugs={slugs} className={`link-grid--${Math.min(slugs.length, 4)}`} />
      </div>
    </section>
  );
}

function CtaBand() {
  return (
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
            <Link to="/contact" className="btn btn--ghost-light">
              Request a Free Consultation
              <Icon name="arrowRight" size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Page kinds                                                        */
/* ---------------------------------------------------------------- */

function ServiceBody({ page }) {
  return (
    <>
      <IntroSplit page={page} />
      <Handles page={page} />
      <Helps page={page} />
      <Steps steps={page.steps} />
      <LocalBlock local={page.local} />
      <Faq faq={page.faq} />
      <Related slugs={page.related} />
      <CtaBand />
    </>
  );
}

function PointsGrid({ points }) {
  return (
    <ul className={`approach-grid ${points.length === 3 ? 'approach-grid--3' : ''}`}>
      {points.map(([title, text], i) => (
        <li key={title}>
          <Reveal delay={i * 0.05} className="h-full">
            <div className="approach-card">
              <span className="approach-card__icon">
                <Icon name={HELP_ICONS[i % HELP_ICONS.length]} size={20} strokeWidth={1.6} />
              </span>
              <h3 className="approach-card__title">{title}</h3>
              <p className="approach-card__text">{text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function WhyLocal({ why }) {
  return (
    <section className="section section--bg" aria-labelledby="why-heading">
      <div className="container-6xl">
        <Reveal>
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Why Local Matters</p>
            <h2 id="why-heading" className="section-heading__title">{why.title}</h2>
            {why.text.map((p) => (
              <p key={p.slice(0, 40)} className="section-heading__intro">{p}</p>
            ))}
          </div>
        </Reveal>
        {why.points && <PointsGrid points={why.points} />}
      </div>
    </section>
  );
}

function HubBody({ page }) {
  return (
    <>
      <IntroSplit page={page} />
      {page.groups.map((g, i) => (
        <section
          key={g.title}
          className={`section ${i % 2 === 0 ? 'section--sand-45 section--bordered-y' : 'section--bg'}`}
          aria-labelledby={`group-${i}`}
        >
          <div className="container-6xl">
            <Reveal>
              <div className="section-heading section-heading--center">
                <p className="eyebrow">{g.eyebrow}</p>
                <h2 id={`group-${i}`} className="section-heading__title">{g.title}</h2>
                {g.intro && <p className="section-heading__intro">{g.intro}</p>}
              </div>
            </Reveal>
            <LinkCards slugs={g.slugs} className="link-grid--3" />
          </div>
        </section>
      ))}
      <WhyLocal why={page.why} />
      {page.faq && <Faq faq={page.faq} />}
      <CtaBand />
    </>
  );
}

function LocationBody({ page }) {
  const media = page.photos.length ? (
    <PhotoCarousel photos={page.photos} city={page.name} className="page-carousel" sizes="(min-width: 1024px) 560px, 100vw" />
  ) : (
    <div className="page-media">
      <div className="family-media__corner" aria-hidden="true" />
      <PageImage slot={page.slug} use={page.image?.use} alt={page.image.alt} icon={page.image.icon} className="page-media__img" />
    </div>
  );
  return (
    <>
      <IntroSplit page={page} media={media} />
      <section className="section section--sand-45 section--bordered-y" aria-labelledby="focus-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">Practice Focus in {page.name}</p>
              <h2 id="focus-heading" className="section-heading__title">{page.focus.title}</h2>
              <p className="section-heading__intro">{page.focus.text}</p>
            </div>
          </Reveal>
          <LinkCards slugs={page.focus.slugs} className={`link-grid--${Math.min(page.focus.slugs.length, 4)}`} />
        </div>
      </section>
      <section className="section section--bg" aria-labelledby="landmarks-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">Around {page.name}</p>
              <h2 id="landmarks-heading" className="section-heading__title">{page.landmarksTitle}</h2>
            </div>
          </Reveal>
          <ul className={`landmark-grid landmark-grid--${page.landmarks.length}`}>
            {page.landmarks.map((l, i) => (
              <li key={l.name}>
                <Reveal delay={i * 0.05} className="h-full">
                  <article className="landmark-card">
                    {l.image && (
                      <div className="landmark-card__media">
                        <Img name={l.image} alt={l.alt} className="landmark-card__img" sizes="(min-width: 1024px) 360px, 100vw" />
                      </div>
                    )}
                    <div className="landmark-card__body">
                      <h3 className="landmark-card__title">{l.name}</h3>
                      <p className="landmark-card__text">{l.text}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <LocalBlock local={page.local} eyebrow={`${page.name} and Baldwin County`} />
      <Faq faq={page.faq} />
      <Related slugs={page.related} title="Practice Pages for This Area" eyebrow="Get Help" />
      <CtaBand />
    </>
  );
}

function PracticeOverviewBody({ page }) {
  return (
    <>
      <section className="section section--bg" aria-labelledby="intro-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">{page.crumb}</p>
              <h2 id="intro-heading" className="section-heading__title">{page.introTitle}</h2>
              {page.intro.map((p) => (
                <p key={p.slice(0, 40)} className="section-heading__intro">{p}</p>
              ))}
            </div>
          </Reveal>
          <ul className="area-cards">
            {page.areas.map((a, i) => {
              const hub = getPage(a.slug);
              const l = linkFor(a.slug);
              return (
                <li key={a.slug}>
                  <Reveal delay={i * 0.05} className="h-full">
                    <article className="area-card">
                      <Link to={l.path} className="area-card__media" tabIndex={-1} aria-hidden="true">
                        <PageImage slot={a.slug} use={hub?.image.use} alt="" icon={hub?.image.icon} className="area-card__img" />
                      </Link>
                      <div className="area-card__body">
                        <h3 className="area-card__title"><Link to={l.path}>{l.name}</Link></h3>
                        <p className="area-card__text">{a.text}</p>
                        {a.links && (
                          <ul className="area-card__links">
                            {a.links.map((s) => {
                              const c = linkFor(s);
                              return (
                                <li key={s}><Link to={c.path} className="area-card__link">{c.name}</Link></li>
                              );
                            })}
                          </ul>
                        )}
                        <Link to={l.path} className="text-link area-card__more">
                          {a.cta}
                          <Icon name="arrowRight" size={14} />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <WhyLocal why={page.why} />
      <CtaBand />
    </>
  );
}

function AreasOverviewBody({ page }) {
  const cities = contentPages.filter((p) => p.kind === 'location');
  return (
    <>
      <section className="section section--bg" aria-labelledby="intro-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="section-heading section-heading--center">
              <p className="eyebrow">{page.crumb}</p>
              <h2 id="intro-heading" className="section-heading__title">{page.introTitle}</h2>
              {page.intro.map((p) => (
                <p key={p.slice(0, 40)} className="section-heading__intro">{p}</p>
              ))}
            </div>
          </Reveal>
          <ul className="city-grid">
            {cities.map((c, i) => {
              const [photo, alt] = c.cover || c.photos[0] || [];
              return (
                <li key={c.slug}>
                  <Reveal delay={(i % 3) * 0.05} className="h-full">
                    <Link to={c.path} className="photo-card city-card">
                      {photo ? (
                        <Img name={photo} alt={alt} className="photo-card__img city-card__img" sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" />
                      ) : (
                        <PageImage slot={c.slug} alt={c.image.alt} icon={c.image.icon} className="photo-card__img city-card__img" />
                      )}
                      <span className="photo-card__shade" aria-hidden="true" />
                      <span className="photo-card__body">
                        <h3 className="photo-card__title">{c.name}</h3>
                        <span className="photo-card__text">{c.card}</span>
                        <span className="photo-card__more">
                          {c.name} Page
                          <Icon name="arrowRight" size={14} />
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <LocalBlock local={page.local} eyebrow="Highway 59 and the Coast" />
      <CtaBand />
    </>
  );
}

function ContactBody({ page }) {
  return (
    <>
      <section className="section section--bg" aria-labelledby="intro-heading">
        <div className="container-6xl contact-intro">
          <Reveal>
            <p className="eyebrow">Getting Started</p>
            <h2 id="intro-heading" className="display-h2">{page.introTitle}</h2>
            <Paragraphs text={page.intro} />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="help-card contact-ready">
              <h3 className="help-card__title">{page.readyTitle}</h3>
              <ul className="contact-ready__list">
                {page.ready.map((r) => (
                  <li key={r}>
                    <Icon name="check" size={15} strokeWidth={2.2} />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <Contact />
      <section className="section section--tight section--bg" aria-labelledby="response-heading">
        <div className="container-6xl">
          <Reveal>
            <div className="response-note">
              <span className="response-note__icon"><Icon name="clock" size={20} strokeWidth={1.6} /></span>
              <div>
                <h2 id="response-heading" className="response-note__title">About response times</h2>
                <p className="response-note__text">{page.responseNote}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <Steps steps={page.after} title={page.afterTitle} eyebrow="Next Steps" />
    </>
  );
}

const BODIES = {
  service: ServiceBody,
  hub: HubBody,
  location: LocationBody,
  'practice-overview': PracticeOverviewBody,
  'areas-overview': AreasOverviewBody,
  contact: ContactBody,
};

export default function PageTemplate({ page }) {
  const Body = BODIES[page.kind];
  const service =
    page.kind === 'service' || page.kind === 'hub' || page.kind === 'location'
      ? { name: `${page.h1} | James M. Burns, Attorney at Law`, description: page.description, areaServed: page.areaServed }
      : undefined;
  return (
    <main className="inner-page">
      <Seo
        path={page.path}
        title={page.title}
        description={page.description}
        crumbs={page.crumbs}
        faq={page.faq}
        service={service}
      />
      <PageHero page={page} />
      <Body page={page} />
    </main>
  );
}
