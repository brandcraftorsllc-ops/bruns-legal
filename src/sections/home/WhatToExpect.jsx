import GenImage from '../../components/GenImage';
import HashLink from '../../components/HashLink';
import Icon from '../../components/Icon';
import Reveal from '../../components/Reveal';

export default function WhatToExpect() {
  return (
    <section id="what-to-expect" className="section section--sand-45 section--bordered-y">
      <div className="container-6xl expect-grid">
        <Reveal>
          <div className="expect-media">
            <div className="family-media__corner" aria-hidden="true" />
            <GenImage
              name="expect-signing"
              alt="Close-up of a hand signing a legal document with a pen in soft natural light"
              className="expect-media__img"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display-h2 expect-title">What You Can Expect</h2>
          <div className="expect-copy">
            <p>
              You deserve personal attention from your attorney as you work to get your life back on track. You need clear, reliable guidance that addresses both your immediate concerns and your future goals.
            </p>
            <p>
              Mr. Burns delivers this level of service in every case. In negotiations and at trial, he knows when to fight and when a settlement offers the best result. You can count on him to provide honest and informed legal guidance that always keeps your best interests in mind.
            </p>
          </div>
          <HashLink hash="contact" className="text-link">
            Contact Us
            <Icon name="arrowRight" size={14} />
          </HashLink>
        </Reveal>
      </div>
    </section>
  );
}
