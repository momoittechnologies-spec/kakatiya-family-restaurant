import { BUSINESS, RESTAURANT_FAQS } from '../data/business';
import { getCategoriesWithItems } from '../data/menu';

/**
 * Generates Restaurant + nested Menu/MenuSection/MenuItem JSON-LD
 * using confirmed facts only.
 */
export function buildRestaurantJsonLd(siteOrigin: URL): Record<string, unknown> {
  const address: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS.prominentLocation,
    addressRegion: BUSINESS.state,
    addressCountry: 'IN',
  };

  if (BUSINESS.address.confirmedVisitorAddress.trim()) {
    address.streetAddress = '3/337-1-2, Nayak Sab Street, Opp. Andhra Spice';
    address.postalCode = '516001';
  }

  const menuSections = getCategoriesWithItems().map((cat) => ({
    '@type': 'MenuSection',
    name: cat.name,
    url: new URL(`/menu/#${cat.id}`, siteOrigin).toString(),
    hasMenuItem: cat.items.map((item) => ({
      '@type': 'MenuItem',
      name: item.name,
      url: new URL(`/menu/#${item.id}`, siteOrigin).toString(),
      ...(item.description ? { description: item.description } : {}),
    })),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: BUSINESS.name,
    alternateName: `${BUSINESS.name} Kadapa`,
    description: BUSINESS.cuisineSummary,
    url: siteOrigin.toString(),
    telephone: '+91-95505-22214',
    servesCuisine: ['Hyderabadi', 'Arabian', 'Andhra', 'South Indian'],
    areaServed: {
      '@type': 'City',
      name: `${BUSINESS.city}, ${BUSINESS.state}`,
    },
    image: new URL('/og-share.jpg', siteOrigin).toString(),
    address,
    sameAs: [BUSINESS.links.instagram, BUSINESS.links.swiggy],
    hasMenu: {
      '@type': 'Menu',
      name: `${BUSINESS.name} Menu Highlights`,
      url: new URL('/menu/', siteOrigin).toString(),
      hasMenuSection: menuSections,
    },
  };
}

export function buildFaqJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: RESTAURANT_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  siteOrigin: URL,
  crumbs: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: new URL(crumb.path, siteOrigin).toString(),
    })),
  };
}
