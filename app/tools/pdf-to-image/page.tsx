import { Metadata } from 'next'
import { PDFToImageClient } from './client'

export const metadata: Metadata = {
  title: 'PDF to Image Converter',
  description: 'Convert PDF pages to high-quality PNG or JPG images. Fast, free, and secure.',
  keywords: 'PDF to image, PDF converter, PNG, JPG, image conversion',
  openGraph: {
    title: 'PDF to Image Converter | iConverNow',
    description: 'Convert PDF pages to high-quality PNG or JPG images online.',
    type: 'website',
  },
}

export default function PDFToImagePage() {
  return <PDFToImageClient />
}
