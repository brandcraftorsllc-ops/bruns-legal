import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Seo from '../components/Seo';
import { siteConfig } from '../data/site';

// Template shared by every placeholder page (practice areas and locations).
export default function ComingSoonPage({ page }) {
  return (
    <main className="coming-soon">
      <Seo
        path={page.path}
        title={page.title}
        description={page.description}
        breadcrumb={page.breadcrumb || page.heading}
        noindex={page.noindex}
      />
      <p className="coming-soon__eyebrow">James Burns, Attorney at Law</p>
      <h1 className="coming-soon__title">{page.heading}</h1>
      <p className="coming-soon__intro">{page.intro}</p>
      <p className="coming-soon__note">This page is being prepared. Call for a free consultation in the meantime.</p>
      <div className="coming-soon__actions">
        <a href={siteConfig.phoneHref} className="btn btn--brass btn--track16 btn--px6">
          <Icon name="phone" size={16} />
          {siteConfig.phone}
        </a>
        <Link to="/" className="btn btn--outline btn--track16 btn--px6">
          <Icon name="arrowLeft" size={16} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
