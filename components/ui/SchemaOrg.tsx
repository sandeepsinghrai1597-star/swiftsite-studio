import { SITE_CONFIG } from '@/lib/config'

export default function SchemaOrg() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': 'https://swiftsitestudio.com/#business',
        name: 'SwiftSite Studio',
        url: 'https://swiftsitestudio.com',
        logo: 'https://swiftsitestudio.com/og-image.png',
        image: 'https://swiftsitestudio.com/og-image.png',
        email: SITE_CONFIG.email,
        description: 'Affordable web design for small businesses across the US and Canada. Fixed pricing from $299. Delivered in 3–5 days.',
        priceRange: '$299 – $999',
        currenciesAccepted: 'USD, CAD',
        paymentAccepted: 'PayPal, Wise',
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
        ],
        serviceType: 'Web Design',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Web Design Packages',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Product',
                name: 'Starter Landing Page',
                description: '1-page landing site with contact form, Google Maps, basic SEO, and 1 revision round. Delivered in 3–5 days.',
                brand: { '@type': 'Brand', name: 'SwiftSite Studio' },
              },
              price: '299',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: 'https://swiftsitestudio.com/services',
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Product',
                name: 'Business Website',
                description: '5 custom pages, mobile-first design, SEO setup, sitemap, contact form, Google Analytics, and 2 revision rounds. Delivered in 3–5 days.',
                brand: { '@type': 'Brand', name: 'SwiftSite Studio' },
              },
              price: '599',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: 'https://swiftsitestudio.com/services',
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Product',
                name: 'Premium SEO Website',
                description: 'Full business site with professional copywriting, complete SEO optimisation, Google Search Console setup, blog, and priority 2–3 day delivery.',
                brand: { '@type': 'Brand', name: 'SwiftSite Studio' },
              },
              price: '999',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: 'https://swiftsitestudio.com/services',
            },
          ],
        },
        sameAs: [
          'https://www.linkedin.com/in/sandeep-singh-bba278327/',
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5',
          reviewCount: '50',
          bestRating: '5',
          worstRating: '1',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://swiftsitestudio.com/#website',
        url: 'https://swiftsitestudio.com',
        name: 'SwiftSite Studio',
        description: 'Professional web design for small businesses. Fixed pricing from $299.',
        publisher: { '@id': 'https://swiftsitestudio.com/#business' },
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://swiftsitestudio.com/?s={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How long does it take to build my website?',
            acceptedAnswer: { '@type': 'Answer', text: 'Most websites are delivered within 3–5 business days after we receive all your content and details. Premium packages are prioritised at 2–3 days.' },
          },
          {
            '@type': 'Question',
            name: 'How much does a small business website cost?',
            acceptedAnswer: { '@type': 'Answer', text: 'Our pricing starts at $299 for a landing page, $599 for a full business website, and $999 for our premium package with SEO and copywriting included.' },
          },
          {
            '@type': 'Question',
            name: 'Do you build websites for businesses in the US and Canada?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes. We work remotely with clients across the US and Canada every day.' },
          },
          {
            '@type': 'Question',
            name: 'What if I don\'t like the design?',
            acceptedAnswer: { '@type': 'Answer', text: 'Every package includes revision rounds. We don\'t stop until you love it — and if it doesn\'t look great, we redo it free.' },
          },
          {
            '@type': 'Question',
            name: 'How do I pay?',
            acceptedAnswer: { '@type': 'Answer', text: '50% deposit upfront to start, 50% on final delivery. We accept PayPal and Wise. No surprise invoices.' },
          },
          {
            '@type': 'Question',
            name: 'Will my website work on mobile phones?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes. Every website we build is fully responsive and tested on all devices before delivery.' },
          },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
