import { forwardRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import HashLink from './HashLink';

// Renders a nav item: route link, homepage-section link, or "Home" (scrolls to top on the homepage).
const NavItem = forwardRef(function NavItem({ item, children, onClick, ...rest }, ref) {
  const { pathname } = useLocation();
  const label = children ?? item.label;

  if (item.hash) {
    return (
      <HashLink ref={ref} hash={item.hash} onClick={onClick} {...rest}>
        {label}
      </HashLink>
    );
  }

  const handleClick = (e) => {
    if (item.scrollTop && pathname === '/') {
      e.preventDefault();
      window.history.replaceState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    onClick?.(e);
  };

  return (
    <Link ref={ref} to={item.to} onClick={handleClick} {...rest}>
      {label}
    </Link>
  );
});

export default NavItem;
