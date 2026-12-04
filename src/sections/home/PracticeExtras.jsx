import { Link } from 'react-router-dom';
import GenImage from '../../components/GenImage';
import Icon from '../../components/Icon';
import Reveal from '../../components/Reveal';

const panels = [
  {
    title: 'Personal Injury',
    image: 'personal-injury-bg',
    alt: '',
    text: "Our firm has significant experience in personal injury cases. If you were hurt because of someone else's negligence, contact our office to discuss your situation and whether a lawsuit may be right for you. We will fight hard for what you are owed.",
    cta: 'More About Personal Injury',
    to: '/practice-areas/personal-injury',
  },
  {
    title: 'Wills & Probate',
    image: 'wills-probate-bg',
    alt: '',
    text: 'If you or a loved one is ready to plan for the future of your estate and possessions, there is no time like the present. Our firm can walk you through creating a will and, when the time comes, help your family through the probate process and beyond.',
    cta: 'More About Wills & Probate',
    to: '/practice-areas/wills-probate',
  },
];

// Compact two-panel band directly under the Areas We Serve pill.
export default function PracticeExtras() {
  return (
    <section className="extras" aria-label="Personal injury and wills and probate">
      <div className="container-6xl extras__grid">
        {panels.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06} className="h-full">
            <article className="extras__panel">
              {/* Decorative background (alt="" on purpose: the text carries the meaning). */}
              <GenImage name={p.image} alt={p.alt} className="extras__bg" />
              <div className="extras__overlay" aria-hidden="true" />
              <div className="extras__body">
                <h2 className="extras__title">{p.title}</h2>
                <p className="extras__text">{p.text}</p>
                <Link to={p.to} className="btn btn--brass btn--track16 extras__btn">
                  {p.cta}
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
