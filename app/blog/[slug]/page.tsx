import { Metadata } from 'next'
import { BlogPostClient } from './client'

export const metadata: Metadata = {
  title: 'Blog Post | iConverNow',
  description: 'Read our latest blog post about file conversion and best practices.',
  openGraph: {
    title: 'Blog Post | iConverNow',
    type: 'article',
  },
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <BlogPostClient slug={params.slug} />
}
