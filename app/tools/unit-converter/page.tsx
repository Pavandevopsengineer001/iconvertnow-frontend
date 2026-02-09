import { Metadata } from 'next'
import { UnitConverterClient } from './client'

export const metadata: Metadata = {
  title: 'Unit Converter | iConverNow',
  description: 'Convert between different units. Length, weight, temperature, and more.',
  keywords: 'unit converter, length converter, weight converter, temperature converter',
  openGraph: {
    title: 'Unit Converter | iConverNow',
    description: 'Convert units instantly.',
    type: 'website',
  },
}

export default function UnitConverterPage() {
  return <UnitConverterClient />
}
