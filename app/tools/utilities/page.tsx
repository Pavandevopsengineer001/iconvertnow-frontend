import { Metadata } from 'next'
import { CategoryHub } from '@/components/category-hub'

export const metadata: Metadata = {
  title: 'Utility Tools - Convert & Calculate',
  description: 'Free utility tools. Convert units, colors, text, and more.',
  keywords: 'converter, unit converter, color converter, text tools, hash generator',
  openGraph: {
    title: 'Utility Tools - iConverNow',
    description: 'Essential utility tools for everyday tasks.',
    type: 'website',
  },
}

export default function UtilitiesToolsPage() {
  return <CategoryHub categoryId="utilities" />
}
