import GenImage from './GenImage';
import Icon from './Icon';
import Img from './Img';

// Image slot for an inner page, with an automatic fallback.
//
// 1. If src/assets/page-images/<slot>.(jpg|jpeg|png|webp|avif) exists, it is shown.
//    Vite's glob import picks up any file dropped into that folder at the next
//    build or dev reload: no code change needed (see IMAGE-PROMPTS.txt).
// 2. Otherwise `use` shows an existing project image: 'gen:<name>' or 'img:<name>'.
// 3. Otherwise a navy-and-gold gradient panel with the service's line icon.
const files = import.meta.glob('../assets/page-images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const slots = {};
for (const [file, url] of Object.entries(files)) {
  slots[file.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()] = url;
}

export const hasSlotImage = (slot) => Boolean(slot && slots[slot]);

export default function PageImage({ slot, use, alt, icon = 'scale', className = '', sizes = '(min-width: 1024px) 560px, 100vw', eager = false }) {
  const own = slot && slots[slot];
  if (own) {
    return (
      <img
        src={own}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`page-image page-image--file ${className}`}
      />
    );
  }

  if (use?.startsWith('gen:')) {
    return <GenImage name={use.slice(4)} alt={alt} className={`page-image ${className}`} eager={eager} />;
  }
  if (use?.startsWith('img:')) {
    return <Img name={use.slice(4)} alt={alt} className={`page-image page-image--set ${className}`} sizes={sizes} eager={eager} />;
  }

  return (
    <div className={`page-image page-image--fallback ${className}`} role="img" aria-label={alt} data-slot={slot}>
      <span className="page-image__ring" aria-hidden="true">
        <Icon name={icon} size={34} strokeWidth={1.3} />
      </span>
      <span className="page-image__rule" aria-hidden="true" />
    </div>
  );
}
