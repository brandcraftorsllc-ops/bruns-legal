import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scrolls to the top on new pages, and to the target section for "/#hash" URLs.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Wait a frame so the destination page has rendered.
      const raf = requestAnimationFrame(() => {
        // Jump instantly: smooth-scrolling a long page after a route change is slow and can land short.
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
      return () => cancelAnimationFrame(raf);
    }
    if (navType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash, navType]);

  return null;
}
