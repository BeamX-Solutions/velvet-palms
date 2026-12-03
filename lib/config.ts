// Edit event details here. Times are West Africa Time (UTC+1).
export const event = {
  name: 'Velvet Palm',
  tagline: 'Restaurant & Lounge',
  city: 'Awka, Anambra State',
  openingNight: {
    dateISO: process.env.NEXT_PUBLIC_OPENING_DATE ?? '2026-12-19T18:30:00+01:00',
    dateLabel: 'Saturday, 19 December 2026',
    totalSeats: 100,
    maxPartySize: 6,
    dressCode: 'Evening elegance. Think velvet, gold and your finest.',
  },
  address: 'Address to be announced, Awka',
  phone: '+234 000 000 0000',
  whatsapp: '',
  instagram: 'velvetpalms',
  email: 'info@velvetpalmrestaurant.com',
  since: 2025,
  /** From sheet 01 of the architect's drawings: overall width of the room in mm. */
  roomWidthMm: 23400,
  /** Short date for the nav and place card. */
  shortDate: '19.12.26',
};

/** Path the site is served under, e.g. '/velvetpalm' (set in next.config.mjs). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
/** Prefixes a public file path (e.g. '/brand/emblem.svg') with the base path. */
export const asset = (path: string) => `${basePath}${path}`;

/** Full public address of the site, including the base path. Used in emails and QR codes. */
export const siteUrl = (process.env.SITE_URL ?? `http://localhost:3000${basePath}`).replace(/\/$/, '');
