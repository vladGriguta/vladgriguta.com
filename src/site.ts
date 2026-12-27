// Site-wide facts used by the layout, the home page and the structured data (JSON-LD).
// Change a value here and it changes everywhere.
export const SITE = 'https://vladgriguta.com';
export const NAME = 'Vlad Griguta';
export const EMAIL = 'hello@vladgriguta.com';
export const LINKEDIN = 'https://www.linkedin.com/in/vlad-marius-griguta';
export const GITHUB = 'https://github.com/vladGriguta';

export const privacyPath = (lang: 'en' | 'ro') => (lang === 'ro' ? '/ro/confidentialitate/' : '/privacy/');

// Cloudflare Web Analytics: counts visits without cookies. This id is public by design.
export const ANALYTICS_TOKEN = '8ec3d164b92f41dda63d73be1c9c01df';

// Google Calendar booking page. The days and hours are set in Google Calendar, not here.
export const BOOKING_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0kESpbV35yiTVcJlr3g-pjkx_zQ0-WQSk3JeFivSsLyNdTgoBibMEYvjCq8xWsGrFVDsgH4XFv';
export const callPath = (lang: 'en' | 'ro') => (lang === 'ro' ? '/ro/discutie/' : '/call/');

export const contactPath = (lang: 'en' | 'ro') => (lang === 'ro' ? '/ro/contact/' : '/contact/');

// Stable ids so every page's structured data points at the same person and site.
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;
export const SERVICE_ID = `${SITE}/#consulting`;

export const ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Cluj-Napoca',
  addressRegion: 'Cluj',
  addressCountry: 'RO',
};

export const TOPICS = [
  'Artificial intelligence',
  'Machine learning',
  'Time series forecasting',
  'Anomaly detection',
  'Computer vision',
  'Large language models',
  'Retrieval-augmented generation',
];
