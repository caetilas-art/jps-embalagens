import { company, SITE_URL } from '@/data/company';
import { categories, products } from '@/data/products';

export function buildJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['WholesaleStore', 'LocalBusiness'],
    '@id': `${SITE_URL}/#empresa`,
    name: company.legalName,
    alternateName: 'JPS Embalagens',
    url: SITE_URL,
    email: company.email,
    telephone: '+55-11-96473-7117',
    image: `${SITE_URL}/opengraph-image`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.zip,
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: company.geo.latitude,
      longitude: company.geo.longitude,
    },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    contactPoint: [
      ...company.phones.sp.map((p) => ({
        '@type': 'ContactPoint',
        telephone: p.tel,
        contactType: 'sales',
        areaServed: 'BR',
        availableLanguage: 'Portuguese',
      })),
      ...company.phones.rj.map((p) => ({
        '@type': 'ContactPoint',
        telephone: p.tel,
        contactType: 'sales',
        areaServed: 'BR-RJ',
        availableLanguage: 'Portuguese',
      })),
      {
        '@type': 'ContactPoint',
        telephone: '+5511964737117',
        contactType: 'customer service',
        contactOption: 'WhatsApp',
        availableLanguage: 'Portuguese',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Pallets, estrados e estruturas de armazenagem',
      itemListElement: categories.map((c) => ({
        '@type': 'OfferCatalog',
        name: c.label,
        itemListElement: products
          .filter((p) => p.category === c.id)
          .map((p) => ({
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            businessFunction: 'http://purl.org/goodrelations/v1#Sell',
            itemOffered: {
              '@type': 'Product',
              name: p.name,
              description: p.summary,
              category: c.label,
            },
          })),
      })),
    },
  };
}
