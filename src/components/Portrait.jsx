import versions from '../data/generated-image-versions.json';

// The client's portrait (public/images/james-burns.jpg). Never replace or regenerate this file.
export default function Portrait({ eager = false, className = '' }) {
  return (
    <figure className={`portrait-card ${className}`}>
      <div className="portrait-card__media">
        <div className="portrait-card__frame" aria-hidden="true" />
        <div className="portrait-card__photo">
          <img
            src={`/images/james-burns.jpg?v=${versions['james-burns.jpg']}`}
            alt="Portrait of James M. Burns, Attorney at Law, in a black suit and gold patterned tie"
            width="1227"
            height="1281"
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
      </div>
      <figcaption className="portrait-card__caption">James M. Burns, Attorney at Law</figcaption>
    </figure>
  );
}
