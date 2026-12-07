/**
 * SEO Utilities for Beccan School Website
 * Provides structured data, meta tags, and SEO helpers
 */

export interface SEOConfig {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  defaultDescription: string;
  defaultImage: string;
  twitterHandle?: string;
  organizationName: string;
  organizationUrl: string;
  logo: string;
  sameAs?: string[];
}

export const seoConfig: SEOConfig = {
  siteName: 'Beccan School',
  siteUrl: 'https://beccanschool.edu.gh',
  defaultTitle: 'Beccan School — Quality Education in Dodowa, Ghana',
  defaultDescription:
    'Beccan School provides quality pre-primary, primary, and junior high education in Dodowa, Ghana. Preparing confident, ethical, and curious young learners through structured academics and character formation.',
  defaultImage: '/media/hero/hero-campus-morning.jpg',
  twitterHandle: '@beccanschool',
  organizationName: 'Beccan School',
  organizationUrl: 'https://beccanschool.edu.gh',
  logo: '/media/hero/hero-campus-morning.jpg',
  sameAs: [
    'https://wa.me/233200000000', // WhatsApp
  ],
};

export interface PageSEOData {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export function generatePageSEO(data: PageSEOData): {
  title: string;
  description: string;
  canonicalUrl: string;
  ogData: Record<string, string>;
  twitterData: Record<string, string>;
  structuredData: object;
} {
  const fullUrl = `${seoConfig.siteUrl}${data.path}`;
  const imageUrl = data.image ? `${seoConfig.siteUrl}${data.image}` : `${seoConfig.siteUrl}${seoConfig.defaultImage}`;
  const pageTitle = data.title.includes(seoConfig.siteName) ? data.title : `${data.title} | ${seoConfig.siteName}`;

  const ogData: Record<string, string> = {
    'og:type': data.type || 'website',
    'og:url': fullUrl,
    'og:title': pageTitle,
    'og:description': data.description,
    'og:image': imageUrl,
    'og:site_name': seoConfig.siteName,
    'og:locale': 'en_GH',
  };

  if (data.type === 'article') {
    ogData['article:published_time'] = data.publishedTime || new Date().toISOString();
    ogData['article:modified_time'] = data.modifiedTime || new Date().toISOString();
    if (data.author) ogData['article:author'] = data.author;
    if (data.section) ogData['article:section'] = data.section;
    if (data.tags?.length) ogData['article:tag'] = data.tags.join(',');
  }

  const twitterData: Record<string, string> = {
    'twitter:card': 'summary_large_image',
    'twitter:site': seoConfig.twitterHandle || '',
    'twitter:url': fullUrl,
    'twitter:title': pageTitle,
    'twitter:description': data.description,
    'twitter:image': imageUrl,
    'twitter:image:alt': data.title,
  };

  // Organization structured data
  const orgStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: seoConfig.organizationName,
    url: seoConfig.organizationUrl,
    logo: `${seoConfig.siteUrl}${seoConfig.logo}`,
    image: `${seoConfig.siteUrl}${seoConfig.defaultImage}`,
    description: seoConfig.defaultDescription,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dodowa',
      addressRegion: 'Greater Accra',
      addressCountry: 'GH',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+233-20-000-0000',
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    sameAs: seoConfig.sameAs,
  };

  // Page-specific structured data
  let pageStructuredData: object = {};
  if (data.type === 'article') {
    pageStructuredData = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: data.title,
      description: data.description,
      image: imageUrl,
      datePublished: data.publishedTime || new Date().toISOString(),
      dateModified: data.modifiedTime || new Date().toISOString(),
      author: {
        '@type': 'Organization',
        name: seoConfig.organizationName,
        url: seoConfig.organizationUrl,
      },
      publisher: {
        '@type': 'Organization',
        name: seoConfig.organizationName,
        logo: {
          '@type': 'ImageObject',
          url: `${seoConfig.siteUrl}${seoConfig.logo}`,
        },
      },
    };
  } else {
    pageStructuredData = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: data.title,
      description: data.description,
      url: fullUrl,
      image: imageUrl,
      publisher: {
        '@type': 'Organization',
        name: seoConfig.organizationName,
        logo: {
          '@type': 'ImageObject',
          url: `${seoConfig.siteUrl}${seoConfig.logo}`,
        },
      },
    };
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [orgStructuredData, pageStructuredData],
  };

  return {
    title: pageTitle,
    description: data.description,
    canonicalUrl: fullUrl,
    ogData,
    twitterData,
    structuredData,
  };
}

export function generateBreadcrumbStructuredData(
  breadcrumbs: Array<{ name: string; url: string }>
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${seoConfig.siteUrl}${item.url}`,
    })),
  };
}

export function generateFAQStructuredData(
  faqs: Array<{ question: string; answer: string }>
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateSchoolStructuredData(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'School',
    name: 'Beccan School',
    alternateName: 'Beccan',
    description: 'Quality pre-primary, primary, and junior high education in Dodowa, Ghana.',
    url: seoConfig.siteUrl,
    logo: `${seoConfig.siteUrl}${seoConfig.logo}`,
    image: `${seoConfig.siteUrl}${seoConfig.defaultImage}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Dodowa, Shai-Osudoku District',
      addressLocality: 'Dodowa',
      addressRegion: 'Greater Accra',
      postalCode: '',
      addressCountry: 'GH',
    },
    telephone: '+233-20-000-0000',
    email: 'info@beccanschool.edu.gh',
    sameAs: seoConfig.sameAs,
    knowsAbout: [
      'Pre-primary Education',
      'Primary Education',
      'Junior High School',
      'Cambridge Curriculum',
      'Ghana Education Service Curriculum',
      'Character Education',
      'STEM Education',
    ],
    offers: {
      '@type': 'Offer',
      name: 'Admissions',
      description: 'Apply for admission to Beccan School',
      url: `${seoConfig.siteUrl}/admissions`,
      price: '0',
      priceCurrency: 'GHS',
      availability: 'https://schema.org/InStock',
    },
  };
}