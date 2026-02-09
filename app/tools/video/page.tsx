import { Metadata } from 'next'
import { CategoryHub } from '@/components/category-hub'

export const metadata: Metadata = {
  title: 'Video Tools - Convert & Compress Videos',
  description: 'Free video conversion tools. Convert formats, compress, and extract audio from videos.',
  keywords: 'video converter, MP4, WebM, compress video, extract audio',
  openGraph: {
    title: 'Video Tools - iConverNow',
    description: 'Convert and optimize video files for free.',
    type: 'website',
  },
}

export default function VideoToolsPage() {
  return <CategoryHub categoryId="video" />
}
