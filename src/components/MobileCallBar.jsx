import Icon from './Icon';
import { siteConfig } from '../data/site';

// Fixed bottom call bar shown below the md breakpoint (768px).
export default function MobileCallBar() {
  return (
    <div className="mobile-call-bar">
      <a href={siteConfig.phoneHref} className="mobile-call-bar__link">
        <Icon name="phone" size={16} strokeWidth={2} className="mobile-call-bar__icon" />
        Call for a Free Consultation
      </a>
    </div>
  );
}
