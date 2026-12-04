import { Link } from 'react-router-dom';
import NavItem from './NavItem';
import { siteConfig } from '../data/site';
import { footerPracticeLinks, locations, mainNav } from '../data/navigation';

const exploreLinks = mainNav.filter((item) => !item.menu);

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-6xl">
        <div className="site-footer__grid">
          <div>
            <p className="site-footer__name">{siteConfig.name}</p>
            <p className="site-footer__tagline">{siteConfig.tagline}</p>
            <p className="site-footer__blurb">
              Family law and criminal defense for Baldwin County, Alabama — from the Eastern Shore to the beaches.
            </p>
            <div className="site-footer__contact">
              <a href={siteConfig.phoneHref} className="site-footer__phone">{siteConfig.phone}</a>
              <a href={`mailto:${siteConfig.email}`} className="site-footer__email">{siteConfig.email}</a>
            </div>
          </div>

          <div>
            <p className="site-footer__heading">Explore</p>
            <ul className="site-footer__list">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <NavItem item={item} className="site-footer__link" />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="site-footer__heading">Practice Areas</p>
            <ul className="site-footer__list">
              {footerPracticeLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="site-footer__link">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="site-footer__heading">Service Cities</p>
            <ul className="site-footer__list site-footer__list--cities">
              {locations.map((city) => (
                <li key={city.name}>
                  <Link to={city.to} className="site-footer__link">{city.name}</Link>
                </li>
              ))}
            </ul>
            <p className="site-footer__note">And all of Baldwin County</p>
          </div>
        </div>

        <div className="site-footer__legal">
          <p className="site-footer__disclaimer">
            Attorney advertising. Prior results do not guarantee a similar outcome. Contacting this firm does not create an attorney-client relationship.
          </p>
          <p className="site-footer__copyright">Copyright James Burns, Attorney at Law.</p>
        </div>
      </div>
    </footer>
  );
}
