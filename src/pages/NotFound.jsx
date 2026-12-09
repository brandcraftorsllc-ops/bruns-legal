import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import { siteConfig } from '../data/site';
import { practiceMenu } from '../data/navigation';

// 404 page in the same style as the inner pages (navy hero, gold label, link cards).
export default function NotFound() {
  const links = [
    { label: 'Home', to: '/' },
    { label: 'About James Burns', to: '/about' },
    { label: 'Practice Areas', to: '/practice-areas' },
    ...practiceMenu.map(({ label, to }) => ({ label, to })),
    { label: 'Areas We Serve', to: '/areas-we-serve' },
    { label: 'Contact', to: '/contact' },
  ];
  return (
    <main className="inner-page">
      <Seo path="/404" title="Page not found | James Burns" description="The page you are looking for does not exist." noindex />
      <section className="page-hero">
        <div className="glow glow--top-right" aria-hidden="true" />
        <div className="container-6xl page-hero__content">
          <p className="page-hero__label">Error 404</p>
          <h1 className="page-hero__title">This page could not be found</h1>
          <p className="page-hero__sub">The link may be out of date, or the address may have a typo. These pages can help you get where you were going.</p>
          <div className="page-hero__actions">
            <a href={siteConfig.phoneHref} className="btn btn--brass btn--hero">
              <Icon name="phone" size={16} strokeWidth={2} />
              Call {siteConfig.phone}
            </a>
            <Link to="/" className="btn btn--ghost-light">
              <Icon name="arrowLeft" size={16} strokeWidth={1.8} />
              Back to Home
            </Link>
          </div>
        </div>
      </section>
      <section className="section section--tight section--bg">
        <div className="container-6xl">
          <div className="help-card not-found-links">
            <h2 className="help-card__title">Popular pages</h2>
            <ul className="help-card__list">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="help-card__link">
                    {l.label}
                    <Icon name="arrowRight" size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
