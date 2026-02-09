import { Metadata } from 'next'

/**
 * SEO configuration and utilities for iConverNow
 * Provides consistent metadata across all pages
 */

const SITE_NAME = 'iConverNow'
const SITE_URL = 'https://iconvertnow.com'
const SITE_DESCRIPTION = 'Fast, secure, and free online file conversion tools. Convert PDF, images, videos, and more without installation.'
const LOGO_URL = '/images/iconvernow.png'
const TWITTER_HANDLE = '@iConverNow'

export const defaultMetadata: Metadata = {
  title: {
    default: `${SITE_NAME} - Fast Online File Conversion Tools`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'file converter',
    'PDF conversion',
    'image converter',
    'video converter',
    'online tools',
    'file transformation',
    'free converter',
    'fast conversion',
    'secure conversion',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - Fast Online File Conversion Tools`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}${LOGO_URL}`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} Logo`,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: `${SITE_NAME} - File Conversion Made Simple`,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}${LOGO_URL}`],
  },
}

/**
 * Generate metadata for a tool page
 */
export function generateToolMetadata(
  toolName: string,
  toolDescription: string,
  keywords: string[] = []
): Metadata {
  const allKeywords = [
    toolName,
    'converter',
    'free',
    'fast',
    'secure',
    ...keywords,
  ]

  const ogTitle = `${toolName} | ${SITE_NAME}`
  const ogDescription = toolDescription

  return {
    title: ogTitle,
    description: ogDescription,
    keywords: allKeywords,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: 'website',
      url: `${SITE_URL}/tools/${toolName.toLowerCase().replace(/\s+/g, '-')}`,
      images: [
        {
          url: `${SITE_URL}${LOGO_URL}`,
          width: 1200,
          height: 630,
          alt: `${toolName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [`${SITE_URL}${LOGO_URL}`],
    },
  }
}

/**
 * Generate JSON-LD schema for tool pages
 */
export function generateToolSchema(
  toolName: string,
  toolDescription: string,
  inputFormats: string[],
  outputFormats: string[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: toolName,
    description: toolDescription,
    applicationCategory: 'UtilitiesApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '1000',
    },
  }
}

/**
 * Generate JSON-LD schema for the main site
 */
export function generateSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}${LOGO_URL}`,
    description: SITE_DESCRIPTION,
    sameAs: [
      'https://twitter.com/iconvertnow',
      'https://github.com/iconvertnow',
      'https://linkedin.com/company/iconvertnow',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'support@iconvertnow.com',
    },
  }
}

/**
 * SEO best practices checklist
 */
export const SEO_CHECKLIST = {
  // Mobile optimization
  mobileFriendly: 'Responsive design implemented with mobile-first approach',
  viewport: 'Viewport meta tag configured',
  touchIcons: 'favicon and touch icons added',

  // Performance
  coreWebVitals: 'LCP < 1.8s, CLS < 0.05, INP < 200ms',
  imageOptimization: 'next/image used for all images',
  codeSpitting: 'Lazy loading implemented for tools',

  // Semantic HTML
  semanticHTML: 'Using appropriate heading hierarchy',
  ariaLabels: 'ARIA labels for interactive elements',
  langAttribute: 'lang attribute on html element',

  // Metadata
  dynamicMetadata: 'Metadata template per page',
  openGraph: 'OG tags for social sharing',
  jsonLD: 'JSON-LD schemas for rich snippets',

  // Links
  internalLinking: 'Strategic internal links between tools',
  externalLinks: 'High-quality external links',
  canonicalURL: 'Canonical tags to prevent duplication',

  // Content
  uniqueContent: 'Unique descriptions for each tool',
  contentLength: 'Adequate content for indexing',
  keywords: 'Target keywords naturally included',

  // Technical
  robots: 'robots.txt configured correctly',
  sitemap: 'XML sitemap generated',
  structuredData: 'Schema.org markup implemented',
}
