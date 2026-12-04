import { useRef, useState } from 'react';
import Icon from '../../components/Icon';
import SectionHeading from '../../components/SectionHeading';
import { cityOptions, matterTypes, siteConfig } from '../../data/site';
import { validateInquiry } from '../../utils/validateInquiry';

const EMPTY = { name: '', phone: '', email: '', city: '', matter_type: '', message: '' };
const SEND_ERROR = 'Your request could not be sent. Please call the office instead.';

function Field({ id, label, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      {children}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const startedAt = useRef(Date.now());
  const inFlight = useRef(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (inFlight.current) return; // duplicate-submission guard
    const result = validateInquiry(form, { cities: cityOptions, matters: matterTypes });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError('');
    setStatus('sending');
    inFlight.current = true;
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...result.values, company: honeypot, elapsed: Date.now() - startedAt.current }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error || SEND_ERROR);
      setForm(EMPTY);
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      setError(err.message && err.message !== 'Failed to fetch' ? err.message : SEND_ERROR);
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <section id="contact" className="section section--sand-45 section--bordered-top">
      <div className="container-6xl contact-grid">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Request a free consultation"
            intro="Tell us what happened and where you are. We will call you back and explain your options — no pressure and no obligation."
          />
          <ul className="contact-list">
            <li className="contact-list__item">
              <span className="contact-list__icon"><Icon name="phone" size={16} /></span>
              <div>
                <p className="contact-list__label">Phone</p>
                <a href={siteConfig.phoneHref} className="contact-list__value">{siteConfig.phone}</a>
              </div>
            </li>
            <li className="contact-list__item">
              <span className="contact-list__icon"><Icon name="mail" size={16} /></span>
              <div>
                <p className="contact-list__label">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="contact-list__value">{siteConfig.email}</a>
              </div>
            </li>
            <li className="contact-list__item">
              <span className="contact-list__icon"><Icon name="mapPin" size={16} /></span>
              <div>
                <p className="contact-list__label">Office</p>
                <address className="contact-list__value contact-list__address">
                  {siteConfig.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
            </li>
          </ul>
          <a href={siteConfig.phoneHref} className="btn btn--navy btn--track16 btn--px6 btn--mt8">
            <Icon name="phone" size={16} />
            Call Now
          </a>
        </div>

        <div className="form-card">
          {status === 'sent' ? (
            <div role="status" className="form-success">
              <span className="form-success__icon"><Icon name="check" size={24} strokeWidth={2.2} /></span>
              <h3 className="form-success__title">Thank you — your request has been received.</h3>
              <p className="form-success__text">
                We will call you back at the number you provided. If you need to speak with someone now, call {siteConfig.phone}.
              </p>
              <button
                type="button"
                className="form-success__again"
                onClick={() => {
                  startedAt.current = Date.now();
                  setStatus('idle');
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="form" noValidate>
              <div className="form__row">
                <Field id="name" label="Name">
                  <input id="name" name="name" type="text" value={form.name} onChange={update('name')} placeholder="Your full name" autoComplete="name" maxLength={120} className="input" />
                </Field>
                <Field id="phone" label="Phone">
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={update('phone')} placeholder="(251) 000-0000" autoComplete="tel" maxLength={40} className="input" />
                </Field>
              </div>
              <div className="form__row">
                <Field id="email" label="Email">
                  <input id="email" name="email" type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" autoComplete="email" maxLength={254} className="input" />
                </Field>
                <Field id="city" label="City">
                  <select id="city" name="city" value={form.city} onChange={update('city')} className="input">
                    <option value="">Select a city</option>
                    {cityOptions.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field id="matter_type" label="Type of Matter">
                <select id="matter_type" name="matter_type" value={form.matter_type} onChange={update('matter_type')} className="input">
                  <option value="">Select a matter</option>
                  {matterTypes.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </Field>
              <Field id="message" label="Message">
                <textarea id="message" name="message" rows={4} value={form.message} onChange={update('message')} placeholder="Briefly describe what happened and what you need help with." maxLength={5000} className="input input--textarea" />
              </Field>

              {/* Spam honeypot: hidden from people, filled in by bots. */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
              </div>

              {error && <p role="alert" className="form__error">{error}</p>}
              <button type="submit" disabled={status === 'sending'} className="btn btn--brass btn--submit">
                {status === 'sending' ? 'Sending…' : 'Request a Free Consultation'}
              </button>
              <p className="form__note">Contacting this firm does not create an attorney-client relationship.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
