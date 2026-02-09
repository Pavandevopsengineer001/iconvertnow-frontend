import { Metadata } from 'next'
import { JPGToPNGClient } from './client'

export const metadata: Metadata = {
  title: 'JPG to PNG Converter',
  description: 'Convert JPG images to transparent PNG format. Maintain quality and add transparency.',
  keywords: 'JPG to PNG, image converter, PNG conversion',
  openGraph: {
    title: 'JPG to PNG Converter | iConverNow',
    description: 'Convert JPG images to PNG with transparency support.',
    type: 'website',
  },
}

export default function JPGToPNGPage() {
  return <JPGToPNGClient />
}
