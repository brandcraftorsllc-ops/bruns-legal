import { forwardRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Links to a homepage section (#areas-we-serve, #contact, ...).
// On the homepage it is a plain in-page anchor; elsewhere it routes to
// "/#section" and ScrollManager scrolls once the homepage renders.
const HashLink = forwardRef(function HashLink({ hash, children, ...rest }, ref) {
  const { pathname } = useLocation();
  if (pathname === '/') {
    return (
      <a ref={ref} href={`#${hash}`} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link ref={ref} to={{ pathname: '/', hash: `#${hash}` }} {...rest}>
      {children}
    </Link>
  );
});

export default HashLink;
