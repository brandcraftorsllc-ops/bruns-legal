// Eyebrow + H2 + intro block used across homepage sections.
export default function SectionHeading({ eyebrow, title, intro, align = 'left', tone = 'light', className = '' }) {
  return (
    <div className={`section-heading section-heading--${tone} ${align === 'center' ? 'section-heading--center' : ''} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-heading__title">{title}</h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </div>
  );
}
