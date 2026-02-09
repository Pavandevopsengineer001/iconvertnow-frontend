import { Metadata } from 'next'
import { ImageResizeClient } from './client'

export const metadata: Metadata = {
  title: 'Image Resizer | iConverNow',
  description: 'Resize images online without losing quality. Supports all popular formats.',
  keywords: 'image resize, resize photos, image scaler, photo resizer',
  openGraph: {
    title: 'Image Resizer | iConverNow',
    description: 'Resize images instantly to your desired dimensions.',
    type: 'website',
  },
}

export default function ImageResizePage() {
  return <ImageResizeClient />
}
