// Shared site-wide config used by both the classic pages (main.jsx) and the
// cinematic homepage (cinematic.jsx). Keeping these in one place makes the
// "one CTA label everywhere" and "one booking link" requirements trivial to
// audit and swap.

// One CTA label across the whole site (Hero, sticky CTA, nav, pricing, footer…).
export const CTA_LABEL = 'Book a Free AI Audit';

// Real booking link. Paste a Calendly / Cal.com URL here and every "Book a Free
// AI Audit" button will point at it (and the Contact page will embed it).
// While this is empty, CTAs fall back to the on-page contact flow (form + email).
export const BOOKING_URL = ''; // e.g. 'https://calendly.com/eden-ai-studio/ai-audit'

export const CONTACT_PATH = '/contact';

// Resolved destination for every CTA button.
export const ctaHref = BOOKING_URL || CONTACT_PATH;

// True when the CTA points at an external scheduler (needs target=_blank).
export const ctaExternal = /^https?:\/\//.test(ctaHref);

// Public contact email. NOTE: this is still a Gmail address — a custom-domain
// inbox (e.g. hello@edenaistudio.com) is recommended before outreach.
export const EMAIL = 'eden.aiassistant@gmail.com';

// Production origin, used for canonical + OG + JSON-LD. This matches the domain
// already referenced by public/sitemap.xml and public/robots.txt. If the new
// Vercel deploy lands on a different URL, update this one constant (and those
// two static files) to match.
export const BASE_URL = 'https://eden-ai-studio-soft-glass-site.vercel.app';

export const AUDIT_SUBJECT = 'Free AI Audit request — Eden AI Studio';
