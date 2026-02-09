import { Metadata } from 'next'
import { ToolsDirectoryClient } from './client'

export const metadata: Metadata = {
  title: 'Conversion Tools | iConverNow',
  description: 'Browse all file conversion tools. PDF, Image, Video, Developer tools and more.',
  keywords: 'conversion tools, file converter, online tools',
  openGraph: {
    title: 'All Conversion Tools | iConverNow',
    description: 'Explore our complete collection of free file conversion tools.',
    type: 'website',
  },
}

export default function ToolsPage() {
  return <ToolsDirectoryClient />
}
