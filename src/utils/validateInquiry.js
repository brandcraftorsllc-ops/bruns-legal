// Shared by the browser form and the server endpoint.
export const LIMITS = { name: 120, phone: 40, email: 254, city: 60, matter_type: 80, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+().\-\s]{7,40}$/;

export const REQUIRED_MESSAGE = 'Please add your name, phone, email and a short message.';

export function validateInquiry(data, { cities = [], matters = [] } = {}) {
  const v = (k) => (typeof data?.[k] === 'string' ? data[k].trim() : '');
  const values = Object.fromEntries(Object.keys(LIMITS).map((k) => [k, v(k)]));

  if (!values.name || !values.phone || !values.email || !values.message) {
    return { ok: false, error: REQUIRED_MESSAGE };
  }
  for (const [k, max] of Object.entries(LIMITS)) {
    if (values[k].length > max) return { ok: false, error: 'One of the fields is too long. Please shorten it and try again.' };
  }
  if (!EMAIL_RE.test(values.email)) return { ok: false, error: 'Please enter a valid email address.' };
  if (!PHONE_RE.test(values.phone)) return { ok: false, error: 'Please enter a valid phone number.' };
  if (values.city && cities.length && !cities.includes(values.city)) return { ok: false, error: 'Please select a city from the list.' };
  if (values.matter_type && matters.length && !matters.includes(values.matter_type)) {
    return { ok: false, error: 'Please select a matter from the list.' };
  }
  return { ok: true, values };
}
