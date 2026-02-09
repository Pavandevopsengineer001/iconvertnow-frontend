import { Metadata } from 'next'
import { CSVToJSONClient } from './client'

export const metadata: Metadata = {
  title: 'CSV to JSON Converter | iConverNow',
  description: 'Convert CSV files to JSON format instantly. Perfect for data processing and API integration.',
  keywords: 'CSV to JSON, data converter, spreadsheet to JSON',
  openGraph: {
    title: 'CSV to JSON Converter | iConverNow',
    description: 'Convert CSV to JSON instantly.',
    type: 'website',
  },
}

export default function CSVToJSONPage() {
  return <CSVToJSONClient />
}
