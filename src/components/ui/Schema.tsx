import { SITE_CONFIG } from '@/lib/constants'

export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': SITE_CONFIG.url,
    name: SITE_CONFIG.name,
    description: 'NYC wedding photography and cinematography studio with 15+ years of experience. Serving Queens, Brooklyn, Long Island, and all of New York City.',
    url: SITE_CONFIG.url,
    telephone: '+1-718-755-6857',
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '135-05 Cross Bay Blvd',
      addressLocality: 'Ozone Park',
      addressRegion: 'NY',
      postalCode: '11417',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.6735295,
      longitude: -73.8450519,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '54',
      bestRating: '5',
    },
    sameAs: [
      SITE_CONFIG.socials.facebook,
      SITE_CONFIG.socials.instagram,
      SITE_CONFIG.socials.pinterest,
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
      opens: '09:00',
      closes: '21:00',
    },
    priceRange: '$$$',
    servesCuisine: null,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Photography Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Photography', description: 'Professional wedding photography in NYC' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Cinematography', description: 'Cinematic wedding films and trailers' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Engagement Photography', description: 'Pre-wedding engagement session photography' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sweet Sixteen Photography', description: 'Sweet sixteen event photography' } },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
