import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import Portrait from '../../components/Portrait';
import Reveal from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';

export default function WhyChoose() {
  return (
    <section id="about" className="section section--bg">
      <div className="container-6xl why-grid">
        <Reveal className="why-grid__portrait">
          <Portrait />
        </Reveal>
        <Reveal delay={0.08} className="why-grid__copy">
          <SectionHeading eyebrow="Why Choose James Burns" title="James M. Burns | Committed to the Community" />
          <div className="why-copy">
            <p>
              James Burns is a lifelong resident of the Gulf Coast region. Born in Mobile and raised in Pensacola, he began his career working for the State of Florida in criminal litigation from 1996 to 1999.
            </p>
            <p>
              Now, more than 20 years later, he is committed to helping people facing difficult legal issues here in Baldwin County, Alabama. Mr. Burns knows the judges, prosecutors and lawyers in these communities, and that knowledge of the local courts is a real advantage for clients facing especially challenging legal situations.
            </p>
          </div>
          <Link to="/about" className="text-link">
            More About James Burns
            <Icon name="arrowRight" size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
