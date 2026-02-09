import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://iconvertnow.com'

  const tools = [
    { slug: 'pdf-to-image', priority: 0.9 },
    { slug: 'image-to-pdf', priority: 0.9 },
    { slug: 'merge-pdf', priority: 0.8 },
    { slug: 'compress-pdf', priority: 0.8 },
    { slug: 'jpg-to-png', priority: 0.9 },
    { slug: 'webp-conversion', priority: 0.8 },
    { slug: 'resize-image', priority: 0.8 },
    { slug: 'compress-image', priority: 0.8 },
    { slug: 'mp4-conversion', priority: 0.8 },
    { slug: 'video-to-gif', priority: 0.8 },
    { slug: 'compress-video', priority: 0.8 },
    { slug: 'extract-audio', priority: 0.8 },
    { slug: 'json-formatter', priority: 0.7 },
    { slug: 'base64-encoder', priority: 0.7 },
    { slug: 'qr-code', priority: 0.7 },
    { slug: 'regex-tester', priority: 0.7 },
    { slug: 'unit-converter', priority: 0.7 },
    { slug: 'color-converter', priority: 0.7 },
    { slug: 'text-tools', priority: 0.7 },
    { slug: 'hash-generator', priority: 0.7 },
    { slug: 'csv-to-json', priority: 0.8 },
    { slug: 'excel-converter', priority: 0.8 },
    { slug: 'sql-formatter', priority: 0.7 },
    { slug: 'xml-tools', priority: 0.7 },
  ]

  const toolUrls = tools.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: tool.priority,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...toolUrls,
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
