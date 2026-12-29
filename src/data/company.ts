import type { CompanyConfig } from '@/types';

/**
 * Centralized business configuration for SIGMA — Cash for Gold.
 *
 * IMPORTANT: Replace all [PLACEHOLDER] values with client-verified details
 * before production deployment. Never hardcode business info in UI components.
 */
export const company: CompanyConfig = {
  name: 'SIGMA — Cash for Gold',
  shortName: 'SIGMA',
  tagline: 'Transparent Gold Buying Services',
  description:
    'SIGMA Cash for Gold is a gold-buying service focused on transparent evaluation, clear rate communication, and direct phone and WhatsApp assistance.',
  phoneDisplay: '[PHONE NUMBER — TO BE PROVIDED]',
  phoneHref: '',
  whatsappNumber: '',
  whatsappDefaultMessage:
    'Hello SIGMA Cash for Gold, I would like to enquire about your gold-buying service.',
  email: '[EMAIL ADDRESS — TO BE PROVIDED]',
  address: {
    line1: '[STREET ADDRESS — TO BE PROVIDED]',
    city: '[CITY]',
    state: '[STATE]',
    postalCode: '[PIN CODE]',
    country: 'IN',
  },
  businessHours: [
    {
      days: '[BUSINESS DAYS — TO BE PROVIDED]',
      hours: '[OPENING HOURS — TO BE PROVIDED]',
    },
  ],
  socialLinks: {
    // Populate with verified client profile URLs when available.
  },
  // Set to the live HTTPS domain only after launch.
  websiteUrl: undefined,
  // Place the original SIGMA eagle logo file under /public/logo/ and update this path.
  logoPath: '/logo/sigma-logo.png',
  hasVerifiedContactInfo: false,
};
