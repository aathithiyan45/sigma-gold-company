import { company } from '@/data/company';

export interface PageMetaConfig {
  title: string;
  description: string;
}

export const defaultSeo: PageMetaConfig = {
  title: `${company.name} | Transparent Gold Buying Services`,
  description: company.description,
};

/**
 * Generates JSON-LD structured data only when verified business details
 * (such as a production domain, real phone number, and address) are configured.
 * Returning null prevents emitting fictional or placeholder schema data.
 */
export function buildOrganizationJsonLd(): Record<string, unknown> | null {
  if (!company.hasVerifiedContactInfo || !company.websiteUrl) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: company.name,
    description: company.description,
    url: company.websiteUrl,
    telephone: company.phoneHref,
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.line1,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
  };
}
