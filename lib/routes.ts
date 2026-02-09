// App Routes Configuration
// This file centralizes all app routes for consistent navigation and easy maintenance

export const routes = {
  // Main pages
  home: '/',
  pricing: '/pricing',
  blog: '/blog',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',

  // Tools by category
  tools: {
    home: '/tools',
    pdf: '/tools/pdf',
    image: '/tools/image',
    video: '/tools/video',
    developer: '/tools/developer',
    utilities: '/tools/utilities',
    data: '/tools/data',
  },

  // Specific tools - PDF
  pdfToImage: '/tools/pdf-to-image',
  pdfToWord: '/tools/pdf-to-word',
  pdfCompress: '/tools/pdf-compress',
  mergePdf: '/tools/merge-pdf',

  // Specific tools - Image
  jpgToPng: '/tools/jpg-to-png',
  imageResize: '/tools/image-resize',
  imageCompress: '/tools/image-compress',
  webpConverter: '/tools/webp-converter',

  // Specific tools - Video
  mp4ToWebM: '/tools/mp4-to-webm',
  videoCompress: '/tools/video-compress',

  // Specific tools - Developer
  jsonFormatter: '/tools/json-formatter',
  minifyCode: '/tools/minify-code',

  // Specific tools - Utilities
  unitConverter: '/tools/unit-converter',

  // Specific tools - Data
  csvToJson: '/tools/csv-to-json',

  // Blog
  blogPost: (slug: string) => `/blog/${slug}`,

  // External
  github: 'https://github.com',
  twitter: 'https://twitter.com',
  linkedin: 'https://linkedin.com',
}

// Navigation menu items
export const navItems = [
  { label: 'Tools', href: routes.tools.home, category: 'product' },
  { label: 'Pricing', href: routes.pricing, category: 'product' },
  { label: 'Blog', href: routes.blog, category: 'product' },
  { label: 'About', href: routes.about, category: 'company' },
  { label: 'Contact', href: routes.contact, category: 'company' },
]

// Footer links
export const footerLinks = {
  product: [
    { label: 'Tools', href: routes.tools.home },
    { label: 'Pricing', href: routes.pricing },
    { label: 'Features', href: '/#features' },
  ],
  company: [
    { label: 'Blog', href: routes.blog },
    { label: 'About', href: routes.about },
    { label: 'Contact', href: routes.contact },
  ],
  legal: [
    { label: 'Privacy Policy', href: routes.privacy },
    { label: 'Terms of Service', href: routes.terms },
  ],
  social: [
    { label: 'GitHub', href: routes.github, icon: 'github' },
    { label: 'Twitter', href: routes.twitter, icon: 'twitter' },
    { label: 'LinkedIn', href: routes.linkedin, icon: 'linkedin' },
  ],
}

// Tool categories for navigation
export const toolCategories = [
  {
    id: 'pdf',
    name: 'PDF Tools',
    href: routes.tools.pdf,
    description: 'Convert and manipulate PDF files',
    tools: [
      { name: 'PDF to Image', href: routes.pdfToImage },
      { name: 'PDF to Word', href: '/tools/pdf-to-word' },
      { name: 'PDF Compress', href: '/tools/pdf-compress' },
      { name: 'Merge PDFs', href: '/tools/merge-pdf' },
    ],
  },
  {
    id: 'image',
    name: 'Image Tools',
    href: routes.tools.image,
    description: 'Edit and convert images',
    tools: [
      { name: 'JPG to PNG', href: routes.jpgToPng },
      { name: 'Image Resize', href: '/tools/image-resize' },
      { name: 'Image Compress', href: '/tools/image-compress' },
      { name: 'WebP Converter', href: '/tools/webp-converter' },
    ],
  },
  {
    id: 'video',
    name: 'Video Tools',
    href: routes.tools.video,
    description: 'Convert and edit videos',
    tools: [
      { name: 'MP4 Converter', href: '/tools/mp4-converter' },
      { name: 'Video Compress', href: '/tools/video-compress' },
      { name: 'WebM Converter', href: '/tools/webm-converter' },
      { name: 'Video Trimmer', href: '/tools/video-trimmer' },
    ],
  },
  {
    id: 'developer',
    name: 'Developer Tools',
    href: routes.tools.developer,
    description: 'Tools for developers',
    tools: [
      { name: 'JSON Formatter', href: '/tools/json-formatter' },
      { name: 'Code Beautifier', href: '/tools/code-beautifier' },
      { name: 'Base64 Encoder', href: '/tools/base64-encoder' },
      { name: 'QR Code Generator', href: '/tools/qr-code-generator' },
    ],
  },
  {
    id: 'utilities',
    name: 'Utilities',
    href: routes.tools.utilities,
    description: 'Utility conversion tools',
    tools: [
      { name: 'Unit Converter', href: '/tools/unit-converter' },
      { name: 'Temperature Converter', href: '/tools/temperature-converter' },
      { name: 'Currency Converter', href: '/tools/currency-converter' },
      { name: 'Color Converter', href: '/tools/color-converter' },
    ],
  },
  {
    id: 'data',
    name: 'Data Tools',
    href: routes.tools.data,
    description: 'Convert data formats',
    tools: [
      { name: 'CSV to JSON', href: '/tools/csv-to-json' },
      { name: 'XML to JSON', href: '/tools/xml-to-json' },
      { name: 'YAML Converter', href: '/tools/yaml-converter' },
      { name: 'Excel Converter', href: '/tools/excel-converter' },
    ],
  },
]
