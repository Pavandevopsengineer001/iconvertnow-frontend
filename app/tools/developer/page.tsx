import { Metadata } from 'next'
import { CategoryHub } from '@/components/category-hub'

export const metadata: Metadata = {
  title: 'Developer Tools - Format, Minify & Encode',
  description: 'Free developer tools. Format JSON, minify code, generate QR codes, and more.',
  keywords: 'developer tools, JSON formatter, minify, base64, QR code generator',
  openGraph: {
    title: 'Developer Tools - iConverNow',
    description: 'Essential tools for developers and programmers.',
    type: 'website',
  },
}

export default function DeveloperToolsPage() {
  return <CategoryHub categoryId="developer" />
}
