import { Link } from 'react-router-dom';
import Icon from './Icon';

// 3x3 grid of practice links (stacked on mobile). tone: 'light' | 'dark'.
export default function ButtonGrid({ items, tone = 'light', label }) {
  return (
    <ul className={`btn-grid btn-grid--${tone}`} aria-label={label}>
      {items.map((item) => (
        <li key={item.to}>
          <Link to={item.to} className="btn-grid__link">
            <span>{item.label}</span>
            <Icon name="arrowRight" size={14} className="btn-grid__arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
