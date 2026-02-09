import { Metadata } from 'next'
import { PDFCompressClient } from './client'

export const metadata: Metadata = {
  title: 'PDF Compressor | iConverNow',
  description: 'Compress PDF files to reduce size while maintaining quality. Fast and secure online compression.',
  keywords: 'PDF compress, reduce PDF size, PDF optimizer, file compression',
  openGraph: {
    title: 'PDF Compressor | iConverNow',
    description: 'Compress PDF files instantly without losing quality.',
    type: 'website',
  },
}

export default function PDFCompressPage() {
  return <PDFCompressClient />
}
