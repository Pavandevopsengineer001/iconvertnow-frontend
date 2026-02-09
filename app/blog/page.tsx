import { Metadata } from 'next'
import { BlogClient } from './client'

export const metadata: Metadata = {
  title: 'Blog | iConverNow',
  description: 'Read articles about file conversion, tips, tricks, and industry insights from iConverNow.',
  keywords: 'blog, articles, file conversion, tips',
  openGraph: {
    title: 'Blog | iConverNow',
    description: 'Read articles about file conversion and tips',
    type: 'website',
  },
}

export default function BlogPage() {
  return <BlogClient />
}
