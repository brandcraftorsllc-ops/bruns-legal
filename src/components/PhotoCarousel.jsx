import { useRef, useState } from 'react';
import Icon from './Icon';
import Img from './Img';

// City photo carousel: arrows, dots and touch-swipe (40px threshold), wraps around.
// photos: image names, or [name, alt] pairs for descriptive alt text.
export default function PhotoCarousel({ photos: input, city, aspectClass = 'aspect-4-3', className = '', sizes }) {
  const photos = input.map((p) => (Array.isArray(p) ? p : [p, null]));
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);
  const count = photos.length;
  const go = (i) => setIndex((i + count) % count);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(index - 1);
    if (e.key === 'ArrowRight') go(index + 1);
  };

  return (
    <div
      className={`carousel ${className}`}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${city}, Alabama photos`}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {photos.map(([photo, alt], i) => (
          <div key={photo} className={`carousel__slide ${aspectClass}`} aria-hidden={i !== index}>
            <Img
              name={photo}
              alt={alt || `${city}, Alabama — photo ${i + 1} of ${count}`}
              className="carousel__img"
              sizes={sizes}
              eager={false}
            />
          </div>
        ))}
      </div>
      <button type="button" className="carousel__arrow carousel__arrow--prev" onClick={() => go(index - 1)} aria-label={`Previous photo of ${city}`}>
        <Icon name="chevronLeft" size={16} />
      </button>
      <button type="button" className="carousel__arrow carousel__arrow--next" onClick={() => go(index + 1)} aria-label={`Next photo of ${city}`}>
        <Icon name="chevronRight" size={16} />
      </button>
      <div className="carousel__dots">
        {photos.map(([photo], i) => (
          <button
            key={photo}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to photo ${i + 1} of ${count} for ${city}`}
            aria-current={i === index}
            className={`carousel__dot ${i === index ? 'is-active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}
