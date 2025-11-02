const Schema = () => {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Appscrip',
    description: 'Transform your ideas into reality with our powerful platform for building amazing products.',
    url: 'https://appscrip.com',
    logo: 'https://appscrip.com/logo.png',
    sameAs: [
      'https://facebook.com/appscrip',
      'https://twitter.com/appscrip',
      'https://linkedin.com/company/appscrip',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-123-4567',
      contactType: 'Customer Service',
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Appscrip',
    url: 'https://appscrip.com',
    description: 'Build amazing products faster with Appscrip platform.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://appscrip.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Appscrip Platform',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    description: 'Powerful platform for building and launching digital products.',
    offers: {
      '@type': 'Offer',
      price: '99',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1247',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
    </>
  )
}

export default Schema

