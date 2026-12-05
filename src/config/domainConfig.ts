/**
 * HomeGuard — Domain configuration
 *
 * Central, immutable branding & product-domain constants for the HomeGuard
 * 3D residential security dashboard. Imported once in `src/App.tsx` so the
 * brand, spatial domain, and feature set stay consistent across views.
 */
export const domainConfig = {
  /** Product / brand name rendered in the top security bar. */
  appName: 'HomeGuard',

  /** One-line product promise shown in the hero & README. */
  tagline: '3D spatial residential security monitoring dashboard',

  /** Unique reverse-DNS style domain identifier (routing / analytics scope). */
  domain: 'residential-security',

  /** Semantic accent color token consumed by the M3 design system. */
  accent: 'var(--m3-primary-container)',

  /** Domain feature flags surfaced in the UI & README capability matrix. */
  features: ['3D property', 'CCTV WebRTC', 'Resident presence', 'Socket.IO sync'],

  /** M3 radius variants: compact buttons (rounded-lg), cards (rounded-xl). */
  radius: {
    button: '0.5rem', // rounded-lg
    card: '0.75rem', // rounded-xl
  },
} as const;

export type DomainConfig = typeof domainConfig;
