import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import NavItem from './NavItem';
import HashLink from './HashLink';
import PracticeDropdown from './PracticeDropdown';
import { siteConfig } from '../data/site';
import { mainNav } from '../data/navigation';

// Mobile accordion section (Practice Areas, Criminal Defense, Family Law).
function Accordion({ id, open, onToggle, label, children, level = 1, link }) {
  return (
    <div className={`m-acc m-acc--l${level}`} data-open={open || undefined}>
      <div className="m-acc__row">
        {link || <span className="m-acc__label">{label}</span>}
        <button
          type="button"
          className="m-acc__toggle"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${open ? 'Collapse' : 'Expand'} ${label}`}
          onClick={onToggle}
        >
          <Icon name="chevronDown" size={16} strokeWidth={2} />
        </button>
      </div>
      <div className="m-acc__panel" id={id} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const { pathname, hash } = useLocation();
  const toggleRef = useRef(null);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) {
      setPracticeOpen(false);
      setSub(null);
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__rule" aria-hidden="true" />
      <div className="site-header__bar">
        <Link to="/" className="brand" aria-label="James Burns, Attorney at Law — home">
          <span className="brand__name">{siteConfig.name}</span>
          <span className="brand__tagline">{siteConfig.tagline}</span>
        </Link>

        <nav aria-label="Primary" className="primary-nav">
          {mainNav.map((item) =>
            item.menu ? (
              <PracticeDropdown key={item.label} item={item} />
            ) : (
              <NavItem key={item.label} item={item} className="primary-nav__link" />
            ),
          )}
        </nav>

        <a href={siteConfig.phoneHref} className="header-cta">
          <Icon name="phone" size={14} strokeWidth={1.8} />
          Free Consultation
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Icon name={open ? 'x' : 'menu'} size={20} />
        </button>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Mobile" className="mobile-menu__nav">
            {mainNav.map((item) =>
              item.menu ? (
                <Accordion
                  key={item.label}
                  id="m-practice"
                  label={item.label}
                  open={practiceOpen}
                  onToggle={() => setPracticeOpen((v) => !v)}
                  link={
                    <HashLink hash={item.hash} className="mobile-menu__link" onClick={close}>
                      {item.label}
                    </HashLink>
                  }
                >
                  {item.menu.map((top, i) =>
                    top.children ? (
                      <Accordion
                        key={top.label}
                        id={`m-practice-${i}`}
                        level={2}
                        label={top.label}
                        open={sub === i}
                        onToggle={() => setSub(sub === i ? null : i)}
                      >
                        <ul className="m-acc__list">
                          {top.children.map((c) => (
                            <li key={c.to}>
                              <Link to={c.to} className="m-acc__sublink" onClick={close}>
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </Accordion>
                    ) : (
                      <Link key={top.label} to={top.to} className="m-acc__link" onClick={close}>
                        {top.label}
                      </Link>
                    ),
                  )}
                </Accordion>
              ) : (
                <NavItem key={item.label} item={item} className="mobile-menu__link" onClick={close} />
              ),
            )}
          </nav>
          <a href={siteConfig.phoneHref} className="mobile-menu__cta">
            <Icon name="phone" size={16} />
            Free Consultation
          </a>
        </div>
      )}
    </header>
  );
}
