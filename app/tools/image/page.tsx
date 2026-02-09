import { Metadata } from 'next'
import { CategoryHub } from '@/components/category-hub'

export const metadata: Metadata = {
  title: 'Image Tools - Convert, Resize & Compress',
  description: 'Free image conversion tools. Convert formats, resize, compress, and optimize images.',
  keywords: 'image converter, image tools, resize, compress, JPG PNG WebP',
  openGraph: {
    title: 'Image Tools - iConverNow',
    description: 'Convert and optimize images for web and print.',
    type: 'website',
  },
}

export default function ImageToolsPage() {
  return <CategoryHub categoryId="image" />
}
