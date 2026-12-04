import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Img from './Img';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

const INTERVAL = 5000;

// Auto-playing cross-fade slideshow with captions.
// - Pauses while hovered or focused, and via the pause button.
// - aria-live is "off" while auto-playing and "polite" once paused/manual.
// - Reduced motion: no autoplay and no cross-fade.
// - Swipe left/right on touch screens; ArrowLeft/ArrowRight when focused.
export default function Slideshow({ slides, label }) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true); // user setting
  const [hold, setHold] = useState(false); // hover / focus
  const touch = useRef(null);
  const n = slides.length;
  const autoplay = playing && !hold && !reduced;

  const go = useCallback((i) => setIndex(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (!autoplay) return undefined;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [autoplay, index, go]);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  };
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      className={`slideshow ${reduced ? 'slideshow--still' : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
      onKeyDown={onKey}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="slideshow__viewport" aria-live={autoplay ? 'off' : 'polite'}>
        {slides.map((s, i) => (
          <figure
            key={s.name}
            className="slideshow__slide"
            data-active={i === index || undefined}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${s.name}`}
            aria-hidden={i !== index}
          >
            <Img name={s.image} alt={s.alt} className="slideshow__img" sizes="(min-width: 1024px) 520px, 100vw" />
            <figcaption className="slideshow__caption">
              <span className="slideshow__name">{s.name}</span>
              {s.caption && <span className="slideshow__text">{s.caption}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="slideshow__controls">
        <button type="button" className="slideshow__btn" onClick={() => go(index - 1)} aria-label="Previous slide">
          <Icon name="chevronLeft" size={16} strokeWidth={2} />
        </button>
        <div className="slideshow__dots">
          {slides.map((s, i) => (
            <button
              key={s.name}
              type="button"
              className="slideshow__dot"
              aria-label={`Show slide ${i + 1}: ${s.name}`}
              aria-current={i === index || undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="slideshow__btn" onClick={() => go(index + 1)} aria-label="Next slide">
          <Icon name="chevronRight" size={16} strokeWidth={2} />
        </button>
        {!reduced && (
          <button
            type="button"
            className="slideshow__btn slideshow__btn--pause"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            aria-pressed={!playing}
          >
            <Icon name={playing ? 'pause' : 'play'} size={14} strokeWidth={1.8} />
          </button>
        )}
      </div>
    </div>
  );
}
