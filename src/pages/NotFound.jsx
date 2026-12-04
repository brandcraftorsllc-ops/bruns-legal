import { Link, useNavigate } from 'react-router-dom';
import Seo from '../components/Seo';

// Mirrors the reference site's router "not found" screen.
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <main className="not-found">
      <Seo path="/404" title="Page not found | James Burns" description="The page you are looking for does not exist." noindex />
      <p className="not-found__code">404</p>
      <p className="not-found__text">The page you are looking for does not exist.</p>
      <div className="not-found__actions">
        <button type="button" className="ui-btn ui-btn--outline" onClick={() => navigate(-1)}>Go back</button>
        <Link to="/" className="ui-btn ui-btn--primary">Start over</Link>
      </div>
    </main>
  );
}
