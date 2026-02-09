import { Metadata } from 'next'
import { PricingClient } from './client'

export const metadata: Metadata = {
  title: 'Pricing Plans | iConverNow',
  description: 'Affordable pricing for file conversion. Choose the perfect plan for your needs.',
  keywords: 'pricing, plans, subscription, file converter',
  openGraph: {
    title: 'Pricing Plans | iConverNow',
    description: 'Affordable pricing for file conversion',
    type: 'website',
  },
}

export default function PricingPage() {
  return <PricingClient />
}
