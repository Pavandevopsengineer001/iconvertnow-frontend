import { Metadata } from 'next'
import { CategoryHub } from '@/components/category-hub'

export const metadata: Metadata = {
  title: 'PDF Tools - Convert, Merge & Edit PDFs',
  description: 'Free PDF conversion tools. Convert to images, merge files, compress, and more.',
  keywords: 'PDF tools, PDF converter, merge PDFs, compress PDF, PDF to image',
  openGraph: {
    title: 'PDF Tools - iConverNow',
    description: 'Convert, merge, and optimize PDF documents for free.',
    type: 'website',
  },
}

export default function PDFToolsPage() {
  return <CategoryHub categoryId="pdf" />
}
