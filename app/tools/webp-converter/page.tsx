import { Metadata } from 'next'
import { WebPConverterClient } from './client'

export const metadata: Metadata = {
  title: 'WebP Converter | iConverNow',
  description: 'Convert images to WebP format. Compress images up to 30% more than JPEG.',
  keywords: 'WebP converter, convert to WebP, image optimization, modern image format',
  openGraph: {
    title: 'WebP Converter | iConverNow',
    description: 'Convert images to modern WebP format instantly.',
    type: 'website',
  },
}

export default function WebPConverterPage() {
  return <WebPConverterClient />
}
