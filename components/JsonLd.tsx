import { siteConfig } from '@/lib/siteConfig';

export function LocalBusinessJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': 'https://tmc-service.fr',
    name: siteConfig.name,
    description: siteConfig.description,
    url: 'https://tmc-service.fr',
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Yvelines',
      addressRegion: 'Île-de-France',
      addressCountry: 'FR',
      postalCode: '78000'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '48.8566',
      longitude: '2.3522'
    },
    areaServed: [
      {
        '@type': 'State',
        name: 'Île-de-France'
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Yvelines'
      },
      {
        '@type': 'City',
        name: 'Versailles'
      },
      {
        '@type': 'City',
        name: 'Saint-Germain-en-Laye'
      }
    ],
    priceRange: '€€',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00'
      }
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services espaces verts',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Élagage et abattage d\'arbres',
            description: 'Taille et abattage d\'arbres en toute sécurité par des professionnels certifiés'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Entretien de jardins',
            description: 'Entretien complet de jardins et espaces verts'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Création paysagère',
            description: 'Aménagement paysager, terrasses et allées'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Terrassement et VRD',
            description: 'Travaux de terrassement et voirie réseaux divers'
          }
        }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function ServiceJsonLd({ service }: { service: string }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      telephone: siteConfig.phone,
      email: siteConfig.email
    },
    areaServed: {
      '@type': 'State',
      name: 'Yvelines'
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://tmc-service.fr/contact',
      servicePhone: siteConfig.phone
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
