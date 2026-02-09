import { Metadata } from 'next'
import { CategoryHub } from '@/components/category-hub'

export const metadata: Metadata = {
  title: 'Data Tools - Process & Convert Data',
  description: 'Free data processing tools. Convert CSV to JSON, Excel, SQL formatting, and more.',
  keywords: 'data converter, CSV JSON, Excel converter, SQL formatter, XML tools',
  openGraph: {
    title: 'Data Tools - iConverNow',
    description: 'Professional data processing and conversion tools.',
    type: 'website',
  },
}

export default function DataToolsPage() {
  return <CategoryHub categoryId="data" />
}
