import Icon from '../../components/Icon';
import GenImage from '../../components/GenImage';
import Reveal from '../../components/Reveal';
import { highway59Route, siteConfig } from '../../data/site';

const isEnd = (i) => i === 0 || i === highway59Route.length - 1;

export default function Highway59() {
  return (
    <section className="section section--sand-50 section--bordered-y">
      <div className="container-6xl">
        <Reveal>
          <div className="hwy-intro">
            <div>
              <p className="eyebrow">Highway 59</p>
              <h2 className="display-h2">Stopped on Highway 59 on the Way to the Beach?</h2>
            </div>
            <div className="hwy-intro__copy">
              <p>
                Every summer, from April through September, thousands of visitors from Texas, Louisiana, Mississippi, Alabama and beyond drive down Highway 59 through Summerdale, Loxley, Robertsdale and Foley on their way to Gulf Shores, Orange Beach, the Flora-Bama and The Hangout.
              </p>
              <p>
                A routine speeding stop in one of those towns can turn into a DUI, a marijuana charge or a drug possession charge before the trip is over. James Burns helps visitors and locals protect their rights from the first court date — including people who live out of state and cannot easily come back to Baldwin County.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <figure className="hwy-figure">
            <GenImage
              name="highway-59-arrest"
              alt="At dusk on a coastal Alabama highway lined with pines and palms, a police officer calmly handcuffs a man beside a parked car while a patrol car's lights glow behind them"
              className="hwy-figure__img"
            />
          </figure>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="route-card">
            <div className="route-card__head">
              <span className="badge">Hwy 59</span>
              <p className="route-card__caption">The route down to the water</p>
            </div>
            <div className="route-h">
              <div className="route-h__line" aria-hidden="true" />
              <ol className="route-h__list">
                {highway59Route.map((stop, i) => (
                  <li key={stop} className="route-h__stop">
                    <span className={`route-dot ${isEnd(i) ? 'route-dot--filled' : ''}`} aria-hidden="true" />
                    <span className="route-h__label">{stop}</span>
                  </li>
                ))}
              </ol>
            </div>
            <ol className="route-v">
              {highway59Route.map((stop, i) => (
                <li key={stop} className="route-v__stop">
                  <span className={`route-v__dot ${isEnd(i) ? 'route-dot--filled' : ''}`} aria-hidden="true" />
                  {stop}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="hwy-cta">
            <p className="hwy-cta__text">
              Do not pay a ticket, explain the stop or assume the case will go away before you talk to an attorney.
            </p>
            <a href={siteConfig.phoneHref} className="btn btn--navy btn--track16 btn--block-sm">
              <Icon name="phone" size={16} strokeWidth={1.8} />
              Charged While Visiting? Call Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
