import { Metadata } from 'next'
import { MergePDFClient } from './client'

export const metadata: Metadata = {
  title: 'Merge PDF Files | iConverNow',
  description: 'Combine multiple PDF files into one. Fast, free, and secure PDF merging.',
  keywords: 'merge PDF, combine PDFs, PDF joiner, merge documents',
  openGraph: {
    title: 'Merge PDF Files | iConverNow',
    description: 'Merge multiple PDF documents into a single file instantly.',
    type: 'website',
  },
}

export default function MergePDFPage() {
  return <MergePDFClient />
}
