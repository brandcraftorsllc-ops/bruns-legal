import Reveal from '../../components/Reveal';
import Slideshow from '../../components/Slideshow';
import { gallery } from '../../data/site';

export default function BaldwinCounty() {
  return (
    <section id="baldwin-county" className="section section--navy">
      <div className="gallery__rule" aria-hidden="true" />
      <div className="glow glow--bottom-left" aria-hidden="true" />
      <div className="container-6xl relative baldwin-grid">
        <Reveal className="baldwin-grid__copy">
          <p className="eyebrow eyebrow--dark">Baldwin County</p>
          <h2 className="display-h2 display-h2--dark">The place he lives and works, in its own light</h2>
          <p className="gallery__intro">
            Longleaf pine, cornfields and Gulf sunsets. These are the places clients call home — and the reason a local attorney matters.
          </p>
        </Reveal>
        <Reveal delay={0.08} className="baldwin-grid__media">
          <Slideshow slides={gallery} label="Baldwin County photos" />
        </Reveal>
      </div>
    </section>
  );
}
