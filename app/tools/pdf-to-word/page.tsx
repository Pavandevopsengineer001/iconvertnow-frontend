import { Metadata } from 'next'
import { PDFToWordClient } from './client'

export const metadata: Metadata = {
  title: 'PDF to Word Converter | iConverNow',
  description: 'Convert PDF files to Word documents (.docx) online. Fast, free, and secure conversion.',
  keywords: 'PDF to Word, PDF converter, DOCX, document conversion',
  openGraph: {
    title: 'PDF to Word Converter | iConverNow',
    description: 'Convert PDF to editable Word documents instantly.',
    type: 'website',
  },
}

export default function PDFToWordPage() {
  return <PDFToWordClient />
}
