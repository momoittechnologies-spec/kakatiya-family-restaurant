import { BUSINESS } from '../data/business';

/**
 * Generates Restaurant JSON-LD using only confirmed business facts.
 * Leaves coordinates, opening hours, ratings, and unverified services omitted
 * until confirmed by the owner.
 */
export function buildRestaurantJsonLd(siteOrigin: URL): Record<string, unknown> {
  const address: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS.prominentLocation,
    addressRegion: BUSINESS.state,
    addressCountry: 'IN',
  };

  if (BUSINESS.address.confirmedVisitorAddress.trim()) {
    address.streetAddress = BUSINESS.address.confirmedVisitorAddress.trim();
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: BUSINESS.name,
    url: siteOrigin.toString(),
    telephone: '+91-95505-22214',
    servesCuisine: ['Hyderabadi', 'Arabian', 'Andhra'],
    image: new URL('/og-share.jpg', siteOrigin).toString(),
    address,
    sameAs: [BUSINESS.links.instagram, BUSINESS.links.swiggy],
    hasMenu: new URL('/menu/', siteOrigin).toString(),
  };
}
