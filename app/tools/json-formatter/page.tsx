import { Metadata } from 'next'
import { JSONFormatterClient } from './client'

export const metadata: Metadata = {
  title: 'JSON Formatter & Validator | iConverNow',
  description: 'Format, validate, and beautify JSON online. Fix JSON errors instantly.',
  keywords: 'JSON formatter, JSON validator, beautify JSON, minify JSON',
  openGraph: {
    title: 'JSON Formatter & Validator | iConverNow',
    description: 'Format and validate JSON instantly.',
    type: 'website',
  },
}

export default function JSONFormatterPage() {
  return <JSONFormatterClient />
}
