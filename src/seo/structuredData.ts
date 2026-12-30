import { COMPANY_INFO, PRODUCTS, SEO_FAQ_ITEMS } from '../data/sangaoData';

export const SITE_URL = 'https://www.sangaoredes.com.br';

/**
 * Generates an interconnected Schema.org JSON-LD @graph optimized for Google
 * Rich Results, Local Pack (Araranguá/SC + Brasil), Merchant Product Listings
 * and AI Search (Google AI Overviews / GEO).
 */
export function buildStructuredDataGraph(): Record<string, unknown> {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  const pricedProducts = PRODUCTS.filter((p) => p.price !== null);

  const productItems = pricedProducts.map((p, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Product',
      '@id': `${SITE_URL}/#produto-${p.id}`,
      name: p.name,
      sku: p.sku,
      description: p.description,
      image: p.image.startsWith('http') ? p.image : `${SITE_URL}${p.image}`,
      category: p.category,
      brand: {
        '@type': 'Brand',
        name: COMPANY_INFO.brandName,
      },
      manufacturer: {
        '@id': organizationId,
      },
      ...(p.rating
        ? {
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: p.rating.value.toFixed(1),
              reviewCount: p.rating.count,
            },
          }
        : {}),
      offers: {
        '@type': 'Offer',
        url: p.url,
        priceCurrency: 'BRL',
        price: p.price!.toFixed(2),
        itemCondition: 'https://schema.org/NewCondition',
        availability: 'https://schema.org/InStock',
        seller: {
          '@id': organizationId,
        },
        shippingDetails: {
          '@type': 'OfferShippingDetails',
          shippingDestination: {
            '@type': 'DefinedRegion',
            addressCountry: 'BR',
          },
        },
      },
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['SportingGoodsStore', 'LocalBusiness', 'Organization'],
        '@id': organizationId,
        name: COMPANY_INFO.brandName,
        legalName: COMPANY_INFO.legalName,
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo-sangao-oficial.svg`,
        image: `${SITE_URL}/images/hero-awwwards-sangao.jpg`,
        foundingDate: '1996',
        slogan: COMPANY_INFO.slogan,
        description: COMPANY_INFO.positioning,
        taxID: COMPANY_INFO.cnpj,
        telephone: '+55-48-9946-8951',
        email: COMPANY_INFO.email,
        priceRange: 'R$ 75 - R$ 2.752',
        areaServed: {
          '@type': 'Country',
          name: 'Brasil',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${COMPANY_INFO.streetAddress} - ${COMPANY_INFO.district}`,
          addressLocality: COMPANY_INFO.city,
          addressRegion: COMPANY_INFO.state,
          postalCode: COMPANY_INFO.postalCode,
          addressCountry: COMPANY_INFO.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: COMPANY_INFO.geo.lat,
          longitude: COMPANY_INFO.geo.lng,
        },
        sameAs: [COMPANY_INFO.mlStoreUrl],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+55-48-9946-8951',
            contactType: 'sales',
            areaServed: 'BR',
            availableLanguage: ['Portuguese'],
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE_URL,
        name: COMPANY_INFO.brandName,
        description:
          'Fábrica de redes esportivas e redes de proteção em Araranguá/SC. Futevôlei, vôlei, beach tennis, futsal, pickleball, pádel e projetos sob medida com envio para todo o Brasil.',
        inLanguage: 'pt-BR',
        publisher: {
          '@id': organizationId,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/?q={search_term_string}#produtos`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/#breadcrumbs`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Redes Esportivas e Proteção',
            item: `${SITE_URL}/#produtos`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Proteção UV e Engenharia',
            item: `${SITE_URL}/#diferenciais`,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#catalogo-mercado-livre`,
        name: 'Catálogo Oficial Sangão Redes Esportivas',
        numberOfItems: productItems.length,
        itemListElement: productItems,
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: SEO_FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}
