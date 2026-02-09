import { Metadata } from 'next'
import { ImageCompressClient } from './client'

export const metadata: Metadata = {
  title: 'Image Compressor | iConverNow',
  description: 'Compress images to reduce file size while maintaining quality. Optimize images for web.',
  keywords: 'compress image, image optimization, reduce image size, image compressor',
  openGraph: {
    title: 'Image Compressor | iConverNow',
    description: 'Compress images instantly without losing quality.',
    type: 'website',
  },
}

export default function ImageCompressPage() {
  return <ImageCompressClient />
}
