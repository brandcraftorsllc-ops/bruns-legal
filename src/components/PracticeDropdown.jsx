import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import HashLink from './HashLink';
import Icon from './Icon';

// Desktop "Practice Areas" item: the label scrolls to the homepage section,
// hovering (or the chevron button / ArrowDown) opens the dropdown. First-level
// items with children open a flyout to the right.
//
// Keyboard: ArrowDown/Up move, ArrowRight/Enter/Space open a flyout,
// ArrowLeft closes it, Home/End jump, Escape closes and returns focus.
export default function PracticeDropdown({ item }) {
  const menu = item.menu;
  const [open, setOpen] = useState(false);
  const [flyout, setFlyout] = useState(null); // index of the open flyout
  const wrapRef = useRef(null);
  const toggleRef = useRef(null);
  const topRefs = useRef([]);
  const subRefs = useRef({});
  const closeTimer = useRef();

  const close = (refocus = false) => {
    setOpen(false);
    setFlyout(null);
    if (refocus) toggleRef.current?.focus();
  };

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => !wrapRef.current?.contains(e.target) && close();
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const onEnter = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const onLeave = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => close(), 180);
  };

  // Focus leaving the whole widget closes it.
  const onBlur = (e) => {
    if (!wrapRef.current?.contains(e.relatedTarget)) close();
  };

  const focusTop = (i) => {
    const n = menu.length;
    topRefs.current[(i + n) % n]?.focus();
  };
  const focusSub = (top, i) => {
    const list = subRefs.current[top] || [];
    const n = menu[top].children.length;
    list[(i + n) % n]?.focus();
  };
  const openFlyout = (i, focusFirst) => {
    setFlyout(i);
    if (focusFirst) requestAnimationFrame(() => focusSub(i, 0));
  };

  const onToggleKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => focusTop(0));
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      close(true);
    }
  };

  const onTopKey = (e, i) => {
    const hasKids = !!menu[i].children;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFlyout(null);
        focusTop(i + 1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFlyout(null);
        focusTop(i - 1);
        break;
      case 'Home':
        e.preventDefault();
        focusTop(0);
        break;
      case 'End':
        e.preventDefault();
        focusTop(menu.length - 1);
        break;
      case 'ArrowRight':
        if (hasKids) {
          e.preventDefault();
          openFlyout(i, true);
        }
        break;
      case 'Enter':
      case ' ':
        if (hasKids) {
          e.preventDefault();
          openFlyout(i, true);
        }
        break;
      case 'Escape':
        e.preventDefault();
        close(true);
        break;
      default:
    }
  };

  const onSubKey = (e, top, i) => {
    const n = menu[top].children.length;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        focusSub(top, i + 1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        focusSub(top, i - 1);
        break;
      case 'Home':
        e.preventDefault();
        focusSub(top, 0);
        break;
      case 'End':
        e.preventDefault();
        focusSub(top, n - 1);
        break;
      case 'ArrowLeft':
      case 'Escape':
        e.preventDefault();
        setFlyout(null);
        topRefs.current[top]?.focus();
        break;
      default:
    }
  };

  return (
    <div
      ref={wrapRef}
      className="nav-dropdown"
      data-open={open || undefined}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onBlur={onBlur}
    >
      <div className="nav-dropdown__trigger">
        <HashLink hash={item.hash} className="primary-nav__link" onKeyDown={onToggleKey} onClick={() => close()}>
          {item.label}
        </HashLink>
        <button
          ref={toggleRef}
          type="button"
          className="nav-dropdown__toggle"
          aria-label={`${item.label} menu`}
          aria-haspopup="true"
          aria-expanded={open}
          aria-controls="practice-menu"
          onClick={() => (open ? close() : setOpen(true))}
          onKeyDown={onToggleKey}
        >
          <Icon name="chevronDown" size={13} strokeWidth={2} />
        </button>
      </div>

      <div className="nav-dropdown__panel" id="practice-menu">
        <ul className="nav-dropdown__list">
          {menu.map((top, i) => (
            <li
              key={top.label}
              className="nav-dropdown__item"
              data-flyout={flyout === i || undefined}
              onMouseEnter={() => setFlyout(top.children ? i : null)}
            >
              {top.children ? (
                <>
                  <button
                    ref={(el) => (topRefs.current[i] = el)}
                    type="button"
                    className="nav-dropdown__link nav-dropdown__link--parent"
                    aria-haspopup="true"
                    aria-expanded={flyout === i}
                    aria-controls={`practice-flyout-${i}`}
                    onClick={() => setFlyout(flyout === i ? null : i)}
                    onKeyDown={(e) => onTopKey(e, i)}
                  >
                    {top.label}
                    <Icon name="chevronRight" size={13} strokeWidth={2} />
                  </button>
                  <ul className="nav-flyout" id={`practice-flyout-${i}`} aria-label={top.label}>
                    {top.children.map((c, j) => (
                      <li key={c.to}>
                        <Link
                          ref={(el) => {
                            subRefs.current[i] = subRefs.current[i] || [];
                            subRefs.current[i][j] = el;
                          }}
                          to={c.to}
                          className="nav-flyout__link"
                          onKeyDown={(e) => onSubKey(e, i, j)}
                          onClick={() => close()}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  ref={(el) => (topRefs.current[i] = el)}
                  to={top.to}
                  className="nav-dropdown__link"
                  onKeyDown={(e) => onTopKey(e, i)}
                  onClick={() => close()}
                >
                  {top.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
