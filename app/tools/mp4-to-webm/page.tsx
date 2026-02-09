import { Metadata } from 'next'
import { MP4ToWebMClient } from './client'

export const metadata: Metadata = {
  title: 'MP4 to WebM Converter | iConverNow',
  description: 'Convert MP4 videos to WebM format. Optimize videos for web with better compression.',
  keywords: 'MP4 to WebM, video converter, WebM format, video optimization',
  openGraph: {
    title: 'MP4 to WebM Converter | iConverNow',
    description: 'Convert MP4 to WebM instantly.',
    type: 'website',
  },
}

export default function MP4ToWebMPage() {
  return <MP4ToWebMClient />
}
